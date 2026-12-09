import { spawn } from 'node:child_process';
import { readFile, writeFile, stat, mkdir, copyFile } from 'node:fs/promises';
import { resolve, relative, isAbsolute, join } from 'node:path';
import { createHash } from 'node:crypto';
import { validateTimeline } from './contracts.mjs';

export async function command(binary,args,{cwd,timeout=120000}={}) {
  return await new Promise((ok,fail)=>{
    const p=spawn(binary,args,{cwd,shell:false,windowsHide:true});let stdout='',stderr='';
    const timer=setTimeout(()=>p.kill(),timeout);
    p.stdout.on('data',x=>{stdout+=x;if(stdout.length>8e6)p.kill();});
    p.stderr.on('data',x=>{stderr=(stderr+x).slice(-20000);});
    p.on('error',e=>{clearTimeout(timer);fail(Error(`${binary}: ${e.code}`));});
    p.on('close',code=>{clearTimeout(timer);code===0?ok({stdout,stderr}):fail(Error(`${binary} terminó con ${code}: ${stderr}`));});
  });
}
export function localAsset(root,path) {
  const full=resolve(root,path),rel=relative(resolve(root),full);
  if (!rel || rel.startsWith('..') || isAbsolute(rel) || /[\r\n'\x00]/.test(path) || !/^[a-zA-Z0-9_./-]+$/.test(path)) throw Error('Ruta de recurso no admitida');
  return full;
}
export function subtitles(scenes) {
  let start=0;
  const stamp=(n,sep)=>{const ms=Math.round(n*1000);return `${String(Math.floor(ms/3600000)).padStart(2,'0')}:${String(Math.floor(ms/60000)%60).padStart(2,'0')}:${String(Math.floor(ms/1000)%60).padStart(2,'0')}${sep}${String(ms%1000).padStart(3,'0')}`;};
  const cues=scenes.map((s,i)=>{const end=start+s.seconds;const cue=`${i+1}\n${stamp(start,',')} --> ${stamp(end,',')}\n${s.caption}\n`;start=end;return cue;});
  return {srt:cues.join('\n'),vtt:'WEBVTT\n\n'+cues.join('\n').replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g,'$1.$2')};
}
export async function renderTimeline(t,dir,{ffmpeg='ffmpeg',ffprobe='ffprobe'}={}) {
  validateTimeline(t);await mkdir(dir,{recursive:true});
  const manifest=[];
  const run=async(binary,args)=>{const result=await command(binary,args,{cwd:dir});manifest.push({binary,args});return result;};
  const toolVersions={ffmpeg:(await run(ffmpeg,['-version'])).stdout.split('\n')[0].trim(),ffprobe:(await run(ffprobe,['-version'])).stdout.split('\n')[0].trim()};
  for(const s of t.scenes) {
    localAsset(dir,s.asset);const probe=JSON.parse((await run(ffprobe,['-v','error','-show_format','-show_streams','-of','json',s.asset])).stdout);
    if(!probe.streams.some(x=>x.codec_type==='video') || Number(probe.format.duration)<s.trimStart+s.seconds-.05)throw Error('Clip demasiado corto o sin video');
  }
  const subs=subtitles(t.scenes);await writeFile(join(dir,'captions.srt'),subs.srt);await writeFile(join(dir,'captions.vtt'),subs.vtt);
  const font=process.env.VMV_FONT ?? (process.platform==='win32'?'C:/Windows/Fonts/arial.ttf':'/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf');
  await copyFile(font,join(dir,'font.ttf'));
  let captionStart=0;const captionFilters=[];
  for(let i=0;i<t.scenes.length;i++) {
    await writeFile(join(dir,`caption-${i}.txt`),t.scenes[i].caption);
    captionFilters.push(`drawtext=fontfile=font.ttf:textfile=caption-${i}.txt:fontcolor=white:fontsize=44:x=80:y=1450:box=1:boxcolor=black@0.7:enable='gte(t,${captionStart})*lt(t,${captionStart+t.scenes[i].seconds})'`);
    captionStart+=t.scenes[i].seconds;
  }
  // Text is passed as a file, never interpolated into a filter expression.
  await writeFile(join(dir,'notice.txt'),'DEMOSTRACIÓN TÉCNICA\nNo es video comercial generado por IA\nPublicidad · #ad');
  const inputs=t.scenes.flatMap(s=>['-ss',String(s.trimStart),'-t',String(s.seconds),'-i',s.asset]);
  const duration=t.scenes.reduce((n,s)=>n+s.seconds,0);
  const streams=t.scenes.map((s,i)=>`[${i}:v]scale=${t.width}:${t.height}:force_original_aspect_ratio=decrease,pad=${t.width}:${t.height}:(ow-iw)/2:(oh-ih)/2,fps=${t.fps},setsar=1,setpts=PTS-STARTPTS[v${i}]`);
  const filter=streams.join(';')+';'+t.scenes.map((_,i)=>`[v${i}]`).join('')+`concat=n=${t.scenes.length}:v=1:a=0,${captionFilters.join(',')},drawtext=fontfile=font.ttf:textfile=notice.txt:fontcolor=white:fontsize=30:x=80:y=180:box=1:boxcolor=black@0.7[v]`;
  await run(ffmpeg,['-hide_banner','-y',...inputs,'-f','lavfi','-i','sine=frequency=220:sample_rate=48000', '-filter_complex',filter,'-map','[v]','-map',`${t.scenes.length}:a`,'-af','volume=0.1,alimiter=limit=0.8','-t',String(duration),'-c:v','libx264','-preset','fast','-crf','23','-pix_fmt','yuv420p','-r','30','-c:a','aac','-ar','48000','-b:a','128k','-movflags','+faststart','demo.mp4']);
  const probe=JSON.parse((await run(ffprobe,['-v','error','-show_format','-show_streams','-of','json','demo.mp4'])).stdout);
  const video=probe.streams.find(s=>s.codec_type==='video'),audio=probe.streams.find(s=>s.codec_type==='audio');
  if(video?.width!==t.width || video?.height!==t.height || video?.codec_name!=='h264' || !audio || Math.abs(Number(probe.format.duration)-duration)>.1 || Number(video.nb_frames)!==duration*t.fps || (await stat(join(dir,'demo.mp4'))).size<1000)throw Error('La exportación no superó QC técnico');
  await run(ffmpeg,['-hide_banner','-y','-i','demo.mp4','-vf','fps=1/2,scale=270:480,tile=3x2','-frames:v','1','contact.png']);
  const audioCheck=await run(ffmpeg,['-hide_banner','-i','demo.mp4','-vn','-af','volumedetect','-f','null','-']);
  const maxVolume=Number(audioCheck.stderr.match(/max_volume: ([-\d.]+) dB/)?.[1]);
  if(!Number.isFinite(maxVolume) || maxVolume>=0 || maxVolume < -70)throw Error('Audio ausente o con clipping');
  await run(ffmpeg,['-v','error','-xerror','-i','demo.mp4','-f','null','-']);
  const motion=await run(ffmpeg,['-v','error','-i',t.scenes[0].asset,'-vf','fps=1','-an','-f','framemd5','-']);
  const frameHashes=motion.stdout.split('\n').filter(l=>l && !l.startsWith('#')).map(l=>l.split(',').at(-1).trim());
  if(frameHashes.length<2 || new Set(frameHashes).size<2)throw Error('El primer fixture no demuestra cambios de fotograma');
  const bytes=await readFile(join(dir,'demo.mp4'));
  const result={kind:'technical_demo',commercialApproved:false,label:'Demostración técnica; no video comercial generado',duration,width:video.width,height:video.height,frames:Number(video.nb_frames),audio:audio.codec_name,maxVolumeDb:maxVolume,decodedWithoutErrors:true,fixtureMotionHashes:frameHashes,sha256:createHash('sha256').update(bytes).digest('hex'),bytes:bytes.length,costUsd:0,voice:'Sin locución; tono sintético de prueba',subtitleTiming:'por escena; no alineación de voz',probe,commands:manifest};
  result.toolVersions=toolVersions;
  await writeFile(join(dir,'inspection.json'),JSON.stringify(result,null,2));return result;
}

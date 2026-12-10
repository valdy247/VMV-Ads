const sleep=ms=>new Promise(r=>setTimeout(r,ms));
export function mp4Type(){
 if(!globalThis.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)return null;
 return ['video/mp4;codecs=avc1,mp4a.40.2','video/mp4;codecs=avc1.4D4028,mp4a.40.2','video/mp4'].find(s=>MediaRecorder.isTypeSupported(s))??null;
}
export function decode64(s){const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a;}
function loadVideo(blob){
 const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=URL.createObjectURL(blob);
 return new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('No se pudo decodificar el MP4')),10000);v.onloadeddata=()=>{clearTimeout(timer);resolve(v);};v.onerror=()=>{clearTimeout(timer);reject(Error('MP4 no reproducible'));};});
}
function beginRecording(canvas,dest,type){
 const stream=canvas.captureStream(30);for(const t of dest.stream.getAudioTracks())stream.addTrack(t);
 const parts=[];const rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:4_000_000,audioBitsPerSecond:128000});
 const result=new Promise((resolve,reject)=>{rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};rec.onerror=()=>reject(Error('Error de codificación MP4'));rec.onstop=()=>resolve(new Blob(parts,{type:'video/mp4'}));});
 rec.start(250);
 return {rec,result,stop:()=>{if(rec.state!=='inactive')rec.stop();for(const t of stream.getVideoTracks())t.stop();}};
}
async function verifyMp4(blob){
 if(blob.size<500)throw Error('Archivo MP4 vacío');
 const bytes=new Uint8Array(await blob.slice(4,8).arrayBuffer());if(String.fromCharCode(...bytes)!=='ftyp')throw Error('El navegador no produjo un contenedor MP4');
}
export async function preflight(ctx){
 const type=mp4Type();if(!type)throw Error('Este navegador no permite exportar MP4 con audio. Abre el taller en Chrome o Edge actualizado antes de gastar créditos.');
 const c=document.createElement('canvas');c.width=720;c.height=1280;const g=c.getContext('2d');const dest=ctx.createMediaStreamDestination();const osc=ctx.createOscillator(),gain=ctx.createGain();gain.gain.value=0;osc.connect(gain).connect(dest);
 const r=beginRecording(c,dest,type);osc.start();try{for(let i=0;i<10;i++){g.fillStyle=i%2?'#111':'#333';g.fillRect(0,0,c.width,c.height);await sleep(55);}}finally{osc.stop();r.stop();}
 const blob=await r.result;await verifyMp4(blob);const v=await loadVideo(blob);URL.revokeObjectURL(v.src);return type;
}
export async function decodeNarration(ctx,audio){
 const out=[];for(const item of audio){const bytes=decode64(item);const buffer=await ctx.decodeAudioData(bytes.buffer);if(!Number.isFinite(buffer.duration)||buffer.duration<.15||buffer.duration>5.65)throw Error('La locución no cabe en cinco segundos. Se detiene antes de generar video.');out.push({buffer,rate:Math.max(1,buffer.duration/4.7)});}return out;
}
function draw(g,v,shot,i,cta,time){
 const w=720,h=1280;const scale=Math.max(w/v.videoWidth,h/v.videoHeight);const vw=v.videoWidth*scale,vh=v.videoHeight*scale;
 g.fillStyle='#111';g.fillRect(0,0,w,h);g.drawImage(v,(w-vw)/2,(h-vh)/2,vw,vh);
 g.font='600 22px system-ui';g.fillStyle='rgba(0,0,0,.58)';g.fillRect(38,54,120,38);g.fillStyle='white';g.fillText('Publicidad',50,80);
 const line=i===2&&time>=2.5?cta:shot.overlay;
 g.font='700 42px system-ui';const words=line.split(/\s+/),lines=[];let row='';for(const word of words){if(row&&g.measureText(row+' '+word).width>570){lines.push(row);row=word;}else row+=(row?' ':'')+word;}if(row)lines.push(row);
 const height=lines.length*55+28,y=940-height;g.fillStyle='rgba(0,0,0,.72)';g.fillRect(42,y,600,height);g.fillStyle='white';g.textAlign='center';lines.forEach((l,j)=>g.fillText(l,342,y+48+j*55,570));g.textAlign='start';
}
export async function renderAd({clips,plan,narration,ctx,type,canvas,onProgress=()=>{}}){
 if(clips.length!==3||narration.length!==3||plan.shots.length!==3)throw Error('Se necesitan las tres escenas y sus voces.');
 if(document.hidden)throw Error('Mantén esta pestaña visible para montar el video.');
 const videos=[];const sources=[];let recording=null;
 try{
  for(const blob of clips){await verifyMp4(blob);const v=await loadVideo(blob);videos.push(v);if(v.videoWidth<=0||v.videoHeight<=0||!Number.isFinite(v.duration)||v.duration<4.75||v.duration>5.5)throw Error('Duración de escena fuera de tolerancia');}
  canvas.width=720;canvas.height=1280;const g=canvas.getContext('2d');const dest=ctx.createMediaStreamDestination();
  await ctx.resume();await videos[0].play();videos[0].pause();videos[0].currentTime=0;
  draw(g,videos[0],plan.shots[0],0,plan.cta,0);
  recording=beginRecording(canvas,dest,type);
  for(let i=0;i<3;i++){
   const v=videos[i];v.currentTime=0;await v.play();const start=performance.now();
   const src=ctx.createBufferSource();src.buffer=narration[i].buffer;src.playbackRate.value=narration[i].rate;const gain=ctx.createGain();gain.gain.value=.9;src.connect(gain).connect(dest);src.start(ctx.currentTime+.08);sources.push(src);
   await new Promise((resolve,reject)=>{function tick(){if(document.hidden||ctx.state!=='running'){reject(Error('La pestaña dejó de estar activa. Puedes volver a montar sin gastar más créditos.'));return;}const elapsed=(performance.now()-start)/1000;draw(g,v,plan.shots[i],i,plan.cta,Math.min(elapsed,5));onProgress(i,Math.min(elapsed,5));if(elapsed>=5)resolve();else requestAnimationFrame(tick);}tick();});
   v.pause();
  }
  recording.stop();const output=await recording.result;await verifyMp4(output);const v=await loadVideo(output);
  const duration=v.duration;URL.revokeObjectURL(v.src);if(!Number.isFinite(duration)||Math.abs(duration-15)>1.0)throw Error('El montaje no tiene la duración esperada; vuelve a exportarlo sin generar clips nuevos.');
  return {blob:output,duration,width:720,height:1280};
 }finally{if(recording&&recording.rec.state!=='inactive')recording.stop();for(const s of sources)try{s.stop();}catch{}for(const v of videos){v.pause();URL.revokeObjectURL(v.src);}}
}

import { mkdir,writeFile,readFile,copyFile } from 'node:fs/promises';
import { resolve,join } from 'node:path';
import { createHash } from 'node:crypto';
import { command,renderTimeline } from './render.mjs';
import { VERSION,normalizeBrief,audit,chooseDuration,stableId } from './contracts.mjs';
import { OfflineProvider } from './providers.mjs';
import { runScene } from './jobs.mjs';

const dir=resolve('artifacts/technical-demo');await mkdir(dir,{recursive:true});
const brief=normalizeBrief({id:'demo-bottle',product:'Botella azul sintética sin marca',source:'Fixture propio VMV, CC0; no comerciante real',facts:['Botella azul de demostración','Sin marca comercial'],seconds:12});
const captions=['Una botella, tres movimientos.','La identidad sigue en escena.','Consulta el producto.'];
const actions=['La botella entra en cuadro de izquierda a derecha','La botella sube y baja suavemente','La botella regresa al centro'];
const timeline={id:'demo-timeline-v1',version:VERSION,width:1080,height:1920,fps:30,scenes:actions.map((action,i)=>({id:`shot-${i+1}`,asset:`scene-${i+1}.mp4`,trimStart:0,seconds:4,caption:captions[i],action}))};
const identity={id:'bottle-reference-v1',version:VERSION,rights:'CC0, creación procedural propia',geometry:'Cuerpo rectangular azul y tapa gris, sin etiqueta',colors:['#1677bb','#b5bcc4'],mandatory:['Color azul','Tapa gris','Proporciones constantes'],forbidden:['Marcas','Texto comercial','Cambios de forma'],path:'reference.png'};
const storyboard={id:'storyboard-v1',version:VERSION,shots:timeline.scenes.map((s,i)=>({...s,referenceId:identity.id,camera:'Fija; el objeto se mueve, no la foto',lighting:'Ilustración plana de prueba',continuityIn:i?'Misma identidad en otro movimiento':'Entrada lateral',continuityOut:'Corte directo',audio:'Tono de prueba, sin voz ni música comercial',purpose:['Presentación','Persistencia de identidad','Cierre'][i],negatives:identity.forbidden}))};
const fixtureCommands=[];
for(let i=0;i<3;i++) {
  const x=['180+400*t/4','380','580-200*t/4'][i],y=['700','700+80*sin(t*2)','700'][i];
  const args=['-hide_banner','-y','-f','lavfi','-i','color=c=0x18243a:s=1080x1920:r=30:d=4','-f','lavfi','-i','color=c=0x1677bb:s=220x460:r=30:d=4', '-filter_complex',`[1:v]drawbox=x=55:y=0:w=110:h=45:color=0xb5bcc4:t=fill[b];[0:v][b]overlay=x='${x}':y='${y}':shortest=1[v]`,'-map','[v]','-an','-c:v','libx264','-preset','fast','-crf','23','-pix_fmt','yuv420p',`scene-${i+1}.mp4`];
  await command('ffmpeg',args,{cwd:dir});fixtureCommands.push({binary:'ffmpeg',args});
}
await command('ffmpeg',['-hide_banner','-y','-i','scene-1.mp4','-frames:v','1','reference.png'],{cwd:dir});
const provider=new OfflineProvider({root:dir}),jobs=[];
for(const scene of timeline.scenes)jobs.push(await runScene({dir:join(dir,'jobs'),provider,scene:{...scene,fixture:scene.asset,fixtureSha256:createHash('sha256').update(await readFile(join(dir,scene.asset))).digest('hex'),referenceId:identity.id,creatorId:'technical-demo'},maxUsd:0}));
const inspection=await renderTimeline(timeline,dir);
const script={concept:'Persistencia del objeto en movimiento',style:'Demostración técnica',narration:'',cta:'Consulta el producto',disclosure:'Publicidad #ad',scenes:timeline.scenes.map(s=>({seconds:s.seconds,visual:s.action})),claims:brief.facts.map(f=>({text:f.text,factId:f.id}))};
// No commercial script approval: the fixture intentionally has no narration.
const report={id:stableId(timeline),version:VERSION,brief,identity,storyboard,timeline,jobs,script,audit:audit(script,brief),durationCandidates:[12,18,25].map(seconds=>({seconds,...chooseDuration({words:26,shots:3,candidates:[seconds]})})),inspection,fixtureCommands,status:'technical_demo',cost:{estimatedUsd:0,billedUsd:0,paidCalls:0}};
await writeFile(join(dir,'report.json'),JSON.stringify(report,null,2));
await writeFile(join(dir,'timeline.json'),JSON.stringify(timeline,null,2));
await mkdir('public/demo',{recursive:true});
for(const file of ['demo.mp4','contact.png','reference.png','captions.vtt','captions.srt','report.json','inspection.json'])await copyFile(join(dir,file),join('public/demo',file));
console.log(JSON.stringify({status:report.status,artifact:'artifacts/technical-demo/demo.mp4',duration:inspection.duration,frames:inspection.frames,bytes:inspection.bytes,costUsd:0}));

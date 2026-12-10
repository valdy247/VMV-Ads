import {produceScene,sdkReady,PRICE} from '../studio/live-production.mjs';
const active=new Set();
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 const host=process.env.VERCEL_URL;
 const enabled=process.env.VERCEL_ENV==='preview'&&typeof host==='string'&&host.endsWith('.vercel.app');
 if(req.method==='GET')return res.status(enabled?200:403).json({enabled,sdkReady:sdkReady(),cost:PRICE,scope:'private_preview_only',seconds:5,mode:'default',liveProviderVerified:false});
 if(!enabled||req.method!=='POST'||req.headers.origin!=='https://'+host||req.headers['sec-fetch-site']!=='same-origin')return res.status(403).json({error:'Usa únicamente el enlace de prueba privado y la página del taller.'});
 const body=req.body;
 if(!body||typeof body!=='object'||typeof body.reference!=='string'||body.reference.length>2_670_000||!/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(body.reference)||body.authorized!==true||typeof body.runId!=='string'||!/^[0-9a-f-]{36}$/.test(body.runId))return res.status(400).json({error:'Solicitud inválida'});
 if(active.has(body.runId)||active.size>=1)return res.status(409).json({error:'Ya hay un intento activo en esta instancia. No reenvíes automáticamente.'});
 active.add(body.runId);
 res.statusCode=200;res.setHeader('Content-Type','application/x-ndjson; charset=utf-8');res.setHeader('X-Content-Type-Options','nosniff');res.flushHeaders?.();
 const send=async event=>{
  if(res.destroyed)return;
  if(event.type==='video'){
   const bytes=Buffer.from(event.bytes);
   res.write(JSON.stringify({type:'video_meta',meta:event.meta})+'\n');
   for(let i=0;i<bytes.length;i+=192000)res.write(JSON.stringify({type:'video_chunk',data:bytes.subarray(i,i+192000).toString('base64')})+'\n');
   res.write(JSON.stringify({type:'video_end'})+'\n');
  }else if(event.type==='frame'){
   const [prefix,base64]=event.data.split(',');
   res.write(JSON.stringify({type:'frame_meta',prefix,hash:event.hash})+'\n');
   for(let i=0;i<base64.length;i+=256000)res.write(JSON.stringify({type:'frame_chunk',data:base64.slice(i,i+256000)})+'\n');
   res.write(JSON.stringify({type:'frame_end'})+'\n');
  }else res.write(JSON.stringify(event)+'\n');
 };
 try{
  await send({type:'started',runId:body.runId});
  await produceScene({reference:new Uint8Array(Buffer.from(body.reference.split(',')[1],'base64')),product:body.product,facts:body.facts,authorized:true},{emit:send});
 }catch{await send({type:'error',stage:'input',message:'No se pudo iniciar. Verifica la imagen y revisa AI Gateway antes de repetir.'});}
 finally{active.delete(body.runId);res.end();}
}

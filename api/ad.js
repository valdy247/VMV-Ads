import {planAd,produceAdShot,adSdkReady,AD_PRICE,validateAdPlan} from '../studio/full-ad.mjs';
import {validateInput} from '../studio/live-production.mjs';
const active=new Set();
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 const host=process.env.VERCEL_URL;
 const enabled=process.env.VERCEL_ENV==='preview'&&typeof host==='string'&&host.endsWith('.vercel.app');
 if(req.method==='GET')return res.status(enabled?200:403).json({enabled,sdkReady:adSdkReady(),cost:AD_PRICE,seconds:15,shots:3,mode:'default',liveAdVerified:false});
 if(!enabled||req.method!=='POST'||req.headers.origin!=='https://'+host||req.headers['sec-fetch-site']!=='same-origin')return res.status(403).json({error:'Solo disponible en la vista privada del taller.'});
 const b=req.body;
 if(!b||typeof b.reference!=='string'||b.reference.length>2_670_000||!/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(b.reference)||b.authorized!==true||typeof b.runId!=='string'||!/^[0-9a-f-]{36}$/.test(b.runId)||!['plan','shot'].includes(b.action))return res.status(400).json({error:'Solicitud inválida'});
 const input={reference:new Uint8Array(Buffer.from(b.reference.split(',')[1],'base64')),product:b.product,facts:b.facts,authorized:true};
 try{validateInput(input);if(b.action==='shot'){validateAdPlan(b.plan);if(!Number.isInteger(b.index)||b.index<0||b.index>2)throw Error();}}catch{return res.status(400).json({error:'Datos de producción inválidos'});}
 if(active.has(b.runId)||active.size>=1)return res.status(409).json({error:'Hay una solicitud en curso. No repitas automáticamente.'});
 active.add(b.runId);
 try{
  if(b.action==='plan'){const result=await planAd(input);return res.status(200).json(result);}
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
  await produceAdShot(input,b.plan,b.index,{emit:send});res.end();
 }catch(e){if(!res.headersSent)res.status(502).json({error:'Falló la planificación o locución. Consulta el consumo antes de repetir.'});else res.end(JSON.stringify({type:'error',message:'Solicitud interrumpida; revisa el consumo antes de repetir.'})+'\n');}
 finally{active.delete(b.runId);}
}

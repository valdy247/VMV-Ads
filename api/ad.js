import {planAd,produceAdShot,adSdkReady,AD_PRICE,validateAdPlan,reviewAdMotion} from '../studio/full-ad.mjs';
import {validateInput} from '../studio/live-production.mjs';
const active=new Set();
function readOptionalImage(value){if(value==null)return null;if(typeof value!=='string'||value.length>1_900_000||!/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(value))throw Error('Imagen recuperada inválida');const mediaType=value.startsWith('data:image/jpeg')?'image/jpeg':'image/png';const uint8Array=new Uint8Array(Buffer.from(value.split(',')[1],'base64'));validateInput({reference:uint8Array,product:'Referencia recuperada',facts:'',authorized:true});return {uint8Array,mediaType};}
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 const host=process.env.VERCEL_URL;
 const enabled=process.env.VERCEL_ENV==='preview'&&typeof host==='string'&&host.endsWith('.vercel.app');
 if(req.method==='GET')return res.status(enabled?200:403).json({enabled,sdkReady:adSdkReady(),cost:AD_PRICE,seconds:15,shots:3,mode:'default',liveAdVerified:false});
 if(!enabled||req.method!=='POST'||req.headers.origin!=='https://'+host||req.headers['sec-fetch-site']!=='same-origin')return res.status(403).json({error:'Solo disponible en la vista privada del taller.'});
 const b=req.body;
 if(!b||typeof b.reference!=='string'||b.reference.length>2_670_000||!/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(b.reference)||b.authorized!==true||typeof b.runId!=='string'||!/^[0-9a-f-]{36}$/.test(b.runId)||!['plan','shot','motionReview'].includes(b.action))return res.status(400).json({error:'Solicitud inválida'});
 const input={reference:new Uint8Array(Buffer.from(b.reference.split(',')[1],'base64')),product:b.product,facts:b.facts,authorized:true};
 let recoveredFirst=null,preparedFrame=null,motionFrames=null;try{validateInput(input);if(b.reference.length+(b.recoveredFirst?.length??0)+(b.preparedFrame?.length??0)>3_800_000)throw Error('Solicitud demasiado grande');recoveredFirst=readOptionalImage(b.recoveredFirst);preparedFrame=readOptionalImage(b.preparedFrame);if(b.action==='motionReview'){if(!Array.isArray(b.motionFrames)||b.motionFrames.length!==4||b.reference.length+b.motionFrames.reduce((n,x)=>n+(typeof x==='string'?x.length:4000000),0)>3_800_000)throw Error('Muestras inválidas');motionFrames=b.motionFrames.map(readOptionalImage);if(motionFrames.some(x=>!x||x.mediaType!=='image/jpeg'||x.uint8Array.length>300000))throw Error('Muestras inválidas');}if(b.action!=='plan'){validateAdPlan(b.plan);if(!Number.isInteger(b.index)||b.index<0||b.index>2)throw Error();}}catch{return res.status(400).json({error:'Datos de producción inválidos'});}
 if(active.has(b.runId)||active.size>=1)return res.status(409).json({error:'Hay una solicitud en curso. No repitas automáticamente.'});
 active.add(b.runId);
 try{
  if(b.action==='plan'){const result=await planAd(input,{recoveredFirst});return res.status(200).json(result);}
  if(b.action==='motionReview'){const result=await reviewAdMotion(input,b.plan,b.index,motionFrames);return res.status(200).json(result);}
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
  await produceAdShot(input,b.plan,b.index,{emit:send,preparedFrame,repairFeedback:b.repairFeedback??null,prepareOnly:b.prepareOnly===true});res.end();
 }catch(e){if(!res.headersSent)res.status(502).json({error:'Falló la planificación o locución. Consulta el consumo antes de repetir.'});else res.end(JSON.stringify({type:'error',message:'Solicitud interrumpida; revisa el consumo antes de repetir.'})+'\n');}
 finally{active.delete(b.runId);}
}

import {mkdir,open,readFile,writeFile,rename,unlink} from 'node:fs/promises';
import {join} from 'node:path';
import {stableId} from './contracts.mjs';

const FINAL=new Set(['SUCCEEDED','FAILED','CANCELLED','RECONCILIATION_REQUIRED']);
const ID=/^[a-f0-9]{24}$/;
const MAX_RECORD=128*1024;
const assert=(ok,message)=>{if(!ok)throw Error(message)};
function serialize(value){const s=JSON.stringify(value);assert(typeof s==='string'&&Buffer.byteLength(s)<=MAX_RECORD,'Registro inválido o demasiado grande');return s;}
async function withLock(dir,id,fn){
 assert(ID.test(id),'Identificador inválido');
 await mkdir(dir,{recursive:true,mode:0o700});const file=join(dir,id+'.json'),lock=file+'.lock';
 const handle=await open(lock,'wx',0o600);
 try{
  let record=null;try{const raw=await readFile(file,'utf8');assert(Buffer.byteLength(raw)<=MAX_RECORD,'Registro demasiado grande');record=JSON.parse(raw);}catch(e){if(e.code!=='ENOENT')throw e;}
  const save=async value=>{const tmp=file+'.tmp';await writeFile(tmp,serialize(value),{mode:0o600});await rename(tmp,file);};
  return await fn(record,save);
 }finally{await handle.close();await unlink(lock);}
}
export function createSceneId({campaignId,creatorId,shotId,prepared}){
 for(const x of [campaignId,creatorId,shotId])assert(typeof x==='string'&&x.trim().length>0&&x.length<=120,'Ámbito de trabajo inválido');
 assert(prepared?.status==='requires_spend_authorization'&&ID.test(prepared.id),'Preparación inválida');
 return stableId({version:'scene-async-v1',campaignId,creatorId,shotId,preparedId:prepared.id});
}
// This contract is exercised with a simulated transport only. A remote implementation
// requires explicit spend authorization, quote verification and secret-safe storage.
// Never retry a start with ambiguous outcome. Never log an opaque provider operation.
export async function startSimulatedScene({dir,scope,prepared,transport}){
 assert(transport?.kind==='offline_simulation','Solo transporte simulado autorizado');
 const id=createSceneId({...scope,prepared});
 return withLock(dir,id,async(record,save)=>{
  if(record){if(record.status==='SUBMITTING'){record.status='RECONCILIATION_REQUIRED';record.reason='Inicio anterior sin respuesta persistida';await save(record);}return record;}
  const base={id,kind:'offline_simulation',preparedId:prepared.id,status:'SUBMITTING',operation:null,attempts:1,billedMicros:0,maximumVideoMicros:prepared.price.maximumVideoMicros};
  await save(base);
  let operation;
  try{const result=await transport.start(prepared.request,{idempotencyKey:id});assert(result?.operation&&typeof result.operation==='object','Operación ausente');serialize(result.operation);operation=result.operation;}
  catch{const unknown={...base,status:'RECONCILIATION_REQUIRED',reason:'Resultado de inicio desconocido; no reenviar'};await save(unknown);return unknown;}
  const next={...base,status:'QUEUED',operation};await save(next);return next;
 });
}
export async function pollSimulatedScene({dir,id,transport}){
 assert(transport?.kind==='offline_simulation','Solo transporte simulado autorizado');
 return withLock(dir,id,async(record,save)=>{
  assert(record?.kind==='offline_simulation','Trabajo simulado no encontrado');
  if(FINAL.has(record.status))return record;
  if(record.status==='SUBMITTING'){const unknown={...record,status:'RECONCILIATION_REQUIRED',reason:'Inicio anterior sin respuesta persistida'};await save(unknown);return unknown;}
  let result;try{result=await transport.status(record.operation);}catch{return {...record,pollWarning:'Consulta fallida; se conserva la operación para reanudar'};}
  const states={queued:'QUEUED',running:'RUNNING',completed:'SUCCEEDED',failed:'FAILED',cancelled:'CANCELLED'};
  assert(Object.hasOwn(states,result?.status),'Estado de proveedor no reconocido');
  const status=states[result.status];
  if(record.status==='RUNNING'&&status==='QUEUED')return {...record,pollWarning:'Estado anterior al ya registrado; se conserva RUNNING'};
  let next={...record,status};
  if(status==='SUCCEEDED'){
   assert(typeof result.artifactId==='string'&&/^[a-zA-Z0-9_-]{1,120}$/.test(result.artifactId),'Éxito sin identificador de artefacto simulado');
   next={...next,artifactId:result.artifactId,commercialApproved:false,reason:'Simulación, no archivo de video generado'};
  }
  await save(next);return next;
 });
}

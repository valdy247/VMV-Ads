import {createHash} from 'node:crypto';
import {validatePlan,validateScript,stableId,VERSION} from './contracts.mjs';
import {Brief,Reference,Storyboard} from './schemas.mjs';

export const SEEDANCE=Object.freeze({model:'bytedance/seedance-v1.0-pro-fast',version:'2026-12-09',nativeFps:24,audio:false,minSeconds:2,maxSeconds:12,maxReferences:1,priceMicros:{'480p':9700,'720p':20600,'1080p':49000},resolution:{'480p':'854x480','720p':'1280x720','1080p':'1920x1080'},sources:['https://vercel.com/ai-gateway/models/bytedance/seedance-v1.0-pro-fast','https://vercel.com/changelog/ai-gateway-now-supports-asynchronous-video-generation'],liveTested:false});
const tiers=['default','flex'];
const nonempty=v=>typeof v==='string'&&v.trim().length>0;
const require=(condition,message)=>{if(!condition)throw Error(message)};
const hashPattern=/^[a-f0-9]{64}$/;
const safeInt=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
function httpsAsset(url,hosts){
  const u=new URL(url);
  require(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&!u.hash&&hosts.includes(u.hostname),'Referencia HTTPS fuera de hosts autorizados');
  // Metadata-only preparation; actual fetch must verify DNS, redirects, size and checksum.
  return u.href;
}
export function quoteClip({seconds,resolution='720p',tier='flex',retries=0}){
  require(safeInt(seconds,2,12),'Seedance admite clips enteros de 2 a 12 segundos');
  require(Object.hasOwn(SEEDANCE.priceMicros,resolution)&&tiers.includes(tier),'Resolución o modalidad desconocida');
  require(safeInt(retries,0,2),'Máximo dos reintentos planificados');
  const normalMicros=seconds*SEEDANCE.priceMicros[resolution];
  const expectedMicros=tier==='flex'?normalMicros/2:normalMicros;
  return {seconds,resolution,tier,normalMicros,expectedMicros,maximumVideoMicros:normalMicros*(retries+1),plannedAttempts:retries+1,billedMicros:null,note:'Tarifa de catálogo, descuento Flex anunciado, reserva conservadora sin descuento; no incluye impuestos, voz, almacenamiento ni render.'};
}
export function validateImageReference(ref,allowedHosts){
  require(Array.isArray(allowedHosts)&&allowedHosts.length>0,'Falta lista de hosts de almacenamiento autorizados');
  require(ref&&nonempty(ref.id)&&nonempty(ref.rights)&&ref.authorized===true&&hashPattern.test(ref.sha256),'Referencia sin identidad, autorización, derechos o hash');
  require(['image/png','image/jpeg','image/webp','image/bmp','image/tiff','image/gif'].includes(ref.mediaType),'Tipo de imagen no admitido');
  require(safeInt(ref.width,300,6000)&&safeInt(ref.height,300,6000)&&ref.width/ref.height>=.4&&ref.width/ref.height<=2.5,'Dimensiones de referencia no admitidas');
  require(safeInt(ref.bytes,1,30000000),'Tamaño de referencia no admitido');
  return {...ref,url:httpsAsset(ref.url,allowedHosts)};
}
export function prepareSeedance({shot,reference,allowedHosts,resolution='720p',tier='flex',retries=0}){
  const r=validateImageReference(reference,allowedHosts);
  require(shot.referenceId===r.id,'La escena apunta a otra referencia');
  require(nonempty(shot.prompt)&&shot.prompt.length<=4000,'Prompt vacío o excesivo para nuestro límite interno');
  const price=quoteClip({seconds:shot.seconds,resolution,tier,retries});
  const request={model:SEEDANCE.model,prompt:shot.prompt,frameImages:[{image:r.url,frameType:'first_frame'}],duration:shot.seconds,resolution:SEEDANCE.resolution[resolution],aspectRatio:'9:16',providerOptions:{bytedance:{serviceTier:tier,returnLastFrame:true}}};
  return {id:stableId({request,referenceHash:r.sha256}),request,price,referenceId:r.id,referenceHash:r.sha256,status:'requires_spend_authorization',liveTested:false};
}
export function prepareContinuation({previous,shot,reference,allowedHosts,...options}){
  require(previous?.status==='human_identity_approved'&&previous.lastFrame?.authorized===true,'El último fotograma debe aprobarse visualmente antes de encadenar');
  require(previous.originalReferenceHash===reference.sha256&&previous.originalReferenceId===reference.id,'No coincide la identidad original');
  require(previous.lastFrame.id!==reference.id,'El fotograma debe conservar su propia identidad y hash');
  require(shot.referenceId===reference.id,'Escena incompatible con el producto original');
  const last=validateImageReference(previous.lastFrame,allowedHosts);
  const result=prepareSeedance({shot:{...shot,referenceId:last.id},reference:last,allowedHosts,...options});
  return {...result,originalReferenceId:reference.id,originalReferenceHash:reference.sha256,previousShotId:previous.shotId,continuity:'approved_last_frame'};
}
export function buildProductionPackage({brief,identity,reference,plan,script,storyboard,allowedHosts,settings,maximumUsd}){
  Brief.parse(brief);Reference.parse(identity);Storyboard.parse(storyboard);
  require(identity.id===reference.id,'Identidad y referencia no coinciden');
  require(validatePlan(plan).length===0,'Plan inválido');
  const errors=validateScript(script,brief);require(!errors.length,errors.join('; '));
  require(storyboard.shots.length===script.scenes.length,'Cantidad de planos distinta al guion');
  require(new Set(storyboard.shots.map(s=>s.id)).size===storyboard.shots.length,'Planos duplicados');
  require(Number.isFinite(maximumUsd)&&maximumUsd>=0&&maximumUsd<=10000,'Presupuesto inválido');
  const shots=storyboard.shots.map((s,i)=>{
    const scene=script.scenes[i];
    require(s.seconds===scene.seconds&&s.referenceId===identity.id,'Duración o identidad del plano inconsistente');
    const prompt=['Video vertical, acción física continua, no presentación de fotos.', 'Producto protagonista: '+brief.product+'. Identidad: '+identity.geometry+'. Colores: '+identity.colors.join(', ')+'.','Rasgos obligatorios: '+identity.mandatory.join('; ')+'.','Acción: '+s.action+'. Escena: '+scene.visual+'. Cámara: '+s.camera+'. Luz: '+s.lighting+'.','Continuidad inicial: '+s.continuityIn+'. Final: '+s.continuityOut+'.','Evitar: '+[...identity.forbidden,...s.negatives].join('; ')+'. No cambiar el producto ni añadir afirmaciones comerciales.'].join(' ');
    const prepared=prepareSeedance({shot:{...s,prompt},reference,allowedHosts,...settings});
    return {id:s.id,seconds:s.seconds,action:s.action,purpose:s.purpose,continuity:{in:s.continuityIn,out:s.continuityOut},audio:s.audio,prompt,prepared};
  });
  const expectedMicros=shots.reduce((n,s)=>n+s.prepared.price.expectedMicros,0),maximumVideoMicros=shots.reduce((n,s)=>n+s.prepared.price.maximumVideoMicros,0);
  require(maximumVideoMicros<=Math.floor(maximumUsd*1e6),'El presupuesto máximo no cubre la reserva conservadora de video');
  const id=stableId({brief,identity,referenceHash:reference.sha256,plan,script,storyboard,settings});
  return {id,version:VERSION,kind:'production_plan_not_generated',status:'human_review_required',briefId:brief.id,referenceHash:reference.sha256,selectedConcept:plan.selected,narration:script.narration,cta:script.cta,disclosure:script.disclosure,duration:brief.seconds,shots,cost:{expectedMicros,maximumVideoMicros,maximumBudgetMicros:Math.floor(maximumUsd*1e6),billedMicros:null,allInVerified:false},timeline:{width:1080,height:1920,fps:30,scenes:shots.map(s=>({id:s.id,seconds:s.seconds,asset:null,status:'awaiting_generation'}))},review:{commercialApproved:false,reason:'No hay clips reales ni revisión humana; la validación estructural no demuestra verdad semántica.'}};
}
// Plan-only inventory; never creates jobs, charges or promises downloads.
export function planInventory({expectedDownloads,ready,queued,reserved,maximumInventory,maximumBudgetMicros,perVideoReserveMicros}){
  require([expectedDownloads,ready,queued,reserved,maximumInventory,maximumBudgetMicros,perVideoReserveMicros].every(n=>safeInt(n,0,1e9))&&perVideoReserveMicros>0,'Inventario o presupuesto inválido');
  require(reserved<=ready,'Reservas superiores al inventario listo');
  const available=ready-reserved,needed=Math.max(0,Math.min(expectedDownloads,maximumInventory)-available-queued);
  const count=Math.min(needed,Math.max(0,maximumInventory-ready-queued),Math.floor(maximumBudgetMicros/perVideoReserveMicros));
  return {available,queued,reserved,plannedNew:count,maximumReservedMicros:count*perVideoReserveMicros,unmetDemand:Math.max(0,needed-count),status:'plan_only_no_jobs'};
}
// Submit deliberately disabled. Persist only safe opaque operation data in a future server-only adapter.
export class SeedanceAdapter {
  capabilities=SEEDANCE;
  prepare(input){return prepareSeedance(input);}
  async submit(){throw Error('Generación real desactivada; requiere autorización, presupuesto integral y almacenamiento seguro');}
}

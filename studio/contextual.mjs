import {stableId} from './contracts.mjs';
import {validateImageReference,prepareSeedance,quoteClip} from './seedance.mjs';

export const CREATIVE_DIRECTION_ES = [
 'Antes de redactar, identifica motivaciones plausibles de compra y distingue hipótesis de hechos verificados.',
 'Explora tres mecanismos realmente distintos: no uses una fórmula ni una categoría de personas universal.',
 'Define qué obtiene el espectador al quedarse, por qué desearía el producto y cómo el producto hace posible el desenlace.',
 'Haz que el inicio tenga significado visual incluso sin voz. Evita objetos arbitrarios, espectáculo irrelevante o repetir características sin propósito.',
 'El producto debe aparecer reconocible en un contexto de uso significativo. No inventes prestaciones, medidas, efectos, testimonios ni resultados.',
 'Escoge acciones físicamente viables y una duración justificada por el relato, no por rellenar segundos.',
 'El fotograma de inicio se compone antes del video. Separa su descripción estática de la acción que ocurrirá después.',
 'Mantén una única identidad de producto y continuidad coherente de personas, entorno, iluminación y accesorios.',
 'No prometas ventas ni viralidad. Un concepto requiere revisión humana y evidencia audiovisual antes de aprobarse.'
].join(' ');

const required=(ok,msg)=>{if(!ok)throw Error(msg)};
const text=v=>typeof v==='string'&&v.trim().length>0&&v.length<=3000;
const match=(a,b)=>a?.id===b?.id&&a?.sha256===b?.sha256;
const fields=(obj,keys)=>keys.every(k=>text(obj?.[k]));

export function prepareContextualFrame({identity,reference,shot,concept,allowedHosts,sceneIndex=0}){
 const original=validateImageReference(reference,allowedHosts);
 required(identity?.id===original.id&&text(identity.geometry)&&Array.isArray(identity.mandatory)&&identity.mandatory.length>0&&identity.mandatory.every(text)&&Array.isArray(identity.forbidden)&&identity.forbidden.every(text),'Identidad del producto incompleta');
 required(fields(concept,['buyerMotivation','viewerPayoff','commercialConnection','mechanism']),'Falta motivación, recompensa, mecanismo o conexión comercial');
 required(fields(shot,['id','setting','initialComposition','productRole','action','camera','lighting','continuityIn','continuityOut']),'Falta contexto o acción del plano');
 required(shot.referenceId===identity.id,'El plano no corresponde al producto');
 required(Number.isSafeInteger(sceneIndex)&&sceneIndex>=0,'Índice de escena inválido');
 required(!/^(fondo blanco|white background|catálogo|catalogo|estudio blanco)[.!]?$/i.test(shot.setting.trim()),'La escena comercial requiere un contexto intencional, no el fondo de catálogo');
 const framePrompt=[
 'Crear una única imagen fotorealista vertical 9:16 que sea el PRIMER fotograma de una escena publicitaria, no una fotografía de catálogo.',
 'Usar la fotografía original adjunta como referencia estricta del producto, no como composición del entorno.',
 'Producto: '+identity.geometry+'. Rasgos obligatorios: '+identity.mandatory.join('; ')+'.',
 'Contexto: '+shot.setting+'. Composición en el instante inicial: '+shot.initialComposition+'.',
 'Papel del producto en la escena: '+shot.productRole+'. Cámara: '+shot.camera+'. Iluminación: '+shot.lighting+'.',
 'Continuidad de entrada: '+shot.continuityIn+'.',
 'Preparar las posiciones iniciales para la acción posterior, no mostrar ya el desenlace.',
 'No cambiar identidad, proporciones, color, geometría ni elementos de marca. Evitar: '+identity.forbidden.join('; ')+'. Sin texto ni logos nuevos. No representar prestaciones no verificadas.'
 ].join(' ');
 const motionPrompt=[
 'Animar el fotograma inicial contextualizado adjunto. Conservar exactamente la identidad del producto y el entorno; no transformar el producto.',
 'Acción física continua: '+shot.action+'. Cámara: '+shot.camera+'.',
 'Continuidad de entrada: '+shot.continuityIn+'. Estado final: '+shot.continuityOut+'.',
 'Mantener consistencia temporal de forma, color, textura, personas y accesorios. No duplicar objetos, no añadir texto ni logos. Movimiento natural, sin cortes internos arbitrarios.'
 ].join(' ');
 const price=quoteClip({seconds:shot.seconds,resolution:'720p',tier:'flex',retries:0});
 const id=stableId({version:'context-v1',identity,originalHash:original.sha256,shot,concept,sceneIndex});
 return {id,version:'context-v1',status:'awaiting_contextual_frame',shotId:shot.id,sceneIndex,identityId:identity.id,originalHash:original.sha256,seconds:shot.seconds,concept,framePrompt,motionPrompt,price,commercialApproved:false,paidCalls:0};
}

// Human review attests to actual inspected image; metadata alone is NOT visual verification.
export function prepareReviewedContextVideo({plan,reference,frame,review,allowedHosts,resolution='720p',tier='flex',retries=0}){
 required(plan?.version==='context-v1'&&plan.status==='awaiting_contextual_frame'&&text(plan.motionPrompt),'Plan contextual inválido');
 const original=validateImageReference(reference,allowedHosts);
 const contextual=validateImageReference(frame,allowedHosts);
 required(plan.identityId===original.id&&plan.originalHash===original.sha256,'Referencia original diferente del plan');
 required(contextual.id!==original.id&&contextual.sha256!==original.sha256,'No enviar la fotografía de catálogo como fotograma inicial');
 required(contextual.width<contextual.height&&Math.abs(contextual.width/contextual.height-9/16)<0.02,'El fotograma contextual debe ser vertical 9:16');
 required(frame.kind==='contextual_start_frame'&&frame.planId===plan.id&&frame.originalHash===original.sha256,'Fotograma sin trazabilidad a este plano y producto');
 required(review?.planId===plan.id&&review.frameHash===frame.sha256&&review.originalHash===original.sha256&&text(review.reviewer)&&text(review.evidence),'Falta evidencia de revisión del fotograma exacto');
 required(['identity','context','composition','continuity','claims','rights'].every(k=>review[k]===true),'Fotograma rechazado o revisión incompleta');
 const prepared=prepareSeedance({shot:{referenceId:contextual.id,seconds:plan.seconds,prompt:plan.motionPrompt},reference:contextual,allowedHosts,resolution,tier,retries});
 return {...prepared,contextPlanId:plan.id,originalReferenceId:original.id,originalReferenceHash:original.sha256,frameReview:{reviewer:review.reviewer,evidence:review.evidence},commercialApproved:false};
}
export function reviewGeneratedClip({plan,frame,clip,review}){
 required(plan?.version==='context-v1'&&frame?.planId===plan.id,'Plano y fotograma incompatibles');
 required(/^[a-f0-9]{64}$/.test(clip?.sha256??'')&&text(clip.id)&&clip.planId===plan.id&&clip.startFrameHash===frame.sha256,'Clip sin trazabilidad');
 required(review?.clipHash===clip.sha256&&text(review.reviewer)&&text(review.evidence),'Falta revisión del clip');
 const criteria=['identity','motion','physics','continuity','visualQuality','buyerRelevance','claims','rights'];
 const failed=criteria.filter(k=>review[k]!==true);
 return {status:failed.length?'rejected':'scene_approved_for_edit',failed,clipId:clip.id,clipHash:clip.sha256,planId:plan.id,commercialApproved:false,note:'La aprobación de una escena no aprueba el anuncio montado ni demuestra eficacia comercial.'};
}

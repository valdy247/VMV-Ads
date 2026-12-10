import test from 'node:test';
import assert from 'node:assert/strict';
import {prepareContextualFrame,prepareReviewedContextVideo,reviewGeneratedClip} from '../studio/contextual.mjs';
import {productionFixture} from '../studio/production-fixture.mjs';
function fixture(){
 const f=productionFixture();
 const shot={...f.storyboard.shots[0],setting:'Mesa de trabajo junto a ventana',initialComposition:'Taza visible junto a un cuaderno; mano aún fuera del cuadro',productRole:'Objeto elegido para una pausa breve',action:'La mano entra y toma el asa de la taza',continuityIn:'Taza sobre mesa, cuaderno a su izquierda',continuityOut:'Taza elevada, cuaderno inmóvil'};
 const concept={buyerMotivation:'Hipótesis: ritual cotidiano',viewerPayoff:'Ver una pausa en una jornada ocupada',commercialConnection:'La taza es el objeto de la pausa',mechanism:'Microhistoria'};
 const plan=prepareContextualFrame({...f,shot,concept});
 const frame={...f.reference,id:'context-frame',sha256:'b'.repeat(64),url:'https://fixtures.invalid/frame.png',kind:'contextual_start_frame',planId:plan.id,originalHash:f.reference.sha256};
 const review={planId:plan.id,frameHash:frame.sha256,originalHash:f.reference.sha256,reviewer:'fixture',evidence:'Atestación sintética para verificar contrato, no revisión visual real',identity:true,context:true,composition:true,continuity:true,claims:true,rights:true};
 return {...f,shot,concept,plan,frame,review};
}
test('separa imagen contextual de animación y no genera video',()=>{const f=fixture();assert.equal(f.plan.status,'awaiting_contextual_frame');assert.equal(f.plan.paidCalls,0);assert.match(f.plan.framePrompt,/Mesa de trabajo/);assert.match(f.plan.motionPrompt,/La mano entra/);assert.equal(f.plan.commercialApproved,false);});
test('rechaza contexto de catálogo y motivación ausente',()=>{const f=fixture();assert.throws(()=>prepareContextualFrame({...f,shot:{...f.shot,setting:'fondo blanco'}}));assert.throws(()=>prepareContextualFrame({...f,concept:{...f.concept,buyerMotivation:''}}));});
test('usa solo el fotograma contextual revisado como inicio',()=>{const f=fixture();const result=prepareReviewedContextVideo(f);assert.equal(result.request.frameImages[0].image,f.frame.url);assert.equal(result.originalReferenceHash,f.reference.sha256);assert.equal(result.request.aspectRatio,'9:16');assert.equal(result.status,'requires_spend_authorization');});
test('bloquea original, fotograma alterado y aprobación incompleta',()=>{const f=fixture();assert.throws(()=>prepareReviewedContextVideo({...f,frame:f.reference}));assert.throws(()=>prepareReviewedContextVideo({...f,frame:{...f.frame,sha256:'c'.repeat(64)}}));assert.throws(()=>prepareReviewedContextVideo({...f,review:{...f.review,identity:false}}));assert.throws(()=>prepareReviewedContextVideo({...f,frame:{...f.frame,width:1280,height:720}}));});
test('duplicación o pérdida de identidad bloquean la escena aunque sea atractiva',()=>{const f=fixture(),clip={id:'clip',sha256:'d'.repeat(64),planId:f.plan.id,startFrameHash:f.frame.sha256};const review={clipHash:clip.sha256,reviewer:'fixture',evidence:'Simulación del contrato',identity:true,motion:true,physics:false,continuity:true,visualQuality:true,buyerRelevance:true,claims:true,rights:true};const rejected=reviewGeneratedClip({...f,clip,review});assert.deepEqual(rejected.failed,['physics']);assert.equal(rejected.status,'rejected');const approved=reviewGeneratedClip({...f,clip,review:{...review,physics:true}});assert.equal(approved.status,'scene_approved_for_edit');assert.equal(approved.commercialApproved,false);});

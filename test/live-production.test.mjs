import test from 'node:test';
import assert from 'node:assert/strict';
import {produceScene,sdkReady,validateInput,PRICE} from '../studio/live-production.mjs';
const ref=Uint8Array.from({length:150},(_,i)=>[255,216,255][i]??5);
const input={reference:ref,product:'Taza',facts:'Cerámica',authorized:true};
const plan={title:'Pausa',motivation:'Ritual',hook:'Mano abre un cuaderno',payoff:'Momento de pausa',concepts:['a','b','c'],selectionReason:'Relevancia',identity:'Taza azul',framePrompt:'Escena de escritorio',motionPrompt:'La mano levanta la taza',cta:'Conoce el producto'};
const review={identity:true,context:true,composition:true,claims:true,reason:'Fixture de prueba'};
function transport(gate=true){const calls=[];return {calls,text:async o=>{calls.push(['text',o]);return {output:calls.length===1?plan:{...review,identity:gate}}},image:async o=>{calls.push(['image',o]);return {image:{uint8Array:ref,mediaType:'image/jpeg'}}},video:async o=>{calls.push(['video',o]);const v=new Uint8Array(1200);v.set([102,116,121,112],4);return {video:{uint8Array:v}}}}}
test('SDK contiene exportaciones de producción',()=>assert.ok(sdkReady()));
test('bloquea solicitudes sin autorización e imágenes inválidas',()=>{assert.throws(()=>validateInput({...input,authorized:false}));assert.throws(()=>validateInput({...input,reference:new Uint8Array(150)}));});
test('una ruta conecta estrategia, imagen, revisión y video con un único intento',async()=>{const t=transport(),events=[];const r=await produceScene(input,{transport:t,emit:e=>events.push(e)});assert.equal(r.status,'clip_ready_for_human_review');assert.equal(r.commercialApproved,false);assert.deepEqual(t.calls.map(x=>x[0]),['text','image','text','video']);assert.equal(t.calls[1][1].n,1);assert.equal(t.calls[3][1].duration,5);assert.equal(t.calls[3][1].maxRetries,0);assert.equal(events.at(-1).type,'video');});
test('identidad rechazada evita cargos de video',async()=>{const t=transport(false);const r=await produceScene(input,{transport:t});assert.equal(r.status,'frame_rejected');assert.equal(t.calls.length,3);});
test('fallo de proveedor no reenvía',async()=>{const t=transport();let n=0;t.image=async()=>{n++;throw Error('fixture')};const r=await produceScene(input,{transport:t});assert.equal(r.status,'failed');assert.equal(n,1);assert.equal(r.stage,'image');});

test('reutilizar fotograma guardado no genera otra imagen y exige revisión',async()=>{
 const t=transport();let reviews=0;t.text=async o=>{reviews++;assert.equal(o.messages[0].content[1].type,'file');assert.equal(o.messages[0].content[2].type,'file');assert.equal(o.maxOutputTokens,2400);return {output:review};};
 t.image=async()=>{throw Error('Imagen no debe generarse otra vez');};
 const r=await produceScene(input,{transport:t,plannedScene:plan,preparedFrame:{uint8Array:ref,mediaType:'image/jpeg'}});
 assert.equal(r.status,'clip_ready_for_human_review');assert.equal(reviews,1);assert.equal(r.calls.some(c=>c.stage==='image'),false);
});
test('fallo de revisión conserva el fotograma, informa etapa y no cobra video',async()=>{
 const t=transport();t.text=async()=>{const e=Error('fixture');e.name='AI_NoObjectGeneratedError';e.finishReason='length';throw e;};const events=[];
 const r=await produceScene(input,{transport:t,plannedScene:plan,preparedFrame:{uint8Array:ref,mediaType:'image/jpeg'},emit:e=>events.push(e)});
 assert.equal(r.status,'failed');assert.equal(r.stage,'review');assert.equal(r.diagnostic.finishReason,'length');assert.ok(events.some(e=>e.type==='frame'));assert.equal(t.calls.length,0);
});

test('revisión negativa comunica los criterios y el motivo, sin generar video',async()=>{
 const t=transport(false);const events=[];const r=await produceScene(input,{transport:t,emit:e=>events.push(e)});
 assert.equal(r.status,'frame_rejected');assert.deepEqual(r.failed,['identity']);const e=events.find(x=>x.type==='rejected');assert.equal(e.review.reason,review.reason);assert.deepEqual(e.failed,['identity']);assert.equal(t.calls.filter(c=>c[0]==='video').length,0);
});
test('preparación aprobada permite comprobar la imagen sin consumir video',async()=>{
 const t=transport();const events=[];const r=await produceScene(input,{transport:t,prepareOnly:true,emit:e=>events.push(e)});
 assert.equal(r.status,'frame_approved');assert.equal(events.at(-1).type,'frame_approved');assert.equal(t.calls.filter(c=>c[0]==='video').length,0);
});
test('reparación explícita vuelve a editar la referencia original y audita el resultado',async()=>{
 const t=transport();const r=await produceScene(input,{transport:t,repairFeedback:'Mantener el número de ventiladores',prepareOnly:true});
 assert.equal(r.status,'frame_approved');const call=t.calls.find(c=>c[0]==='image')[1];assert.equal(call.prompt.images[0],ref);assert.match(call.prompt.text,/Mantener el número de ventiladores/);assert.equal(t.calls.filter(c=>c[0]==='image').length,1);
});

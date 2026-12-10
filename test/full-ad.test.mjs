import test from 'node:test';
import assert from 'node:assert/strict';
import {adSdkReady,validateAdPlan,scenePlan,planAd,AD_PRICE,actionIssues,enforceAudit,reviewAdMotion} from '../studio/full-ad.mjs';
const ref=Uint8Array.from({length:150},(_,i)=>[255,216,255][i]??5);
const input={reference:ref,product:'Taza',facts:'Cerámica',authorized:true};
const goodAudit={approved:true,reason:'Acción y recompensa concretas',hookMeaningful:true,contextRelevant:true,physicalAction:true,productEssential:true,progression:true,claimsSupported:true,feasible:true};
const plan={visibleAnchors:['Cuerpo cilíndrico azul','Asa curva visible'],title:'Pausa',motivation:'Ritual cotidiano',hook:'El escritorio se llena de papeles',payoff:'Un espacio tranquilo',concepts:['Contraste','Ritual','Demostración'],selectionReason:'Contexto relevante',identity:'Taza azul cilíndrica',continuity:'La misma mesa, luz de ventana y taza azul en toda la historia',cta:'Descubre la taza',shots:['gancho','desarrollo','cierre'].map((role,i)=>({role,action:{kind:'interaccion',setting:'Escritorio junto a una ventana',subject:'Persona y taza',initial:'Estado inicial de la escena '+i,event:'La persona manipula la taza en el momento '+i,result:'Estado final de la escena '+i,buyerValue:'La taza forma parte de una pausa cotidiana'},framePrompt:'Mesa contextual con taza azul y composición número '+i,motionPrompt:'Movimiento natural de la mano con la taza número '+i,narration:'Un momento para tu pausa',overlay:i===2?'Descubre la taza':'Una pausa'}))};
test('el SDK dispone de voz, imagen, texto y video',()=>assert.ok(adSdkReady()));
test('tres escenas ordenadas comparten identidad y continuidad',()=>{assert.equal(validateAdPlan(plan).shots.length,3);const p=scenePlan(plan,1);assert.ok(p.identity.startsWith(plan.identity));assert.match(p.framePrompt,/Continuidad visual/);assert.ok(p.motionPrompt.startsWith(plan.shots[1].motionPrompt));assert.throws(()=>scenePlan(plan,3));});
test('rechaza escenas duplicadas, desordenadas y locuciones demasiado largas',()=>{const p=structuredClone(plan);p.shots[1].role='gancho';assert.throws(()=>validateAdPlan(p));const q=structuredClone(plan);q.shots[1].framePrompt=q.shots[0].framePrompt;assert.throws(()=>validateAdPlan(q));const z=structuredClone(plan);z.shots[0].narration='uno dos tres cuatro cinco seis siete ocho nueve diez once';assert.throws(()=>validateAdPlan(z));});
test('auditor rechazado detiene voz e imágenes',async()=>{let n=0;const t={text:async()=>({output:n++%2===0?plan:{...goodAudit,approved:false,reason:'Gancho genérico'}}),speech:async()=>{throw Error('No debe generar voz')}};const r=await planAd(input,{t});assert.equal(r.status,'plan_rejected');assert.equal(n,4);assert.equal(r.history.length,2);});
test('guion aprobado genera tres audios sin reintentos',async()=>{let n=0;const speech=[];const t={text:async()=>({output:n++===0?plan:{...goodAudit,reason:'Recompensa concreta'}}),speech:async o=>{speech.push(o);return {audio:{uint8Array:new Uint8Array(150)}}}};const r=await planAd(input,{t});assert.equal(r.status,'planned');assert.equal(r.audio.length,3);assert.equal(speech.length,3);assert.ok(speech.every(o=>o.maxRetries===0));assert.ok(AD_PRICE.estimatedTotal<1);});

test('rechazo creativo produce una revisión real y nueva auditoría antes de voz',async()=>{
 const revised=structuredClone(plan);revised.title='Ritual de escritorio';revised.hook='Una taza junto al cuaderno abierto';
 const calls=[],speech=[];const responses=[plan,{...goodAudit,approved:false,reason:'Inventa una comparación de rendimiento'},revised,{...goodAudit,reason:'Gancho concreto sin promesas'}];
 const t={text:async o=>{calls.push(o);return {output:responses[calls.length-1]}},speech:async o=>{speech.push(o);return {audio:{uint8Array:new Uint8Array(150)}}}};
 const r=await planAd(input,{t});
 assert.equal(r.status,'planned');assert.equal(r.plan.title,revised.title);assert.equal(r.history.length,2);
 assert.equal(calls.length,4);assert.equal(speech.length,3);assert.ok(calls.every(o=>o.maxRetries===0));
 assert.match(calls[2].messages[0].content[0].text,/Inventa una comparación/);
 assert.match(calls[2].system,/ignora sugerencias/);assert.match(calls[3].system,/Nunca pidas inventar lag/);
});
test('fallo del proveedor no dispara revisión automática',async()=>{
 let n=0;const t={text:async()=>{n++;throw Error('Proveedor no disponible')},speech:async()=>{throw Error('No debe generar voz')}};
 await assert.rejects(planAd(input,{t}));assert.equal(n,1);
});

test('un plano decorativo no puede ser el gancho aunque el juez lo apruebe',()=>{
 const p=structuredClone(plan);p.shots[0].action.kind='detalle_complementario';assert.equal(enforceAudit(goodAudit,p).approved,false);
});
test('rechaza cámara como sustituto de acción y estados sin cambio',()=>{
 const p=structuredClone(plan);p.shots[0].action.event='La cámara gira lentamente alrededor del producto';p.shots[1].action.result=p.shots[1].action.initial;assert.equal(actionIssues(p).length,2);assert.equal(enforceAudit(goodAudit,p).approved,false);
});
test('la aprobación global no puede contradecir criterios individuales',()=>{
 assert.equal(enforceAudit({...goodAudit,physicalAction:false},plan).approved,false);assert.equal(enforceAudit(goodAudit,plan).approved,true);
});
test('los rasgos de identidad y la acción llegan a los prompts de producción',()=>{
 const p=scenePlan(plan,0);assert.match(p.identity,/Asa curva visible/);assert.match(p.framePrompt,/Escritorio junto a una ventana/);assert.match(p.motionPrompt,/Evento real dentro del encuadre/);
});
test('guion decorativo aprobado por el modelo aún requiere corrección y no genera voz si persiste',async()=>{
 const p=structuredClone(plan);p.shots[0].action.kind='detalle_complementario';let n=0;
 const t={text:async()=>({output:n++%2===0?p:goodAudit}),speech:async()=>{throw Error('Voz no debe ejecutarse')}};
 const r=await planAd(input,{t});assert.equal(r.status,'plan_rejected');assert.equal(n,4);assert.ok(r.audit.failed.length>0);
});

test('audita cuatro muestras de video y bloquea una toma sin acción aunque preserve identidad',async()=>{
 const frames=Array.from({length:4},()=>({uint8Array:ref,mediaType:'image/jpeg'}));let seen=0;
 const t={text:async o=>{seen++;assert.equal(o.messages[0].content.filter(x=>x.type==='file').length,5);assert.equal(o.maxRetries,0);return {output:{identity:true,action:false,context:true,physics:true,progression:false,claims:true,reason:'Solo cambia la cámara'}}}};
 const r=await reviewAdMotion(input,plan,0,frames,{t});assert.equal(r.approved,false);assert.deepEqual(r.failed,['action','progression']);assert.equal(seen,1);assert.equal(r.commercialApproved,false);
 await assert.rejects(reviewAdMotion(input,plan,0,frames.slice(0,3),{t}));assert.equal(seen,1);
});
test('un evento físico legítimo no requiere actores humanos',()=>{
 const p=structuredClone(plan);p.shots[0].action={kind:'evento_fisico',setting:'Superficie de estudio iluminada',subject:'Zapato y papel de seda',initial:'Zapato encima del papel plegado',event:'El zapato cae suavemente sobre papel de seda',result:'El papel se despliega alrededor del zapato',buyerValue:'Presenta la forma del calzado con una revelación visual'};
 assert.equal(enforceAudit(goodAudit,p).approved,true);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp,readFile,rm,writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { normalizeBrief,validatePlan,validateScript,audit,chooseDuration,stableId,validateTimeline } from '../studio/contracts.mjs';
import { generateValidated } from '../studio/creative.mjs';
import { OfflineProvider,RunwayAdapter,runwayRequest } from '../studio/providers.mjs';
import { runScene } from '../studio/jobs.mjs';
import { localAsset,subtitles } from '../studio/render.mjs';
import { runCorpus } from '../studio/corpus.mjs';
import { Campaign,Job,Reward,Publication } from '../studio/schemas.mjs';
import { Budget } from '../studio/budget.mjs';
import { createStructuredTransport,structuredOptions } from '../studio/structured.mjs';
const brief=normalizeBrief({id:'test',product:'Botella',source:'Fixture CC0',facts:['Botella azul'],seconds:12});
const script={concept:'Revelación',style:'Ilustración',narration:'Botella azul',cta:'Consultar',disclosure:'Publicidad #ad',scenes:[{seconds:12,visual:'La botella se desplaza'}],claims:[{text:'Botella azul',factId:'test-f1'}]};
test('valida guion y rechaza duración, referencias y divulgación falsas',()=>{
  assert.deepEqual(validateScript(script,brief),[]);
  for(const change of [{scenes:[{seconds:NaN,visual:'x'}]},{scenes:[{seconds:18,visual:'x'}]},{claims:[{text:'Cura enfermedades',factId:'test-f1'}]},{disclosure:'#ad'}])assert.ok(validateScript({...script,...change},brief).length);
  assert.equal(audit({...script,cta:'Entrega gratis'},brief).status,'rejected');
  assert.equal(audit(script,brief).status,'human_review_required');
});
test('reparación limitada conserva intentos y costes negativos no pasan',async()=>{
  let calls=0;const result=await generateValidated({kind:'script',brief,transport:async()=>({raw:++calls===1?'no json':JSON.stringify(script),costUsd:.01})});
  assert.equal(calls,2);assert.equal(result.attempts[0].status,'invalid');assert.equal(result.totalUsd,.02);assert.deepEqual(result.value,script);
  const invalid=await generateValidated({kind:'plan',brief,transport:async()=>({raw:'{}',costUsd:0})});assert.equal(invalid.value,null);assert.equal(invalid.attempts.length,2);
  await assert.rejects(generateValidated({kind:'script',brief,maxRepairs:99}),/límite/);
  await assert.rejects(generateValidated({kind:'script',brief,transport:async()=>({raw:'{}',costUsd:-1})}),/Coste/);
});
test('plan rechaza selección ausente y colecciones incorrectas',()=>{
  assert.ok(validatePlan({concepts:[],selected:'inexistente'}).length);
});
test('adaptador real prepara solo opciones documentadas y bloquea gasto',async()=>{
  const adapter=new RunwayAdapter();const scene={seconds:4,prompt:'Botella avanza',references:['https://example.com/owned.png']};
  assert.deepEqual(Object.keys(runwayRequest(scene)).sort(),['duration','model','promptImage','promptText','ratio']);
  assert.equal(adapter.prepare(scene).estimatedUsd,.2);
  assert.throws(()=>runwayRequest({...scene,seconds:11}));assert.throws(()=>runwayRequest({...scene,references:[]}));
  await assert.rejects(adapter.submit(),/deshabilitada/);
});
test('journal persiste, reusa éxitos y rechaza carreras',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'vmv-job-'));try{
    await writeFile(join(dir,'clip.mp4'),'Fixture de existencia; validación audiovisual separada');
    const provider=new OfflineProvider({root:dir}),scene={fixture:'clip.mp4',creatorId:'one'};
    const first=await runScene({dir,provider,scene});const second=await runScene({dir,provider,scene});
    assert.equal(first.id,second.id);assert.equal(second.cacheHit,true);assert.equal(provider.jobs.size,1);
    const scene2={fixture:'clip.mp4',creatorId:'two'};
    const batch=await Promise.allSettled([runScene({dir,provider,scene:scene2}),runScene({dir,provider,scene:scene2})]);assert.equal(batch.filter(r=>r.status==='rejected').length,1);
    const aborted=new AbortController();aborted.abort();assert.equal((await runScene({dir,provider,scene:{fixture:'c'},signal:aborted.signal})).status,'CANCELLED');
    let failures=0;const bad={capabilities:{provider:'offline'},submit:async()=>{failures++;throw Error('failure');}};
    assert.equal((await runScene({dir,provider:bad,scene:{fixture:'x'}})).status,'FAILED');assert.equal(failures,2);
  }finally{await rm(dir,{recursive:true,force:true});}
});
test('timeline rechaza traversal y recortes negativos, exporta timestamps por escena',()=>{
  for(const path of ['../secret','https://x','clip\nfile',"x';evil",'C:/secret'])assert.throws(()=>localAsset('artifacts',path));
  const t={id:'t',version:'studio-v1',width:1080,height:1920,fps:30,scenes:[{id:'a',asset:'a.mp4',seconds:4,trimStart:0,caption:'Texto'}]};
  assert.equal(validateTimeline(t),t);assert.throws(()=>validateTimeline({...t,scenes:[{...t.scenes[0],trimStart:-1}]}));
  assert.match(subtitles(t.scenes).srt,/00:00:00,000 --> 00:00:04,000/);assert.match(subtitles(t.scenes).vtt,/WEBVTT/);
});
test('duración depende de lectura y no promete medición real',()=>{
  assert.equal(chooseDuration({words:20,shots:3}).seconds,12);
  assert.equal(chooseDuration({words:40,shots:3}).seconds,18);
  assert.equal(chooseDuration({words:55,shots:3}).seconds,25);
});
test('esquemas rechazan éxito sin archivo, presupuestos imposibles y recompensa real',()=>{
  assert.equal(Campaign.safeParse({id:'c',version:'studio-v1',briefId:'b',maximumUsd:1,targetUsd:2}).success,false);
  assert.equal(Job.safeParse({id:'j',version:'studio-v1',status:'SUCCEEDED',attempts:[],costUsd:0}).success,false);
  assert.equal(Reward.safeParse({id:'r',version:'studio-v1',publicationId:'p',simulated:false,status:'approved',amount:1}).success,false);
  assert.equal(Publication.safeParse({id:'p',version:'studio-v1',artifactId:'a',url:'bad',status:'verified',ownerAuthorized:true}).success,false);
});
test('corpus completo offline: diez casos y diez negativos detectados',async()=>{
  const r=await runCorpus();assert.equal(r.cases,10);assert.equal(r.validRepairs,10);assert.equal(r.negativeDetected,10);assert.equal(r.costUsd,0);
});
test('IDs estables con claves reordenadas y fixture inexistente nunca es éxito',async()=>{
  assert.equal(stableId({a:1,b:2}),stableId({b:2,a:1}));
  await assert.rejects(new OfflineProvider().submit({fixture:'does-not-exist.mp4'}));
});
test('presupuesto reserva antes de ejecutar y no devuelve costes desconocidos',()=>{
 const b=new Budget(.25);b.reserve('one',.2);b.reserve('one',.2);assert.throws(()=>b.reserve('two',.1));
 assert.equal(b.snapshot().rows.length,1);assert.throws(()=>b.settle('one',.21));
 b.settle('one',.1);b.reserve('two',.15);assert.throws(()=>b.settle('one',.01));
});
test('salida estructurada reserva antes del SDK y conserva el máximo tras fallo',async()=>{
 const budget=new Budget(.25);let calls=0;
 const blocked=createStructuredTransport({model:'injected-test-model',scope:'test',budget,authorizeAndQuote:async()=>({authorized:false}),execute:async()=>{calls++;}});
 await assert.rejects(blocked({kind:'plan',brief,attempt:0}),/coste máximo/);assert.equal(calls,0);
 const transport=createStructuredTransport({model:'injected-test-model',scope:'test',budget,authorizeAndQuote:async()=>({authorized:true,maximumVerified:true,ceilingUsd:.1}),execute:async options=>{calls++;assert.equal(budget.snapshot().rows.length,1);assert.equal(options.output.type,'object');assert.equal(options.maxRetries,0);throw Error('Network fixture');}});
 const result=await transport({kind:'plan',brief,attempt:0});assert.equal(result.costUsd,.1);assert.match(result.costKind,/unknown/);assert.equal(budget.snapshot().rows[0].actualUsd,null);
 await assert.rejects(transport({kind:'plan',brief,attempt:0}),/ya iniciado/);
});

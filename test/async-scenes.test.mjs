import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {startSimulatedScene,pollSimulatedScene,createSceneId} from '../studio/async-scenes.mjs';
import {demoProductionPlan} from '../studio/production-fixture.mjs';
const scope={campaignId:'fictional-campaign',creatorId:'fixture-creator',shotId:'shot-1'};
const prepared=demoProductionPlan().package.shots[0].prepared;
async function inDir(fn){const dir=await mkdtemp(join(tmpdir(),'vmv-test-'));try{return await fn(dir)}finally{await rm(dir,{recursive:true,force:true})}}
test('reinicio reanuda operación persistida sin segundo inicio',()=>inDir(async dir=>{
 let starts=0;const transport={kind:'offline_simulation',start:async()=>{starts++;return {operation:{id:'fake-operation'}}},status:async()=>({status:'running'})};
 const job=await startSimulatedScene({dir,scope,prepared,transport});assert.equal(job.status,'QUEUED');
 const same=await startSimulatedScene({dir,scope,prepared,transport});assert.equal(same.id,job.id);assert.equal(starts,1);
 const running=await pollSimulatedScene({dir,id:job.id,transport});assert.equal(running.status,'RUNNING');
 const newTransport={kind:'offline_simulation',status:async op=>{assert.equal(op.id,'fake-operation');return {status:'completed',artifactId:'simulated-artifact'}}};
 const done=await pollSimulatedScene({dir,id:job.id,transport:newTransport});assert.equal(done.status,'SUCCEEDED');assert.equal(done.commercialApproved,false);
}));
test('respuesta de inicio perdida bloquea reenvío',()=>inDir(async dir=>{
 let starts=0;const transport={kind:'offline_simulation',start:async()=>{starts++;throw Error('timeout')}};
 const a=await startSimulatedScene({dir,scope,prepared,transport}),b=await startSimulatedScene({dir,scope,prepared,transport});
 assert.equal(a.status,'RECONCILIATION_REQUIRED');assert.equal(b.status,a.status);assert.equal(starts,1);
}));
test('caída entre inicio y persistencia exige conciliación',()=>inDir(async dir=>{
 const id=createSceneId({...scope,prepared});await writeFile(join(dir,id+'.json'),JSON.stringify({id,status:'SUBMITTING',kind:'offline_simulation'}));
 const job=await startSimulatedScene({dir,scope,prepared,transport:{kind:'offline_simulation',start:async()=>{throw Error('No debe llamar')}}});assert.equal(job.status,'RECONCILIATION_REQUIRED');
}));
test('fallo de consulta conserva operación y permite recuperar',()=>inDir(async dir=>{
 const job=await startSimulatedScene({dir,scope,prepared,transport:{kind:'offline_simulation',start:async()=>({operation:{id:'fake'}})}});
 const a=await pollSimulatedScene({dir,id:job.id,transport:{kind:'offline_simulation',status:async()=>{throw Error('offline')}}});assert.equal(a.status,'QUEUED');assert.ok(a.pollWarning);
 const b=await pollSimulatedScene({dir,id:job.id,transport:{kind:'offline_simulation',status:async()=>({status:'failed'})}});assert.equal(b.status,'FAILED');
}));
test('idempotencia separa creadores y no permite transporte real',()=>inDir(async dir=>{
 assert.notEqual(createSceneId({...scope,prepared}),createSceneId({...scope,creatorId:'otro',prepared}));
 await assert.rejects(startSimulatedScene({dir,scope,prepared,transport:{kind:'live'}}),/Solo transporte/);
}));
test('éxito sin artefacto se rechaza y conserva trabajo consultable',()=>inDir(async dir=>{
 const job=await startSimulatedScene({dir,scope,prepared,transport:{kind:'offline_simulation',start:async()=>({operation:{id:'fake'}})}});
 await assert.rejects(pollSimulatedScene({dir,id:job.id,transport:{kind:'offline_simulation',status:async()=>({status:'completed'})}}),/Éxito sin/);
 const done=await pollSimulatedScene({dir,id:job.id,transport:{kind:'offline_simulation',status:async()=>({status:'completed',artifactId:'valid'})}});assert.equal(done.status,'SUCCEEDED');
}));

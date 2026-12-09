import { mkdir, open, readFile, rename, writeFile, unlink } from 'node:fs/promises';
import { join } from 'node:path';
import { stableId, VERSION } from './contracts.mjs';

// Local single-writer journal. Lock contention fails closed; stale locks require operator review.
export async function runScene({dir,provider,scene,maxUsd=0,maxAttempts=2,signal}) {
  if (!Number.isFinite(maxUsd) || maxUsd<0 || !Number.isInteger(maxAttempts) || maxAttempts<1 || maxAttempts>3) throw Error('Límites inválidos');
  if (provider.capabilities.provider!=='offline') throw Error('Orquestación facturable deshabilitada');
  await mkdir(dir,{recursive:true});
  const id=stableId({version:VERSION,provider:provider.capabilities,scene});
  const path=join(dir,id+'.json'),lock=path+'.lock';
  const handle=await open(lock,'wx');
  try {
    let job;
    try {job=JSON.parse(await readFile(path,'utf8'));} catch(e) {if(e.code!=='ENOENT')throw e;}
    if(job?.status==='SUCCEEDED') {
      if(await provider.checkArtifact(job.artifact))return {...job,cacheHit:true};
      throw Error('El artefacto cacheado desapareció; revisar journal antes de reparar');
    }
    job ??= {id,version:VERSION,scene,status:'PENDING',attempts:[],costUsd:0};
    const save=async()=>{await writeFile(path+'.tmp',JSON.stringify(job,null,2));await rename(path+'.tmp',path);};
    for(let i=job.attempts.length;i<maxAttempts;i++) {
      if(signal?.aborted){job.status='CANCELLED';await save();return job;}
      job.status='RUNNING';await save();
      try {
        const result=await provider.submit(scene);
        if(result.status!=='SUCCEEDED' || !result.artifact)throw Error('Fixture no disponible');
        job.attempts.push({index:i,status:'SUCCEEDED',costUsd:0});
        job.status='SUCCEEDED';job.artifact=result.artifact;await save();return job;
      }catch {
        job.attempts.push({index:i,status:'FAILED',costUsd:0,error:'Proveedor offline falló'});
        job.status='FAILED';await save();
        if(i+1<maxAttempts)await new Promise(r=>setTimeout(r,50*2**i));
      }
    }
    return job;
  }finally {await handle.close();await unlink(lock);}
}

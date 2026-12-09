import { stableId } from './contracts.mjs';
import { stat } from 'node:fs/promises';
import { localAsset } from './render.mjs';

export const runwayCapabilities=Object.freeze({provider:'runway',model:'gen4_turbo',apiVersion:'2024-11-06',minSeconds:2,maxSeconds:10,ratio:'720:1280',references:1,lastFrame:false,audio:false,documentation:'https://docs.dev.runwayml.com/api.md',verifiedOn:'2026-12-09',liveTested:false});
export function runwayRequest(scene) {
  if (!Number.isInteger(scene.seconds) || scene.seconds<2 || scene.seconds>10) throw Error('Runway requiere de 2 a 10 segundos enteros');
  if (scene.references?.length!==1 || !/^https:\/\//.test(scene.references[0])) throw Error('Se requiere una referencia HTTPS autorizada');
  if (!scene.prompt?.trim() || scene.prompt.length>1000) throw Error('Prompt vacío o demasiado largo');
  return {model:'gen4_turbo',promptText:scene.prompt,promptImage:scene.references[0],ratio:'720:1280',duration:scene.seconds};
}
// Deliberately read-only until separately authorized implementation of paid submission.
export class RunwayAdapter {
  capabilities=runwayCapabilities;
  prepare(scene) {return {endpoint:'https://api.dev.runwayml.com/v1/image_to_video',body:runwayRequest(scene),estimatedUsd:scene.seconds*.05,status:'requires_spend_authorization'};}
  async submit() {throw Error('Generación facturable deshabilitada por la misión');}
  async query(taskId,{readTask}) {
    if(!/^[a-f0-9-]{36}$/i.test(taskId))throw Error('ID de tarea inválido');
    const result=await readTask({method:'GET',path:`/v1/tasks/${taskId}`,version:this.capabilities.apiVersion});
    if(!['PENDING','THROTTLED','RUNNING','SUCCEEDED','FAILED','CANCELLED'].includes(result.status))throw Error('Estado de proveedor desconocido');
    if(result.status==='SUCCEEDED' && (!Array.isArray(result.output)||!result.output.length))throw Error('Éxito sin artefacto');
    return result;
  }
  // DELETE can remove completed assets too, so cancellation is intentionally not exposed yet.
}
export class OfflineProvider {
  capabilities={provider:'offline',model:'procedural-bottle-v1',audio:false,liveTested:false};
  jobs=new Map();
  constructor({root='.'}={}) {this.root=root;}
  async checkArtifact(path) {try {const file=await stat(localAsset(this.root,path));return file.isFile() && file.size>0;}catch{return false;}}
  async submit(scene) {
    const file=await stat(localAsset(this.root,scene.fixture));
    if(!file.isFile() || file.size===0)throw Error('Fixture ausente o vacío');
    const id=stableId({provider:this.capabilities,scene});
    if (!this.jobs.has(id)) this.jobs.set(id,{id,status:'SUCCEEDED',artifact:scene.fixture,kind:'technical_demo',costUsd:0});
    return this.jobs.get(id);
  }
  async query(id) {if(!this.jobs.has(id))throw Error('Trabajo desconocido');return this.jobs.get(id);}
  async cancel(id) {const job=await this.query(id);if(job.status!=='SUCCEEDED')job.status='CANCELLED';return job;}
}

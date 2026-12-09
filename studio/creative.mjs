import { validatePlan, validateScript } from './contracts.mjs';

// Injected transport must reserve its own verified maximum cost BEFORE invoking a paid API.
// No API key, paid transport or automatic network call is bundled with the offline workshop.
export async function generateValidated({transport,kind,brief,maxRepairs=1}) {
  if (!Number.isInteger(maxRepairs) || maxRepairs<0 || maxRepairs>2) throw Error('Reparación fuera de límite');
  const attempts=[];
  let errors=[];
  for (let n=0;n<=maxRepairs;n++) {
    const out=await transport({kind,brief,errors,attempt:n,untrustedData:true});
    const attempt={index:n,raw:out.raw,costUsd:out.costUsd,costKind:out.costKind??'fixture_estimate',usage:out.usage??null,attemptId:out.attemptId??null,error:out.error??null,status:'invalid',errors:[]};
    if (!Number.isFinite(out.costUsd) || out.costUsd<0) throw Error('Coste de intento desconocido');
    attempts.push(attempt);
    let value;
    try { value=JSON.parse(out.raw); errors=kind==='plan'?validatePlan(value):validateScript(value,brief); }
    catch { errors=['Respuesta JSON inválida']; }
    attempt.errors=errors;
    if (!errors.length) {attempt.status='valid';return {value,attempts,totalUsd:attempts.reduce((s,a)=>s+a.costUsd,0)};}
  }
  return {value:null,attempts,totalUsd:attempts.reduce((s,a)=>s+a.costUsd,0),error:errors.join('; ')};
}

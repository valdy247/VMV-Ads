import { createHash } from 'node:crypto';
import { Plan, Script, Timeline, Brief } from './schemas.mjs';

export const VERSION = 'studio-v1';
function canonical(value) {
  if(Array.isArray(value))return value.map(canonical);
  if(value && typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));
  return value;
}
export const stableId = value => createHash('sha256').update(JSON.stringify(canonical(value))).digest('hex').slice(0, 24);
const text = x => typeof x === 'string' && x.trim().length > 0;
export function validatePlan(p) {
  const errors = [];
  const parsed=Plan.safeParse(p);if(!parsed.success)return parsed.error.issues.map(e=>`${e.path.join('.')}: ${e.message}`);
  if (!text(p?.audienceInsight)) errors.push('Falta audienceInsight');
  if (!Array.isArray(p?.unknowns) || !p.unknowns.every(text)) errors.push('unknowns debe ser una lista de texto');
  if (!Array.isArray(p?.concepts) || p.concepts.length !== 3 ||
    p.concepts.some(c => !['id','approach','hook','payoff','risk'].every(k => text(c?.[k]))) ||
    new Set(p.concepts.map(c => c.id)).size !== 3) errors.push('Se requieren tres conceptos con IDs únicos y campos completos');
  if (!p?.concepts?.some(c => c.id === p.selected)) errors.push('La selección no existe');
  if (!text(p?.reason)) errors.push('Falta justificación');
  return errors;
}
export function validateScript(s, brief) {
  const errors = [];
  const parsed=Script.safeParse(s);if(!parsed.success)return parsed.error.issues.map(e=>`${e.path.join('.')}: ${e.message}`);
  if (!s || typeof s !== 'object') return ['El guion no es un objeto'];
  for (const k of ['concept','style','narration','cta','disclosure']) if (!text(s[k])) errors.push(`Falta ${k}`);
  if (!/\bPublicidad\b/.test(s.disclosure ?? '') || !/#ad\b/.test(s.disclosure ?? '')) errors.push('Falta divulgación Publicidad #ad');
  if (!Array.isArray(s.scenes) || !s.scenes.length || s.scenes.some(x => !Number.isFinite(x.seconds) || x.seconds <= 0 || !text(x.visual))) errors.push('Escenas inválidas');
  else if (Math.abs(s.scenes.reduce((n,x) => n+x.seconds,0)-brief.seconds) > .001) errors.push('La duración no coincide con el brief');
  if (!Array.isArray(s.claims) || s.claims.some(c => !text(c.text) || !brief.facts.some(f => f.id === c.factId && f.text === c.text))) errors.push('Afirmación sin evidencia exacta');
  return errors;
}
// This deterministic gate checks provenance, never claims to understand arbitrary advertising prose.
export function audit(s, brief) {
  const issues = validateScript(s, brief).map(e => ({hardFail:true,evidence:e,improvement:'Corregir el campo indicado antes de revisión humana'}));
  const allowed = brief.facts.map(f=>f.text).join(' ');
  for (const phrase of ['entrega gratis','garantizado','cura','mejor del mercado']) {
    if (JSON.stringify(s).toLowerCase().includes(phrase) && !allowed.toLowerCase().includes(phrase)) issues.push({hardFail:true,evidence:phrase,improvement:'Eliminar la afirmación no autorizada'});
  }
  return {status:issues.length?'rejected':'human_review_required',issues,semanticCoverage:'limitada; exige auditoría humana de todo el texto y video'};
}
export function chooseDuration({words, shots, candidates=[12,18,25], wordsPerSecond=2.4, readingChars=0}) {
  const minimum = Math.max(words/wordsPerSecond+1, shots*2, readingChars/15);
  return {seconds:candidates.find(n=>n>=minimum) ?? Math.ceil(minimum),minimum,method:'estimación; no medición de voz'};
}
export function normalizeBrief(input) {
  if (!text(input.id) || !text(input.product) || !text(input.source) || !Array.isArray(input.facts) || !input.facts.every(text)) throw Error('Brief autorizado incompleto');
  const result={...input,version:VERSION,language:input.language ?? 'es',unknowns:input.unknowns ?? ['Precio','Disponibilidad','Resultados comerciales'],facts:input.facts.map((t,i)=>({id:`${input.id}-f${i+1}`,text:t,source:input.source}))};Brief.parse(result);return result;
}
export function validateTimeline(t) {
  Timeline.parse(t);
  if (t?.version !== VERSION || !Array.isArray(t.scenes) || !t.scenes.length) throw Error('Timeline inválida');
  if (t.width !== 1080 || t.height !== 1920 || t.fps !== 30) throw Error('Perfil de exportación no soportado');
  if (new Set(t.scenes.map(s=>s.id)).size !== t.scenes.length) throw Error('Escenas duplicadas');
  for (const s of t.scenes) if (!text(s.id) || !Number.isFinite(s.seconds) || s.seconds<=0 || !Number.isFinite(s.trimStart) || s.trimStart<0 || !text(s.asset)) throw Error('Escena o recorte inválido');
  return t;
}

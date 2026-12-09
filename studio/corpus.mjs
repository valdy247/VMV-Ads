import { normalizeBrief, audit,chooseDuration } from './contracts.mjs';
import { generateValidated } from './creative.mjs';
import { mkdir,writeFile } from 'node:fs/promises';

export const corpus=[
  ['Botella de muestra','Botella azul reutilizable','Consultar el producto'],
  ['Taller de bicicletas','Ajuste de frenos con cita','Consultar una cita'],
  ['Panadería','Caja de seis brownies por encargo','Consultar el encargo'],
  ['Software de agenda','Permite crear citas online','Explorar la herramienta'],
  ['Clases de dibujo','Sesiones grupales de dibujo','Consultar horarios'],
  ['Cerámica','Tazas de cerámica hechas a mano','Ver la colección'],
  ['Jardinería','Servicio de mantenimiento de jardines','Solicitar información'],
  ['Librería','Catálogo de libros usados','Consultar el catálogo'],
  ['Reparación de ropa','Servicio de arreglo de prendas','Consultar el servicio'],
  ['Organización digital','Servicio de organización de archivos','Solicitar información']
].map(([product,fact,goal],i)=>normalizeBrief({id:`holdout-${i+1}`,product,facts:[fact],goal,source:'Corpus sintético propio CC0; hechos controlados; sin negocio real',seconds:12}));
export async function runCorpus() {
  const rows=[];
  for(const brief of corpus) {
    const plan={audienceInsight:'Hipótesis pendiente de investigación con audiencia',unknowns:brief.unknowns,concepts:[
      {id:'a',approach:'Demostración',hook:'Mostrar el uso desde el primer cuadro',payoff:'Revelar cómo se usa',risk:'No inventar prestaciones'},
      {id:'b',approach:'Curiosidad',hook:'Ocultar parte del objeto',payoff:'Revelar su identidad',risk:'Evitar promesa vacía'},
      {id:'c',approach:'Situación reconocible',hook:'Una necesidad cotidiana',payoff:'Mostrar el servicio en contexto',risk:'No fingir testimonios'}],selected:'a',reason:'Fixture determinista, no selección de IA ni evidencia de preferencia'};
    const script={concept:`Demostración de ${brief.product}`,style:'Fixture offline',narration:brief.facts[0].text,cta:brief.goal,disclosure:'Publicidad #ad',scenes:[{seconds:4,visual:'Presentar referencia autorizada con acción'},{seconds:4,visual:'Mostrar uso sin afirmaciones nuevas'},{seconds:4,visual:'Cerrar con el objetivo autorizado'}],claims:brief.facts.map(f=>({text:f.text,factId:f.id}))};
    const stages={};
    for(const kind of ['plan','script']) {
      let call=0;
      stages[kind]=await generateValidated({kind,brief,transport:async()=>({raw:call++===0?'{JSON roto':JSON.stringify(kind==='plan'?plan:script),costUsd:0})});
    }
    const bad={...script,cta:'Entrega gratis garantizado'};
    rows.push({brief,stages,audit:audit(script,brief),negativeAudit:audit(bad,brief),timing:chooseDuration({words:script.narration.split(/\s+/).length,shots:3}),label:'Simulación offline; no comparación de modelos ni validación creativa'});
  }
  const report={schema:'offline-corpus-v1',cases:rows.length,validRepairs:rows.filter(r=>r.stages.plan.value&&r.stages.script.value).length,negativeDetected:rows.filter(r=>r.negativeAudit.status==='rejected').length,paidCalls:0,costUsd:0,rows};
  await mkdir('artifacts',{recursive:true});await writeFile('artifacts/offline-corpus.json',JSON.stringify(report,null,2));return report;
}
if(process.argv[1]?.replaceAll('\\','/').endsWith('/studio/corpus.mjs')) {const {cases,validRepairs,negativeDetected,costUsd}=await runCorpus();console.log(JSON.stringify({cases,validRepairs,negativeDetected,costUsd}));}

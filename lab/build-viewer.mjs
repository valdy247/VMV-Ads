import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const source=JSON.parse(readFileSync(new URL("./runs/creative-lab-v0.2-895774c4.json",import.meta.url),"utf8"));
const records=source.records;
const summary=records.find(r=>r.recordId.startsWith("SUMMARY:"));
const rows=records.filter(r=>r.creative).map(r=>({caseId:r.caseId,id:r.id,model:r.model,creative:r.creative,aiScore:records.find(a=>a.caseId===r.caseId&&a.reviews)?.reviews.find(a=>a.id===r.id)?.total??null,estimatedUsd:r.estimatedUsd,latencyMs:r.latencyMs,inputTokens:r.inputTokens,outputTokens:r.outputTokens}));
if(rows.length!==6||!summary)throw new Error("Unexpected run data");
mkdirSync("public",{recursive:true});writeFileSync("public/index.html",readFileSync(new URL("./viewer.html",import.meta.url)));
writeFileSync("public/runs.json",JSON.stringify({runId:summary.runId,rows}));
console.log("VMV_VIEWER_READY "+JSON.stringify({scripts:rows.length,runId:summary.runId}));

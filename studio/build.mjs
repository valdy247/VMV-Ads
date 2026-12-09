import { mkdir,copyFile,readFile,writeFile } from 'node:fs/promises';
import { join } from 'node:path';
await mkdir('public',{recursive:true});await copyFile('studio/viewer.html','public/studio.html');
let demo=null;
try {
  const report=JSON.parse(await readFile('artifacts/technical-demo/report.json','utf8'));
  await mkdir('public/demo',{recursive:true});
  for(const name of ['demo.mp4','contact.png','reference.png','captions.vtt','captions.srt','report.json','inspection.json'])await copyFile(join('artifacts/technical-demo',name),join('public/demo',name));
  demo={report,path:'demo/demo.mp4'};
}catch(e){if(e.code!=='ENOENT')throw e;}
let corpus=null;try{corpus=JSON.parse(await readFile('artifacts/offline-corpus.json','utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
await writeFile('public/studio.json',JSON.stringify({demo,corpus}));
console.log(JSON.stringify({build:'offline',paidCalls:0,hasDemo:!!demo,corpusCases:corpus?.cases??0}));

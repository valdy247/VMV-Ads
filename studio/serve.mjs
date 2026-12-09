import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { resolve,extname,sep } from 'node:path';
const root=resolve('public'),types={'.html':'text/html; charset=utf-8','.json':'application/json','.mp4':'video/mp4','.vtt':'text/vtt','.png':'image/png','.srt':'application/x-subrip'};
createServer(async(req,res)=>{
 try {
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const path=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if(!path.startsWith(root+sep)){res.writeHead(403).end();return;}
  const info=await stat(path);if(!info.isFile())throw Error('not file');
  const headers={'Content-Type':types[extname(path)]??'application/octet-stream','Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff'};
  let start=0,end=info.size-1;
  if(req.headers.range){const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);if(!m){res.writeHead(416).end();return;}start=Number(m[1]);end=m[2]?Number(m[2]):end;if(start>end||end>=info.size){res.writeHead(416,{'Content-Range':`bytes */${info.size}`}).end();return;}headers['Content-Range']=`bytes ${start}-${end}/${info.size}`;}
  headers['Content-Length']=end-start+1;res.writeHead(req.headers.range?206:200,headers);
  if(req.method==='HEAD')res.end();else createReadStream(path,{start,end}).pipe(res);
 }catch{res.writeHead(404).end('Archivo no encontrado');}
}).listen(4173,'127.0.0.1',()=>console.log('Visor local: http://127.0.0.1:4173/studio.html'));

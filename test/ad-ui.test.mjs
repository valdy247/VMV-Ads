import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
test('interfaz de anuncio compila y conserva controles explícitos de reparación',()=>{
 const html=readFileSync(new URL('../studio/ad.html',import.meta.url),'utf8');const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];assert.ok(script);
 const body=script.replace(/^\s*import[^\n]+\n/,'');assert.doesNotThrow(()=>new vm.Script('(async()=>{'+body+'\n})'));
 for(const id of ['approveFrame','repairFrame','checkFirst','resumeShot'])assert.ok(html.includes('id="'+id+'"'));
 assert.match(script,/case 'frame_approved'/);assert.match(script,/e\.review\.reason/);assert.match(script,/prepareOnly:true/);assert.match(script,/confirm\(/);
});

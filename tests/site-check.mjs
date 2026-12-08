import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const root=path.resolve('prototype');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
let pages=0,scripts=0,refs=0,errors=[];
for(const file of walk(root)){const t=fs.readFileSync(file,'utf8');if(file.endsWith('.js')){try{new vm.Script(t,{filename:file});scripts++}catch(e){errors.push(String(e))}continue}if(!file.endsWith('.html'))continue;pages++;if(!t.includes('<title>')||!t.includes('viewport'))errors.push('Missing title or viewport '+file);const ids=[...t.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);if(ids.length!==new Set(ids).size)errors.push('Duplicate ids '+file);for(const m of t.matchAll(/(?:href|src)="([^"]+)"/g)){let ref=m[1];if(/^(?:https?:|mailto:|data:|javascript:)/.test(ref))continue;let [dest,hash]=ref.split('#'),target=dest?path.resolve(path.dirname(file),dest):file;if(!target.startsWith(root+path.sep)&&target!==root){errors.push('Outside root '+ref+' in '+file);continue}if(!fs.existsSync(target)){errors.push('Missing '+ref+' in '+file);continue}if(fs.statSync(target).isDirectory())target=path.join(target,'index.html');if(hash&&target.endsWith('.html')&&fs.existsSync(target)&&!fs.readFileSync(target,'utf8').includes('id="'+hash+'"'))errors.push('Missing anchor '+ref+' in '+file);refs++}if(/分院|东山|海珠|t_fin_quota/.test(t))errors.push('Business-specific identifier '+file)}
console.log({pages,scripts,refs,errors});if(errors.length)process.exit(1);

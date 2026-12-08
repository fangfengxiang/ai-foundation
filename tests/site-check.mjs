import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const root=path.resolve('prototype');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
let pages=0,scripts=0,refs=0,errors=[];
for(const file of walk(root)){const t=fs.readFileSync(file,'utf8');if(file.endsWith('.js')){try{new vm.Script(t,{filename:file});scripts++}catch(e){errors.push(String(e))}continue}if(!file.endsWith('.html'))continue;pages++;if(!t.includes('<title>')||!t.includes('viewport'))errors.push('Missing title or viewport '+file);const ids=[...t.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);if(ids.length!==new Set(ids).size)errors.push('Duplicate ids '+file);for(const m of t.matchAll(/(?:href|src)="([^"]+)"/g)){let ref=m[1];if(/^(?:https?:|mailto:|data:|javascript:)/.test(ref))continue;let [dest,hash]=ref.split('#'),target=dest?path.resolve(path.dirname(file),dest):file;if(!target.startsWith(root+path.sep)&&target!==root){errors.push('Outside root '+ref+' in '+file);continue}if(!fs.existsSync(target)){errors.push('Missing '+ref+' in '+file);continue}if(fs.statSync(target).isDirectory())target=path.join(target,'index.html');if(hash&&target.endsWith('.html')&&fs.existsSync(target)&&!fs.readFileSync(target,'utf8').includes('id="'+hash+'"'))errors.push('Missing anchor '+ref+' in '+file);refs++}if(/分院|东山|海珠|t_fin_quota/.test(t))errors.push('Business-specific identifier '+file)}
console.log({pages,scripts,refs,errors});if(errors.length)process.exit(1);

import assert from 'node:assert/strict';
const trustSource=fs.readFileSync(path.join(root,'assets','engineering-verification.js'),'utf8');
const functions=vm.runInNewContext(trustSource.slice(0,trustSource.indexOf('const gateIds'))+';({assessGate,assessRetire})');
const good={task:'margin',policy:'pass',semantic:'pass',exec:'pass',evidence:'pass',cause:'unknown'};
for(const [patch,status] of [
 [{policy:'unknown'},'denied'],[{policy:'fail'},'denied'],[{semantic:'fail'},'unsupported_or_stale'],[{semantic:'unknown'},'needs_clarification'],[{exec:'fail'},'execution_error'],[{exec:'unknown'},'not_executed'],[{evidence:'fail'},'evidence_conflict'],[{evidence:'unknown'},'partially_verified'],[{task:'analysis'},'facts_verified_hypothesis_only'],[{},'verified_for_checked_claims']
])assert.equal(functions.assessGate({...good,...patch}).status,status);
const retire={numeric:[98,98,8,5,1.2,.8],policy:'pass',test:'pass'};
for(const [patch,status] of [[{},'candidate_for_canary'],[{numeric:[98,97,8,5,1.2,.8]},'retain_or_retest'],[{policy:'fail'},'retain_or_retest'],[{test:'unknown'},'retain_or_retest'],[{numeric:[98,98,8,9,1.2,.8]},'retain_or_retest'],[{numeric:[98,98,8,5,1.2,2]},'retain_or_retest'],[{numeric:[98,NaN,8,5,1.2,.8]},'invalid_input']])assert.equal(functions.assessRetire({...retire,...patch}).status,status);
console.log('Verification lab: 17 deterministic logic cases passed');

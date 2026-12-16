import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {server} from './server.mjs';

const html=readFileSync(new URL('index.html',import.meta.url),'utf8');
const script=id=>html.split('<script id="'+id+'">')[1].split('</script>')[0];
const interfaceCode=script('interface');
// Use the actual inline logic so the downloadable file is exactly what is tested.
const Method=Function(script('method')+'; return Method')();
const practice=Function(interfaceCode.split('const routes=')[0]+';return practice')();
const fixture=practice.map(({prompt,names,replies})=>({prompt,names,replies}));
const make=(rows=fixture,route='self')=>Method.make(rows,route);
const copy=x=>JSON.parse(JSON.stringify(x));

test('all four orientations map the correct name to both replies',()=>{
 for(const r of [0,1])for(const n of [0,1]){
  const seq=[r,n],{reader,privateKey}=Method.make([fixture[0]],'human',()=>seq.shift());
  const p=reader.pairs[0];
  assert.equal(p.names[0],fixture[0].names[n]);assert.equal(p.replies[0],fixture[0].replies[r]);
  assert.equal(privateKey.answers[0],r^n);
  for(const a of [0,1])assert.equal(p.names[a^privateKey.answers[0]],fixture[0].names[a^r]);
 }
});
test('ordering, reader blinding, and source numbers survive a JSON round trip',()=>{
 for(const route of ['human','peer','self','random']){
  const {reader,privateKey}=copy(make(fixture,route));
  assert.deepEqual(Object.keys(reader).sort(),['kind','pairs','set','version']);
  assert.equal(privateKey.route,route);
  reader.pairs.forEach((p,i)=>{
   assert.deepEqual(Object.keys(p).sort(),['names','prompt','replies']);
   const src=fixture[privateKey.order[i]];
   assert.equal(p.prompt,src.prompt);
   assert.equal(p.names[privateKey.answers[i]],src.names[src.replies.indexOf(p.replies[0])]);
  });
  const response=Method.response(reader,privateKey.answers);
  assert.deepEqual(Object.keys(response).sort(),['answers','kind','set','token','version']);
  assert.equal(Method.score(privateKey,[copy(response)]).mean,1);
  assert.equal(Method.score(privateKey,[Method.response(reader,privateKey.answers.map(x=>1-x))]).mean,0);
 }
});
test('skipping one pair never forces a guess, all-skipped remains undefined',()=>{
 const {reader,privateKey:k}=make(fixture.slice(0,2));
 const onlySkips=Method.response(reader,[null,null]);
 const empty=Method.score(k,[onlySkips]);
 assert.equal(empty.mean,null);assert.equal(empty.skips,2);assert.equal(empty.attempted,0);
 const a=Method.response(reader,[k.answers[0],null]),b=Method.response(reader,[k.answers[0],1-k.answers[1]]);
 const r=Method.score(k,[a,b]);
 assert.equal(r.mean,.5);assert.equal(r.correct,2);assert.equal(r.attempted,3);assert.equal(r.skips,1);
 assert.deepEqual(r.per.map(v=>v.sourcePair),k.order.map(i=>i+1));
});
test('rejects duplicate responses, mixed tests, misplaced keys, extra metadata, invalid answers',()=>{
 const {reader,privateKey:k}=make(),x=Method.response(reader,k.answers);
 assert.throws(()=>Method.score(k,[x,copy(x)]),/twice/);
 assert.throws(()=>Method.score(make().privateKey,[x]),/another test/);
 assert.throws(()=>Method.score(k,[]));assert.throws(()=>Method.packet(k));
 assert.throws(()=>Method.packet({...reader,answers:k.answers}));
 assert.throws(()=>Method.response(reader,[null]));assert.throws(()=>Method.key({...k,order:[0,0,1,2]}));
 for (const v of [true,'0',2,{},-1])assert.throws(()=>Method.score(k,[{...x,answers:[v,0,1,0]}]));
});
test('refuses collisions, empty fields, visible names including punctuation, and invalid sizes',()=>{
 const pair=fixture[0];
 for(const data of [{names:['Mint',' MINT ']},{replies:['a',' A']},{prompt:'   '},{prompt:'FAREWELL, reader.'},{names:['A+B','Other'],prompt:'A+B?'},{names:['Çay','Other'],prompt:'çay?'}]){
  assert.throws(()=>make([{...pair,...data}]));
 }
 assert.throws(()=>make([]));assert.throws(()=>make(Array(41).fill(pair)));assert.throws(()=>make(fixture,'unknown'));
 assert.equal(make(Array(40).fill(pair)).reader.pairs.length,40);
});
test('practice completes without early feedback and the blind flow never displays a key',()=>{
 // Small DOM adapter for state transitions only. No browser dependencies.
 const nodes=new Map(),callbacks={},get=id=>{
  if(!nodes.has(id))nodes.set(id,{innerHTML:'',querySelector:()=>null,scrollIntoView(){},setAttribute(){},removeAttribute(){}});
  return nodes.get(id);
 };
 const doc={getElementById:get,querySelectorAll:()=>[],addEventListener:(type,cb)=>callbacks[type]=cb};
 const ui=Function('document','window',script('method')+interfaceCode+';return {start,escapeText,go,read:()=>session};')(doc,{scrollTo(){}});
 const rendered=()=>get('main').innerHTML;
 for(let i=0;i<fixture.length;i++){
  assert.match(rendered(),new RegExp('Pair '+(i+1)+' of 4'));
  assert.ok(!practice.some(r=>rendered().includes(r.why)));
  get('pick'+ui.read().privateKey.answers[i]).onclick();get('next').onclick();
 }
 assert.match(rendered(),/4 of 4 matched/);
 ui.go('read');const {reader}=make([{prompt:'<svg onload=boom>',names:['<b>','&'],replies:['<img src=x>','</button>']}]);
 ui.start({reader},false);
 assert.ok(rendered().includes('&lt;img src=x&gt;'));assert.ok(!rendered().includes('<svg onload=boom>'));
 get('skip').onclick();assert.match(rendered(),/Save response file/);assert.doesNotMatch(rendered(),/Reversed|Matched|Reveal/);
 ui.go('practice');for(let i=0;i<fixture.length;i++)get('skip').onclick();
 assert.match(rendered(),/All pairs skipped/);
});
test('HTTP service serves only the exercise and health check',async t=>{
 const app=server();await new Promise(ok=>app.listen(0,'127.0.0.1',ok));t.after(()=>app.close());
 const base='http://127.0.0.1:'+app.address().port;
 const response=await fetch(base+'/');assert.equal(await response.text(),html);
 assert.match(response.headers.get('content-security-policy'),/default-src 'none'/);
 assert.equal(await (await fetch(base+'/healthz')).text(),'ok');
 assert.equal((await fetch(base+'/',{method:'HEAD'})).status,200);
 assert.equal((await fetch(base+'/',{method:'POST',body:'test'})).status,405);
 for(const url of ['/server.mjs','/answers','/key.json','/test.mjs'])assert.equal((await fetch(base+url)).status,404);
});
test('reader to scorer flow with JSON input and summary export',async()=>{
 const elements={}, get=id=>elements[id]??={innerHTML:'',querySelector:()=>null,scrollIntoView(){},setAttribute(){}};
 const doc={getElementById:get,querySelectorAll:()=>[],addEventListener(){}};
 const ui=Function('document','window',script('method')+interfaceCode+'; let saved; save=x=>saved=x;return {go,read:()=>saved};')(doc,{scrollTo(){}});
 const asFile=x=>({size:500,text:async()=>JSON.stringify(x)});
 const {reader,privateKey}=make(fixture,'peer');
 ui.go('read');get('packet').files=[asFile(reader)];get('agree').checked=true;await get('begin').onclick();
 for(const a of privateKey.answers){get('pick'+a).onclick();get('next').onclick()}
 get('response').onclick();const response=ui.read();
 assert.deepEqual(response.answers,privateKey.answers);
 ui.go('score');get('answerKey').files=[asFile(privateKey)];get('files').files=[asFile(response)];
 await get('grade').onclick();assert.match(get('report').innerHTML,/100%/);get('summary').onclick();
 assert.equal(ui.read().mean,1);assert.equal(ui.read().route,'peer');
});

const h=require('fs').readFileSync(__dirname+'/../index.html','utf8');
eval(h.match(/const D=.*;/)[0].replace('const','var')+h.split('/*S*/')[1].split('/*E*/')[0].replace(/const /g,'var '));
const typo=s=>s.slice(0,2)+s[3]+s[2]+s.slice(4), drop=s=>s.slice(0,3)+s.slice(4);
for(const[label,i,f]of[['name',1,s=>s],['swap',1,typo],['dropped letter',1,drop],['old name',2,s=>s],['old swap',2,typo],['number',0,s=>s]]){
const set=D.filter(r=>r[i]);let ok=set.filter(r=>search(f(r[i])).slice(0,10).some(x=>x.r[i]==r[i])).length;console.log(label,ok+'/'+set.length)}
for(const q of['blue peak infra','chandika textile pvt ltd','zzqxv holdings'])console.log(q,search(q).length,search(q).slice(0,3).map(x=>x.r[1]))
let t=Date.now();search('a '.repeat(5000));search('x'.repeat(10000));console.log('very long input, ms:',Date.now()-t)

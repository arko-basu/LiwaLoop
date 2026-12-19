// Software outputs and scoring rules only. No participant data is read or written.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const {draft,calendar,samples,verdict}=new Function(src+';return {draft,calendar,samples,verdict}')();
let rendered=0,calendars=0,decisions=0,correct=0;
for(const s of samples){
 for(const ar of [false,true])for(let n=1;n<=99;n++){
  const line=draft(s,n,ar);
  for(const piece of [s.name,s.item,s.code,ar?'بكمية '+n+'؟':'Quantity: '+n+'.'])assert(line.includes(piece));
  for(const other of samples)if(other!==s)assert(!line.includes(other.code));
  rendered++;
 }
 for(const date of ['2026-12-19','2028-02-02','2027-02-27','2027-11-30']){
  const now=new Date(date+'T10:00:00Z'),data=calendar(s,now).replace(/\r\n /g,'');
  const start=new Date(+now+30*86400000).toISOString().slice(0,10).replaceAll('-','');
  assert(data.includes('DTSTART:'+start+'T100000Z'));assert(data.includes(s.name)&&data.includes(s.item)&&data.includes(s.code));
  calendars++;
 }
}
for(const [i,target] of samples.entries()){
 const requested=[2,3,1][i];
 for(const saved of [true,false])for(const chosen of [...samples.map(c=>c.code),'NONE'])for(const quantity of [0,1,2,3,4]){
  const valid=verdict({target:target.code,requested,chosen,saved,quantity});
  assert.equal(valid,Boolean(saved&&chosen===target.code&&quantity===requested));
  decisions++;if(valid)correct++;
 }
}
assert.equal(correct,3);assert.equal(decisions,120);
console.log(rendered+' generated enquiries matched the correct stall, product and quantity.');
console.log(calendars+' calendar entries retained product details and the 30-day interval.');
console.log('Scoring matrix of '+decisions+' cases accepted 3 valid combinations and rejected 117 invalid ones.');

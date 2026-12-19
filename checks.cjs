// Run with node checks.cjs. These are software checks, independent of participant data.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const code=html.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const {samples,qr,contact,calendar,draft,verdict}=new Function(code+';return {samples,qr,contact,calendar,draft,verdict}')();
let count=0;
function test(label,f){f();count++;console.log('PASS',label)}
const c=samples[0];
test('Unique stall codes',()=>assert.equal(new Set(samples.map(x=>x.code)).size,samples.length));
test('No live numbers in the fictional listings',()=>samples.forEach(x=>assert.equal(contact(x).includes('TEL;'),false)));
test('vCard preserves the item, area, maker and reference',()=>{
 for(const s of samples)for(const k of ['code','area','item','name'])assert(contact(s).includes(s[k]));
});
test('QR module dimensions and output values',()=>{
 for(const s of samples){
  const m=qr(contact(s));assert.equal(m.length,57);
  assert(m.every(row=>row.length===57&&row.every(x=>x===0||x===1)));
 }
});
test('Overlong QR input stops instead of losing contact data',()=>{qr('a'.repeat(270));assert.throws(()=>qr('a'.repeat(271)))});
test('Line breaks cannot create an extra phone field',()=>{
 assert(!contact({...c,name:'Sample\r\nTEL:invalid'}).includes('\r\nTEL:invalid'));
});
test('English and Arabic enquiries preserve seller, reference and requested amount',()=>{
 for(const ar of [true,false])for(const word of [c.name,c.code,c.item,'7'])assert(draft(c,7,ar).includes(word));
});
test('Positive whole-unit quantities only',()=>[0,-1,1.5,100,NaN].forEach(n=>assert.throws(()=>draft(c,n))));
test('Calendar reminder rolls into the following year',()=>{
 const s=calendar(c,new Date('2026-12-19T10:15:00Z'));
 assert(s.includes('DTSTART:20270118T101500Z'));assert(s.includes('BEGIN:VALARM'));
});
test('Wrong items, unfinished attempts and wrong quantities fail',()=>{
 const t={saved:true,chosen:'B07',target:'B07',quantity:3,requested:3};
 assert(verdict(t));for(const patch of [{chosen:'NONE'},{quantity:1},{chosen:'A12'},{saved:false}])assert(!verdict({...t,...patch}));
});
console.log(count+' software checks passed. No participant sessions created.');

const test=require('node:test')
const assert=require('node:assert/strict')
const {convert,validate,deck}=require('./tools.cjs')
const api=require('ts-fsrs')
const sample=require('node:fs').readFileSync('sample.tsv','utf8')
for(const [input,expected] of [
  ['ni3 hao3','nǐ hǎo'],['Nv3','Nǚ'],['LU:4','LǛ'],['lü4','lǜ'],
  ['shui3','shuǐ'],['liu2','liú'],['ou3','ǒu'],['xue2','xué'],
  ['jiao4','jiào'],['ma0 ma5','ma ma'],['ni3hao3!','nǐ hǎo!'],
  ['Zhong1 guo2','Zhōng guó'],['lüe4','lüè']
]) test(input,()=>assert.equal(convert(input),expected))
for(const input of ['','ma6','ma','m3','ma33','nǐ3']) test('reject '+input,()=>assert.throws(()=>convert(input)))
for(const input of ['','猫\tmao1','猫\tmao1\t','猫\tmao9\tmèo','12\tmao1\tmèo','猫\tmao1\tmèo\tx']) test('bad row '+input,()=>assert.equal(validate(input).issues.length,1))
test('equivalent spellings',()=>assert.equal(validate('女\tnv3\tnữ\r\n女\tnü3\tnữ').issues.length,1))
test('distinct readings',()=>assert.equal(validate('行\txing2\tđược\n行\thang2\thàng').rows.length,2))
const {rows}=validate(sample)
test('sample',()=>assert.equal(rows.length,10))
const time=new Date('2026-01-01T00:00:00Z')
for(const n of [1,2,3,4]) test('grade '+n,()=>{
  const d=deck(api,rows,time)
  assert.ok(d.rate(n,time)>time)
  assert.equal(d.next().row.hanzi,'谢谢')
})
test('due guard and second review',()=>{
  const d=deck(api,rows.slice(0,1),time)
  assert.throws(()=>d.rate(0,time))
  const due=d.rate(3,time)
  assert.throws(()=>d.rate(3,time))
  assert.ok(d.rate(3,due)>due)
  assert.equal(d.next().card.reps,2)
})

const el = id => document.getElementById(id)
const tabs = [...document.querySelectorAll('nav button')]
function select(n) {
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
  document.querySelectorAll('section').forEach((s,i)=>s.hidden = i!==n)
}
tabs.forEach((b,i)=>b.onclick=()=>select(i))
function update() {
  try { el('target').textContent=convert(el('source').value) }
  catch(e) { el('target').textContent=e.message }
}
el('source').oninput=update
document.querySelectorAll('section:first-of-type button').forEach(b=>b.onclick=()=>{
  el('source').value=b.textContent
  update()
})
update()
el('list').value=sample
function check() {
  const {rows,issues}=validate(el('list').value)
  el('status').textContent=[rows.length+' dòng hợp lệ · '+issues.length+' lỗi',...issues].join('\n')
  return issues.length ? null : rows
}
el('check').onclick=check
el('list').oninput=()=>el('status').textContent=''
el('restore').onclick=()=>{el('list').value=sample;check()}
let rows=check(), session, reviews=0, timer
const dateText=d=>d.toLocaleString('vi-VN')
function render() {
  clearTimeout(timer)
  const {row,card}=session.next()
  const delay=card.due-Date.now()
  el('count').textContent=rows.length+' thẻ · '+reviews+' lượt ôn'
  el('word').textContent=delay>0?'✓':row.hanzi
  el('details').textContent=delay>0?'Lượt tiếp theo lúc '+dateText(card.due):''
  el('show').hidden=delay>0
  el('grades').hidden=true
  if (delay>0) timer=setTimeout(render,Math.min(delay+50,86400000))
}
function start(data) {
  if (reviews && !confirm('Đặt lại lịch ôn của bộ thẻ hiện tại?')) return false
  rows=data
  session=deck(FSRS,rows)
  reviews=0
  el('feedback').textContent=''
  render()
  return true
}
el('use').onclick=()=>{const data=check();if(data && start(data)) select(2)}
el('reset').onclick=()=>start(rows)
el('show').onclick=()=>{
  const {row}=session.next()
  el('details').textContent=row.pinyin+'\n'+row.meaning
  el('show').hidden=true
  el('grades').hidden=false
}
;[...el('grades').children].forEach((b,i)=>b.onclick=()=>{
  if(el('grades').hidden) return
  const word=session.next().row.hanzi
  const due=session.rate(i+1)
  reviews++
  el('feedback').textContent=word+' · Ôn lại lúc '+dateText(due)
  render()
})
start(rows)

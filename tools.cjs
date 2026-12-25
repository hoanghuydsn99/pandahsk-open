// Numeric pinyin. A syllable must end with a tone digit.
const marks = ['','\u0304','\u0301','\u030c','\u0300','']
function syllable(token) {
  const raw = token.normalize('NFC').replace(/u:|v/gi, s => s[0] === s[0].toUpperCase() ? 'Ü' : 'ü')
  if (!/^[a-zü]+[0-5]$/i.test(raw)) throw Error('Kiểm tra âm tiết “'+token+'”. Mỗi âm tiết cần một số từ 0 đến 5.')
  const base = raw.slice(0,-1)
  const lower = base.toLowerCase()
  // Prefer a, then e, then o in ou. Otherwise mark the last vowel.
  const i = lower.includes('a') ? lower.indexOf('a') :
    lower.includes('e') ? lower.indexOf('e') :
    lower.includes('ou') ? lower.indexOf('ou') : lower.search(/[iouü](?!.*[iouü])/)
  if (i < 0) throw Error('Thiếu nguyên âm trong “'+token+'”.')
  return (base.slice(0,i+1)+marks[raw.at(-1)]+base.slice(i+1)).normalize('NFC')
}
function convert(text) {
  if (!text.trim()) throw Error('Nhập Pinyin có số thanh.')
  return text.trim().replace(/[^\s,，。.!！?？、'’\-]+/gu, chunk => {
    const parts = chunk.match(/[^0-9]*[0-9]|[^0-9]+$/gu)
    return parts.map(syllable).join(' ')
  })
}
// TSV columns: hanzi, numeric pinyin, Vietnamese meaning.
function validate(text) {
  const seen = new Map(), issues = [], rows = []
  text.split(/\r?\n/).forEach((line,index) => {
    if (!line.trim()) return
    const fields = line.split('\t').map(x => x.trim().normalize('NFC'))
    const [hanzi, numeric, meaning] = fields
    const report = msg => issues.push('Dòng '+(index+1)+' · '+msg)
    if (fields.length !== 3 || fields.some(x=>!x)) return report('Cần đủ 3 cột, cách nhau bằng Tab.')
    if (!/^\p{Script=Han}+$/u.test(hanzi)) return report('Cột đầu chỉ chứa chữ Hán.')
    if (!/^[a-zü:0-5]+(?:[ '-][a-zü:0-5]+)*$/i.test(numeric)) return report('Pinyin cần dùng dạng số.')
    let pinyin
    try { pinyin = convert(numeric) } catch(e) { return report(e.message) }
    const id = hanzi+'|'+pinyin.toLowerCase().replace(/[ '-]/g,'')
    if (seen.has(id)) return report('Trùng chữ và cách đọc với dòng '+seen.get(id)+'.')
    seen.set(id,index+1)
    rows.push({hanzi,pinyin,meaning})
  })
  if (!rows.length && !issues.length) issues.push('Chưa có dữ liệu.')
  return {rows,issues}
}
function deck(api, rows, start = new Date()) {
  const scheduler = api.fsrs({enable_fuzz:false})
  const cards = rows.map(row=>({row,card:api.createEmptyCard(start)}))
  const next = () => cards.reduce((a,b)=>a.card.due <= b.card.due ? a : b)
  function rate(grade, now = new Date()) {
    if (![1,2,3,4].includes(grade)) throw Error('Invalid grade')
    const item = next()
    if (now < item.card.due) throw Error('Not due')
    item.card = scheduler.repeat(item.card,now)[grade].card
    return item.card.due
  }
  return {next,rate}
}
if (typeof module !== 'undefined') module.exports = {convert,validate,deck}

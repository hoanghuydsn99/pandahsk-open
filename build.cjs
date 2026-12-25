const {readFileSync,writeFileSync} = require('node:fs')
const read = path => readFileSync(path,'utf8').replaceAll('\r\n','\n')
const lib = 'node_modules/ts-fsrs/'
const scripts = [read(lib+'dist/index.umd.js').replace(/^\/\/# sourceMappingURL=.*$/gm,''),
  read('tools.cjs'), 'const sample = '+JSON.stringify(read('sample.tsv')), read('ui.js')]
const notices = ['LICENSE',lib+'LICENSE','node_modules/@open-spaced-repetition/srs-kit/LICENSE'].map(read)
writeFileSync('index.html',read('template.html').replace('<!--APP-->',()=>'<script>\n'+scripts.join('\n;\n')+'\n</script>\n<!--\n'+notices.join('\n')+'\n-->'))

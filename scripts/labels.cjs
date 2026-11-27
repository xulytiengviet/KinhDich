// node scripts/labels.cjs ../B27/cvnss.cjs
const {fromCqn,fromCvss} = require(require('node:path').resolve(process.argv[2]))
async function main(){
  const {entries} = await import('../catalog.mjs')
  const labels = entries.map(([name]) => {
    const words=name.toLowerCase().split(' ')
    const codes=words.map(w=>fromCqn(w).cvss)
    return {cvss:codes.join(' '),verified:codes.every((c,i)=>fromCvss(c).cqn===words[i])}
  })
  require('node:fs').writeFileSync(new URL('../labels.mjs',require('node:url').pathToFileURL(__filename)), 'export const labels = '+JSON.stringify(labels,null,2)+'\n')
}
main().catch(e=>{console.error(e);process.exitCode=1})

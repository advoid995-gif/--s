import fs from 'node:fs'
import vm from 'node:vm'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const ctx={window:{}}
const read=name=>fs.readFileSync('src/'+name+'.js','utf8')
for(const file of ['voiceIndex','castIndex','v4guide']) vm.runInNewContext(read(file),ctx)
const v=read('voice')
vm.runInNewContext('const root=window;'+v.slice(v.indexOf('  const index='),v.indexOf('  function dateVoice'))+';window.check=index',ctx)
const {check,DameiSeat,DameiGuide}=ctx.window
assert.equal(Object.keys(DameiGuide.lessons).length,36)
const bad=[]
for(const [id,clip] of check){
 const file='assets/'+clip.path
 if(!fs.existsSync(file)||createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==clip.cacheKey.split(':').pop())bad.push(id)
}
for(const r of DameiSeat.roster)for(const key of r.assets)assert.ok(fs.existsSync('assets/seat5/'+key),key)
console.log(check.size,'voices',DameiSeat.roster.length,'characters',bad.length,'errors')
assert.deepEqual(bad,[])

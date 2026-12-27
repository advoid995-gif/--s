import fs from 'node:fs'
import {asset} from '../src/assets.mjs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const read = name => fs.readFileSync('src/'+name,'utf8')
const app=read('App.svelte')
const scripts=[]
function add(js){
  new Function(js)
  scripts.push('<script>'+js.replaceAll('</script','<\\/script')+'</script>')
}
add(asset.toString()+';const onMount = start => start()')
for(const [,file] of app.matchAll(/import '\.\/(.+?\.js)'/g)){
  add(read(file).replace("import { asset } from './assets.mjs'",''))
}
add(app.slice(app.indexOf('window.__atbBootstrap'),app.indexOf('</script>')))
const css=app.split(':global {')[1].split('</style>')[0].trim().slice(0,-1)
const body=app.split('</script>')[1].split('<style>')[0]
fs.mkdirSync('dist',{recursive:true})
fs.cpSync('assets','dist/assets',{recursive:true})
fs.writeFileSync('dist/index.html','<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>大美牌</title><style>'+css+'</style>'+body+scripts.join('\n')+'</html>')

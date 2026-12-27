;(()=>{
const sets=window.DameiFaceData, key='damei.faceTheme.v1', suits='HCDS', modes=['8BitDeck.png','8BitDeck_opt2.png']
const ready=Promise.all(sets.slice(1).map(async s=>{
  try{
    const imgs=await Promise.all(s.src.map(async src=>{
      const img=new Image();img.src=src;await img.decode()
      if(img.width!==426||img.height!==760)throw Error('size')
      return img
    }))
    if(imgs.length===2)s.imgs=imgs
  }catch{console.warn('缺少牌面',s.id)}
}))
function canvas(){
  const c=document.createElement('canvas');c.width=426;c.height=760;return c
}
let current=[],dialog
function resolve(ids){return Array.from(suits,(_,i)=>sets.find(s=>s.id===ids?.[i]&&s.imgs)||sets[0])}
function prefs(){try{return resolve(JSON.parse(localStorage.getItem(key)))}catch{return resolve()}}
function tile(s,row,col,v=0){
  const c=canvas();c.width=142;c.height=190
  c.getContext('2d').drawImage(s.imgs[v],142*col,190*row,142,190,0,0,142,190)
  return c
}
function actor(code){
  const r=suits.indexOf(code[0]),s=current[r],i=r*3+'JQK'.indexOf(code[2])
  if(s&&s!==sets[0])return {name:s.names[i],art:'jqk/'+s.id+'/'+i}
}
function portrait(id){
  if(!id?.startsWith('jqk/'))return
  const [,name,i]=id.split('/'),s=sets.find(x=>x.id===name)
  if(s?.imgs)return tile(s,Math.floor(i/3),i%3)
}
function patch(files){
  const cb='functions/button_callbacks.lua',misc='functions/misc_functions.lua'
  files[cb]=files[cb].replace('G.FUNCS.customize_deck = function(e)',`G.FUNCS.customize_deck = function(e)
  if DAMEI_PICK(G.SETTINGS.colourblind_option or false,G.STAGE==G.STAGES.RUN) then return end`)
  files['game.lua']=files['game.lua'].replace('function DameiEvents.reset(start, resumed)',`function DameiEvents.reset(start, resumed)
    local ids=DAMEI_FACES(start or false,resumed or false,start and G.GAME.dameiFaces or '')
    if start then G.GAME.dameiFaces=ids end
    G.dameiRows={}
    local n=0
    for id in string.gmatch(ids,'[^,]+') do
      n=n+1
      G.dameiRows[({'Hearts','Clubs','Diamonds','Spades'})[n]]=true
    end`)
  files[misc]=files[misc].replace('if G.SETTINGS.CUSTOM_DECK and G.SETTINGS.CUSTOM_DECK.Collabs[_front.suit]', 'if not (G.dameiRows and G.dameiRows[_front.suit]) and G.SETTINGS.CUSTOM_DECK and G.SETTINGS.CUSTOM_DECK.Collabs[_front.suit]')
}
function bind(host,g,rt){
  const enabled=modes.every(m=>window.DameiArt[m])
  if(enabled)sets[0].imgs=modes.map(m=>{
    const c=canvas();c.getContext('2d').drawImage(window.DameiArt[m],-1278,0);return c
  })
  host.setGlobalFn('DAMEI_PICK',(contrast,playing)=>{if(!enabled)return false;openPicker(+contrast,playing,host);return true})
  host.setGlobalFn('DAMEI_FACES',(start,resume,saved)=>{
    dialog?.close()
    if(!enabled)return ''
    const next=!start?resolve():resume?resolve(typeof saved==='string'?saved.split(','):[]):prefs()
    if(next.some((s,i)=>s!==(current[i]||sets[0]))){
      g.flush()
      const gl=g.gl
      modes.forEach((m,v)=>{
        const c=canvas(),ctx=c.getContext('2d')
        next.forEach((s,i)=>ctx.drawImage(s.imgs[v],0,i*190,426,190,0,i*190,426,190))
        gl.bindTexture(gl.TEXTURE_2D,g.textures[rt.images[m].handle].tex)
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)
        gl.texSubImage2D(gl.TEXTURE_2D,0,1278,0,gl.RGBA,gl.UNSIGNED_BYTE,c)
      })
      g.curTex=null
    }
    current=next
    return current.map(s=>s.id).join(',')
  })
}
function openPicker(v,playing,host){
  const initialContrast=v
  if(dialog?.open)return
  let draft=prefs()
  const d=dialog=document.createElement('dialog')
  d.id='jqk-picker'
  d.innerHTML=`<style>
#jqk-picker{box-sizing:border-box;width:min(760px,96vw);max-height:94dvh;padding:16px;background:#10152d;color:#fff1d1;border:2px solid #ffe9b8;border-radius:14px;font:bold clamp(13px,1.6vw,17px) system-ui;overflow:auto}
#jqk-picker::backdrop{background:#060a19cc}
#jqk-picker header,#jqk-picker footer,#jqk-picker nav,#jqk-picker section{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:6px 0}
#jqk-picker header{justify-content:space-between;color:#ffdb79}
#jqk-picker button,#jqk-picker select{background:#202d4b;border:1px solid #7285a6;color:inherit;font:inherit;padding:7px;border-radius:6px;cursor:pointer}
#jqk-picker button[aria-pressed=true],#jqk-picker button:last-child.apply{background:#c71945;border-color:#ffe199}
#jqk-picker section{display:grid;grid-template-columns:auto 1fr auto;background:#18243b;padding:6px;border-radius:8px}
#jqk-picker canvas{background:#fffaf1;border-radius:5%;width:clamp(34px,min(8vw,10vh),83px);height:auto;vertical-align:middle;margin-left:-8%;box-shadow:1px 2px 4px #0006}
#jqk-picker aside{padding-left:12%;white-space:nowrap;text-align:right}
#jqk-picker small{display:block;margin-top:4px}
#jqk-picker footer{justify-content:flex-end}#jqk-picker select{max-width:34vw}
@media(max-width:550px){#jqk-picker{padding:8px}#jqk-picker small{grid-column:1/-1}#jqk-picker nav button{flex:1;padding:5px 2px}}
</style><header>J/Q/K · 主题牌面<span></span></header><nav></nav><main></main><footer><label><input type="checkbox"> 高对比度卡牌</label><button>恢复原版</button><button>取消</button><button class="apply">应用</button></footer>`
  const q=t=>d.querySelector(t)
  const contrast=q('input')
  contrast.checked=!!v
  contrast.onchange=()=>{v=+contrast.checked;draw()}
  function draw(){
    const same=draft.every(s=>s===draft[0])
    q('span').textContent=(same?draft[0].label:'自定义')+' · '+(playing?'下局生效':'新开局生效')
    q('nav').replaceChildren(...sets.map(s=>{
      const b=document.createElement('button'),on=same&&draft[0]===s
      b.textContent=(on?'✓ ':'')+s.label;b.disabled=!s.imgs;b.setAttribute('aria-pressed',on)
      b.onclick=()=>{draft.fill(s);draw()};return b
    }))
    q('main').replaceChildren(...draft.map((s,i)=>{
      const row=document.createElement('section')
      row.innerHTML='<b></b><div><select></select><small></small></div><aside></aside>'
      row.firstChild.textContent=['♥ 红桃','♣ 梅花','♦ 方块','♠ 黑桃'][i]
      const select=row.querySelector('select')
      select.setAttribute('aria-label',row.firstChild.textContent)
      sets.forEach(t=>{const opt=new Option(t.series[i],t.id,false,t===s);opt.disabled=!t.imgs;select.add(opt)})
      select.onchange=()=>{draft[i]=sets[select.selectedIndex];draw()}
      row.querySelector('small').textContent=s.names.slice(3*i,3*i+3).join(' · ')
      for(let j=0;j<3;j++)row.lastChild.append(tile(s,i,j,v))
      return row
    }))
  }
  const [reset,cancel,apply]=d.querySelectorAll('footer button')
  reset.onclick=()=>{draft=resolve();draw()};cancel.onclick=()=>d.close()
  apply.onclick=()=>{try{localStorage.setItem(key,JSON.stringify(draft.map(s=>s.id)))
    if(v!==initialContrast)host.run('G.SETTINGS.colourblind_option='+String(!!v)+';G.FUNCS.refresh_contrast_mode();G:save_settings()','jqkContrast')
    d.close()}catch{q('span').textContent='保存失败，请检查浏览器存储权限'}}
  d.onkeydown=d.onkeyup=e=>e.stopPropagation()
  d.onclose=()=>{d.remove();document.querySelector('#game')?.focus()}
  document.body.append(d);draw();d.showModal()
}
window.DameiFaces={ready,actor,portrait}
window.ATBDusk.views.push({patch,bind})
})()

;(()=>{
const style=`
#journal .crew, #journal .award, #journal .burst, #journal .welcome{
  color:#fff2d1;font:800 clamp(13px,1.25vw,24px)/1.2 system-ui;box-sizing:border-box
}
#journal :is(.crew,.award,.burst,.welcome) *{box-sizing:border-box}
#journal :is(.crew,.award,.welcome) button{
  font:inherit;cursor:pointer;color:inherit;background:none;border:0;pointer-events:auto;
  touch-action:manipulation;min-height:44px;padding:0;text-shadow:0 2px 2px #101129
}
#journal :is(.crew,.award,.welcome) button:focus-visible{outline:3px solid #ffce54;outline-offset:1px}
#journal :is(.crew,.award) button:disabled{opacity:.57;cursor:default}
#journal :is(.crew,.award) button:hover:not(:disabled){filter:brightness(1.17)}
#journal .crew:not([hidden]){
  position:fixed;inset:0;pointer-events:auto;display:grid;grid-template-columns:33% 67%;
  background:#0b3240 center/cover no-repeat;isolation:isolate;overflow:hidden
}
#journal .crew .crewTable{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;pointer-events:none}
#journal .crew::before{
  content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(110deg,transparent 18%,#05132e80 48%,#031929a8)
}
#journal .crew::after{
  content:'';position:absolute;z-index:-1;inset:10% -14% -25% 30%;
  background:radial-gradient(ellipse at 40% 40%,#0e4e4b,#042e34 70%);
  border:3px solid #ffe4a0;box-shadow:0 0 0 7px #612b26,0 0 0 10px #151023;
  border-radius:30% 40% 0 0/16% 18% 0 0;transform:rotate(-4deg)
}
#journal .preview{align-self:end;position:relative;text-align:center;min-width:0;height:82%;display:grid;place-items:center}
#journal .preview .greeting{position:absolute;top:-8%;left:5%;width:94%;text-align:center;z-index:2;color:#fff3cd;text-shadow:0 2px 4px #100615,0 0 9px #000;overflow-wrap:anywhere}
@media(max-aspect-ratio:1/1){#journal .crew .preview .greeting{top:10%;left:50%;width:48%;font-size:12px}}
#journal .preview::after{content:'';position:absolute;inset:84% -3% 0 -3%;background:linear-gradient(#e9a053,#62321c 8%,#281823 34%,#084041 37%);transform:skewY(-5deg)}
#journal .preview .art{width:84%;max-width:43vh;height:auto;aspect-ratio:3/4;transform:rotate(-5deg);border:4px solid #ffe5a5;box-shadow:0 10px 24px #0c1228aa;border-radius:5%;overflow:hidden;background:#141733}
#journal .preview .art.bustArt{width:103%;max-width:59vh;transform:none;border:0;box-shadow:none;background:none}
#journal .crew .art canvas,#journal .award .art canvas,#journal .burst canvas,#journal .welcome canvas{
  display:block;width:100%!important;height:100%!important;object-fit:contain;transform:none!important;
  border-radius:0!important;margin:0!important;box-shadow:none!important;image-rendering:auto
}
#journal .art .pairArt{width:200%;height:auto;max-width:none;display:block;image-rendering:auto}
#journal .preview .plate{
  position:absolute;z-index:1;bottom:10%;max-width:96%;display:flex;align-items:center;
  padding:0 .6em 0 1em;background:#14152b;transform:skew(-9deg);font-size:1.45em;
  border:2px solid #ffdf98;box-shadow:0 5px #150e22;overflow-wrap:anywhere
}
#journal .crew .starBtn{color:#ffd25d;min-width:44px;font-size:1.17em}
#journal .crew .shelf{display:grid;padding:2.6vh 3vw 2.8vh 0;grid-template-rows:auto minmax(0,1fr) auto;gap:2.1vh;min-width:0;min-height:0}
#journal .crew .toolbar,#journal .crew .pager{display:flex;align-items:center;gap:.45em}
#journal .crew .heading{margin:0 auto 0 0;font-size:min(3vw,5.8vh);font-style:italic;text-shadow:0 .09em #150f27,0 .15em #9d193b;white-space:nowrap}
#journal .crew .tool{min-width:44px;font-size:1.5em}
#journal .crew .tool[aria-pressed=true]{color:#ffcf50}
#journal .crew .exit{background:#c71540;transform:skew(-8deg);border:2px solid #fff2d0;order:5}
#journal .crew .find{width:min(13vw,220px);font:inherit;color:white;background:#10172be6;border:1px solid #dfc08c;padding:.5em}
#journal .crew .cards{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,minmax(0,1fr));gap:2vh 1.15vw;align-items:center;justify-items:center;min-height:0}
#journal .crew :is(.pick,.backDesign){
  position:relative;aspect-ratio:3/4;width:100%;max-width:26vh;max-height:100%;min-height:0;
  border:2px solid #ffe5bc;border-radius:5%;background:linear-gradient(125deg,#30152e,#101733);
  box-shadow:0 5px 0 #07102199;transition:transform .12s
}
#journal .crew .backDesign{display:grid;place-items:center;background:repeating-linear-gradient(45deg,#0d253980 0 4px,#14304d80 4px 6px);border:2px solid #ffedc338;box-shadow:inset 0 0 0 4px #09243190;color:#ffedc342;font-size:clamp(20px,4vw,65px)}
#journal .crew .pick .art{position:absolute;inset:0;border-radius:4%;overflow:hidden}
#journal .crew .pick[aria-pressed=true]{border-color:#fff2aa;box-shadow:0 0 0 3px #ffbd25,0 0 15px #fbad2e;transform:translateY(-1%)}
#journal .crew .check{position:absolute;right:-5%;top:-4%;background:#15132c;border:2px solid #ffcf52;color:#ffcf52;border-radius:50%;width:1.7em;line-height:1.5em;font-size:1.24em}
#journal .crew .label{position:absolute;bottom:0;right:0;width:97%;padding:.22em .3em .24em .55em;clip-path:polygon(7% 0,100% 0,100% 100%,0 100%);background:linear-gradient(115deg,#12152bef 86%,#dc1646 86% 90%,#10132c 90% 92%,#dc1646 92% 96%,#10132c 96%);font-size:clamp(12px,1.38vw,27px);font-style:italic;overflow-wrap:anywhere}
#journal .crew .long{font-size:clamp(10px,1vw,19px)}
#journal .crew .pager{justify-content:center;gap:2vw}
#journal .crew .apply,#journal .award .apply{
  background:#d11643;transform:skew(-9deg);border:2px solid #fff2ce;box-shadow:0 4px #1b1525;
  min-width:40%;font-size:min(2.4vw,4.5vh);padding:.35em 1em
}
#journal .crew .prefs{position:absolute;top:2.5%;left:2%;z-index:3;display:flex;align-items:start;gap:.3em}
#journal .crew .prefs button{background:#0c132bda;padding:0 .7em}
#journal .crew .options:not([hidden]){display:grid;gap:2px;border:1px solid #dfc597;background:#15182d}
#journal .crew .empty{grid-area:1/1/3/-1;text-align:center}
#journal .crew .empty button{display:block;color:#ffcf50;margin:auto}
#journal .welcome{display:flex;align-items:center;gap:.65em;justify-content:flex-end}
#journal .welcome .hello{color:#ffefd0;font-style:italic;text-shadow:0 2px 4px black,0 0 8px #130a1b;animation:helloFade 3.6s both}
@keyframes helloFade{0%,75%{opacity:1}100%{opacity:0}}
#journal .welcome .chip{
  width:clamp(44px,7vw,13vh);aspect-ratio:1;border-radius:50%;padding:clamp(4px,.55vw,1.1vh);
  border:2px solid #ffc672;box-shadow:0 4px 0 #311221,0 5px 12px #19152acc;
  background:repeating-conic-gradient(#fee3a6 0deg 14deg,#9b1934 14deg 45deg);flex-shrink:0
}
#journal .welcome .chip .art{overflow:hidden;display:block;width:100%;height:100%;border-radius:50%;background:#2a1326}
#journal .welcome .chip canvas{object-fit:cover;object-position:50% 25%}
#journal .burst:not(:empty){
  pointer-events:none;position:absolute;left:54%;top:39%;transform:translate(-50%,-50%) skew(-8deg);
  display:flex;align-items:center;gap:.6em;background:linear-gradient(110deg,transparent,#100e27 15% 86%,transparent);
  padding:0 1.4em;text-align:center;text-shadow:0 3px #0e0920;white-space:nowrap;
  font-size:clamp(11px,min(1.36vw,2.55vh),28px);border-bottom:2px solid #ffde9b
}
#journal .burst .art{height:4.8em;aspect-ratio:3/4;border-radius:.22em;overflow:hidden;border:2px solid #ffdb98;transform:rotate(5deg)}
#journal .burst b{font-size:2.34em;letter-spacing:-.04em}
#journal .burst small{display:block;font-size:.92em}
#journal .burst em{color:#ffe58f;background:#bb1436;padding:.16em .42em}
#journal .burst.high{background:linear-gradient(110deg,#160d27,#ad1437,#140d2b);border:4px double #ffdb80}
#journal .burst.compact{font-size:clamp(10px,1.05vw,20px);padding:.1em .65em}
#journal .burst.compact .art{height:3em}
@media(prefers-reduced-motion:no-preference){
  #journal .burst:not(:empty){animation:scoreIn .13s ease-out}
  @keyframes scoreIn{from{opacity:.3;transform:translate(-44%,-50%) skew(-8deg)}}
}
#journal .award:not([hidden]){
  position:absolute;pointer-events:auto;left:calc(50% - min(32.7vw,58vh));top:10.5%;width:min(26.6vw,47.2vh);height:78%;
  padding:1.3vh 1vw;display:flex;align-items:center;justify-content:space-evenly;flex-direction:column;
  background:radial-gradient(ellipse,#69304a 0%,#19152d 62%);border:2px solid #be2546;overflow:auto;text-align:center;
  font-size:clamp(11px,min(1.33vw,2.5vh),25px)
}
#journal .award .back{align-self:start;min-height:24px;font-size:.85em}
#journal .award strong{font-size:1.55em;color:#ffe6a8;font-style:italic}
#journal .award .art{aspect-ratio:3/4;height:47%;min-height:0;flex-shrink:1;border:3px double #ffd16b;box-shadow:0 0 24px #fd974a55;border-radius:6%;overflow:hidden}
#journal .award .apply{font-size:1em;background:#17142a;border-color:#ffc364}
#journal .award .why{font-size:.83em;color:#ffd675;min-height:28px}
#journal .award .proof{font-size:.9em}
@media(max-aspect-ratio:1/1){
  body:has(#journal .crew:not([hidden])) .atb-rotate{display:none!important}
  #journal .crew:not([hidden]){grid-template-columns:100%;grid-template-rows:28% minmax(0,1fr)}
  #journal .crew .preview{height:100%;width:100%;overflow:hidden;justify-items:start}
  #journal .crew .preview .art{height:89%;width:auto;margin-left:10%}
  #journal .crew .preview .art.bustArt{height:100%;transform:translateY(2%)}
  #journal .crew .preview .plate{right:4%;max-width:49%;bottom:21%;font-size:1.18em}
  #journal .crew .preview::after{inset:86% -4% -20%}
  #journal .crew .shelf{padding:1% 4% 2%;gap:1vh;background:#05363a}
  #journal .crew .cards{grid-template-columns:repeat(2,1fr);gap:1.5vh 3vw}
  #journal .crew :is(.pick,.backDesign){max-width:19vh}
  #journal .crew .heading{font-size:4.8vw}
  #journal .crew .toolbar{gap:0}
  #journal .crew .find{flex:1;width:1px}
  #journal .crew .find:not([hidden])~.heading{display:none}
  #journal .crew .apply{font-size:1.3em}
  #journal .award:not([hidden]){left:0;top:0;height:48%;width:100%;font-size:clamp(12px,3.1vw,16px)}
  #journal .welcome .hello{display:none}
}
`
function setup({ui,panel,dock,flash,face,artURL,db,close,page,commit,handLabel,activeHome,person,greet,stopPreview}){
  const make=(el,tag,cls,label)=>{
    const n=document.createElement(tag)
    n.className=cls
    if(label)n.textContent=label
    el.append(n)
    return n
  }
  make(ui,'style','',style)
  const button=(el,cls,text,title,fn)=>{
    const b=make(el,'button',cls,text)
    b.type='button';b.title=title;b.setAttribute('aria-label',title);b.onclick=fn
    return b
  }
  function picture(el,name,onError,frame=0){
    const box=make(el,'span','art')
    const pose=window.DameiSeat?.portrait(name,frame)
    if(pose){
      box.classList.add('bustArt')
      box.append(pose)
      pose.addEventListener('error',()=>{if(box.isConnected){box.textContent='♠';onError?.()}},true)
      return box
    }
    if(name==='蕾塞'){
      box.classList.add('bustArt')
      const img=make(box,'img','pairArt')
      img.alt=name;img.decoding='async';img.draggable=false
      img.onerror=()=>{
        if(!img.isConnected)return
        const alt=face(name)
        box.classList.remove('bustArt')
        box.replaceChildren(alt||'♠')
        if(!alt)onError?.()
      }
      img.src=artURL()
      return box
    }
    const card=face(name)
    if(card)box.append(card)
    else {box.textContent='♠';onError?.()}
    return box
  }
  function welcome(who){
    const wrap=make(dock,'div','welcome')
    const caption=make(wrap,'span','hello')
    const chip=button(wrap,'chip','','换人 · '+who,()=>select())
    picture(chip,who)
    return caption
  }
  function select(initial=activeHome(),back=close){
    page('选择看板娘',back)
    panel.replaceChildren();panel.style.cssText='';panel.className='crew'
    const table=make(panel,'img','crewTable')
    table.alt='';table.draggable=false;table.decoding='async';table.src=artURL('skin/ink1/table.webp')
    const small=matchMedia('(max-aspect-ratio:1/1)')
    let selected=initial,offset=0,stars=false,visible=[]
    const active=activeHome()
    const all=window.DameiSeat?.roster.filter(r=>r.name==='蕾塞'||db.people[r.name]).map(r=>r.name)||['蕾塞']
    const marked=name=>name==='蕾塞'?db.rezeStar??db.people[name]?.star:db.people[name]?.star
    const preview=make(panel,'div','preview')
    const shelf=make(panel,'div','shelf')
    const bar=make(shelf,'div','toolbar')
    const exit=button(bar,'tool exit','×','关闭',back)
    const find=make(bar,'input','find')
    find.hidden=true;find.placeholder='搜索人物';find.type='search';find.setAttribute('aria-label','搜索已相遇的人物')
    find.oninput=()=>filter()
    make(bar,'h2','heading','选择看板娘')
    const star=button(bar,'tool','☆','只看星标',()=>{stars=!stars;filter()})
    const search=button(bar,'tool','','搜索',()=>{
      find.hidden=!find.hidden
      if(!find.hidden)find.focus()
      else {find.value='';filter()}
    })
    search.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" fill="none"><circle cx="10" cy="10" r="7"/><path d="M15 15L23 23"/></svg>'
    const grid=make(shelf,'div','cards')
    const pager=make(shelf,'div','pager')
    const prev=button(pager,'tool','‹','上一页',()=>turn(-1))
    const apply=button(pager,'apply','确认选择','确认选择',()=>{
      if(!selected||apply.disabled)return
      db.home=selected;commit(true);back()
    })
    const next=button(pager,'tool','›','下一页',()=>turn(1))
    const prefs=make(panel,'div','prefs')
    button(prefs,'tool','⋯','显示设置',()=>{opts.hidden=!opts.hidden})
    const opts=make(prefs,'div','options')
    opts.hidden=true
    button(opts,'','恢复默认','恢复默认',()=>{delete db.home;commit(true);back()})
    const greeting=button(opts,'','','切换首页问候',()=>{db.hide=!db.hide;commit();labels()})
    const cut=button(opts,'','','切换爆分切入',()=>{db.cut=((db.cut||0)+1)%3;commit();labels()})
    function labels(){
      greeting.textContent=db.hide?'显示问候':'隐藏问候'
      cut.textContent='爆分切入 · '+['关','精简','完整'][db.cut||0]
    }
    labels()
    function choose(name,manual=false){
      stopPreview()
      opts.hidden=true
      selected=name
      for(const b of grid.querySelectorAll('.pick'))b.setAttribute('aria-pressed',String(b.dataset.name===name))
      preview.replaceChildren()
      apply.disabled=!name||name===active
      apply.textContent=name===active?'当前看板娘':'确认选择'
      if(!name)return
      picture(preview,name,()=>{apply.disabled=true;apply.textContent='暂无卡面'},manual?2:0)
      if(manual)greet(name,make(preview,'div','greeting'))
      const plate=make(preview,'div','plate',name)
      button(plate,'starBtn',marked(name)?'★':'☆',marked(name)?'取消星标':'添加星标',()=>{
        if(name==='蕾塞')db.rezeStar=!marked(name)
        else db.people[name].star=!marked(name)
        commit();filter(name)
      })
    }
    function draw(){
      const count=small.matches?4:8
      const batch=visible.slice(offset,offset+count)
      prev.disabled=offset===0;next.disabled=offset+count>=visible.length
      grid.replaceChildren()
      for(const name of batch){
        const b=button(grid,'pick','',name,()=>choose(name,true))
        b.dataset.name=name
        picture(b,name)
        make(b,'span','label'+(name.length>5?' long':''),name)
        if(active===name)make(b,'span','check','✓')
      }
      if(batch.length&&!stars&&!find.value.trim()){
        for(let i=batch.length;i<count;i++)make(grid,'div','backDesign','♠').setAttribute('aria-hidden','true')
      }
      if(!batch.length){
        const empty=make(grid,'div','empty','没有匹配的人物')
        button(empty,'','清空筛选','清空筛选',()=>{find.value='';stars=false;filter(active)})
      }
      choose(batch.includes(selected)?selected:batch[0])
    }
    function turn(direction){offset+=direction*(small.matches?4:8);draw()}
    function filter(prefer=selected){
      const key=find.value.trim().replace('雷塞','蕾塞')
      visible=all.filter(name=>name.includes(key)&&(!stars||marked(name)))
      star.setAttribute('aria-pressed',String(stars));star.textContent=stars?'★':'☆'
      selected=prefer
      const count=small.matches?4:8
      offset=Math.floor(Math.max(0,visible.indexOf(prefer))/count)*count
      draw()
    }
    filter();exit.focus({preventScroll:true})
    // Rebuild only at the portrait/landscape breakpoint.
    const resize=()=>filter()
    small.addEventListener('change',resize)
    panel.cleanup=()=>small.removeEventListener('change',resize)
  }
  function award(r){
    const x=r.partner
    if(!x)return
    page('本局搭档')
    panel.replaceChildren();panel.style.cssText='';panel.className='award'
    button(panel,'back','‹ 返回','返回',close)
    make(panel,'strong','',x.best?'最佳搭档':'本局最长陪伴')
    const art=picture(panel,x.who)
    button(panel,'why',x.who+' ›','人物详情',()=>person(x.who,()=>award(r)))
    make(panel,'div','', '共同出牌 '+x.p+' 手 · 并肩 '+x.r.length+' 关')
    const why=button(panel,'why','为什么是她？','为什么是她？',()=>{
      proof.hidden=!proof.hidden;art.hidden=!proof.hidden
      why.textContent=proof.hidden?'为什么是她？':'收起'
    })
    const h=x.bestHand
    const proof=make(panel,'div','proof',(x.best?'按生效手数优先，本局生效 '+x.a+' 手。':'按陪伴手数、关数和首次参与顺序评选。')+
      (h?' 最佳出牌 · '+handLabel(h.type)+' '+h.score.toLocaleString()+' 分':''))
    proof.hidden=true
    if(window.DameiSeat?.roster.some(t=>t.name===x.who)){
      const current=activeHome()===x.who
      button(panel,'apply',current?'当前看板娘':'设为看板娘','设为看板娘',()=>select(x.who,()=>award(r))).disabled=current
    }
  }
  function burst({who,value,ratio,type,tier,compact,ms}){
    flash.replaceChildren()
    flash.className='burst'+(compact?' compact':'')+(tier===3?' high':'')
    if(who)picture(flash,who)
    const score=make(flash,'div','')
    make(score,'b','',value.toLocaleString())
    if(who)make(score,'small','',who+' · '+handLabel(type))
    if(tier)make(flash,'em','', '目标 ×'+(Math.floor(ratio*10)/10))
    setTimeout(()=>{if(score.parentNode===flash)flash.replaceChildren()},ms)
  }
  return {welcome,select,award,burst}
}
window.DameiCompanion={setup}
})()

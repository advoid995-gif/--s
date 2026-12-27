import { asset } from './assets.mjs'
(function(root){
  'use strict';
  root.DameiSeat.portrait=(name,frame=0)=>{
    const row=root.DameiSeat.roster.find(person=>person.name===name);
    if(!row)return null;
    const [i,x,y,w,h]=row.frames[frame]||row.frames[0];
    const box=document.createElement('div'),img=new Image();
    box.style.cssText='position:relative;overflow:hidden;width:100%;aspect-ratio:'+w+'/'+h+';pointer-events:none';
    img.alt=name;
    img.draggable=false;
    img.style.cssText='position:absolute;max-width:none;max-height:none;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%;visibility:hidden';
    img.onload=()=>{
      img.style.width=100*img.naturalWidth/w+'%';
      img.style.height=100*img.naturalHeight/h+'%';
      img.style.visibility='visible';
    };
    img.src=asset('seat5/'+row.assets[i]);
    box.append(img);
    return box;
  };
  const index=new Map(),groups=new Map();
  for(const [id,seconds,db,event,hand,hash,path] of root.DameiVoiceIndex){
    const group=event==='hand'?'hand_'+hand:event;
    if(!groups.has(group))groups.set(group,[]);
    groups.get(group).push(id);
    index.set(id,{seconds,trim:10**(db/20),group,path,cacheKey:id+':'+hash});
  }
  const quips = {
    dq_1: [4.299, "5788ad2fef788f1f0455a645c8c546f75580e7d359a0b156f4e48f6b261751cb"],
    lq_1: [3.2, "161a65fcf705edab9c1b5260294fc03f0a97fa0571585817d2d66329034d8771"],
    lq_2: [3.093, "add02e95f96feb79b5c9b592372d5d25d9eb3ce71c4cb73737fe87a9f4cf4c64"],
    lq_3: [2.336, "8c784bce2266ec1ebc4f40eb745a438c8bc44991c770fb08cf7527367879a6dc"],
    lq_4: [4.693, "e7163e6c473f99e45c020890f3ab41b12ca6f26b3f9fefc4e9eb2b36e02cb73f"],
    lq_5: [2.901, "66df7997992f0e43012b1219d66acd4f13a5904b87256b8d44eb67751ef57727"],
    lq_6: [2.699, "eacfb2666f742e6f70aaf9bed511ab4fe04d74d60a33e56e3862ffef34bda23b"],
    lq_7: [2.944, "1461edb5cc28928faff8016f2bea5216a7ba9d28cd3250e5298f82a0adbc215e"],
    lq_8: [2.784, "35c9ca67d6733b244cb8cf9552e19acc60c4f67b03679640a525fd8c65fed172"],
    lq_9: [3.691, "07cc616c5cecc14a7ff41ea6e5b3953c5b1462e8a80161913e2c26b75ec0f2a2"],
    lq_10: [1.632, "0c20a5686e24f8ba62ed28cf6c71510b3c40c4b1176d2430af5cd89dc03e4643"],
    wq_1: [1.333, "e5f25ad9175ca1880a9c473d95699dfc7cd54d61f2e444879f0d6494af438b71"],
    wq_2: [1.109, "7e4c1941f1e47ddfb5020b427d6639577d94b2ad4701ead64d4560002a8ab83f"],
    wq_3: [2.955, "1232a6aebcd14538a0edad42629e9c50b3afc45313277f51120c463bda8e934c"],
    wq_4: [3.605, "bfb0618ffa7c22489d0292849e2424b11ac6b289d89856eaab1fd2e18f76f23e"],
    wq_5: [2.379, "a5a58f8d63e2b86649a7df3e1837e637e2752a436778d8e58c93a84f8c0c704d"],
    wq_6: [1.888, "8178830dfc65d5bdb4092702b4fbaeb055c7ac11cb469ea36e747be7c97d6ea6"],
    wq_7: [2.443, "3dc7d424a571cf0f6bb12ac7b2ae4f6298f5680c3b48d877febe4cb7d29b2d22"],
  };
  for(const [id,[seconds,hash]] of Object.entries(quips)){
    index.set(id,{seconds,trim:1,group:'quip',path:'voice/quips/'+id+'.m4a',cacheKey:id+':'+hash});
  }
  for(const [key,[seconds,hash]] of Object.entries(root.DameiGuide?.lessons||{})){
    const id='tutorial_'+key;
    index.set(id,{seconds,trim:1,group:'tutorial',path:'voice/d271/'+id+'.m4a',cacheKey:id+':'+hash});
  }
  for(const [id,seconds,hash] of Object.values(root.DameiDialogue)){
    index.set(id,{seconds,trim:1,group:'cast',path:'voice/talk/'+id+'.m4a',cacheKey:id+':'+hash});
  }
  for(const [id,[seconds,hash,path]] of Object.entries(root.DameiCastIndex.clips)){
    index.set(id,{seconds,trim:1,group:'cast',path,cacheKey:id+':'+hash});
  }
  const prefs='damei.voice.v1';
  const quiet=/^(run_win|run_loss|comeback.*|boss_win)$/;
  const standard=/^(run_start|boss_start|hand|record_run|comeback.*|score_big|score_huge|round_win|boss_win|run_win|run_loss)$/;
  const strong=new Set(['flush','full_house','four_kind','straight_flush','royal_flush','five_kind','flush_house','flush_five']);
  const final=/^(run_win|run_loss|comeback_clear)$/;
  const results=/^(record_run|comeback.*|score_.*|glass_break|lucky_mult|lucky_cash|round_win|boss_win|run_win|run_loss)$/;
  const important=/^(comeback.*|run_win|run_loss|boss_win|score_huge|legendary_created|black_hole_used)$/;
  const clock=()=>performance.now();
  const clamp=n=>Math.max(0,Math.min(1,n));
  for(const [id,row] of Object.entries(root.DameiDateLines)){
    index.set(id,{seconds:row.seconds,trim:1,group:'date',path:row.asset,cacheKey:id+':'+row.sha256});
  }
  const releaseAudio={
  "voice/d271/lucky_cash_01.m4a": "voice/r27/lucky_cash_01.m4a",
  "voice/d271/lucky_cash_02.m4a": "voice/r27/lucky_cash_02.m4a",
  "voice/d271/lucky_cash_03.m4a": "voice/r27/lucky_cash_03.m4a",
  "voice/d271/lucky_cash_04.m4a": "voice/r27/lucky_cash_04.m4a",
  "voice/d271/shop_repeat_01.m4a": "voice/r27/shop_repeat_01.m4a",
  "voice/d271/shop_repeat_02.m4a": "voice/r27/shop_repeat_02.m4a",
  "voice/d271/shop_repeat_03.m4a": "voice/r27/shop_repeat_03.m4a",
  "voice/d271/shop_short_01.m4a": "voice/r27/shop_short_01.m4a",
  "voice/d271/shop_short_02.m4a": "voice/r27/shop_short_02.m4a",
  "voice/d271/shop_short_03.m4a": "voice/r27/shop_short_03.m4a",
  "voice/d271/shop_leave_01.m4a": "voice/r27/shop_leave_01.m4a",
  "voice/d271/shop_leave_02.m4a": "voice/r27/shop_leave_02.m4a",
  "voice/d271/shop_leave_03.m4a": "voice/r27/shop_leave_03.m4a",
  "voice/d271/sell_success_01.m4a": "voice/r27/sell_success_01.m4a",
  "voice/d271/reroll_success_01.m4a": "voice/r27/reroll_success_01.m4a",
  "voice/d271/reroll_success_02.m4a": "voice/r27/reroll_success_02.m4a",
  "voice/d271/tutorial_s_9.m4a": "voice/r27/tutorial_s_9.m4a",
  "voice/ja/story/date_04a_dinner2.m4a": "voice/r27/date_04a_dinner2.m4a",
  "voice/ja/story/date_04a_dinner4.m4a": "voice/r27/date_04a_dinner4.m4a",
  "voice/talk/talk_8f9eb6e4b13db205.m4a": "voice/r27/talk_8f9eb6e4b13db205.m4a",
  "voice/talk/talk_c992b822953890e9.m4a": "voice/r27/talk_c992b822953890e9.m4a",
  "voice/talk/talk_e816b30bf53c912d.m4a": "voice/r27/talk_e816b30bf53c912d.m4a",
  "voice/talk/talk_f4641e3d89e9f29f.m4a": "voice/r27/talk_f4641e3d89e9f29f.m4a",
  "voice/talk/talk_b4bc69415a01a808.m4a": "voice/r27/talk_b4bc69415a01a808.m4a",
  "voice/talk/talk_b82437948ad1d241.m4a": "voice/r27/talk_b82437948ad1d241.m4a",
  "voice/talk/talk_8ed59f32251abe59.m4a": "voice/r27/talk_8ed59f32251abe59.m4a",
  "voice/talk/talk_14ff964bd870b1d9.m4a": "voice/r27/talk_14ff964bd870b1d9.m4a",
  "voice/talk/talk_c2e9d3ef0c57f903.m4a": "voice/r27/talk_c2e9d3ef0c57f903.m4a",
  "voice/talk/talk_96919e6ac1dca275.m4a": "voice/r27/talk_96919e6ac1dca275.m4a",
  "voice/talk/talk_51650a93433d1911.m4a": "voice/r27/talk_51650a93433d1911.m4a",
  "voice/talk/talk_8a334cb8c2748a1d.m4a": "voice/r27/talk_8a334cb8c2748a1d.m4a",
  "voice/talk/talk_ce045e232fd630e1.m4a": "voice/r27/talk_ce045e232fd630e1.m4a",
  "voice/talk/talk_17730dc093d02853.m4a": "voice/r27/talk_17730dc093d02853.m4a",
  "voice/talk/talk_2aa79cf586a5990f.m4a": "voice/r27/talk_2aa79cf586a5990f.m4a",
  "voice/talk/talk_8ef26e96e4013e24.m4a": "voice/r27/talk_8ef26e96e4013e24.m4a",
  "voice/talk/talk_593b788e7d60c74d.m4a": "voice/r27/talk_593b788e7d60c74d.m4a",
  "voice/talk/talk_1b41a65204c96022.m4a": "voice/r27/talk_1b41a65204c96022.m4a",
  "voice/talk/talk_4bf1a2c4e91c6b84.m4a": "voice/r27/talk_4bf1a2c4e91c6b84.m4a",
  "voice/talk/talk_f7ee005a920df1b0.m4a": "voice/r27/talk_f7ee005a920df1b0.m4a",
  "voice/talk/talk_47efa8383b0399f1.m4a": "voice/r27/talk_47efa8383b0399f1.m4a",
  "voice/talk/talk_9c2d16e26d8ab588.m4a": "voice/r27/talk_9c2d16e26d8ab588.m4a",
  "voice/talk/talk_5350e6043e3daa96.m4a": "voice/r27/talk_5350e6043e3daa96.m4a",
  "voice/talk/talk_4a24315d0d0fb32c.m4a": "voice/r27/talk_4a24315d0d0fb32c.m4a",
  "voice/talk/talk_6716b56534150619.m4a": "voice/r27/talk_6716b56534150619.m4a",
  "voice/talk/talk_671b6006ca3555e0.m4a": "voice/r27/talk_671b6006ca3555e0.m4a"
};
  for(const clip of index.values())if(releaseAudio[clip.path])clip.path=releaseAudio[clip.path];
  function dateVoice(v){
    let memory, generation=0, frame=0, loading=false;
    function stop(){
      ++generation;
      loading=false;
      cancelAnimationFrame(frame);
      if(v.current?.kind==='date')v.cancel(0,true);
    }
    function begin(state){
      stop();
      memory=state;
      memory.shown??=[];
      memory.spoken??=[];
      memory.auto??=[];
    }
    function chapter5({agreed,invited}){
      return (agreed?['099b','103','101a']:invited?['100a','103','101a']:['101a'])
        .concat('105','108').map(k=>'date_05_'+k);
    }
    async function show({id,scene,speaker,caption,idle,manual=false,replay=false,stage,windowMs=0,branch}){
      stop();
      const row=root.DameiDateLines[id];
      if(!memory||!row||row.scene!==scene||row.speaker!==speaker||typeof idle!=='function')return false;
      if(scene==='05'&&/^date_05_\d/.test(id)){
        if(!branch)return false;
        const path=chapter5(branch);
        if((id.endsWith('110bc')&&!branch.agreed)||(id.endsWith('110de')&&branch.agreed)||(id.endsWith('111bc')&&!branch.cupChanged))return false;
        if(!path.includes(id)&&!/^date_05_1(09|10|11|12)/.test(id))return false;
        if(!manual&&id!==path[0])return false;
      }
      const visible=()=>caption?.isConnected&&caption.innerText.trim()===row.text_zh&&
        caption.getClientRects().length&&caption.getBoundingClientRect().bottom>0&&
        caption.getBoundingClientRect().top<innerHeight&&getComputedStyle(caption).visibility==='visible';
      if(!visible())return false;
      if(!memory.shown.includes(id))memory.shown.push(id);
      if(memory.spoken.includes(id)&&!(manual&&replay))return false;
      const budget=memory.auto;
      const until=clock()+windowMs;
      const allowed=()=>!document.hidden&&v.enabled&&v.companion&&v.master&&v.level&&v.mode!=='quiet'&&
        v.audio.ctx?.state==='running'&&!v.dialog?.open&&(!v.paused||v.journal?.reading())&&!v.talk?.blocked&&!v.cast?.active&&idle();
      if(!allowed()||v.pending||v.current)return false;
      if(!manual&&(row.play!=='auto'||row.seconds>3||windowMs<row.seconds*1000||budget.length>=5||
        (scene!=='seat'&&budget.some(x=>x.scene===scene))||budget.reduce((n,x)=>n+x.seconds,0)+row.seconds>15||
        (scene.startsWith('04')&&(stage==null||budget.some(x=>x.stage===stage)))))return false;
      const seq=generation;
      loading=true;
      let buffer;
      try{buffer=await v.decode(id)}catch{return false}finally{if(generation===seq)loading=false}
      if(seq!==generation||!buffer||v.current||v.pending||!allowed()||!visible()||
        (!manual&&clock()+buffer.duration*1000>until))return false;
      const ctx=v.audio.ctx,node=ctx.createBufferSource(),gain=ctx.createGain();
      node.buffer=buffer;node.connect(gain);gain.connect(v.audio.masterGain);
      const job={kind:'date',id,node,gain,trim:1,ends:clock()+buffer.duration*1000};
      node.onended=()=>{if(v.current===job)stop()};
      try{node.start()}catch{return false}
      v.current=job;v.volume();v.audio.duck(true);
      if(!memory.spoken.includes(id))memory.spoken.push(id);
      if(!manual)budget.push({scene,stage:scene.startsWith('04')?stage:null,seconds:row.seconds});
      function watch(){
        if(v.current!==job)return;
        if(!visible()||!allowed())stop();
        else frame=requestAnimationFrame(watch);
      }
      frame=requestAnimationFrame(watch);
      return true;
    }
    return {begin,show,stop,chapter5,reset(){stop();memory=null},
      interrupt(){if(loading||v.current?.kind==='date')stop()}};
  }
  class Voice {
    constructor(audio,canvas){
      this.date=dateVoice(this);
      this.canvas=canvas;this.inputs=0;this.tapAt=-Infinity;
      this.audio=audio;
      this.companion=true;this.enabled=true; this.level=.7; this.mode='standard'; this.master=.5;
      try{
        const saved=JSON.parse(localStorage.getItem(prefs)||'{}');
        this.companion=saved.companion!==false;this.enabled=saved.enabled!==false;
        if(Number.isFinite(saved.level))this.level=clamp(saved.level);
        if(['quiet','standard','lively'].includes(saved.mode))this.mode=saved.mode;
      }catch{}
      this.cache=new Map(); this.last=new Map(); this.seen=new Set();
      this.serial=0; this.lastShop=-Infinity; this.reset();
      this.unlock=e=>{
        audio.unlock();
        if(audio.ctx?.state==='suspended')audio.ctx.resume().catch(()=>{});
        if(e)this.gesture(e);
      };
      this.visibility=()=>{if(document.hidden){this.talk?.hidden();this.cast?.close();this.cancel()};this.armIdle()};
      document.addEventListener('visibilitychange',this.visibility);
      for(const name of ['pointerdown','keydown'])document.addEventListener(name,this.unlock,true);
    }
    dispose(){
      this.journal?.dispose();
      this.date.reset();
      this.talk?.clear();this.cast?.close();clearTimeout(this.idleTimer);this.home=false;this.cancel(); this.cache.clear(); this.dialog?.remove();
      document.removeEventListener('visibilitychange',this.visibility);
      for(const name of ['pointerdown','keydown'])document.removeEventListener(name,this.unlock,true);
    }
    reset(){
      this.date.reset();
      this.cancel(); this.seen.clear(); this.shopKey=null;
      this.lastAt=-Infinity; this.paused=false; this.handCount=0; this.previous=null;
      this.home=false;this.warned=false;this.encouraged=false;this.packSpoken=false;this.thought=false;clearTimeout(this.idleTimer);
    }
    setInteraction(on){
      if(this.companion===on)return;
      this.companion=on;
      if(!on){
        this.talk.clear();
        this.cast.close();
        this.journal.hideInteraction();
        if(this.current?.kind!=='tutorial'&&this.pending?.kind!=='tutorial')this.cancel();
      }
      this.save();
      this.syncInteraction?.();
    }
    save(){
      const {enabled,level,mode,companion}=this;
      try{localStorage.setItem(prefs,JSON.stringify({enabled,level,mode,companion}))}catch{}
      this.volume();
    }
    volume(){
      if(!this.enabled||!this.master||!this.level){if(this.current?.kind==="cast")this.cast.close();this.cancel();return}
      const v=this.current;
      if(!v)return;
      const value=v.kind==='cast'?this.level*this.master*v.trim:clamp(this.level*this.master*v.trim);
      if(v.gain)v.gain.gain.value=value;
      if(v.el)v.el.volume=value;
    }
    cancel(fade=0,keepPanel=false){
      if(this.current?.kind!=='date')this.date.interrupt();
      if(!keepPanel)this.cast?.clearBrief();
      ++this.serial;
      clearTimeout(this.timer); this.pending=null;
      const v=this.current; this.current=null;
      if(!v)return;
      this.audio.duck(false);
      if(v.node){
        v.node.onended=null;
        const t=this.audio.ctx.currentTime;
        if(fade){v.gain.gain.setValueAtTime(v.gain.gain.value,t);v.gain.gain.linearRampToValueAtTime(0,t+fade)}
        v.node.stop(t+fade);
      }else{v.el.pause(); v.el.removeAttribute('src')}
    }
    async decode(id){
      const ctx=this.audio.ctx;
      if(!ctx)return null;
      const {cacheKey,path}=index.get(id);
      if(this.cache.has(cacheKey)){
        const sample=this.cache.get(cacheKey);this.cache.delete(cacheKey);this.cache.set(cacheKey,sample);return sample;
      }
      const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),1600);
      try{
        const response=await fetch(asset(path),{signal:abort.signal});
        if(!response.ok)throw Error('voice '+response.status);
        const buffer=await ctx.decodeAudioData(await response.arrayBuffer());
        this.cache.set(cacheKey,buffer);
        while(this.cache.size>16)this.cache.delete(this.cache.keys().next().value);
        return buffer;
      }finally{clearTimeout(timeout)}
    }
    armIdle(){
      clearTimeout(this.idleTimer);
      if(!this.home||this.paused||document.hidden||this.idled||this.dialog?.open)return;
      this.idleTimer=setTimeout(()=>{
        if(!this.home||this.paused||document.hidden||this.dialog?.open)return;
        this.idled=true;this.homeCue('home_idle');
      },60000);
    }
    homeCue(event){
      if(this.journal?.customHome(event))return;
      this.cue(event,'',[0,0,0,'home'+(++this.inputs)]);
    }
    gesture(e){
      if(e?.target?.closest?.('#journal')||document.querySelector('#journal .story:not([hidden])'))return
      this.date.interrupt();
      if(!this.home&&e?.type==='pointerdown'&&e.target===this.canvas){
        const r=this.canvas.getBoundingClientRect(),scale=Math.min(r.width/1440,r.height/810);
        const x=(e.clientX-r.left-r.width/2)/scale+720,y=(e.clientY-r.top-r.height/2)/scale+405;
        if(x>=55&&x<=370&&y>=12&&y<=185)this.portraitTap=clock();
        if(y>414&&!this.canvas.parentElement.querySelector('#journal[data-hand]'))this.cast?.close();
        this.talk?.tap(x,y);
      }
      if(!this.home||this.paused||document.hidden||this.dialog?.open)return;
      this.armIdle();
      const r=this.canvas?.getBoundingClientRect();
      let hit=false;
      if(e?.type==='pointerdown'&&e.target===this.canvas&&r){
        const scale=Math.min(r.width/1440,r.height/810);
        const x=(e.clientX-r.left-r.width/2)/scale+720,y=(e.clientY-r.top-r.height/2)/scale+405;
        hit=[[834,298,150,190],[1140,148,135,140],[475,405,104,96]].some(([cx,cy,a,b])=>
          ((x-cx)/a)**2+((y-cy)/b)**2<=1);
      }
      if(hit){
        this.greeted=true;
        if(clock()-this.tapAt>=10000){this.tapAt=clock();this.homeCue('home_tap')}
      }else if(!this.greeted){
        this.greeted=true;
        const h=new Date().getHours();
        this.homeCue(h>=5&&h<22?'home_greet':'home_night');
      }
    }
    expire(kinds){
      if(kinds.includes(this.pending?.kind)){
        clearTimeout(this.timer);this.pending=null;++this.serial;
      }
    }
    cue(event,key='',context=[]){
      if(event==='quip'&&(!this.companion||this.journal?.quiet()))return
      if(this.journal?.reading()&&!['reset','volume','pause','resume','scene','home_exit','home_enter','tutorial','hand_submit','round_start'].includes(event))return
      if(event!=='volume')this.date.interrupt();
      if(event==='quip'){
        if(Object.hasOwn(quips,key)&&!this.dialog?.open)this.request({id:key,kind:'quip',priority:5});
        return;
      }
      if(event==='reset')this.cast?.reset();
      if(['scene','pause','tutorial','hand_submit','round_start','home_enter'].includes(event))this.cast?.close();
      if(event!=='pause'&&this.talk?.cue(event,key,context))return;
      if(final.test(event))return; // The native result bubble selects the spoken line.
      const [run,round,hand,uid,,target,,,,,visit,volume,count,plays,streak,total,action,flash]=context;
      if(Number.isFinite(volume)&&volume/100!==this.master){this.master=clamp(volume/100);this.volume()}
      if(event==='tutorial_end'){
        if(this.current?.kind==='tutorial'||this.pending?.kind==='tutorial')this.cancel(.05);
        return;
      }
      if(event==='tutorial'){
        if(!this.paused&&!this.dialog?.open)this.request({id:'tutorial_'+key,kind:'tutorial',priority:5});
        return;
      }
      if(event==='volume')return;
      if(event==='reset'){this.reset();return}
      if(event==='home_enter'||event==='home_exit'){
        this.home=event==='home_enter';this.idled=false;this.armIdle();
        if(!this.home)this.cancel();
        return;
      }
      if(event==='pause'){this.paused=true;this.cancel();this.talk?.cue(event,key,context);this.armIdle();return}
      if(event==='resume'){this.paused=false;this.armIdle();return}
      if(event==='scene'){
        if(!this.current?.result)this.cancel();
        else {clearTimeout(this.timer);this.pending=null;++this.serial}
        return;
      }
      if(event==='round_start'){this.previous=null;this.warned=false;this.encouraged=false;return}
      if(event==='hand_submit'){this.expire(['last_chance']);return}
      if(event==='pack_reveal'){this.expire(['pack_open']);return}
      if(event==='pack_selected'||event==='pack_close'){
        if(event==='pack_selected'&&this.thought&&action)this.seen.add([run,round,hand,'a'+action].join('/'));
        this.expire(['pack_open','react_think']);this.packSpoken=false;this.thought=false;return;
      }
      if(event==='pack_open'){this.packSpoken=false;this.thought=false}
      if(event==='react_think'&&this.packSpoken)return;
      if(!this.companion||this.paused||document.hidden||this.dialog?.open||this.talk?.blocked||this.talk?.quiet&&!final.test(event))return;
      if(event==='record_personal'||event==='shop_short'||!groups.has(event==='hand'?'hand_'+key:event))return;
      const lively=this.mode==='lively';
      if(this.mode==='quiet'&&!quiet.test(event))return;
      const fixed=this.talk?.preferred(event,key,context);
      if(!lively&&!standard.test(event)&&!fixed)return;
      const special=important.test(event),outcome=results.test(event),end=final.test(event);
      const phase=end?'end':outcome?'result':event==='hand'?'hand':(event==='react_think'?'think':'a')+(action||uid);
      const token=[run,round,hand,phase].join('/');
      if(this.seen.has(token))return;
      this.seen.add(token);
      if(this.seen.size>128)this.seen.delete(this.seen.values().next().value);
      const prev=this.previous;
      if(event==='hand'){
        if(this.seen.has([run,round,hand,'result'].join('/')))return;
        const same=prev&&prev.run===run&&prev.round===round&&prev.key===key&&prev.hand+1===hand;
        this.handCount=same?this.handCount+1:1;
        this.previous={run,round,hand,key,count};
        if(this.warned){this.warned=false;if(!fixed)return}
      }
      const now=clock(),shopKey=visit>0?run+'/'+visit:null;
      const wheel=event==='wheel_hit'||event==='wheel_miss';
      if(shopKey&&(shopKey===this.shopKey||now-this.lastShop<20000)&&!(wheel&&fixed))return;
      if(!fixed&&!special&&!outcome&&now-this.lastAt<(event==='hand'&&this.handCount>=3?8000:4000))return;
      if(!fixed&&!special&&outcome&&this.current?.kind!=='hand'&&now-this.lastAt<4000)return;
      const group=event==='hand'?'hand_'+key:event;
      const alternatives=[];
      if(event==='hand'&&this.handCount===2){
        if(key==='flush')alternatives.push('repeat_flush');
        if(lively&&key==='high_card')alternatives.push('repeat_high');
      }
      if(event==='boss_win'&&plays===1&&this.mode!=='quiet')alternatives.push('boss_one_shot');
      if(event==='round_win'){
        if(target>0&&total>=target&&total<=target*1.05){
          alternatives.push('close_win');
          if(lively)alternatives.push('react_relief');
        }else if(lively&&streak===3)alternatives.push('win_streak');
        if(lively&&strong.has(key))alternatives.push('react_pride');
      }
      if(lively&&event==='last_chance')alternatives.push('react_tense');
      if(lively&&['wheel_hit','legendary_created','lucky_mult','lucky_cash'].includes(event))alternatives.push('react_surprise');
      const eligible=id=>{
        if(id==='hand_high_card_02'&&count!==1)return false;
        if(/^aside_0[12]$/.test(id)&&(count!==1||prev?.count!==1))return false;
        if(id==='wheel_hit_03'&&!flash)return false;
        if(id==='react_pride_01'&&!this.encouraged)return false;
        return true;
      };
      const pool=name=>{
        const all=(groups.get(name)||[]).filter(eligible);
        return all.length>1?all.filter(id=>id!==this.last.get(name)):all;
      };
      const roll=Math.random();
      if((event==='shop_open'||event==='react_think')&&roll>=.3)return;
      const alt=alternatives.flatMap(pool);
      const useAlt=alt.length&&roll<.3;
      const options=useAlt?alt:pool(group);
      if(!options.length)return;
      const fraction=useAlt||event==='shop_open'||event==='react_think'?roll/.3:alt.length?(roll-.3)/.7:roll;
      const id=fixed||options[Math.min(options.length-1,Math.floor(fraction*options.length))];
      const job={id,group:index.get(id).group,kind:event,token,shopKey,result:outcome,priority:end?5:special?4:outcome?3:event==='hand'?2:1};
      if(!this.enabled||!this.master||!this.level){
        if(this.companion){this.cast.announce({...job,ends:now+2000});this.lastAt=now;if(shopKey){this.shopKey=shopKey;this.lastShop=now}}
        return;
      }
      this.request(job);
    }
    request(job){
      if(!this.companion&&!job.preview&&job.kind!=='tutorial')return;
      if(this.journal?.reading()&&!job.preview&&job.kind!=='tutorial')return
      this.date.interrupt();
      if(this.cast?.active){
        if(!job.result&&job.priority<5)return;
        this.cast.close();
      }
      if(!index.has(job.id)||!this.enabled||!this.level||!this.master||!this.audio.unlocked||document.hidden)return;
      if(this.pending&&job.priority<this.pending.priority)return;
      const now=clock();
      let wait=0;
      if(this.current){
        if(job.priority>=5||job.preview||job.priority===4&&this.current.priority<4){
          this.cancel(.1);wait=105;
        }else if(job.result&&this.current.kind==='hand'){
          wait=Math.max(0,this.current.ends-now+30);
          if(wait>1450)return;
        }else return;
      }
      clearTimeout(this.timer);
      job.until=now+(job.kind==='quip'?5000:1500);job.seq=++this.serial; this.pending=job;
      this.timer=setTimeout(()=>this.play(job),wait);
    }
    async play(job){
      const {id,seq}=job,ctx=this.audio.ctx;
      let buffer;
      try{buffer=await this.decode(id)}catch(e){console.warn('Voice decode',id,e.message)}
      if(seq!==this.serial)return;
      this.pending=null;
      if(clock()>job.until||document.hidden||this.current||!this.enabled)return;
      const {seconds,trim}=index.get(id);
      const v={...job,trim,ends:clock()+seconds*1000};
      const finish=()=>{if(this.current===v){this.current=null;this.audio.duck(false)}};
      try{
        if(buffer&&ctx.state==='running'){
          v.gain=ctx.createGain();v.node=ctx.createBufferSource();v.node.buffer=buffer;
          v.node.connect(v.gain);v.gain.connect(this.audio.masterGain);
          v.node.onended=finish;
          this.current=v;this.volume();v.node.start();
        }else{
          const url=asset(index.get(id).path);
          if(!url)throw Error('file missing');
          v.el=new Audio(url);v.el.onended=finish;v.el.onerror=()=>{console.warn('Voice file unavailable',id);finish()};
          this.current=v;this.volume();
          const late=setTimeout(()=>{if(this.current===v)this.cancel()},Math.max(0,job.until-clock()));
          try{await v.el.play()}finally{clearTimeout(late)}
          if(this.current!==v)return;
        }
        this.audio.duck(true);
        if(!job.preview){
          if(job.kind!=='quip')this.cast.announce(v);
          this.lastAt=clock();this.last.set(job.group,id);
          if(job.kind==='last_chance'){this.warned=true;this.encouraged=true}
          if(job.kind==='pack_open'||job.kind==='react_think')this.packSpoken=true;
          if(job.kind==='react_think')this.thought=true;
          if(job.shopKey){this.shopKey=job.shopKey;this.lastShop=this.lastAt}
        }
        root.dispatchEvent(new CustomEvent('damei-voice',{detail:id}));
      }catch(e){finish();console.warn('Voice unavailable',id,e.message)}
    }
    show(){
      if(this.dialog?.open)return;
      this.cast.close();this.cancel();clearTimeout(this.idleTimer);
      const dialog=this.dialog=document.createElement('dialog');
      dialog.className='voicebox';
      dialog.innerHTML='<form method="dialog"><header>日语女声 <button aria-label="关闭">×</button></header><label>启用女声 <input type="checkbox"></label><label>音量 <input type="range" min="0" max="100"><output></output></label><label>播报密度 <select><option value="quiet">安静</option><option value="standard">标准</option><option value="lively">活泼</option></select></label><p>安静只播重要结果，活泼增加商店与操作反馈。</p><div class="samples"></div><p role="status"></p><small>VOICEVOX:あいえるたん · VOICEVOX:ぞん子 · VOICEVOX:ナースロボ＿タイプＴ · VOICEVOX:中国うさぎ · VOICEVOX:四国めたん · VOICEVOX:小夜/SAYO · VOICEVOX:春日部つむぎ · VOICEVOX:猫使ビィ · VOICEVOX:琴詠ニア · VOICEVOX:雨晴はう</small></form>';
      const [toggle,level,output,mode]=dialog.querySelectorAll('input,output,select');
      const companion=document.createElement('label');
      companion.innerHTML='开启角色互动 <input type="checkbox">';
      mode.parentElement.after(companion);
      const enabled=companion.querySelector('input');enabled.checked=this.companion;
      const status=dialog.querySelector('[role=status]');
      toggle.checked=this.enabled;level.value=Math.round(this.level*100);mode.value=this.mode;
      const update=()=>{
        this.setInteraction(enabled.checked);
        this.level=Number(level.value)/100;this.enabled=toggle.checked;this.mode=mode.value;
        output.value=level.value+'%';this.save();
        status.textContent=!this.master?'游戏总音量已关闭':!this.enabled||!this.level?'女声已静音':'点击下方任一牌型或逆转试听';
      };
      dialog.oninput=update;update();
      for(const [id,title] of [['hand_pair_01','对子'],['hand_flush_01','同花'],['hand_straight_flush_01','同花顺'],['comeback_01','逆转']]){
        const button=document.createElement('button');button.type='button';button.textContent=title;
        button.onclick=()=>{this.unlock();this.request({id,preview:true,priority:6})};
        dialog.querySelector('.samples').append(button);
      }
      dialog.onkeydown=e=>e.stopPropagation();
      dialog.onclose=()=>{this.cancel();dialog.remove();this.dialog=null;this.armIdle()};
      (document.fullscreenElement||document.body).append(dialog);dialog.showModal();
    }
  }
  root.DameiVoice={
    bind(host,g,rt){
      rt.voice?.dispose();
      rt.voice=new Voice(rt.audio,rt.canvas);
      rt.voice.cast=root.DameiCast.setup(rt.voice);
      rt.voice.talk=root.TableTalk.setup(rt.voice);
      rt.voice.journal=root.DateJournal.setup(rt.voice,host,(path='story/reze-pair.png')=>asset(path));
      host.setGlobalFn('DAMEI_TALK',(...args)=>rt.voice.talk.event(...args));
      host.setGlobalFn('DAMEI_CAST_TAP',()=>{
        const hit=clock()-rt.voice.portraitTap<400;rt.voice.portraitTap=-Infinity;
        return hit;
      });
      host.setGlobalFn('DAMEI_CAST_RESPONSE',()=>rt.voice.cast.read());
      host.setGlobalFn('DAMEI_CAST',(id,value,note)=>!!rt.voice.cast.show(id,value,note));
      host.setGlobalFn('DAMEI_VOICE',(event,key,context)=>{try{rt.voice.cue(event,key,context)}catch(e){console.warn('Voice event',event,e.message)}});
    }
  };
})(window);

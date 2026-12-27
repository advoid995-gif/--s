(function (root) {
  const lessons = {
    sb_1: [4.746666666666667, "049f4eea3f09d35b3974312c0a923159b529a32dc88eef0334aa74b7932106d7"],
    sb_2: [2.485333333333333, "08066d0b814fd226770f04857337b4bc5c4965a3f5349d79bf3b412e28a70396"],
    sb_3: [3.8506666666666667, "d7ddc4609583010173ce0e9ad0bbd3daf8acdc0cd0c9d1fa785d48bf27ce2d20"],
    sb_4: [2.453333333333333, "5782307e09378d89762185282033aa6ff40226bdbbc88ba2a0e027814d971d2b"],
    fh_1: [2.517333333333333, "d00b09f8aa895894aed13eb0b19234f0e87388b3465b0776e4b2e84dba86b5a2"],
    fh_2: [3.7866666666666666, "9c4ab0dee1435225014fc22a9c3bbaef08e655fada301ba8fa21b06b7ce4c3a1"],
    fh_3: [4.021333333333334, "0bd0e31609c4d63f45a0859e2a5a9a7e0d1ecc0d92f816d3c669238e91e15e5c"],
    fh_4: [3.2213333333333334, "a53fd5ce1210e2d6fba157b0ce96615cc39cd2530f53fc0e83ed588caa80f67e"],
    fh_4_touch: [2.6346666666666665, "49013e996f42d20befa4d688bbcae951d4d208000ee5d414ee0e1752e6648bda"],
    fh_5: [2.4, "fd7395d43e67b297f3489580abe1ea4818e9792f7f5be68526b2fa6d182b5289"],
    fh_5_touch: [2.485333333333333, "d10dea4be8c7cb945489a0d65a5ebd6dd4e467e60cf47428d638d9c3a1075dcf"],
    fh_6: [3.8933333333333335, "888381952ca4782f5f391e6e3b302a61478bf8b8b754d304a59b233de0d03cd4"],
    fh_7: [3.6693333333333333, "f5e75b54bf4eebf8cb38a8e5552d59af9a1de73984753dee23d89bfa7f499c56"],
    fh_8: [4.149333333333334, "d8c8b3262ec83e4d9c3b9f0e0afdc14e11e0abaf350735014c340a30413c883a"],
    s_1: [3.5946666666666665, "0ee5b756d0fd560a738990e69b6dc3e5be76867dfc6df17e4889cd4f6d68baca"],
    s_2: [1.7386666666666666, "6ccc48c6eaed3dc12091d7d3454a1cd9e4c50f3a3b3137ea9281614d23e33186"],
    s_2_touch: [2.986666666666667, "1144c747ce5136178b6c18767ff6721cca2b7d3f0ddf4e8988fdf0e20ebed5c1"],
    s_3: [2.752, "874b89bd4ccf283704149a3a2213ef4c5c033a4fd681377c83977a0453c34844"],
    s_4: [3.498666666666667, "762ffb67b85bc8b2849ec995e68b4c5aca8f914e1ebc67404a8549f7274652ea"],
    s_5: [2.3893333333333335, "6b135e2b59d36f29eca20b2a610119c98d472b96cf356474f3fac6772364e96a"],
    s_6: [1.92, "c9d5f6a56bf1fddbebbb20be661c240bd90663177f21b782b77567157a00b8d7"],
    s_7: [3.7013333333333334, "a20cbcb253acc73388592bed7dd2360f0195e3e641147b484f19e92ac28c29b7"],
    s_8: [2.570666666666667, "e902d2d74c4fafe83eb7a5f3a2c982825f5000fcf30654ffe152f90ab1c77fdd"],
    s_9: [4.971, "240cbcc2409321cd0ce062423e17bdbc058d7e72efea3948dff82fa2756656c2"],
    s_10: [3.2106666666666666, "29cdefdcadc9e56ddd278fc58d3619822ca79e132336505921e52ddd7f3a54b3"],
    s_11: [4.309333333333333, "dd80145b78690a3342ca8f0c3d3bf33498b2f8e155b314f6b357c45c0cb2e097"],
    s_12: [2.3146666666666667, "4d63cbc7701a78d00174504102866c60176cd2e4f5315a560defef3d6aece7b0"],
    bb_1: [2.848, "f0f443372c7d35966a955aa6781d194e9cdc01110a7c705cf40403190848d15e"],
    bb_2: [3.8933333333333335, "3197427494f7ef8dc0e818a6418ad11539529e0b9da5ef538ef5c2540cafefdc"],
    bb_3: [4.064, "8749245ac3d54208105029b28ae2a3cdab4e07bad77aaa6f7af08031cabca42d"],
    bb_4: [3.029333333333333, "c47e0f2879d4545af032413b0db07f3232d3356f845ec4c9071714d8563c4fa2"],
    bb_5: [3.3493333333333335, "e46f13bd9c13a7d1ac5206b61a6dc2e58e3e82a25d4606fedb0d3d6818f5dd45"],
    sh_1: [4.384, "f33cae8addd30c798d23600773b6ba484826d1d0db7edc2d11d1fd8a842c03d5"],
    sh_2: [2.4106666666666667, "7237f38a25501b604d222a12c8e4becf0e713ce1bb759e529eb0258367e9b89c"],
    sh_3: [4.544, "18ae4991255626d29fdbbc97bb1c7ae5c662f0083b558115ad3bfad86ee5908f"],
    sh_3_touch: [4.085333333333334, "b87b87f345c4376471c60f8a1d9686b66fa3aff2da1522f97570e9c28ae50761"]
  };
  const cast = [
    ['makima', 'j_blueprint.png', '玛奇玛', '#df2342',269,360],
    ['reze', 'j_dusk.png', '蕾塞', '#5b3e91',269,360],
    ['kurumi', '387339.jpg', '福贺久留美', '#146664',230,345],
    ['yumeko', 'Risk.png', '蛇喰梦子', '#ba1837',1440,810]
  ];
  const assets = cast.map(([id,file,,,w,h]) => [id, 'skin/v41/guide'+file,w,h]);
  function bind(host,g,rt) {
    host.setGlobalFn('DAMEI_REPLAY',()=>queueMicrotask(()=>replay(rt)));
    const panels = new Map();
    const names = {
      ...Object.fromEntries(cast.map(([id,,name])=>[id,name])),
      shop_touka:'雾岛董香', shop_reze:'蕾塞',
      bl_small:'小野寺小咲',
      bl_big:'中野二乃',
      bl_ox:'东山小红',
      bl_house:'友利奈绪',
      bl_club:'希露菲叶特',
      bl_fish:'雾岛董香',
      bl_window:'可蕾娜',
      bl_hook:'缠流子',
      bl_manacle:'达克妮丝',
      bl_wall:'拉芙塔莉雅',
      bl_wheel:'双叶理央',
      bl_arm:'艾莉丝',
      bl_psychic:'中野五月',
      bl_goad:'长瀞早濑',
      bl_water:'爱蜜莉雅',
      bl_serpent:'千石抚子',
      bl_pillar:'夏莉',
      bl_eye:'车海印',
      bl_mouth:'西宫硝子',
      bl_plant:'亚丝娜',
      bl_needle:'朝田诗乃',
      bl_head:'甘露寺蜜璃',
      bl_tooth:'萨莎',
      bl_mark:'柊筱娅',
      bl_flint:'艾丝',
      bl_final_heart:'七海麻美',
      bl_final_bell:'贾碧',
      bl_final_acorn:'龙卷',
      bl_final_leaf:'姬岛朱乃',
      bl_final_vessel:'康娜'
    };
    host.setGlobalFn('DAMEI_GUIDE_NAME',key=>names[key]||'引导员');
    for (const [id] of cast) {
      const portrait = root.DameiArt[id];
      if (!portrait) continue;
      const canvas = document.createElement('canvas');
      canvas.width = 260;
      canvas.height = 340;
      const c = canvas.getContext('2d');
      c.lineJoin='round';
      const cut = new Path2D('M12 9H251L241 306L8 330Z');
      c.strokeStyle='#12142b'; c.lineWidth=14; c.stroke(cut);
      c.strokeStyle='#fff1d7'; c.lineWidth=6; c.stroke(cut);
      c.save(); c.clip(cut);
      if(id==='yumeko') c.drawImage(portrait,662,104,135,180,5,6,249,332);
      else c.drawImage(portrait,5,6,249,249*portrait.height/portrait.width);
      c.restore();
      panels.set(id,g.addImage(canvas));
    }
    const duo = root.DameiArt.shopDuo;
    if (duo) {
      for (const [id, x, y] of [['shop_touka',147,8], ['shop_reze',640,10]]) {
        const canvas = document.createElement('canvas');
        canvas.width = 260;
        canvas.height = 340;
        const c = canvas.getContext('2d');
        const cut = new Path2D('M12 9H251L241 306L8 330Z');
        c.lineJoin='round';
        c.strokeStyle='#12142b'; c.lineWidth=14; c.stroke(cut);
        c.strokeStyle='#fff1d7'; c.lineWidth=6; c.stroke(cut);
        c.fillStyle=id==='shop_touka'?'#618192':'#c66362'; c.fill(cut);
        c.clip(cut);
        c.drawImage(duo,x,y,310,405,0,0,260,340);
        panels.set(id,g.addImage(canvas));
      }
    }
    let hint;
    host.setGlobalFn('DAMEI_PICK_HINT',(x,y,u)=>{
      if(!hint){
        const canvas=document.createElement('canvas');
        canvas.width=720;canvas.height=148;
        const c=canvas.getContext('2d');
        const shape=new Path2D('M8 74L64 45L75 8H710L680 140H45L55 100Z');
        c.fillStyle='#10162d';c.strokeStyle='#ffdf8c';c.lineWidth=6;
        c.fill(shape);c.stroke(shape);
        c.fillStyle='#ffda68';c.font='900 55px "PingFang SC",sans-serif';
        c.fillText('选择小盲注',106,93,282);
        c.fillStyle='#fff5dc';c.fillText('开始回合',422,93,234);
        hint=g.addImage(canvas);
      }
      const old=g.color.slice();g.setColor(1,1,1,1);
      g.drawImage(hint,1,0,0,720,148,x,y-.55*u,0,5.35*u/720,1.1*u/148,0,0);
      g.setColor(...old);
    });
    host.setGlobalFn('DAMEI_GUIDE', (key,x,y,w,h) => {
      const index=root.DameiBlind?.ids.indexOf(key) ?? -1;
      const sheet=root.DameiArt.blindCast;
      if(index>=0 && sheet && !panels.has(key)){
        const canvas=document.createElement('canvas');
        canvas.width=260;canvas.height=340;
        const c=canvas.getContext('2d');
        const cut=new Path2D('M12 9H251L241 306L8 330Z');
        c.lineJoin='round';
        c.strokeStyle='#12142b';c.lineWidth=14;c.stroke(cut);
        c.strokeStyle='#fff1d7';c.lineWidth=6;c.stroke(cut);
        c.clip(cut);
        c.drawImage(sheet,index%6*230,Math.floor(index/6)*345,230,310,0,0,260,340);
        panels.set(key,g.addImage(canvas));
      }
      const tex=panels.get(key) ?? panels.get('makima') ?? panels.get('reze');
      if(tex==null) return;
      const old=g.color.slice();
      g.setColor(1,1,1,1);
      const scale=Math.min(w/260,h/340);
      g.drawImage(tex,1,0,0,260,340,x+w/2,y+h/2,0,scale,scale,130,170);
      g.setColor(...old);
    });
  }

  function replay(rt) {
    if(document.getElementById('guide-return'))return;
    const saved={host:rt.host,stepRef:rt.stepRef,pushRef:rt.pushRef,pushEvent:rt.pushEvent};
    const store=root.__atbStore,views=root.ATBDusk.views;
    const home=rt.voice?.home;
    const back=document.createElement('button');
    back.id='guide-return';back.textContent='退出教学';
    back.style.cssText='position:absolute;top:2%;right:7%;background:#16192f;color:#fff3d8;border:2px solid #ffe4ae;padding:.45em .85em;z-index:25;font:bold clamp(12px,2vh,20px) system-ui';
    function finish(){
      if(!back.isConnected)return;
      back.remove();
      rt.voice?.cancel();rt.audio.srcStopAll();
      if(rt.voice){rt.voice.home=home;rt.voice.armIdle()}
      Object.assign(rt,saved);
      rt.host.resetTimer();
      rt.pushEvent('resize',rt.gfx.cssW,rt.gfx.cssH);
      rt.canvas.focus();
    }
    back.onclick=finish;
    rt.canvas.parentElement.append(back);
    rt.voice?.cancel();rt.audio.srcStopAll();
    try{
      if(rt.voice){rt.voice.home=false;rt.voice.cue('resume')}
      const map=new Map(store.map);
      root.__atbStore={map,get:k=>map.get(k),set:(k,v)=>map.set(k,v),remove:k=>map.delete(k)};
      root.ATBDusk.views=views.filter(v=>v!==root.DameiVoice).concat({bind(h){
        for(const key of ['BOOK','CAST','CAST_RESPONSE','CAST_TAP','TALK','BOOK_QUIET','REPLAY','PICK'])
          h.setGlobalFn('DAMEI_'+key,()=>false);
        h.setGlobalFn('DAMEI_FACES',()=>'original,original,original,original');
        h.setGlobalFn('DAMEI_VOICE',(event,key,context)=>{
          if(event==='tutorial'||event==='tutorial_end')rt.voice?.cue(event,key,context);
        });
        h.setGlobalFn('DAMEI_RETURN',()=>queueMicrotask(finish));
      }});
      rt.boot();
      rt.host.run("G.FUNCS.start_tutorial(nil)",'replay');
    }catch(e){
      finish();console.error('Tutorial replay',e);
    }finally{
      root.__atbStore=store;root.ATBDusk.views=views;
    }
  }

  function patch(files) {
    const common='functions/common_events.lua',character='card_character.lua';
    const marker='G.OVERLAY_TUTORIAL.Jimbo:add_speech_bubble(args.text_key, align, args.loc_vars)';
    const draw='self.children.card:draw()';
    if (!files[common].includes(marker)||!files[character].includes(draw)) {
      console.warn('Tutorial anchor unavailable'); return;
    }
    const states='functions/state_events.lua';
    files[states]=files[states].replace(/(text_key = 'fh_[123]',[^]*?major = G.ROOM_ATTACH, type = 'cm', offset = )\{x = 0, y = 0\}/g,
      (_,prefix)=>prefix+'{x = 1.5, y = -2.25}');
    files[common]=files[common].replace('local overlay_colour = {0.32,0.36,0.41,0}', 'local overlay_colour = {0.025,0.04,0.105,0}')
      .replace('scale = 0.45, colour = G.C.JOKER_GREY}', 'scale = 0.4, colour = HEX("19233D")}');
    const addHand='function CardArea:add_to_highlighted(card, silent)';
    files['cardarea.lua']=files['cardarea.lua'].replace(addHand,addHand+`
    if self == G.hand and G.OVERLAY_TUTORIAL and G.OVERLAY_TUTORIAL.damei_tarot and #self.highlighted >= 2 then
        card:highlight(false)
        return
    end`);
    files[common]=files[common].replace(marker,()=>`
                local topic = args.text_key:gsub('_touch$', '')
                G.OVERLAY_TUTORIAL.damei_tarot = topic=='sh_3'
                if G.OVERLAY_TUTORIAL.damei_tarot then
                    while #G.hand.highlighted > 2 do
                        G.hand:remove_from_highlighted(G.hand.highlighted[#G.hand.highlighted], true)
                    end
                    local tarot = args.highlight[1]
                    if tarot and tarot.area == G.consumeables and not tarot.highlighted then
                        G.consumeables:add_to_highlighted(tarot, true)
                    end
                    if G.SETTINGS.language=='zh_CN' then
                        local lines={'选择{C:attention}1至2张{}手牌，','再点一次可取消。','点击右上角{C:tarot}塔罗牌{}旁的','{C:attention}使用{}，增强所选手牌。'}
                        G.localization.misc.tutorial[args.text_key]=lines
                        local parsed={multi_line=true}
                        for i,line in ipairs(lines) do parsed[i]=loc_parse_string(line) end
                        G.localization.tutorial_parsed[args.text_key]=parsed
                        G.localization.misc.tutorial.sh_3_touch=lines
                        G.localization.tutorial_parsed.sh_3_touch=parsed
                    end
                end
                local guide = 'reze'
                if topic == 'sb_1' or topic == 'sb_2' then guide = 'makima'
                elseif topic == 'bb_2' or topic == 'bb_5' then guide = 'yumeko'
                elseif topic:match('^sb_') then guide = 'bl_small'
                elseif topic == 'bb_1' then guide = 'bl_big'
                elseif topic == 'bb_3' or topic == 'bb_4' then guide = 'makima'
                elseif topic == 's_9' then guide = 'kurumi'
                elseif topic:match('^s_') then
                    local step = tonumber(topic:match('^s_(%d+)')) or 1
                    guide = (step == 1 or (step >= 5 and step <= 10)) and 'shop_touka' or 'shop_reze'
                end
                G.OVERLAY_TUTORIAL.Jimbo.damei_pick = topic=='sb_4' and G.SETTINGS.language=='zh_CN'
                G.OVERLAY_TUTORIAL.Jimbo.damei_guide = guide
                G.OVERLAY_TUTORIAL.damei_speaker = DAMEI_GUIDE_NAME(guide)
                if G.CONTROLLER.using_touch and G.localization.misc.tutorial[topic..'_touch'] then
                    args.text_key = topic..'_touch'
                end
                `+marker+`
                if DAMEI_VOICE then pcall(DAMEI_VOICE, 'tutorial', args.text_key, {0}) end`);
    files[character]=files[character].replace('function Card_Character:draw(dt)',`function Card_Character:draw(dt)
    if self.damei_pick and G.blind_select and G.blind_select_opts and G.blind_select_opts.small then
        local button=G.blind_select_opts.small:get_UIE_by_ID('select_blind_button')
        if button and DAMEI_PICK_HINT then
            local t,u=button.VT,G.TILESIZE*G.TILESCALE
            DAMEI_PICK_HINT((t.x+t.w+0.13)*u,(t.y+t.h/2)*u,u)
            return
        end
    end`);
    // The game also draws unparented cards in a separate pass.
    files['card.lua']=files['card.lua'].replace('function Card:draw(layer)',
      'function Card:draw(layer)\n    if self.jimbo and self.jimbo.damei_guide then return end');
    files[character]=files[character].replace('if self.children.particles then','if self.children.particles and not self.damei_guide then').replace(draw,`
        if self.damei_guide then
            local t = self.children.card.VT
            local unit = G.TILESIZE * G.TILESCALE
            DAMEI_GUIDE(self.damei_guide,t.x*unit,t.y*unit,t.w*unit,t.h*unit)
        else
            self.children.card:draw()
        end`);
    for (const k of Object.keys(files)) {
      if(!k.startsWith('localization/')) continue;
      files[k]=files[k].replace(/(\bsb_1\s*=\s*\{)[\s\S]*?(\n\s*\},)/,(original,start,end)=>{
        if(!/\/zh_(CN|TW)\.lua$/.test(k)) return original.replace(/Jimbo|Джимбо|짐보|ジンボ|ジムボ/gi,"Makima");
        const intro = k.endsWith('/zh_CN.lua') ? ['我是{C:attention}玛奇玛{}。','先看目标分，再看','你能出几次牌。'] :
          ['我是{C:attention}瑪奇瑪{}。','先看目標分，再看','你能出幾次牌。'];
        return start+'\n'+intro.map(t=>'                "'+t+'",').join('\n')+end;
      });
    }
    const cn='localization/zh_CN.lua';
    files[cn]=files[cn].replace(/比赛信息/g,'牌局信息').replace('干得漂亮！现在','先看余额。现在')
      .replace('你赚取筹码的方式是靠','想得分？先试着')
      .replace('也可以选择{C:attention}跳过','想赌一把吗？选择{C:attention}跳过')
      .replace('来获得一个{C:attention}标签{}！','就能获得一个{C:attention}标签{}！')
      .replace('赚取{C:attention}300筹码{}，','达到{C:attention}目标分{}，')
      .replace('{C:attention}300筹码{}就可击败它。','标出的{C:attention}目标分{}。');
    const callbacks='functions/button_callbacks.lua';
    files[callbacks]=files[callbacks].replace(/G\.FUNCS\.(?:tut_next|skip_tutorial_section) = function\(e\)/g,
      fn=>fn+"\n    if DAMEI_VOICE then pcall(DAMEI_VOICE, 'tutorial_end', '', {0}) end");
    const ui='functions/UI_definitions.lua';
    files[ui]=files[ui].replace('      G.GAME.seeded and current_seed or nil,',`
      not DAMEI_RETURN and UIBox_button{label={'重玩教学'},button='damei_replay',minw=5,colour=G.C.BLUE} or nil,
      G.GAME.seeded and current_seed or nil,`);
    files[callbacks]+=`
G.FUNCS.damei_replay=function()
  G.FUNCS.exit_overlay_menu()
  DAMEI_REPLAY()
end
`;
    files[states]=files[states].replace("if G.SETTINGS.tutorial_progress.hold_parts['second_hand'] then",`if G.SETTINGS.tutorial_progress.hold_parts['second_hand'] then
            if DAMEI_RETURN then DAMEI_RETURN() end`);
    const bubble='function Card_Character:add_speech_bubble(text_key, align, loc_vars)';
    files[character]=files[character].replace(bubble,()=>bubble+`
    self.damei_quip = loc_vars and loc_vars.quip and type(text_key)=='string' and text_key:match('^[dlw]q_%d+$')
    if self.damei_quip and DAMEI_VOICE then pcall(DAMEI_VOICE,'quip',text_key,{0}) end`);
    files[character]=files[character].replace(/play_sound\('voice'\.\.math.random\(1, 11\)[^\n]+/,
      call=>call.replace(', 0.5)',', (self.damei_guide or self.damei_quip) and 0 or 0.5)'));
  }
  root.DameiGuide={assets,bind,patch,lessons};
})(window);

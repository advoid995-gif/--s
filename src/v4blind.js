(function(root) {
  'use strict';
  const ids = ["bl_small","bl_big","bl_ox","bl_house","bl_club","bl_fish","bl_window","bl_hook","bl_manacle","bl_wall","bl_wheel","bl_arm","bl_psychic","bl_goad","bl_water","bl_serpent","bl_pillar","bl_eye","bl_mouth","bl_plant","bl_needle","bl_head","bl_tooth","bl_mark","bl_flint","bl_final_heart","bl_final_bell","bl_final_acorn","bl_final_leaf","bl_final_vessel"];
  const assets = [['makimaChair','skin/v41/makimaChair.png',1254,1254],['blindCast','skin/v41/blindCast.webp',1380,1725]];
  const ink='#11132b', paper='#fff2d6', red='#e21a40', gold='#ffce55';
  function paint(c, data, zones) {
    const [choices,ante,win,round,cash,j,jmax,u,umax,deck,total,reroll,lang,focus,tip,aspect] = data;
    const cn=lang==='zh_CN'||lang==='zh_TW'||lang==='zh-cn';
    const art=root.DameiArt;
    const occupied=j+u>0;
    const choose=(a,b)=>cn?a:b;
    function polygon(points,color,stroke,width=3) {
      c.beginPath();
      points.forEach(([x,y],i)=> i ? c.lineTo(x,y) : c.moveTo(x,y));
      c.closePath();
      if(color){ c.fillStyle=color;c.fill(); }
      if(stroke){ c.strokeStyle=stroke;c.lineWidth=width;c.stroke(); }
    }
    function slant(x,y,w,h,fill,border,tilt=17,bw=3) {
      polygon([[x+tilt,y],[x+w,y],[x+w-tilt,y+h],[x,y+h]],fill,border,bw);
    }
    function label(s,x,y,size,color=paper,max=800,align='center',lean=.12,shadow=0){
      c.save(); c.translate(x,y); c.transform(1,0,-lean,1,0,0);
      c.font='900 '+size+'px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      c.textAlign=align;c.textBaseline='middle';
      if(shadow){c.fillStyle=ink;c.fillText(s,shadow,shadow,max)}
      c.strokeStyle=color;c.lineWidth=size*.023;c.lineJoin="round";c.strokeText(s,0,0,max);c.fillStyle=color; c.fillText(s,0,0,max); c.restore();
    }
    function dots(x,y,w,h,color) {
      c.fillStyle=color;
      for(let a=0;a<w;a+=10) for(let b=0;b<h;b+=10) {
        c.beginPath();c.arc(x+a+(b%20?5:0),y+b,Math.max(.1,3.6*(1-b/h)),0,Math.PI*2); c.fill()
      }
    }
    function action(id,x,y,w,h,text,bg,fg,size=30) {
      if(id)zones.push([id,x,y,w,h]);
      slant(x+3,y+6,w,h,'#060819');
      slant(x,y,w,h,bg,id && id===focus?gold:paper,14,id && id===focus?5:2.5);
      label(text,x+w/2,y+h/2+2,size,fg,w-36,'center',.15,bg===red?2:0);
    }
    c.fillStyle=ink;c.fillRect(0,0,1600,900);
    // Only the three matching portraits are available at full width. Keep the
    // other bosses at a smaller print size so the original linework survives.
    const accent=['#00e6f4','#ffbd32','#ff1845'];
    const top=occupied?211:0;
    const end=572;
    const eyeLine=[79,62,83,72,69,51,54,69,68,64,56,69,64,78,70,39,46,67,62,55,47,59,63,58,74,79,62,69,76,59];
    const imageLeft=[0,2,0,18,0,15,0,0,-8,0,0,0,0,0,16,19,-8,0,-19,2,0,0,0,0,0,0,0,0,0,0];
    if(art.table){
      c.drawImage(art.table,0,0,1920,188,0,0,1600,218);
      c.drawImage(art.table,0,0,1920,170,0,618,1600,220);
      const sky=c.createLinearGradient(0,618,0,828);
      sky.addColorStop(0,ink);sky.addColorStop(.66,'#60112850');sky.addColorStop(1,'#140e2f8a');
      c.fillStyle=sky;c.fillRect(0,618,1600,220);
    }
    function chip(x,y,r){
      c.save();c.translate(x,y);
      for(let i=0;i<16;i++){
        c.beginPath();c.moveTo(0,0);c.arc(0,0,r,(i-.55)*Math.PI/8,(i+.55)*Math.PI/8);
        c.fillStyle=i%2?'#fff8dd':'#53647d';c.fill();
      }
      c.beginPath();c.arc(0,0,r*.69,0,Math.PI*2);
      c.fillStyle='#faf7e8';c.fill();c.strokeStyle='#a9bad1';c.lineWidth=2;c.stroke();
      c.restore();
    }
    const frame=(i)=>[[i===0?0:i===1?596:1167,top],[i===2?1600:i===1?1167:596,top],
      [i===2?1600:i===1?998:429,end],[i===0?0:i===1?429:998,end]];
    choices.forEach(([key,,,,,state,canPick],i)=>{
      const ix=ids.indexOf(key),tone=accent[i],visible=state!=='Hide';
      const hero=art.blindHero && key===['bl_small','bl_big','bl_window'][i];
      const x=i*535;
      c.save();
      polygon(frame(i),hero?ink:tone);
      c.clip();
      if(hero&&visible){
        const scale=1600/1672;
        const sy=occupied?[155,106,114][i]:0;
        const fullHeight=occupied?[364,325,404][i]:[545,429,540][i];
        const height=fullHeight*scale;
        const sx=[0,350,980][i],width=[655,891,692][i];
        // Trim the existing title, score panels and logo from the source.
        const left=occupied?[-31,324,920][i]:sx*scale;
        c.save();
        if(i===0){
          polygon([[0,top+(occupied?38:0)],[182,top],[620,top],[540,top+height*.83],[237,top+height*.99],[0,top+height]],ink);
        }else if(i===1){
          polygon([[350,top],[1200,top],[1105,top+height*.975],[370,top+height]],ink);
        }else{
          polygon([[978,top],[1600,top],[1600,top+height],[1365,top+height],[1311,top+height*.75],[960,top+height*.75]],ink);
        }
        c.clip();
        c.drawImage(art.blindHero,sx,sy,width,fullHeight,left,top,width*scale,height);
        c.restore();
        const base=c.createLinearGradient(0,top+height*.83,0,top+height);
        base.addColorStop(0,ink+'00');base.addColorStop(1,ink);
        c.fillStyle=base;
        c.fillRect(x-150,top+height*.83,820,height*.17);
        c.fillStyle=ink;c.fillRect(x-150,top+height-1,820,220);
      }else{
        dots(x-100,top,730,530,'#22051dbb');
        for(let a=0;a<28;a++){
          const phi=(a*Math.PI/14)+.14;
          const ray=(angle,dist)=>[x+262+Math.cos(angle)*dist,top+172+Math.sin(angle)*dist];
          polygon([ray(phi,138),ray(phi,480),ray(phi+.045,480)],a%2?paper:ink);
        }
        if(ix>=0&&visible){
          const width=occupied?306:365;
          const cx=x+259-imageLeft[ix];
          const h=width*345/230/aspect;
          const origin=top+(occupied?108:212)-eyeLine[ix]*width/110/aspect;
          const y=Math.min(top,Math.max(origin,end-h-150));
          const l=cx-width/2;
          c.save();
          polygon([[l+55,top],[l+width+4,top],[l+width-48,end],[l-4,end]],ink,paper,6);
          c.clip();
          c.drawImage(art.blindCast,(ix%6)*230,Math.floor(ix/6)*345,230,345,l-6,y,width+12,h);
          c.restore();
        }
        const fade=c.createLinearGradient(0,top,0,end);
        fade.addColorStop(0,ink+'00');fade.addColorStop(.62,ink+'00');fade.addColorStop(1,ink);
        c.fillStyle=fade;c.fillRect(x-122,top,810,end-top);
      }
      if(!canPick){
        c.fillStyle=state==='Defeated'||state==='Skipped'?'#10162888':'#1711280a';
        c.fillRect(0,top,1600,end-top);
      }
      c.restore();
      if(i){
        const [[a],,,[z]]=frame(i);
        polygon([[a-11,top],[a+10,top],[z+10,end],[z-11,end]],'#060a11',paper,3);
      }
    });
    if(art.title){
      if(!occupied){
        c.save();
        polygon([[0,0],[365,0],[312,130],[0,191]],'#0f172a',paper,4);
        c.clip();
        polygon([[0,0],[365,0],[298,117],[0,171]],'#11bacc');
        dots(0,0,370,160,'#001325d0');
        polygon([[0,150],[366,0],[217,88]],paper);
        c.restore();
      }
      c.drawImage(art.title,occupied?10:-23,occupied?15:5,occupied?341:395,occupied?136:158);
    }
    if(occupied)slant(0,top-7,1600,8,ink,gold,0,1);
    const bandY=occupied?481:470;
    c.save();c.translate(800,bandY);c.rotate(-.05);
    polygon([[-515,5],[-311,-24],[-387,-48],[348,-57],[309,-31],[521,-47],[375,-10],[487,-9],[271,48],[-390,59],[-337,13]],'#080914');
    polygon([[-505,0],[-290,-35],[-335,-48],[333,-62],[301,-35],[474,-49],[362,-11],[471,-18],[244,46],[-377,59],[-331,9]],red,paper,4);
    polygon([[-462,-5],[-282,-46],[302,-60],[274,-23],[428,-44],[253,42],[-356,51],[-296,-5]],'#fff1cd',red,3);
    for(let i=0;i<3;i++)for(const side of [-1,1])slant(side*(224+i*20)-19,-27,43,52,red,null,28);
    label(choose('选择盲注','CHOOSE A BLIND'),-2,-1,84,'#070914',421,'center',.23);
    c.restore();
    choices.forEach(([key,name,score,reward,rule,state,canPick,tag,canSkip],i)=>{
      if(state==='Hide')return;
      const x=29+522*i,mid=x+248,y=canPick?532:540;
      const completed=state==='Skipped'||state==='Defeated';
      const border=canPick?'#44fbff':completed?'#808699':i===1?'#f0af3b':'#dbc099';
      const lines=rule.filter(Boolean);
      c.save();
      if(canPick){c.shadowColor='#00eeff';c.shadowBlur=23}
      const path=new Path2D('M'+(x+92)+' '+y+'h384q26 0 19 25l-39 167q-5 21 -29 21h-406q-23 0 -17 -24l32 -137q13 -52 56 -52Z');
      const shade=c.createLinearGradient(x,y,x+456,y+212);
      shade.addColorStop(0,canPick?'#102f50':'#252442');shade.addColorStop(.64,'#080d1f');shade.addColorStop(1,'#18112b');
      c.fillStyle=shade;c.fill(path);c.strokeStyle=border;c.lineWidth=canPick?7:4;c.stroke(path);
      if(canPick){c.strokeStyle='#f7ffff';c.lineWidth=3;c.stroke(path)}
      c.clip(path);
      c.shadowBlur=0;
      c.fillStyle=canPick?'#144e7b7d':completed?'#172637':'#3531486a';c.fillRect(x,y,501,57);
      dots(x,y,117,95,accent[i]+'80');
      c.restore();
      label(name,mid+13,y+30,45,completed?'#b7bbc4':paper,384,'center',.17,3);
      const text=String(score), digits=Math.min(174,Math.max(94,text.length*34));
      const sy=y+101;
      chip(mid-98-digits/2,sy,21);
      label(text,mid-57,sy,57,'#ff4251',digits,'center',.11,3);
      label(choose('奖励','Reward'),mid+60,sy,26,paper,80);
      label(reward,mid+138,sy,30,gold,91);
      if(lines.length){
        const step=Math.min(31,(canPick?51:68)/lines.length);
        lines.forEach((l,n)=>label(l,mid-11,y+(canPick?154:163)+(n-(lines.length-1)/2)*step,step*.91,paper,404,'center',.04));
      }else if(tag&&!completed){
        label(choose('跳过获得　','Skip for  ')+tag,mid-6,y+157,26,'#ffdc8a',396);
      }
      if(canPick){
        const dual=!!canSkip;
        c.save();c.shadowColor='#ffb605';c.shadowBlur=18;
        slant(x+(dual?28:91),y+181,dual?255:307,77,'#ffbd16',gold,19,4);
        c.restore();
        action(1,x+(dual?28:91),y+181,dual?255:307,77,choose('选 择','SELECT'),red,paper,44);
        if(dual)action(2,x+296,y+185,161,68,choose('跳 过','SKIP'),paper,ink,35);
      }else if(!lines.length||completed){
        const status=state==='Defeated'?choose('✓  已通过','✓  DEFEATED'):state==='Skipped'?choose('已跳过','SKIPPED'):choose('待挑战','UPCOMING');
        slant(x+84,y+182,305,61,'#33344b','#b4adb0');
        label(status,mid-12,y+213,33,'#d9d6db',250);
      }
    });
    if(reroll)action(reroll===1?6:0,1270,occupied?225:19,306,57,choose('重掷首领  $10','REROLL  $10'),reroll===1?red:'#494960',paper,24);
    slant(8,816,1584,74,'#080c1e',paper,22);
    action(3,13,819,145,67,choose('选项','OPTIONS'),ink,paper,25);
    action(4,165,819,186,67,choose('牌局信息','RUN INFO'),ink,paper,25);
    label(choose('底注 ','Ante ')+ante+'/'+win,431,854,26,paper,141);
    label(choose('回合 ','Round ')+round,579,854,26,paper,127);
    slant(662,808,236,87,'#a70e32',gold,24);
    label('$'+cash,779,853,40,gold,180);
    label(choose('小丑 ','Jokers ')+j+'/'+jmax,999,854,26,paper,174);
    label(choose('消耗牌 ','Items ')+u+'/'+umax,1204,854,26,paper,193);
    action(5,1327,819,249,67,choose('牌组 ','Deck ')+deck+'/'+total,ink,paper,26);
    for(const x of [507,1112])slant(x,832,15,44,gold,null,12);
    if(tip.length && focus===2){
      const i=choices.findIndex(r=>r[8]);
      const x=i*522+64, top=490-tip.length*31;
      slant(x,top,449,tip.length*31+18,ink,gold,10);
      tip.forEach((line,k)=>label(line,x+224,top+25+k*31,24,paper,410));
    }
  }

  function bind(host,g){
    let handle,ctx,signature;
    const zones=[];
    host.setGlobalFn('DAMEI_BLIND_HIGHLIGHT',index=>{
      if(handle===undefined)return;
      const [x,y,w,h]=index===4?[350,816,159,74]:[15+(index-1)*522,492,522,302];
      const sx=g.cssW/1600,sy=g.cssH/900;
      const color=g.color.slice();
      g.push();g.origin();g.setColor(1,1,1,1);g.setShader(null);
      g.drawImage(handle,1,x,y,w,h,x*sx,y*sy,0,sx,sy,0,0);
      g.pop();g.setColor(...color);
    });
    host.setGlobalFn('DAMEI_BLIND_HIT',(x,y)=>{
      const px=x/g.cssW*1600,py=y/g.cssH*900;
      return zones.find(([,a,b,w,h])=>px>=a&&px<=a+w&&py>=b&&py<=b+h)?.[0]||0;
    });
    host.setGlobalFn('DAMEI_BLIND_SCREEN',model=>{
      if(!root.DameiArt.blindCast)return false;
      model.push((1600/900)*g.cssH/g.cssW);
      const key=JSON.stringify(model);
      if(key!==signature){
        if(!ctx){
          const canvas=document.createElement('canvas');
          canvas.width=1600;canvas.height=900;
          ctx=canvas.getContext('2d');
        }
        zones.length=0;
        paint(ctx,model,zones);
        if(g.gl)g.flush();
        if(handle===undefined)handle=g.addImage(ctx.canvas);
        else if(g.gl){
          const gl=g.gl;
          gl.bindTexture(gl.TEXTURE_2D,g.textures[handle].tex);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
          gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,ctx.canvas);
          g.curTex=null;
        }
        signature=key;
      }
      const color=g.color.slice();
      g.push();g.origin();g.setColor(1,1,1,1);g.setShader(null);
      g.drawImage(handle,1,0,0,1600,900,0,0,0,g.cssW/1600,g.cssH/900,0,0);
      g.pop();g.setColor(...color);
      return true;
    });
  }

  const model = `
local function damei_find(node,key)
    if not node or not node.config then return end
    if node.config.button == key or node.config.func == key then return node end
    for _,child in pairs(node.children or {}) do
        local result=damei_find(child,key)
        if result then return result end
    end
end
local function damei_blind_highlight(v)
    if not G.damei_blind_nodes or G.STATE~=G.STATES.BLIND_SELECT or not G.blind_select then return false end
    if v.config and v.config.id=='hud_ante' then DAMEI_BLIND_HIGHLIGHT(4); return true end
    for i,kind in ipairs({'Small','Big','Boss'}) do
        local box=G.blind_select_opts[string.lower(kind)]
        if box and (v.UIBox==box or (v.config and v.config.object==box) or
            (v==G.blind_select and kind==G.GAME.blind_on_deck)) then
            DAMEI_BLIND_HIGHLIGHT(i)
            local target=G.damei_blind_nodes[1]
            if target and G.OVERLAY_TUTORIAL.button_listen=='select_blind' then target.under_overlay=false end
            return true
        end
    end
    return false
end
local function damei_select_screen()
    G.damei_blind_nodes=nil
    if G.STATE == G.STATES.BLIND_SELECT and G.STAGE == G.STAGES.RUN and DAMEI_BATTLE and
        (not G.blind_select or not G.blind_select_opts or not G.blind_prompt_box) then
        return DAMEI_BATTLE('bg',1)
    end
    if G.STATE ~= G.STATES.BLIND_SELECT or not G.blind_select or not G.blind_select_opts or
        not G.blind_prompt_box or G.blind_select.alignment.offset.py or not DAMEI_BLIND_SCREEN then return false end
    local game,rows,targets=G.GAME,{},{}
    local r=game.round_resets
    targets[3]=damei_find(G.HUD.UIRoot,'options')
    targets[4]=G.HUD:get_UIE_by_ID('run_info_button')
    targets[5]=G.deck
    targets[6]=damei_find(G.blind_prompt_box.UIRoot,'reroll_boss_button')
    for i,kind in ipairs({'Small','Big','Boss'}) do
        local box=G.blind_select_opts[string.lower(kind)]
        local key=r.blind_choices[kind]
        local blind=G.P_BLINDS[key]
        local pick=box and box:get_UIE_by_ID('select_blind_button')
        local tag=box and box:get_UIE_by_ID('tag_'..kind)
        local holder=box and box:get_UIE_by_ID('tag_container')
        local skip=holder and holder.states.visible and tag and tag.children[2]
        local tagName=skip and r.blind_tags and r.blind_tags[kind]
        local active=kind==game.blind_on_deck and pick and pick.config.button=='select_blind'
        if active then
            targets[1]=pick
            if skip and skip.config.button=='skip_blind' then targets[2]=skip end
        end
        local name=localize{type='name_text',key=key,set='Blind'}
        local amount=get_blind_amount(r.blind_ante or r.ante)*blind.mult*game.starting_params.ante_scaling
        local reward=game.modifiers.no_blind_reward and game.modifiers.no_blind_reward[kind] and 0 or blind.dollars
        local text=localize{type='raw_descriptions',key=key,set='Blind',vars={localize(game.current_round.most_played_poker_hand,'poker_hands')}}
        if key=='bl_wheel' and text and text[1] then text[1]=tostring(game.probabilities.normal)..text[1] end
        rows[i]={key,name,number_format(amount),reward>0 and string.rep(localize('$'),reward)..'+' or '0',
            text or {},r.blind_states[kind] or 'Hide',not not active,
            tagName and localize{type='name_text',key=tagName,set='Tag'} or '',not not (active and targets[2])}
    end
    local focus=0
    for i,v in pairs(targets) do
        if v==G.CONTROLLER.hovering.target or v==G.CONTROLLER.focused.target then focus=i end
    end
    local tag=focus==2 and targets[2] and targets[2].config.ref_table
    local tooltip=tag and tag.damei_vars and localize{type='raw_descriptions',set='Tag',key=tag.key,vars=tag.damei_vars}
    local drawn=DAMEI_BLIND_SCREEN({rows,r.ante,game.win_ante or 8,game.round,number_format(game.dollars),
        #G.jokers.cards,G.jokers.config.card_limit,#G.consumeables.cards,G.consumeables.config.card_limit,
        #G.deck.cards,#G.playing_cards,targets[6] and (targets[6].config.button and 1 or 2) or 0,G.SETTINGS.language,focus,tooltip or {}})
    if drawn then G.damei_blind_nodes=targets end
    return drawn
end
`;
  const hit = `
    if G.damei_blind_nodes and G.STATE==G.STATES.BLIND_SELECT and G.blind_select and
        not G.OVERLAY_MENU and not G.SETTINGS.paused and not self.dragging.target and not self.HID.controller then
        local p=G.CURSOR.T
        local unit=G.TILESIZE*G.TILESCALE
        local index=DAMEI_BLIND_HIT(p.x*unit,p.y*unit)
        local target=G.damei_blind_nodes[index]
        if target and not target.REMOVED and (not G.OVERLAY_TUTORIAL or not target.under_overlay) then
            self.nodes_at_cursor={target}
            self.collision_list={target}
            target.states.collide.is=true
        elseif not G.OVERLAY_TUTORIAL then
            for _,list in ipairs({self.nodes_at_cursor,self.collision_list}) do
                for i=#list,1,-1 do
                    local v=list[i]
                    local box=v.UIBox or v
                    if box==G.HUD or box==G.blind_select or box==G.blind_prompt_box or box==G.blind_select_opts.small or
                       box==G.blind_select_opts.big or box==G.blind_select_opts.boss or v==G.deck or v.area==G.deck then
                        table.remove(list,i)
                    end
                end
            end
        end
    end`;
  function patch(files){
    const marker="timer_checkpoint('uiboxes', 'draw')",draw='function Game:draw()',collision='self:get_cursor_collision(G.CURSOR.T)';
    const key='engine/controller.lua';
    if(![marker,draw].every(s=>files['game.lua'].split(s).length===2)||files[key].split(collision).length!==2)return;
    files['game.lua']=files['game.lua'].replace(draw,()=>model+'\n'+draw)
      .replace(/(for k, v in ipairs\(self.OVERLAY_TUTORIAL.highlights\) do)([^]*?love.graphics.pop\(\))/, '$1\n                    if not damei_blind_highlight(v) then$2\n                    end')
      .replace(marker,marker+'\n        local damei_blind_active=damei_select_screen()')
      .replace(/(local damei_blind_active=damei_select_screen\(\)\s+for k, v in pairs\(self.I.CARDAREA\) do\s+if not v.parent)(.*) then/, '$1$2 and not (damei_blind_active and (v==G.deck or ((v==G.jokers or v==G.consumeables) and #v.cards==0))) then');
    files[key]=files[key].replace(collision,collision+hit);
    const tag='tag_sprite.ability_UIBox_table = generate_card_ui(G.P_TAGS[self.key], nil, loc_vars,';
    if(files['tag.lua'].split(tag).length===2)files['tag.lua']=files['tag.lua'].replace(tag,'self.damei_vars=loc_vars\n    '+tag);
  }
  function bindPanels(host,g) {
    const {makimaChair,blindCast}=root.DameiArt;
    const textures=new Map();
    function texture(id,caption) {
      const key=id+caption;
      if(textures.has(key))return textures.get(key);
      const canvas=document.createElement('canvas');
      canvas.width=640;canvas.height=id<0?600:480;
      const c=canvas.getContext('2d');
      if(id<0){
        c.save();
        c.translate(5,8);
        c.scale(.52,.64);
        const bust=new Path2D('M16 845Q14 827 59 789L70 743L105 705L130 637L158 620L200 531L218 527L251 461L332 405Q240 27 486 5C689 -8 753 312 677 407Q709 438 705 473Q745 493 738 535Q778 552 775 589Q876 574 910 588L1000 724L1033 744L1047 777L1140 846L1140 940H16Z M287 553L319 505L360 489L371 570L295 567Z M384 493L414 507L417 538L463 474L479 505L462 514L442 569L391 575Z');
        c.strokeStyle='#ffdb92';c.lineWidth=7;c.stroke(bust);
        c.clip(bust,'evenodd');
        c.drawImage(makimaChair,0,0);
        c.restore();
        const fade=c.createLinearGradient(0,385,0,560);
        fade.addColorStop(0,'#090f2100');fade.addColorStop(1,'#090f21');
        c.globalCompositeOperation='destination-out';
        c.fillStyle=fade;c.fillRect(0,385,640,215);
        c.globalCompositeOperation='source-over';
        c.translate(320,505);c.rotate(-.052);
        const strip=new Path2D('M-265 -52H311L265 52H-311Z');
        c.lineJoin='round';c.strokeStyle='#0a0d20';c.lineWidth=20;c.stroke(strip);
        c.fillStyle='#d31439';c.fill(strip);c.strokeStyle=paper;c.lineWidth=5;c.stroke(strip);
        c.fillStyle=paper;c.font='900 62px "PingFang SC",sans-serif';c.textAlign='center';
        c.fillText(caption.includes('盲注')?'选择盲注':caption,0,22,365);
        for(const x of [-248,203])for(let i=0;i<3;i++){
          c.beginPath();c.moveTo(x+i*17-10,20);c.lineTo(x+i*17+10,-20);c.lineWidth=8;c.stroke();
        }
      }else{
        c.beginPath();c.roundRect(4,4,632,472,22);c.clip();
        portrait(c,blindCast,id,0,0,640,480);
        c.strokeStyle=paper;c.lineWidth=12;c.stroke();
      }
      const tex=g.addImage(canvas);
      textures.set(key,tex);
      return tex;
    }
    host.setGlobalFn('DAMEI_PANEL',(key,x,y,w,h,caption,reveal=1)=>{
      const id=ids.indexOf(key);
      if(id<0 ? key!=='chair'||!makimaChair : !blindCast)return false;
      const tex=texture(id,caption),old=g.color.slice(),height=id<0?600:480;
      g.setColor(1,1,1,1);
      if(id<0)y-=h*(1-reveal);
      g.drawImage(tex,1,0,0,640,height,x,y,0,w/640,h/height,0,0);
      g.setColor(...old);
      return true;
    });
  }
  function patchPanels(files){
    const callbacks='functions/button_callbacks.lua', events='functions/state_events.lua';
    files[callbacks]=files[callbacks].replace(/G\.FUNCS\.select_blind = function\(e\)[\s\S]*?new_round\(\)/,
      block=>block.replace('G.blind_select.alignment.offset.y = 40','G.blind_select.alignment.offset.y = 13').replace('delay = 0.2','delay = 0.24').replace('delay(0.2)','delay(0.03)'));
    files[events]=files[events]
      .replace(/function new_round\(\)[\s\S]*?G\.STATE = G\.STATES\.DRAW_TO_HAND/,
        block=>block.replace('delay(0.4)','delay(0.04)').replace('delay(0.4)','delay(0.14)'))
      .replace(/G\.FUNCS\.draw_from_deck_to_hand = function\(e\)[\s\S]*?\nend\b/, block=>block
        .replace('delay(0.3)',`local opening = G.STATE == G.STATES.DRAW_TO_HAND and G.GAME.facing_blind
        and G.GAME.current_round.hands_played == 0 and G.GAME.current_round.discards_used == 0 and #G.hand.cards == 0
    delay(opening and 0.05 or 0.3)`)
        .replace("else\n            draw_card(G.deck,G.hand, i*100/hand_space,'up', true)",
          "else\n            draw_card(G.deck,G.hand, i*100/hand_space,'up', true, nil, opening and 0.055 or nil)"));
    const ui='functions/UI_definitions.lua';
    files[ui]=files[ui].replace('  blind_choice.animation:define_draw_steps(',`
  if not run_info and DAMEI_PANEL then
    local sprite=blind_choice.animation
    local normal=sprite.draw
    sprite.T.w,sprite.T.h=2.85,2.14
    sprite.draw=function(self,...)
      local t,u=self.VT,G.TILESIZE*G.TILESCALE
      if not DAMEI_PANEL(blind_choice.config.key,t.x*u,t.y*u,t.w*u,t.h*u,'') then return normal(self,...) end
    end
  end
  blind_choice.animation:define_draw_steps(`);
    files[ui]=files[ui].replace(/(local stake_sprite = get_stake_sprite\(G.GAME.stake or 1, 0.5\)\s+)(?=G\.GAME\.orbital_choices)/,
      '$1if not run_info then stake_sprite.draw=function() end; stake_sprite.T.w=0 end\n  ');
    files[ui]+=`
do
  local normal=UIBox.draw
  function UIBox:draw(...)
    if self==G.blind_prompt_box and G.HUD and DAMEI_PANEL and G.STATE==G.STATES.BLIND_SELECT then
      local row=G.HUD:get_UIE_by_ID('row_blind')
      if row then
        local t,u=row.VT,G.TILESIZE*G.TILESCALE
        local reroll=G.GAME.used_vouchers["v_retcon"] or G.GAME.used_vouchers["v_directors_cut"]
        local label=localize('ph_choose_blind_1')..' '..localize('ph_choose_blind_2')
        local height=t.w*600/640
        if (damei_battle_active and damei_battle_active()) or DAMEI_PANEL('chair',t.x*u,(t.y+t.h-height)*u,t.w*u,height*u*(reroll and .72 or 1),label) then
          if not reroll then return end
          for _,id in ipairs({'prompt_dynatext1','prompt_dynatext2'}) do
            local item=self:get_UIE_by_ID(id)
            if item then item.states.visible=false end
          end
        end
      end
    end
    return normal(self,...)
  end
end
`;
  }
  function portrait(c,sheet,id,x,y,w,h){
    const eyes=[79,62,83,72,69,51,54,69,68,64,56,69,64,78,70,39,46,67,62,55,47,59,63,58,74,79,62,69,76,59];
    const top=Math.max(0,Math.min(83,Math.round(eyes[id]*230/110-117)));
    const width=h*230/262;
    c.save();c.translate(x+w/2,y);
    c.fillStyle=ink;c.fillRect(-w/2,0,w,h);
    for(const dir of [-1,1]){
      c.save();c.scale(dir,1);
      c.fillStyle=[ '#09686c','#8c4b26' ][id] || '#942044';
      c.fillRect(0,0,w/2,h);
      for(let j=0;j<17;j++){
        const mid=h*j/16;
        c.fillStyle=j%3?'#100e2950':'#fff1d746';
        c.beginPath();c.moveTo(0,h*.5);c.lineTo(w/2,mid);c.lineTo(w/2,mid+h*.025);c.fill();
      }
      c.fillStyle=gold;c.fillRect(width/2,0,h*.012,h);
      c.restore();
    }
    c.drawImage(sheet,id%6*230,Math.floor(id/6)*345+top,230,262,-width/2,0,width,h);
    c.restore();
  }
  root.DameiBlind={portrait,ids,assets,bind:bindPanels,patch:patchPanels};
})(window);

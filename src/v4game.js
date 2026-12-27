(function(root) {
  'use strict';
  const ink='#090f21', cream='#fff3d8', yellow='#ffda55', red='#d81740';
  function polygon(c, points, fill, outline, weight=2) {
    const path=new Path2D(points);
    if(fill){c.fillStyle=fill;c.fill(path)}
    if(outline){c.strokeStyle=outline;c.lineWidth=weight;c.stroke(path)}
    return path;
  }
  function label(c, value, x, y, size, width, color=cream, align='center', tilt=.13) {
    c.save();
    c.translate(x,y); c.transform(1,0,-tilt,1,0,0);
    c.font='900 '+size+'px "Arial Black", "PingFang SC", sans-serif';
    c.textAlign=align; c.textBaseline='middle';
    c.fillStyle=color;
    c.strokeStyle=color;c.lineWidth=size*.024;
    c.strokeText(String(value),0,0,width);c.fillText(String(value),0,0,width);
    c.restore();
  }
  function felt(c,art) {
    const bg=art.table;
    if(bg) c.drawImage(bg,0,0,1920,168,0,0,1600,250);
    const fade=c.createLinearGradient(0,0,0,900);
    fade.addColorStop(0,'#18112900');fade.addColorStop(.25,'#08102c59');
    fade.addColorStop(.55,'#0c1d36bc');fade.addColorStop(1,'#0b1831db');
    c.fillStyle=fade;c.fillRect(0,0,1600,900);
    c.strokeStyle='#21172b';c.lineWidth=4;c.beginPath();c.moveTo(150,-55);c.quadraticCurveTo(950,165,1700,-72);c.stroke();
    for(let i=1;i<14;i++){
      const t=i/14,x=150+1600*t-50*t*t,y=-55+440*t-457*t*t;
      c.fillStyle=ink;c.fillRect(x-5,y,10,12);
      const light=c.createRadialGradient(x,y+16,3,x,y+16,29);
      light.addColorStop(0,'#fff8da');light.addColorStop(.27,'#ffcd78');light.addColorStop(.4,'#ff993968');light.addColorStop(1,'#fc663400');
      c.fillStyle=light;c.fillRect(x-30,y-14,60,60);
    }
    for(const [delta,style] of [[0,ink],[5,'#ffd292'],[8,'#733a36'],[24,'#ffc589'],[27,ink],[32,'#063a48']]){
      polygon(c,'M0 '+(236+delta)+' Q825 '+(46+delta)+' 1600 '+(208+delta)+' V900H0Z',style);
    }
    if(bg){c.globalAlpha=.24;c.drawImage(bg,0,310,1920,770,0,273,1600,627);c.globalAlpha=1}
    const deep=c.createRadialGradient(930,490,50,930,490,850);
    deep.addColorStop(0,'#133d5000');deep.addColorStop(1,'#02091fdf');
    c.save();c.clip(new Path2D('M0 268Q825 78 1600 240V900H0Z'));c.fillStyle=deep;c.fillRect(0,110,1600,790);c.restore();
    c.fillStyle='#9ac9ff0c';
    for(let y=277;y<900;y+=6) for(let x=(y%12?3:0);x<1600;x+=6)c.fillRect(x,y,2,2);
    c.save();c.globalAlpha=.14;
    c.translate(873,461);
    polygon(c,'M-76 -12Q-146 -148 -226 -24Q-151 -61 -128 18L-76 73Q0 113 76 73L128 18Q151 -61 226 -24Q146 -148 76 -12Q88 -121 0 -93Q-88 -121 -76 -12Z','#addce9');
    c.fillStyle='#083444';
    for(const f of [-1,1]){
      c.save();c.scale(f,1);
      polygon(c,'M18 11Q52 -20 70 4Q50 24 18 11Z','#083444');
      c.fillStyle='#addce9';c.beginPath();c.arc(220,-21,15,0,6.283);c.fill();
      for(let i=0;i<8;i++){
        c.save();c.translate(120+i*20,92-i*i*2);c.rotate(.54-i*.14);c.beginPath();c.ellipse(0,0,23,7,0,0,6.283);c.fill();c.restore();
      }
      c.restore();
    }
    polygon(c,'M-54 34Q0 84 54 34Q0 59 -54 34Z','#083444');
    c.restore();
  }
  function board(c,art,[name,row,reward,rule,target,score,hand,level,chips,mult,total,hands,discards,cash,ante,round,info,options]){
    const block=(x,y,w,h,fill,border,r=9)=>{
      c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
      if(border){c.lineWidth=2.8;c.strokeStyle=border;c.stroke()}
    };
    const picking=hand==='选择盲注' || hand==='准备发牌';
    const inset=picking ? 214 : 0;
    block(5,4+inset,350,890-inset,ink,ink,16);
    block(10,8+inset,340,881-inset,ink,cream,13);
    c.save();
    if(!picking){
    c.beginPath();c.roundRect(19,17,322,184,8);c.clip();
    if(art.blindCast && row>=0 && row<30){
      root.DameiBlind.portrait(c,art.blindCast,row,19,17,322,184);
    }else if(art.title)c.drawImage(art.title,20,40,320,128);
    c.restore();
    block(19,204,322,3,cream);
    block(19,211,322,49,red);
    label(c,name,31,235,26,146,cream,'left');
    label(c,reward.trim()==='奖励'?'奖励 $0':reward,329,235,21,142,yellow,'right');
    if(rule)label(c,rule,180,277,18,315,yellow);
    }else c.restore();
    const line=y=>{c.fillStyle='#e6dfce';c.fillRect(23,y,314,2)};
    label(c,'目标分数',30,311,25,123,cream,'left');
    label(c,target,328,311,38,168,yellow,'right');
    line(337);
    label(c,'本回合得分',30,364,25,140,cream,'left');
    label(c,score,328,364,38,153,yellow,'right');
    line(393);
    polygon(c,'M21 409H338V457H21Z','#1c2941','#8494ad');
    polygon(c,'M21 409H244L220 457H21Z',red);
    polygon(c,'M242 409H249L225 457H218Z',yellow);
    label(c,hand||'等待出牌',125,434,28,186);
    label(c,total || level || '—',286,434,22,87);
    block(26,475,129,70,'#0660c6','#399df6');
    block(205,475,129,70,red,'#ff6175');
    label(c,chips||'0',90,513,45,110);
    label(c,'×',180,513,38,42);
    label(c,mult||'0',270,513,45,110);
    line(561);
    for(const [x,text,value,hue] of [[26,'出牌次数',hands,'#68cbff'],[187,'弃牌次数',discards,'#ff5b73']]){
      block(x,578,146,93,'#111931','#557297');
      label(c,text,x+73,603,24,125);label(c,value,x+73,645,42,120,hue);
    }
    line(687);
    label(c,'持有金钱',31,718,26,132,cream,'left');
    label(c,'$'+cash,328,718,44,158,yellow,'right');
    line(748);
    label(c,'底注',56,775,22,56);label(c,ante,132,775,25,86,yellow);
    label(c,'回合',226,775,22,59);label(c,round,294,775,25,69,yellow);
    line(799);
    for(const [x,text,hover] of [[25,'牌局信息',info],[188,'选项  ≡',options]]){
      polygon(c,'M'+(x+9)+' 814h139l-9 56h-139Z',hover?'#b31a40':'#1e304c',hover?yellow:'#8295b0');
      label(c,text,x+74,844,25,126);
    }
  }
  function banner(c,art,[name,x,y,id]){
    c.save(); c.translate(0,42);c.transform(1,-.025,0,1,0,0);
    const edge='M16 10H883L845 31H935L870 69H907L835 94H28L76 71H6L103 38Z';
    polygon(c,edge,red,ink,11);polygon(c,edge,null,cream,4);
    c.save();c.clip(new Path2D(edge));
    c.fillStyle='#28082588';
    for(let j=14;j<94;j+=7) for(let i=6;i<900;i+=8)c.fillRect(i+j%2*4,j,3,3);
    c.restore();
    const source=art['cue'+Math.floor(y/8)];
    const portrait=(source || art['Jokers.png']) && x>=0 && y>=0;
    if(portrait){
      c.save();c.translate(276,47);c.rotate(-.075);
      c.beginPath();c.roundRect(-56,-74,112,148,7);
      c.lineWidth=9;c.strokeStyle=ink;c.stroke();
      c.lineWidth=4;c.strokeStyle=yellow;c.stroke();c.clip();
      if(source)c.drawImage(source,x*240,(y%8)*320,240,320,-56,-74,112,148);
      else c.drawImage(art['Jokers.png'],x*142,y*190,142,190,-56,-74,112,148);
      c.restore();
    }
    c.shadowColor=ink;c.shadowOffsetY=5;
    label(c,name+'！',portrait?608:465,58,65,portrait?370:635,'#fff9ed');
    c.restore();
  }
  function slots(c,art,[n,max,used,capacity]) {
    for(const [x,w,limit,count,text] of [[8,1010,max,n,'小丑牌'],[1040,456,capacity,used,'消耗牌']]){
      polygon(c,'M'+(x+12)+' 6h230l-12 46h-230Z',ink,cream,3);
      label(c,text,x+72,31,28,119);label(c,count+' / '+limit,x+180,31,28,95,yellow);
      if(limit>9)continue;
      c.save();c.setLineDash([12,10]);c.strokeStyle='#fff4ce99';c.lineWidth=3;
      for(let i=count;i<limit;i++){
        const left=x+(limit>1?(w-195)*i/(limit-1):(w-195)/2);
        c.beginPath();c.roundRect(left+4,69,188,247,12);c.stroke();
      }
      c.restore();
    }
  }
  function bind(host,g) {
    const art=root.DameiArt;
    const cache=new Map();
    function paint(id,width,height,fn,args){
      const scale=id==='hud'||id==='name'?2:1;
      width*=scale;height*=scale;
      const key=args.join('|');
      let rec=cache.get(id);
      if(rec && rec.key===key)return rec.handle;
      if(id==='hud'&&rec){
        const previous=cache.get('previousHud');
        cache.set('previousHud',rec);
        rec=previous;
        if(rec){
          cache.set(id,rec);
          if(rec.key===key)return rec.handle;
        }
      }
      if(!rec){
        const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
        rec={c:canvas.getContext('2d')};cache.set(id,rec);
      }
      rec.c.clearRect(0,0,width,height);rec.c.save();
      rec.c.scale(scale,scale);fn(rec.c,art,args);rec.c.restore();rec.key=key;
      if(!rec.handle){g.flush();rec.handle=g.addImage(rec.c.canvas)}
      else if(g.gl){
        g.flush();const gl=g.gl;
        gl.bindTexture(gl.TEXTURE_2D,g.textures[rec.handle].tex);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
        gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,rec.c.canvas);
        g.curTex=null;
      }
      return rec.handle;
    }
    if (root.requestIdleCallback) root.requestIdleCallback(deadline=>{
      if (!cache.has('bg') && deadline.timeRemaining()>8 && !g.gl?.isContextLost()) {
        paint('bg',1600,900,felt,[]);
      }
    });
    host.setGlobalFn('DAMEI_BATTLE', (id,unit,...args)=>{
      const saved=g.color.slice();g.push();g.setColor(1,1,1,1);
      const draw=(w,h,fn,x,y,tw,th)=>{
        const tex=paint(id,w,h,fn,args);
        const canvas=cache.get(id).c.canvas;
        g.drawImage(tex,1,0,0,canvas.width,canvas.height,x,y,0,tw/canvas.width,th/canvas.height,0,0);
      };
      if(id==='bg'){
        g.origin();draw(1600,900,felt,0,0,g.cssW,g.cssH);
      }else{
        g.scale(unit,unit);
        if(id==='hud')draw(360,900,board,-.71,-.56,5.38,12.6);
        if(id==='infoHint')draw(296,112,c=>{
          polygon(c,'M19 3H292L274 109H4Z',red,yellow,5);
          label(c,'牌局信息',148,59,50,252);
        },...args);
        if(id==='top')draw(1510,330,slots,4.7,.01,15.05,3.29);
        if(id==='name')draw(948,170,banner,5.35,3.46,11.45,2.05);
      }
      g.pop();g.setColor(...saved);
      return true;
    });
  }
  function patch(files) {
    const anchor='    local dusk_home = ';
    if (!files['game.lua'].includes(anchor)) return;
    files['game.lua']=files['game.lua'].replace(anchor,
      "    local battle_view = damei_battle_active() and DAMEI_BATTLE('bg',1)\n"+anchor)
      .replaceAll('G.booster_pack.alignment.offset.y = -2.2',
        'G.booster_pack.alignment.offset.y = (G.STATE==G.STATES.BUFFOON_PACK or G.STATE==G.STATES.STANDARD_PACK or G.STATE==G.STATES.PLANET_PACK) and -4.6 or -2.2')
      .replace('if G.SPLASH_BACK and not dusk_home','if G.SPLASH_BACK and not battle_view and not dusk_home');
    files['game.lua']=files['game.lua'].replace(/(for k, v in ipairs\(self\.OVERLAY_TUTORIAL\.highlights\) do)([\s\S]*?love\.graphics\.pop\(\))/, `$1
                    if v.damei_bounds and v.CT==v.damei_bounds then
                        if self.OVERLAY_TUTORIAL.button_listen=='run_info' then
                            local r=v.damei_bounds
                            love.graphics.push()
                            v:translate_container()
                            DAMEI_BATTLE('infoHint',G.TILESCALE*G.TILESIZE,r.x,r.y,r.w,r.h)
                            love.graphics.pop()
                            add_to_drawhash(v)
                        end
                    else$2
                    end`);
    files['blind.lua']=files['blind.lua'].replace('function Blind:defeat(silent)',`function Blind:defeat(silent)
    if G.HUD then G.HUD.damei_result={name=self.loc_name, row=self.pos and self.pos.y or 0, reward=string.rep("$",math.max(0,self.dollars or 0)), target=self.chip_text} end`);
    files['functions/UI_definitions.lua']=files['functions/UI_definitions.lua'].replace(
      /UIBox_dyn_container(?=\(\{\s*\{n=G.UIT.C, config=\{align = "cm", padding = 0.05, minw = 4\}, nodes=\{\s*\{n=G.UIT.R[^\n]*\s*\{n=G.UIT.O[^\n]*localize\('k_\w+_pack'\))/g,
      'damei_pack_label');
    files['functions/UI_definitions.lua']+=`
function damei_pack_label(children)
  local frame=UIBox_dyn_container(children)
  frame.nodes[1].nodes[1].config.minh=0
  return frame
end
local function packTitle()
  local s=G.TAROT_INTERRUPT or G.STATE
  if s==G.STATES.BUFFOON_PACK then return 'k_buffoon_pack' end
  if s==G.STATES.STANDARD_PACK then return 'k_standard_pack' end
  if s==G.STATES.PLANET_PACK then return 'k_celestial_pack' end
  if s==G.STATES.TAROT_PACK then return 'k_arcana_pack' end
  if s==G.STATES.SPECTRAL_PACK then return 'k_spectral_pack' end
end
function damei_battle_active()
  if not DAMEI_BATTLE or not G.HUD or not G.hand or not G.GAME.blind or G.STAGE ~= G.STAGES.RUN then return false end
  local s = G.TAROT_INTERRUPT or G.STATE
  return packTitle()~=nil or s==G.STATES.BLIND_SELECT or s==G.STATES.SELECTING_HAND or s==G.STATES.DRAW_TO_HAND or s==G.STATES.HAND_PLAYED or s==G.STATES.NEW_ROUND or s==G.STATES.ROUND_EVAL
end
do
  local base = create_UIBox_buttons
  function create_UIBox_buttons(...)
    local def = base(...)
    local sort = def.nodes[2].nodes[1].nodes[2]
    sort.n = G.UIT.C
    sort.config.padding = .08
    for _,key in ipairs(sort.nodes) do
      key.config.minw=1.47
      key.config.minh=.74
      key.nodes[1].config.scale=.38
      key.config.colour=HEX('17223C')
    end
    def.nodes[2]=sort
    for _,i in ipairs({1,3}) do
      local key=def.nodes[i]
      key.config.minw=3.87
      key.config.padding=.22
      key.config.minh=1.27
      key.config.align='cm'
      key.nodes[1].nodes[1].config.scale=.72
    end
    return def
  end
  local draw = UIBox.draw
  function UIBox:draw(...)
    local pack=G.HUD and G.hand and G.STAGE==G.STAGES.RUN and DAMEI_BATTLE and DAMEI_PANEL and packTitle()
    if pack and (self==G.blind_prompt_box or self==G.SHOP_SIGN) then return end
    if self==G.HUD or self==G.HUD_blind then
      if (pack or damei_battle_active()) and self.states.visible then
        if self==G.HUD_blind then return end
        local refs=self.damei_targets
        if not refs then
          refs={self:get_UIE_by_ID('run_info_button'),self:get_UIE_by_ID('damei_options')}
          self.damei_targets=refs
        end
        for i,item in pairs(refs) do
          item.CT=item.damei_bounds or {x=-.71+(i==1 and 25 or 188)*5.38/360,y=-.56+814*12.6/900,w=148*5.38/360,h=56*12.6/900,r=0}
          item.damei_bounds=item.CT
          add_to_drawhash(item)
        end
        local b,r=G.GAME.blind,G.GAME.current_round
        local hand=r.current_hand or {}
        local choosing=pack or G.STATE==G.STATES.BLIND_SELECT
        local receipt=G.STATE==G.STATES.ROUND_EVAL or G.STATE==G.STATES.NEW_ROUND
        local saved=receipt and self.damei_result or nil
        local unit=G.TILESCALE*G.TILESIZE
        local function active(e) return e and (e.states.hover.is or e.states.focus.is) or false end
        DAMEI_BATTLE('hud',unit,saved and saved.name or b.loc_name or '',saved and saved.row or b.config.blind and b.config.blind.pos and b.config.blind.pos.y or 0,
          '奖励 '..(saved and saved.reward or r.dollars_to_be_earned or ''),b.loc_debuff_text or '',saved and saved.target or b.chip_text or '',G.GAME.chips_text or 0,
          pack and '选择卡牌' or choosing and (G.blind_select and '选择盲注' or '准备发牌') or receipt and '回合结算' or hand.handname_text or '',hand.hand_level or '',hand.chip_text or '',hand.mult_text or '',hand.chip_total_text or '',
          r.hands_left,r.discards_left,G.GAME.dollars,G.GAME.round_resets.ante..' / '..G.GAME.win_ante,G.GAME.round,active(refs[1]),active(refs[2]))
        if choosing then
          self.damei_portrait_until=G.TIMERS.REAL+0.2
        end
        if self.damei_portrait_until and DAMEI_PANEL then
          local alpha=math.min(1,(self.damei_portrait_until-G.TIMERS.REAL)/0.2)
          if alpha>0 and (choosing or G.STATE==G.STATES.DRAW_TO_HAND) then
            local reroll=not pack and choosing and (G.GAME.used_vouchers["v_retcon"] or G.GAME.used_vouchers["v_directors_cut"])
            DAMEI_PANEL('chair',-.86*unit,-.55*unit,5.52*unit,(reroll and 3.2 or 3.86)*unit,pack and localize(pack) or localize('ph_choose_blind_1')..' '..localize('ph_choose_blind_2'),alpha*alpha*(3-2*alpha))
          else self.damei_portrait_until=nil end
        end
        DAMEI_BATTLE('top',unit,#G.jokers.cards,G.jokers.config.card_limit,#G.consumeables.cards,G.consumeables.config.card_limit)
        if G.STATE==G.STATES.SELECTING_HAND and #G.hand.highlighted>0 and hand.handname_text and hand.handname_text~='' and not G.deck_preview and #G.play.cards==0 then
          local card=G.jokers.cards[1]
          local pos=card and card.facing=='front' and card.config.center.pos
          DAMEI_BATTLE('name',unit,hand.handname_text,pos and pos.x or -1,pos and pos.y or -1,card and card.config.center.key or '')
        end
        return
      elseif self.damei_targets then
        for _,item in pairs(self.damei_targets) do item.CT=item.T end
        self.damei_targets=nil
      end
    end
    return draw(self,...)
  end
end
`;
    files['functions/UI_definitions.lua']=files['functions/UI_definitions.lua'].replace(
      'button = "options", shadow = true}, nodes={','button = "options", id = "damei_options", shadow = true}, nodes={');
    files['cardarea.lua']=files['cardarea.lua'].replace('        self.children.area_uibox:draw()',
      '        if not (damei_battle_active() and (self == G.jokers or self == G.consumeables)) then self.children.area_uibox:draw() end');
    files['cardarea.lua']+=`
do
  local align = CardArea.align_cards
  function CardArea:align_cards()
    align(self)
    if not damei_battle_active() then return end
    if self==G.hand and not G.deck_preview and (G.STATE==G.STATES.SELECTING_HAND or G.STATE==G.STATES.DRAW_TO_HAND) then
      for i,card in ipairs(self.cards) do
        if not card.states.drag.is then
          local t=(i-.5)/#self.cards-.5
          card.T.r=card.T.r+.095*t
          card.T.y=card.T.y-.19+.95*t*t
        end
      end
    elseif self==G.jokers or self==G.consumeables then
      local cap=math.max(#self.cards,self.config.card_limit)
      local start=self==G.jokers and 4.78 or 15.07
      local width=self==G.jokers and 10.08 or 4.55
      for index,card in ipairs(self.cards) do
        if not card.states.drag.is then
          card.T.x=start+(cap<=1 and .5 or (index-1)/(cap-1))*(width-G.CARD_W)+(G.CARD_W-card.T.w)/2
          card.T.y=.63+(G.CARD_H-card.T.h)/2-(card.highlighted and .23 or 0)
          card.T.r=0
        end
      end
    end
  end
end
`;
    files['card.lua']=files['card.lua'].replace("function Card:draw(layer)",`function Card:draw(layer)
    if self.highlighted and self.area==G.hand and self.states.visible and layer=='card' and damei_battle_active() then
      prep_draw(self,1)
      love.graphics.setColor(1,.79,.11,.96)
      love.graphics.rectangle('fill',-.045,-.045,self.VT.w+.09,self.VT.h+.09,.105)
      love.graphics.pop()
    end`);
  }
  root.DameiGame={patch,bind,assets:[0,1].map(i=>['cue'+i,'skin/v41/cue'+i+'.webp',2400,2560])};
})(window);

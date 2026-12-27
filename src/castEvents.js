window.DameiCastPatch=function(files){
  const game='game.lua',card='card.lua',state='functions/state_events.lua',cb='functions/button_callbacks.lua';
  const edits={};
  function after(file,marker,code){
    const src=edits[file]||files[file];
    if(src.split(marker).length!==2)throw Error(marker);
    edits[file]=src.replace(marker,()=>marker+'\n'+code+'\n');
  }
  after(game,'function DameiEvents.reset(start, resumed)','    Cast.reset()');
  after(game,'function Game:update(dt)\n    DameiEvents.poll(dt)','    TableStory.update(dt);Cast.poll(dt)');
  if(files[game].includes('local tag=focus==2 and targets[2]')) {
    edits[game]=edits[game].replace('local tag=focus==2 and targets[2]', 'Cast.preview(focus)\n    local tag=focus==2 and targets[2]');
  }
  after(state,'DameiEvents.round()','            Cast.round()');
  for(const name of ['run_info','current_hands','deck_info'])
    after(cb,'G.FUNCS.'+name+' = function(e'+(name==='current_hands'?', simple':'')+')','  Cast.details()');
  after('cardarea.lua','local text,disp_text,poker_hands = G.FUNCS.get_poker_hand_info(self.highlighted)','    if self==G.hand then Cast.selected=text end');
  after(card,"if self.ability.name == 'Business Card' and\n                    context.other_card:is_face() and",'                    Cast.face(context) and');
  after(card,'function Card:use_consumeable(area, copier)','    if not copier and not self.debuff then Cast.use(self) end');
  after(cb,'G.FUNCS.run_info = function(e)',"  if G.STATE==G.STATES.SELECTING_HAND then TableStory.tell('details',G.GAME.current_round.hands_left,G.GAME.current_round.discards_left) end");
  after(cb,'G.FUNCS.deck_info = function(e)','  Cast.deck()');
  after(game,'function DameiEvents.leave()','    Cast.leave()');
  after(game,'function DameiEvents.finish(outcome)','    Cast.result(outcome)');
  after(card,'function Card:hover()','    Cast.view(self)');
  after(card,'function Card:click()','    Cast.view(self)');
  after(state,'DameiEvents.declare(non_loc_disp_text)','        Cast.begin(text,scoring_hand)');
  after(state,'DameiEvents.scored(math.floor(hand_chips*mult));','Cast.finish(math.floor(hand_chips*mult))');
  after(state,'DameiEvents.accept()','    Cast.submit()');
  after(card,"DameiEvents.emit('planet_used')",'Cast.planet(self,voice_hand.level)');
  after(card,"local card = create_card('Tarot_Planet', G.consumeables, nil, nil, nil, nil, G.GAME.last_tarot_planet, 'fool')",'                if card and card.config.center.key==G.GAME.last_tarot_planet then Cast.offer("c38") end');
  after(card,'copy_card(rightmost, G.hand.highlighted[i])','                        Cast.copied=G.hand.highlighted[i]');
  after(card,'G.GAME.ecto_minus = G.GAME.ecto_minus + 1','                    if eligible_card.edition and eligible_card.edition.negative then Cast.offer("c48") end');
  after(card,"local _card = copy_card(context.full_hand[1], nil, nil, G.playing_card)",'                            if not context.blueprint then Cast.dna(_card) end');
  after(card,"local card = create_card('Joker', G.jokers, nil, 0, nil, nil, nil, 'rif')",'                            if i==2 and not context.blueprint then Cast.offer("c20") end');
  after(card,'if planets_used == 0 then return end','            Cast.income(planets_used)');
  after(card,'DameiEvents.sale(self)','        Cast.sale(self)');
  after(cb,'G.CONTROLLER.locks.shop_reroll = true','    Cast.free=G.GAME.current_round.free_rerolls>0 and G.GAME.current_round.reroll_cost==0');
  after(cb,'if voice_reroll then DameiEvents.reroll() end','            Cast.rerolled()');
  edits[card]+=`
do
  local original=Card.calculate_joker
  function Card:calculate_joker(context)
    local copied=context.blueprint
    local result,triggered=original(self,context)
    if not copied and not self.debuff and self.ability.set=='Joker' then
      Cast.effect(self,context,type(result)=='table' and result or nil)
    end
    return result,triggered
  end
end
`;
  edits[game]=`
Cast={}
do
  local hand,run,round,seen,pending,elapsed,usage
  local function key(c) return c and c.config and c.config.center and c.config.center.key end
  local function blind()
    local b=G.GAME.blind
    return b and not b.disabled and b.config and b.config.blind and b.config.blind.key
  end
  local function find(k)
    for i,c in ipairs(G.jokers.cards) do if not c.debuff and key(c)==k then return c,i end end
  end
  function Cast.round()
    round={ranks={},stars={},jacks=0,dark=0,total=0,draws=0}
    hand=nil;Cast.copied=nil;Cast.selected=nil
    if pending and not pending.keep then pending=nil end
    if run.seat then run.seated=run.seat;run.seat=nil end
    if run.mail=='waiting' then run.mail='ready' end
  end
  function Cast.reset()
    run={dna={},safe={},ice={},trousers={},targets={},steel={},income=0}
    seen={};pending=nil;elapsed=0;usage=nil;Cast.free=false
    Cast.round()
  end
  Cast.reset()
  local function note(id,text)
    if not run.note and seen[id] then run.note={id=id,text=text,tries=0} end
  end
  local function response()
    local a=DAMEI_CAST_RESPONSE()
    if a=='c23a' then run.mail='waiting'
    elseif a=='c55a' then round.quiet=true
    elseif a=='c10a' then run.plan=true
    elseif a=='c13a' or a=='c13b' then run.seat=a
    elseif a=='c56a' or a=='c56b' then round.meal=true
    elseif a=='c43a' or a=='c43b' then round.nick=a=='c43a' and '晴天' or '小火苗'
    elseif a=='c17a' or a=='c17b' then
      local ice=find('j_ice_cream');if ice then run.measure={ice,ice.ability.extra.chips} end
    end
  end
  function Cast.deck()
    response()
    if run.mail=='ready' then note('c23','上一关的您说，放手也有回报。');run.mail=nil end
  end
  function Cast.leave()
    response()
    if run.plan then note('c10','（计划书改成了「街头观察」。）');run.plan=nil end
  end
  function Cast.result(outcome)
    response()
    if outcome=='loss' then run.note=nil;pending=nil;return end
    if outcome=='continue' then return end
    if round.meal and blind()=='bl_final_vessel' and G.GAME.chips>=G.GAME.blind.chips then
      local n=G.GAME.current_round.hands_played
      note('c56',n==1 and '……真的一口。' or string.rep('● ',n));round.meal=nil
    end
  end
  function Cast.offer(id,value,keep)
    if not id or seen[id:sub(1,3)] or G.OVERLAY_TUTORIAL then return end
    local priority=id:sub(1,1)=='d' and 2 or 1
    if not pending or pending.priority<priority then pending={id=id,value=value,priority=priority,keep=keep} end
  end
  function Cast.waiting() return pending~=nil or run.note~=nil end
  local offer=Cast.offer
  local changed
  function Cast.submit()
    TableStory.submit()
    changed()
    round.ranksNext=round.ranks;round.ranks={};hand=nil;pending=nil
  end
  function Cast.details()
    if not G.GAME or not G.GAME.current_round or G.STAGE~=G.STAGES.RUN then return end
    if blind()=='bl_needle' and G.STATE==G.STATES.SELECTING_HAND and G.GAME.current_round.hands_left==1 and G.GAME.current_round.hands_played==0 then offer('c55') end
    if round.clever then offer('c05') end
    if Cast.copied then offer('c41') end
  end
  function Cast.preview(focus)
    if G.GAME.blind_on_deck~='Big' or seen.c50 then TableStory.preview(focus) end
    if G.GAME.blind_on_deck=='Big' then
      if focus==2 then round.preview=true elseif round.preview then round.preview=false;offer('c50') end
    end
  end
  function Cast.view(c)
    if not G.jokers or c.area~=G.jokers or c.debuff then return end
    local k=key(c)
    if k=='j_stencil' and G.jokers.config.card_limit>#G.jokers.cards then offer('c06') end
    if k=='j_steel_joker' and run.moreSteel==c then offer('c11',c.ability.steel_tally..' 张　×'..(1+c.ability.steel_tally*c.ability.extra)) end
    if k=='j_ice_cream' and (run.ice[c] or 0)>=2 then offer('c17') end
    if k=='j_flash' and run.flash==c then offer('c24') end
    if k=='j_popcorn' and c.ability.mult==c.ability.extra then run.closeup=c;offer('c25') end
    if k=='j_swashbuckler' and find('j_greedy_joker') and not c.hovering then
      run.views=(run.views or 0)+1;if run.views==2 then offer('d09') end
    end
  end
  function Cast.sale(c)
    local j=find('j_swashbuckler')
    if j and j~=c and c.ability.set=='Joker' then run.sale={j,j.ability.mult} end
  end
  function Cast.rerolled()
    response()
    if Cast.free and run.plan then note('c10','看，活动照办。');run.plan=nil end
    if Cast.free and find('j_chaos') and find('j_satellite') and G.shop_jokers then
      for _,c in ipairs(G.shop_jokers.cards) do
        if c.ability.set=='Planet' then
          offer(G.GAME.consumeable_usage[key(c)] and 'd07' or 'd07new_planet',localize{type='name_text',set='Planet',key=key(c)})
          break
        end
      end
    end
    Cast.free=false
  end
  function Cast.income(n)
    if n>run.income then
      local names={}
      for k,v in pairs(G.GAME.consumeable_usage) do if v.set=='Planet' then names[#names+1]=localize{type='name_text',set='Planet',key=k} end end
      table.sort(names);offer('c37',table.concat(names,' · '),true)
    end
    run.income=n
  end
  function Cast.planet(c,level)
    if key(c)=='c_mercury' then offer('c44',level)
    elseif key(c)=='c_earth' then run.earth=true
    elseif key(c)=='c_planet_x' then run.x=true;offer('c46') end
  end
  function Cast.dna(c)
    if run.x then run.dna[c]=true end
    run.clone=c
  end
  function Cast.use(c)
    local k=key(c)
    if k=='c_incantation' then run.inc={};for _,v in ipairs(G.hand.cards) do run.inc[v]=true end end
    if k~='c_strength' and k~='c_star' and k~='c_sun' and k~='c_empress' then return end
    usage={k=k,cards={}}
    for _,v in ipairs(G.hand.highlighted) do usage.cards[v]={v.base.id,v.base.suit,key(v)} end
  end
  changed=function()
    if not usage then return end
    local k,n=usage.k,0
    for v,old in pairs(usage.cards) do
      if k=='c_strength' and v.base.id==(old[1]==14 and 2 or old[1]+1) then
        round.ranks[v]=v.base.id;if old[1]==14 then offer('c40') end
      elseif k=='c_star' and old[2]~='Diamonds' and v.base.suit=='Diamonds' then round.stars[v]=true;n=n+1
      elseif k=='c_sun' and old[2]~='Hearts' and v.base.suit=='Hearts' then round.sun=v;offer('c43')
      elseif k=='c_empress' and old[3]~='m_mult' and key(v)=='m_mult' then n=n+1 end
    end
    if k=='c_star' and n==3 then offer('c42') end
    if k=='c_empress' and n==2 then run.pair=usage.cards;offer('c39') end
    usage=nil
  end
  function Cast.begin(text,cards)
    TableStory.begin(text,cards)
    changed()
    hand={name=text,cards=cards,paid={},miss={},odd={},even={},walk={},face={},nums={},hits={}}
    local both=0
    local ranks=round.ranksNext or round.ranks
    for _,v in ipairs(cards) do
      if run.pair and run.pair[v] and not v.debuff then both=both+1 end
      if round.nick and round.sun==v then note('c43',round.nick);round.nick=nil end
      if ranks[v] and v.base.id==ranks[v] and not v.debuff then hand.changed=true end
      if run.dna[v] and text=='Five of a Kind' and not v.debuff then hand.d11=true end
      if v.base.id then hand.nums[v.base.id]=true end
    end
    if both==2 then note('c39','这才叫配合。');run.pair=nil end
    round.ranksNext=nil;round.ranks={};round.clever=false
  end
  local function count(t)
    local n=0;for _ in pairs(t) do n=n+1 end;return n
  end
  local function values(t)
    local a={};for _,c in ipairs(hand.cards) do if t[c] then a[#a+1]=tostring(c.base.value or c.base.id) end end
    return table.concat(a,' · ')
  end
  function Cast.face(ctx)
    if hand and not ctx.blueprint then hand.miss[ctx.other_card]=true end
    return true
  end
  function Cast.effect(c,ctx,r)
    TableStory.effect(c,r)
    local k=key(c)
    if not k then return end
    if k=='j_flash' and ctx.reroll_shop then run.flash=c end
    if k=='j_campfire' and ctx.selling_card and c.ability.x_mult>1 then run.warm=c end
    if r then
      if k=='j_mail' and ctx.discard then offer('c23') end
      if k=='j_hit_the_road' and ctx.discard then round.jacks=round.jacks+1;if round.jacks==2 then offer('c34') end end
      if ctx.end_of_round and not ctx.individual and not ctx.repetition then
        if k=='j_campfire' and run.warm==c and c.ability.x_mult==1 and G.GAME.blind.boss then offer('c28',nil,true) end
        if k=='j_turtle_bean' and r.message~=localize('k_eaten_ex') and c.ability.extra.h_size>0 and not c.getting_sliced then run.bean=c end
        if k=='j_gros_michel' and r.message==localize('k_safe_ex') then
          run.safe[c]=(run.safe[c] or 0)+1
          if round.brain==c then offer('d10',nil,true) elseif run.safe[c]>=2 then offer('c13',nil,true) end
        end
      end
    end
    if not hand then return end
    local v=ctx.other_card
    if k=='j_business' and ctx.individual and ctx.cardarea==G.play and v and r and r.dollars then
      hand.paid[v]=true
    end
    if not r then return end
    if k=='j_joker' and r.mult_mod==4 then hand.c01=true end
    if k=='j_mime' and ctx.cardarea==G.hand and (r.repetitions or 0)>0 then hand.c07=true end
    if k=='j_clever' and r.chip_mod then round.clever=true;if hand.name=='Two Pair' and hand.changed then hand.d04=true end end
    if k=='j_greedy_joker' and r.mult then hand.c02=true end
    if k=='j_jolly' and r.mult_mod then hand.c03=true end
    if k=='j_sly' and r.chip_mod then hand.sly=c end
    if k=='j_mystic_summit' and r.mult_mod and G.GAME.current_round.discards_left==0 then hand.c08=true end
    if k=='j_dusk' and r.repetitions then hand.c09=true end
    if k=='j_card_sharp' and r.Xmult_mod then hand.c19=true end
    if k=='j_duo' and r.Xmult_mod then hand.c35=true end
    if k=='j_trousers' and ctx.before then run.trousers[c]=(run.trousers[c] or 0)+1;if run.trousers[c]==2 and next(ctx.poker_hands['Two Pair']) then hand.c26=true end end
    if k=='j_popcorn' and r.mult_mod and run.closeup==c then note('c25','看见了吧。刚才那一秒。');run.closeup=nil end
    if k=='j_ice_cream' and ctx.after then
      run.ice[c]=(run.ice[c] or 0)+1
      if run.measure and run.measure[1]==c then
        note('c17',run.measure[2]..' → '..c.ability.extra.chips..'。原来是我们出牌的时间。');run.measure=nil
      end
    end
    if (k=='j_blueprint' or k=='j_brainstorm') and ctx.blueprint_card==c then
      local target=run.targets[c]
      if target and target~=false and run.switched==c then
        hand[k=='j_blueprint' and 'c32' or 'c36']=true;run.switched=nil
      end
      if k=='j_blueprint' and key(target)=='j_popcorn' and r.mult_mod then hand.d05=true end
      if k=='j_brainstorm' and key(target)=='j_gros_michel' and r.mult_mod then round.brain=target end
    end
    if not v or ctx.cardarea~=G.play then return end
    if k=='j_scary_face' and r.chips then hand.face[v]=true end
    if k=='j_even_steven' and r.mult then hand.even[v]=true end
    if k=='j_odd_todd' and r.chips then hand.odd[v]=true;if v.base.id==14 then hand.ace=true end end
    if k=='j_walkie_talkie' and r.chips and not hand.hits[v] then hand.hits[v]=true;local id=v.base.id;hand.walk[id]=(hand.walk[id] or 0)+1 end
    if k=='j_idol' and r.x_mult then hand.c33=true;if round.stars[v] and v.base.suit=='Diamonds' and G.GAME.current_round.idol_card.suit=='Diamonds' then hand.d06=true end end
  end
  function Cast.finish(score)
    TableStory.score(score)
    if not hand then return end
    local h=hand
    h.c04=h.sly and h.sly==run.sly;run.sly=h.sly
    h.c12=count(h.face)>=2;h.c14=count(h.even)>=3;h.c15=h.ace and count(h.odd)>1
    for v in pairs(h.paid) do h.miss[v]=nil end
    h.c16=next(h.paid) and next(h.miss)
    h.c27=h.walk[4] and h.walk[10]
    if run.earth and h.name=='Full House' then h.c45=true;run.earth=false end
    if (h.name=='Straight' or h.name=='Straight Flush') and find('j_shortcut') and count(h.nums)==5 then
      for n=2,12 do if h.nums[n] and h.nums[n+2] and not h.nums[n+1] then h.c21=n..' ··· '..(n+2) end end
    end
    h.d01=next(h.odd) and next(h.even)
    h.d02=h.c03 and h.name=='Pair' and find('j_troubadour') and G.GAME.current_round.hands_left==1
    if h.c35 then
      local four,ten=0,0
      for _,v in ipairs(h.cards) do if v.base.id==4 then four=four+1 elseif v.base.id==10 then ten=ten+1 end end
      if four==2 and ten<2 and (h.walk[4] or 0)>=2 then h.d03=true end
      if ten==2 and four<2 and (h.walk[10] or 0)>=2 then h.d03ten=true end
    end
    local fire=find('j_campfire')
    h.d08=h.c08 and fire and fire.ability.x_mult>1
    h.d12=find('j_oops') and count(h.paid)>=2
    local data={c15=values(h.odd),c16=values(h.paid),c21=h.c21,c36=score,d01=values(h.odd)..' / '..values(h.even),d12=values(h.paid)}
    for _,id in ipairs({'d04','d11','d12','d06','d05','d03','d03ten','d02','d08','d01','c07','c09','c01','c02','c03','c04','c08','c12','c14','c15','c16','c19','c21','c26','c27','c32','c33','c35','c36','c45'}) do
      if h[id] then offer(id,data[id],id=='c09') end
    end
    hand=nil
  end
  local function track()
    for i,c in ipairs(G.jokers.cards) do
      local k=key(c)
      if not c.debuff then
        if k=='j_blueprint' or k=='j_brainstorm' then
          local target=G.jokers.cards[k=='j_blueprint' and i+1 or 1]
          if run.targets[c] and run.targets[c]~=target then run.switched=c end
          run.targets[c]=target
        elseif k=='j_steel_joker' then
          local n=c.ability.steel_tally or 0
          if run.steel[c] and n>run.steel[c] then run.moreSteel=c end
          run.steel[c]=n
        elseif k=='j_troubadour' and c.added_to_deck and c.ability.extra.h_size>0 and c.ability.extra.h_plays<0 then offer('c30')
        elseif k=='j_swashbuckler' and run.sale and run.sale[1]==c and run.sale[2]~=c.ability.mult then
          offer('c29',run.sale[2]..' → '..c.ability.mult);run.sale=nil
        end
      end
    end
    if run.bean and run.bean.area==G.jokers and not run.bean.getting_sliced then offer('c22');run.bean=nil end
  end
  local function playing()
    local b=blind()
    local r=G.GAME.current_round
    if run.clone and run.clone.area==G.hand and run.clone.facing=='front' then offer('c18');run.clone=nil end
    if b=='bl_final_vessel' and r.hands_played==0 and G.GAME.blind.chips>0 then offer('c56') end
    if b=='bl_ox' and #G.hand.highlighted>0 and Cast.selected and Cast.selected==r.most_played_poker_hand then offer('c51') end
    if b=='bl_house' or b=='bl_wheel' then
      local index=r.hands_played+r.discards_used
      if index~=round.draw then
        round.draw=index;local dark,n=0,0
        local now={}
        for _,c in ipairs(G.hand.cards) do
          now[c]=true
          if not round.cards or not round.cards[c] then n=n+1;if c.facing=='back' then dark=dark+1 end end
        end
        round.cards=now;round.dark=round.dark+dark;round.total=round.total+n
        round.draws=dark>0 and round.draws+1 or 0
        if round.draws>=2 and b=='bl_wheel' then offer('c53',round.dark..' / '..round.total) end
      end
    end
    if run.seated and find('j_gros_michel') then note('c13',run.seated=='c13a' and '◷　窗边' or '靠门　◷');run.seated=nil end
    if DAMEI_CAST_TAP and DAMEI_CAST_TAP() then
      if b=='bl_small' then offer('c49') end
      if b=='bl_house' and round.draw==0 and round.dark>0 then offer('c52') end
      if b=='bl_psychic' and #G.hand.highlighted==4 then offer('c54') end
    end
  end
  function Cast.poll(dt)
    if G.OVERLAY_TUTORIAL then pending=nil;run.note=nil;return end
    if G.SETTINGS.paused or G.STAGE~=G.STAGES.RUN or not G.jokers or not G.hand then return end
    elapsed=elapsed+(dt or 1)
    if elapsed<0.12 then return end
    elapsed=0
    local shop=G.STATE==G.STATES.SHOP
    local play=G.STATE==G.STATES.SELECTING_HAND
    local pack=G.STATE==G.STATES.SPECTRAL_PACK
    local choose=G.STATE==G.STATES.BLIND_SELECT
    if not G.STATE_COMPLETE or not (shop or play or pack or choose) then return end
    if G.CONTROLLER.locks.shop_reroll or G.CONTROLLER.locks.use or (G.GAME.STOP_USE or 0)>0 then return end
    changed()
    if run.inc then
      local new,removed=0,0
      for _,v in ipairs(G.hand.cards) do if not run.inc[v] then new=new+1 end end
      for v in pairs(run.inc) do if v.REMOVED or v.dissolve then removed=removed+1 end end
      if new>0 and removed>0 and pack then offer('c47');run.inc=nil elseif not pack then run.inc=nil end
    end
    if choose and not G.damei_blind_nodes and G.blind_select_opts then
      local kind=G.GAME.blind_on_deck
      local box=kind and G.blind_select_opts[string.lower(kind)]
      local tag=box and box:get_UIE_by_ID('tag_'..kind)
      if tag and tag.children[2] and tag.children[2].config.button=='skip_blind' then
        Cast.preview(tag.children.alert and 2 or 0)
      end
    end
    if play or shop then track() end
    if play then playing() end
    if shop and G.shop_jokers then
      if find('j_ring_master') then
        for _,c in ipairs(G.shop_jokers.cards) do if key(c) and find(key(c)) then offer('c31') end end
      end
      local t=G.CONTROLLER.hovering.target
      if t and t.config and t.config.func=='can_reroll' and G.GAME.current_round.free_rerolls>0 and G.GAME.current_round.reroll_cost==0 and find('j_chaos') then offer('c10') end
    end
    response()
    if round.quiet and play then pending=nil;return end
    if run.note then
      local ok,shown=pcall(DAMEI_CAST,run.note.id,'',run.note.text)
      run.note.tries=run.note.tries+1
      if (ok and shown) or run.note.tries>=80 then run.note=nil end
      return
    end
    if pending then
      local p=pending;pending=nil
      local ok,shown=pcall(DAMEI_CAST,p.id,tostring(p.value or ''))
      if ok and shown then seen[p.id:sub(1,3)]=true end
    end
  end
end
`+edits[game];
  Object.assign(files,edits);
};

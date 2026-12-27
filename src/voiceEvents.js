// Keep voice state out of saves. The host bridge marshals indexed Lua arrays only.
(function (root) {
  const events = `
TableStory={}
do
  local S=TableStory
  local hand,order,view,guess,shop,tag,open,full,receipt,guide
  local function tell(k,...)
    if not G or not DAMEI_TALK or (G.OVERLAY_TUTORIAL and k~='guide' and k~='reset') then return end
    local ok,r=pcall(DAMEI_TALK,k,...)
    return ok and r
  end
  S.tell=tell
  local function time() return G.TIMERS.REAL end
  local function fresh() return {changes={},selection={}} end
  function S.reset(start,resumed)
    hand=fresh();order=nil;view=nil;guess=nil;shop=nil;tag=0;open=false;full=nil;receipt={};guide=nil
    tell('reset',start,resumed)
  end
  S.reset(false,false)
  function S.round()
    hand=fresh();guess=nil;order=nil;receipt={};open=false;tag=0;view=nil
    local b=G.GAME.blind
    tell('round',false,b.loc_debuff_text)
  end
  function S.preview(focus)
    if focus==2 and not open then tag=tag+1;open=true
    elseif focus~=2 and open then open=false;tell('tag',tag) end
  end
  function S.select(c,on)
    if not G.hand or c.area~=G.hand or G.STATE~=G.STATES.SELECTING_HAND or G.OVERLAY_TUTORIAL then return end
    local t=hand.selection
    if on and not t[c] then t[c]=true
    elseif not on and t[c] then
      t[c]=nil
      if c.facing=='front' then
        hand.changes[c]=(hand.changes[c] or 0)+1
        if hand.changes[c]>=2 then hand.candidate=c end
      end
    else return end
    hand.at=time()
    local n=0;for _ in pairs(t) do n=n+1 end
    if n==0 and hand.five then hand.empty=true end
    if n==5 then
      local same=hand.empty
      if same then for card in pairs(t) do if not hand.five[card] then same=false end end end
      if same then tell('again') end
      hand.empty=false;hand.five={};for card in pairs(t) do hand.five[card]=true end
    end
  end
  function S.submit()
    local c=hand.bench
    local nextHand=fresh()
    if c and c.area==G.hand then
      if hand.selection[c] then tell('first') else tell('hold');nextHand.waiting=c end
    end
    if hand.waiting then nextHand.check=hand.waiting end
    hand=nextHand
  end
  function S.begin(name,cards)
    hand.name=name;hand.cards=cards
    if hand.check then for _,v in ipairs(cards) do if v==hand.check and not v.debuff then tell('return') end end end
  end
  function S.score(score)
    if not hand.cards then return end
    local rows,counts={},{}
    local suits={Spades='黑桃',Hearts='红桃',Clubs='梅花',Diamonds='方片'}
    for _,v in ipairs(hand.cards) do
      if v.facing=='front' and not v.debuff and v.ability.effect~='Stone Card' then
        local n=v.base.value
        if n then
          local suit=suits[v.base.suit]
          if suit then
            if not counts[n] then counts[n]=suit
            elseif counts[n]~=true then
              rows[#rows+1]=n..' '..counts[n]..'、'..suit;counts[n]=true
            end
          end
        end
      end
    end
    tell('score',localize(hand.name,'poker_hands'),score,table.concat(rows,'|'),hand.name=='Two Pair')
    hand.cards=nil
    if order then order.pair=nil end
  end
  function S.effect(c,r)
    if not r or not order or not order.pair or not hand.cards then return end
    if c==order.pair[1] then order.hit=true
    elseif c==order.pair[2] then if order.hit then tell('orderHit') end;order.pair=nil end
  end
  function S.result(outcome)
    local g=G.GAME;local r=g.current_round
    tell('result',outcome,(g.blind.chips or 0)-g.chips,r.hands_left,r.discards_left,Cast.waiting())
  end
  function S.row(c)
    if not c then return end
    if c.name=='interest' or c.name=='hands' then receipt[c.name]=c.dollars end
    if receipt.interest and receipt.hands then tell('receipt',receipt.interest,receipt.hands);receipt={} end
  end
  function S.shop(restored)
    shop={};view=nil;full=nil
    return not restored and tell('shop')
  end
  function S.transaction(kind,c)
    if shop then S.pending={shop=shop,kind=kind,rare=c.config.center.rarity==3} end
  end
  function S.paid(tx,mod)
    if not shop or not tx or tx.shop~=shop then return end
    local g=G.GAME;local after=g.dollars
    if tx.kind=='sell' then
      if mod>0 then tell('sold',after) end
      return
    end
    local cost=-mod;local before=after+cost
    local stable=not g.modifiers.no_interest and g.interest_amount>0 and after>=5 and after<=g.interest_cap and after%5==0 and math.min(math.floor(before/5),g.interest_cap/5)==after/5
    tell('buy',before,cost,tx.rare,stable)
    view=nil
  end
  function S.space(area)
    if not area or not shop then return end
    full=area;tell('full',area==G.jokers and '小丑牌' or '消耗牌',#area.cards,area.config.card_limit)
  end
  function S.hover(c)
    if G.OVERLAY_TUTORIAL then return end
    if c.area and c.area==G.hand and c.facing=='back' and not guess and tell('guess') then guess=c end
    if shop and c.area and (c.area==G.shop_jokers or c.area==G.shop_booster or c.area==G.shop_vouchers) then
      view={c=c,area=c.area};tell('view',c.ability.set)
    elseif c.area and c.area==G.consumeables and c.config.center and c.config.center.key=='c_wheel_of_fortune' then view={c=c,area=c.area,wheel=time()} end
  end
  function S.blur(c)
    if view and view.c==c then view.closed=time() end
  end
  function S.use(c)
    if view and view.c==c then view=nil end
  end
  function S.reroll() view=nil;tell('reroll') end
  function S.leave() shop=nil;view=nil;full=nil;tell('leave') end
  function S.update(dt)
    if guide~=(not not G.OVERLAY_TUTORIAL) then guide=not not G.OVERLAY_TUTORIAL;tell('guide',guide) end
    if guide or G.STAGE~=G.STAGES.RUN or G.SETTINGS.paused or not G.jokers then return end
    local t=time()
    if guess then
      if guess.facing=='front' and (guess.area==G.play or guess.area==G.hand) then
        local suit=guess.base.suit
        local valid=guess.ability.effect~='Stone Card' and guess.ability.effect~='Wild Card'
        tell('reveal',valid and ((suit=='Hearts' or suit=='Diamonds') and 'red' or 'black'));guess=nil
      elseif guess.REMOVED or (guess.area~=G.play and guess.area~=G.hand) then guess=nil;tell('reveal',false) end
    end
    local drag=G.CONTROLLER.dragging.target
    if G.STATE==G.STATES.SELECTING_HAND then
      if not hand.dealt and G.STATE_COMPLETE and G.hand and #G.hand.cards>0 then
        hand.dealt=true
        if G.GAME.current_round.hands_played==0 and not G.GAME.blind.boss and G.GAME.current_round.discards_left>0 then tell('dealt') end
      end
      if hand.candidate and t-hand.at>=2 then
        local c=hand.candidate;hand.candidate=nil
        if not hand.selection[c] and c.area==G.hand and c.facing=='front' and tell('bench') then hand.bench=c end
      end
      local list=G.jokers.cards
      if drag and drag.area==G.jokers and not (order and order.drag) then
        local old={};for i,v in ipairs(list) do old[v]=i end
        order={drag=drag,old=old,n=#list,prior=order and order.pair}
      elseif order and not drag then
        if order.drag then
          local c=order.drag;order.drag=nil
          if order.n==#list and order.old[c] then
            for i,v in ipairs(list) do
              if not order.old[v] then order=nil;break end
              if i==order.old[c] and v~=c then
                if order.prior and order.prior[1]==v and order.prior[2]==c then tell('orderBack')
                else order.at=t;order.next=order.old[v]<i and {c,v} or {v,c} end
              end
            end
          end
        elseif order.at and t-order.at>=1 then
          order.at=nil
          if order.next[1].area==G.jokers and order.next[2].area==G.jokers and tell('order') then order.pair=order.next end
        end
      end
    end
    if view then
      if view.c.area~=view.area then view=nil
      elseif view.wheel then
        if view.closed and t-view.closed>0.35 then if view.asked then tell('cancel') end;view=nil
        elseif not view.closed and not view.asked and t-view.wheel>=1.5 and view.c:can_use_consumeable() then tell('wheel');view.asked=true end
      elseif view.closed and t-view.closed>=2 then tell('price');view=nil end
    end
    if shop and G.STATE==G.STATES.SHOP and G.STATE_COMPLETE then
      shop.dt=(shop.dt or 0)+dt
      if shop.dt<0.25 then return end
      shop.dt=0
      if not shop.checked and G.shop_booster and #G.shop_booster.cards>0 then tell('shelf');shop.checked=true end
      if full and #full.cards<full.config.card_limit then tell('space');full=nil end
      tell('idle',not not (drag or view))
    end
  end
end

do
  local run, hand, serial, visit = 0, 0, 0, 0
  local pending, paused, volume, ended, shopping
  local action, streak, plays = 0, 0, 0
  local home, warned, purchased, rerolls, pack, restoredShop, selling
  local names = {
    ['High Card']='high_card', Pair='pair', ['Two Pair']='two_pair',
    ['Three of a Kind']='three_kind', Straight='straight', Flush='flush',
    ['Full House']='full_house', ['Four of a Kind']='four_kind',
    ['Straight Flush']='straight_flush', ['Royal Flush']='royal_flush',
    ['Five of a Kind']='five_kind', ['Flush House']='flush_house', ['Flush Five']='flush_five'
  }
  local function sound_level()
    return G.SETTINGS and G.SETTINGS.SOUND and G.SETTINGS.SOUND.volume or 100
  end
  local function send(event, snapshot)
    if not DAMEI_VOICE then return end
    serial = serial + 1
    local h = snapshot or {}
    pcall(DAMEI_VOICE, event, h.key or '', {
      run, (G.GAME and G.GAME.round) or 0, hand, serial, h.score or 0, h.target or 0,
      h.before or 0, h.left or 0, h.best or 0, h.boss == true, shopping and visit or 0, sound_level(),
      h.count or 0, plays, streak, (G.GAME and G.GAME.chips) or 0, h.action or action, h.flash == true
    })
  end
  DameiEvents = {emit=send}
  local function begin()
    action = action + 1
    return action
  end
  function DameiEvents.once(event)
    send(event,{action=begin()})
  end
  function DameiEvents.reset(start, resumed)
    TableStory.reset(start,resumed)
    if home then send('home_exit') end
    run, pending, ended, shopping, paused = run+1, nil, false, false, false
    hand, visit = resumed and (G.GAME.hands_played or 0) or 0, 0
    home, warned, pack, streak = not start, false, nil, 0
    plays = resumed and G.GAME.current_round and G.GAME.current_round.hands_played or 0
    selling = nil
    send('reset')
    if home then DameiEvents.once('home_enter')
    elseif not resumed then DameiEvents.once('run_start') end
  end
  function DameiEvents.poll(dt)
    local level = sound_level()
    if volume ~= level then volume = level; send('volume') end
    local stop = G.SETTINGS.paused and not G.OVERLAY_TUTORIAL and not ended or false
    if paused ~= stop then paused = stop; send(stop and 'pause' or 'resume') end
    if ended and not G.SETTINGS.paused and G.STATE == G.STATES.SHOP then ended = false end
    if home or ended or G.SETTINGS.paused or G.OVERLAY_MENU or G.screenwipe or G.CONTROLLER.locked then return end
    local g = G.GAME
    if not warned and not pending and G.STATE == G.STATES.SELECTING_HAND and G.STATE_COMPLETE
        and #G.hand.cards > 0 and g.current_round.hands_left == 1 and g.chips < g.blind.chips
        and not g.blind.block_play and (g.STOP_USE or 0) <= 0 then
      warned = true
      send('last_chance',{action=begin(),left=1,target=g.blind.chips,before=g.chips,boss=g.blind:get_type()=='Boss'})
    end
    if pack and pack.options and G.pack_cards and not G.pack_cards.REMOVED then
      pack.time = pack.time + math.min(dt,0.25)
      if pack.time >= 8 then
        local n = 0
        for _,c in ipairs(G.pack_cards.cards) do if pack.options[c] then n = n+1 end end
        pack.options = nil
        if n >= 2 then send('react_think',pack) end
      end
    end
  end
  function DameiEvents.shop(restored)
    if shopping then return end
    shopping, visit, purchased, rerolls, restoredShop = true, visit+1, false, 0, restored
    send('scene')
    if not TableStory.shop(restored) and not restored then DameiEvents.once('shop_open') end
  end
  function DameiEvents.buy(c, use)
    if not shopping then return end
    purchased = true
    if use then return end
    if c.area == G.jokers and c.config.center.rarity == 3 then DameiEvents.once('shop_rare')
    elseif c.area then DameiEvents.once('buy_success') end
  end
  function DameiEvents.sale(c)
    selling = c
  end
  function DameiEvents.removed(c)
    if selling == c then selling = nil; DameiEvents.once('sell_success') end
  end
  function DameiEvents.reroll()
    if not shopping or #G.shop_jokers.cards == 0 then return end
    TableStory.reroll()
    rerolls = rerolls+1
    DameiEvents.once(not restoredShop and rerolls == 3 and 'shop_repeat' or 'reroll_success')
  end
  function DameiEvents.leave()
    local skip=TableStory.tell('skipLeave')
    TableStory.leave()
    if shopping and not purchased and not restoredShop and not skip then DameiEvents.once('shop_leave') end
  end
  function DameiEvents.left()
    if shopping then shopping = false; send('scene') end
  end
  function DameiEvents.use(c,area)
    TableStory.use(c)
    begin()
    if pack and area and area == G.pack_cards then
      pack.options = nil
      send('pack_selected')
    elseif shopping and not c.from_tag and (c.ability.set == 'Booster' or c.ability.set == 'Voucher') then
      purchased = true
    end
  end
  function DameiEvents.open()
    pack = {action=action,time=0}
    send('pack_open',pack)
  end
  function DameiEvents.reveal()
    if not pack then return end
    pack.options = {}
    send('pack_reveal',pack)
  end
  function DameiEvents.option(c,allowed)
    if pack and pack.options and c.area == G.pack_cards then pack.options[c] = allowed end
  end
  function DameiEvents.close()
    if pack then send('pack_close',pack); pack = nil end
  end
  function DameiEvents.round()
    pending, ended, warned, plays = nil, false, false, 0
    send('scene')
    TableStory.round()
    DameiEvents.once('round_start')
    if G.GAME.blind:get_type() == 'Boss' then send('boss_start',{boss=true}) end
  end
  function DameiEvents.accept()
    local g = G.GAME
    local n = #G.hand.highlighted
    if n < 1 or n > 5 or g.blind.block_play or g.current_round.hands_left <= 0 then return end
    hand = hand + 1
    pending = {action=begin(),count=n,before=g.chips,target=g.blind.chips,left=g.current_round.hands_left,
      best=g.round_scores.hand.amt,boss=g.blind:get_type()=='Boss'}
    send('hand_submit',pending)
  end
  function DameiEvents.declare(display)
    if not pending or pending.valid then return end
    plays = plays+1
    pending.valid, pending.key = true, names[display]
    if pending.key then send('hand',pending) end
  end
  function DameiEvents.shattered(card)
    if pending and pending.valid and not card.debuff then
      pending.glass=true;pending.fragments=(pending.fragments or 0)+1
    end
  end
  function DameiEvents.effect(key)
    if pending and pending.valid then pending[key] = true end
  end
  function DameiEvents.takeCash()
    if pending and pending.cash then pending.cash = nil; return pending end
  end
  function DameiEvents.finish(outcome)
    local h = pending
    pending = nil
    if ended then return end
    if outcome == 'loss' then TableStory.result(outcome);ended, streak = true, 0; send('run_loss',h); return end
    local g = G.GAME
    local won = outcome ~= 'continue' and g.blind.chips > 0 and g.chips >= g.blind.chips
    if won then streak = streak+1 end
    local valid = h and h.valid and h.score and h.target > 0
    local comeback = won and valid and h.left == 1 and h.before < h.target and g.chips >= h.target
    local result
    if outcome == 'clear' then
      ended, result = true, comeback and 'comeback_clear' or 'run_win'
    elseif comeback then result = h.boss and 'comeback_boss' or 'comeback'
    elseif won and outcome == 'boss' then result = 'boss_win'
    elseif valid and h.score >= h.target*5.0 then result = 'score_huge'
    elseif valid and hand >= 2 and h.score > h.best and h.score >= h.best*1.5 and h.score >= h.target*0.5 then result = 'record_run'
    elseif valid and h.score >= h.target*2.0 then result = 'score_big'
    elseif won then result = 'round_win'
    elseif outcome == 'continue' and valid and h.score >= h.target*0.5 and h.score < h.target then result = 'score_good'
    elseif valid then result = h.glass and 'glass_break' or h.mult and 'lucky_mult' or h.paid and 'lucky_cash' end
    TableStory.result(outcome)
    if won and valid then TableStory.tell('review',h.boss,h.fragments or 0,g.blind.loc_debuff_text) end
    if result=='round_win' and valid and not h.boss and h.left>1 and g.chips==h.target and TableStory.tell('exact',g.chips) then return end
    if result then send(result,h) end
  end
  function DameiEvents.scored(score)
    if pending then pending.score = score end
  end
end
`;

  function patch(files) {
    const game = 'game.lua', state = 'functions/state_events.lua', cb = 'functions/button_callbacks.lua';
    const card = 'card.lua', ui = 'functions/UI_definitions.lua';
    if (files[game].includes('DameiEvents = {emit=send}')) return;
    const next = {};
    function at(file, marker, extra, before = false) {
      const source = next[file] || files[file];
      if (source.split(marker).length !== 2) throw Error(file+' '+marker.slice(0,60));
      next[file] = source.replace(marker, () => before ? extra+marker : marker+extra);
    }
    try {
      next[game] = events + files[game];
      at(game, 'function Game:main_menu(change_context)', '\n    DameiEvents.reset(false, false)');
      at(game, 'end\n\nfunction Game:update(dt)', '    DameiEvents.reset(true, saveTable ~= nil)\n', true);
      at(game, 'function Game:update(dt)', '\n    DameiEvents.poll(dt)');
      at(game, 'function Game:update_game_over(dt)\n    if not G.STATE_COMPLETE then', "\n        DameiEvents.finish('loss')");
      at(game, 'if not nosave_shop then G.E_MANAGER:add_event', 'if not shop_exists then DameiEvents.shop(nosave_shop) end\n                                ', true);
      at(cb, 'G.FUNCS.toggle_shop = function(e)\n    stop_use()', '\n    DameiEvents.leave()');
      at(state, 'G.GAME.blind:set_blind(G.GAME.round_resets.blind)', '\n            DameiEvents.round()');
      at(state, "inc_career_stat('c_hands_played', 1)", '\n    DameiEvents.accept()');
      at(state, 'if not G.GAME.blind:debuff_hand(G.play.cards, poker_hands, text) then', '\n    DameiEvents.declare(non_loc_disp_text)');
      at(state, "G.GAME.current_round.current_hand.handname = '';return true end)", 'DameiEvents.scored(math.floor(hand_chips*mult)); ', true);
      // Let end_round evaluate save effects before choosing any terminal line.
      at(game, 'if G.GAME.chips - G.GAME.blind.chips >= 0 or G.GAME.current_round.hands_left < 1 then\n            G.STATE = G.STATES.NEW_ROUND\n        else',
        "\n            if #G.hand.cards + #G.deck.cards > 0 then DameiEvents.finish('continue') end");
      at(state, "check_for_unlock({type = 'round_win'})",
        "DameiEvents.finish(game_won and not G.GAME.win_notified and 'clear' or G.GAME.blind:get_type() == 'Boss' and 'boss' or 'win')\n                ", true);
      at(state, 'G.GAME.current_round.discards_used = G.GAME.current_round.discards_used + 1', "\n            if not hook then DameiEvents.once('discard_success') end");
      at(cb, 'G.FUNCS.buy_from_shop = function(e)\n    local c1 = e.config.ref_table',
        "\n    local voice_buy = c1 and (c1.cost <= 0 or c1.cost <= G.GAME.dollars - G.GAME.bankrupt_at)");
      at(cb,'ease_dollars(-c1.cost)',"if voice_buy then TableStory.transaction('buy',c1) end\n            ",true);
      at(card,'ease_dollars(self.sell_cost)',"TableStory.transaction('sell',self)\n        ",true);
      at(cb, 'ease_dollars(-c1.cost)\n          end', "\n          if voice_buy then if c1.cost==0 then TableStory.transaction('buy',c1);TableStory.paid(TableStory.pending,0);TableStory.pending=nil end;DameiEvents.buy(c1,e.config.id == 'buy_and_use') end");
      at(cb, 'G.CONTROLLER.locks.shop_reroll = true',
        '\n    local voice_reroll = G.GAME.current_round.reroll_cost <= 0 or G.GAME.current_round.reroll_cost <= G.GAME.dollars - G.GAME.bankrupt_at');
      at(cb, 'G.CONTROLLER.locks.shop_reroll = false', "\n            if voice_reroll then DameiEvents.reroll() end");
      at(cb, 'G.CONTROLLER.locks.toggle_shop = nil', '\n          DameiEvents.left()');
      at(card, "inc_career_stat('c_cards_sold', 1)", "\n        DameiEvents.sale(self)");
      at(card, 'if self.area then self.area:remove_card(self) end', '\n    DameiEvents.removed(self)');
      at(cb, 'if card.area then card.area:remove_card(card) end\n    \n    if card.ability.consumeable then',
        'DameiEvents.use(card,area)\n    ', true);
      at(cb, 'e.config.ref_table:redeem()', "\n      if not card.from_tag then DameiEvents.emit('buy_success') end");
      at(card, 'local pack_cards = {}', '\n            DameiEvents.open()');
      at(card, 'G.pack_cards:emplace(v)\n                    end', '\n                    if #G.pack_cards.cards > 0 then DameiEvents.reveal() end');
      for (const name of ['can_use_consumeable','can_select_card']) {
        const start = files[cb].indexOf('G.FUNCS.'+name+' = function(e)');
        const marker = files[cb].slice(start,files[cb].indexOf('\n  end',start));
        at(cb, marker, "\n    DameiEvents.option(e.config.ref_table,e.config.button == 'use_card')");
      }
      at(cb, 'G.FUNCS.end_consumeable = function(e, delayfac)', '\n    DameiEvents.close()');
      at(state, "pseudorandom('glass') < G.GAME.probabilities.normal/scoring_hand[i].ability.extra then ",
        "\n                if not destroyed then DameiEvents.shattered(scoring_hand[i]) end");
      at(state, 'mult = mod_mult(mult + effects[ii].mult)\n                            update_hand_text({delay = 0}, {mult = mult})\n                            card_eval_status_text(scoring_hand[i],',
        "if ii == 1 and scoring_hand[i].ability.effect == 'Lucky Card' and effects[ii].mult > 0 then DameiEvents.effect('mult') end\n                            ", true);
      // Attach the observed lucky payout to the existing deferred dollar update.
      at(card, "pseudorandom('lucky_money') < G.GAME.probabilities.normal/15 then", "\n                DameiEvents.effect('cash')");
      at(state, 'ease_dollars(effects[ii].p_dollars)', 'DameiEvents.paying = ii == 1 and DameiEvents.takeCash()\n                            ', true);
      at(state, 'ease_dollars(effects[ii].p_dollars)', '\n                            DameiEvents.paying = nil');
      const common = 'functions/common_events.lua';
      at('functions/UI_definitions.lua','function G.UIDEF.current_blinds()', "\n  if G.STATE==G.STATES.SELECTING_HAND then TableStory.tell('rulesRead') end");
      at(cb,'G.FUNCS.cash_out = function(e)',"\n  TableStory.tell('cashOut')");
      at(common,'function add_round_eval_row(config)','\n    TableStory.row(config)');
      at(card,'function Card:highlight(is_higlighted)','\n    TableStory.select(self,is_higlighted)');
      at(card,'function Card:hover()','\n    TableStory.hover(self)');
      at(card,'function Card:stop_hover()','\n    TableStory.blur(self)');
      at(cb,'alert_no_space(card, card.ability.consumeable and G.consumeables or G.jokers)','\n      TableStory.space(card.ability.consumeable and G.consumeables or G.jokers)');
      at(cb,'G.GAME.skips = (G.GAME.skips or 0) + 1',"\n    TableStory.tell('skip')");
      at(common, 'function ease_dollars(mod, instant)', '\n    local tx=TableStory.pending;TableStory.pending=nil;local voice_paid = DameiEvents.paying');
      at(common, 'G.GAME.dollars = G.GAME.dollars + mod', '\n        TableStory.paid(tx,mod);if voice_paid and mod > 0 then voice_paid.paid = true;TableStory.tell("cash",mod) end');
      at(card, "if self.ability.name == 'The Soul' then check_for_unlock{type = 'spawn_legendary'} end", `
            if not copier and self.ability.name == 'The Soul' and card.area == G.jokers and card.config.center.rarity == 4 then
                DameiEvents.emit('legendary_created')
            end`);
      at(card, 'eligible_card:set_edition(edition, true)', `
                if not copier and self.ability.name == 'The Wheel of Fortune' and eligible_card.edition and eligible_card.edition.type then
                    DameiEvents.emit('wheel_hit',{flash=eligible_card.area == G.jokers and eligible_card.facing == 'front' and eligible_card.states.visible and not eligible_card.debuff})
                end`);
      at(card, "attention_text({\n                    text = localize('k_nope_ex'),",
        "if not copier and self.ability.name == 'The Wheel of Fortune' and next(temp_pool) then DameiEvents.emit('wheel_miss') end\n                ", true);
      at(card, 'level_up_hand(used_tarot, self.ability.consumeable.hand_type)',
        'local voice_hand = G.GAME.hands[self.ability.consumeable.hand_type]\n        local old_level = voice_hand.level\n        ', true);
      at(card, 'level_up_hand(used_tarot, self.ability.consumeable.hand_type)',
        "\n        if not copier and self.ability.set == 'Planet' and voice_hand.level > old_level then DameiEvents.emit('planet_used') end");
      at(card, 'level_up_hand(self, k, true)\n        end', "\n        if not copier then DameiEvents.emit('black_hole_used') end");
      at(card, 'end\n\nfunction Card:can_use_consumeable(any_state, skip_check)', `    local name = self.ability.name
    if not copier and name ~= 'The Soul' and name ~= 'Black Hole' and name ~= 'The Wheel of Fortune' then
        local cue = ({Tarot='tarot_used', Spectral='spectral_used'})[self.ability.set]
        if cue then DameiEvents.emit(cue) end
    end
`, true);
      at(ui, '{n=G.UIT.T, config={text = "Original Soundtrack",', `{n=G.UIT.T, config={text = "VOICEVOX:四国めたん", scale = text_scale*0.58, colour = G.C.UI.TEXT_LIGHT, shadow = true}},
                      }},
                      {n=G.UIT.R, config={align = "cm", padding = 0}, nodes={
                        `, true);
    } catch (e) {
      console.warn('Voice hooks skipped, unexpected Lua source',e.message);
      return false;
    }
    Object.assign(files,next);
    root.DameiCastPatch(files);
    root.DateJournal.patch(files);
    return true;
  }
  root.DameiVoiceEvents = {patch};
})(window);

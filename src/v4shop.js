(function (root) {
  const assets = [['shopDuo', 'skin/v41/shopDuo.png', 1122, 1402], ['shopCafe', 'skin/v41/shopCafe.png', 1672, 941]];
  function host(c, art) {
    if (art.shopCafe) c.drawImage(art.shopCafe,0,45,1672,896,0,0,1440,810);
  }

  const shop = `
do
  local gold, velvet, deep = HEX('FFD566'), HEX('0B3940'), HEX('0C2631')
  local previousShop = G.UIDEF.shop
  function G.UIDEF.shop(...)
    local definition = previousShop(...)
    local function colour(node,roll,nested)
      local c = node.config
      if c then
        if c.func == 'can_reroll' then
          roll = true
          c.dusk = 'action'
        elseif roll and (c.ref_value == 'reroll_cost' or c.text == localize('$')) then
          c.colour = gold
        elseif c.dusk == 'shelf' then
          c.dusk, c.colour = nested and 'inset' or 'damei_shelf', velvet
          nested = true
        elseif c.dusk == 'panel' then
          c.colour = deep
        end
      end
      for _,child in ipairs(node.nodes or {}) do colour(child,roll,nested) end
    end
    local frame = definition.nodes[1]
    for _ = 1,3 do
      if not frame or not frame.config then break end
      frame.config.colour = G.C.CLEAR
      frame = frame.nodes and frame.nodes[1]
    end
    colour(definition)
    return definition
  end

  local draw = UIBox.draw
  function UIBox:draw(...)
    if self ~= G.HUD or G.STATE ~= G.STATES.SHOP then return draw(self,...) end
    local rail = self.UIRoot.children[1]
    local background = rail and rail.children[1]
    local refs = self.dameiShopFields
    if not refs then
      refs = {score = self:get_UIE_by_ID('row_dollars_chips'), hand = self:get_UIE_by_ID('hand_text_area'),
              account = self:get_UIE_by_ID('row_round')}
      self.dameiShopFields = refs
    end
    local score, hand, account = refs.score, refs.hand, refs.account
    if not (score and hand and background and account) then return draw(self,...) end
    local accountColour, accountStyle, accountR = account.config.colour, account.config.dusk, account.config.r
    account.config.colour, account.config.dusk, account.config.r = deep, 'panel', 0.12
    local scoreVisible, handVisible = score.states.visible, hand.states.visible
    local outside, inside, paper = self.UIRoot.config.colour, rail.config.colour, background.config.colour
    score.states.visible, hand.states.visible = false, false
    self.UIRoot.config.colour, rail.config.colour, background.config.colour = G.C.CLEAR, G.C.CLEAR, G.C.CLEAR
    draw(self,...)
    self.UIRoot.config.colour, rail.config.colour, background.config.colour = outside, inside, paper
    account.config.colour, account.config.dusk, account.config.r = accountColour, accountStyle, accountR
    score.states.visible, hand.states.visible = scoreVisible, handVisible
  end
end
`;

  const trim = `
do
  local ink, brass, glint, paper = HEX('120E21'), HEX('B56D31'), HEX('FFCF82'), HEX('FFF2CD')
  local teal, over = HEX('07677B'), HEX('0B7885')
  local normal = UIElement.draw_pixellated_rect
  function UIElement:draw_pixellated_rect(kind,parallax,emboss,progress)
    local style, roll = self.config.dusk, self.config.func == 'can_reroll'
    if progress or (style ~= 'damei_shelf' and style ~= 'damei_price' and not (roll and self.config.button)) then
      return normal(self,kind,parallax,emboss,progress)
    end
    if kind ~= 'fill' then return end
    local g, w, h = love.graphics, self.VT.w*G.TILESIZE, self.VT.h*G.TILESIZE
    if style == 'damei_price' then
      local function price(colour,d)
        local edge = h*0.24
        g.setColor(colour)
        g.polygon('fill',{d,h*0.5,edge+d,d,w-edge-d,d,w-d,h*0.5,w-edge-d,h-d,edge+d,h-d})
      end
      price(ink,-0.8)
      price(glint,-0.25)
      price(ink,0.35)
    elseif roll then
      local function badge(colour,d)
        local edge = w*0.08
        g.setColor(colour)
        g.polygon('fill',{edge+d,d,w-d,d,w-edge-d,h-d,d,h-d})
      end
      badge(ink,0)
      badge(paper,0.65)
      badge((self.states.hover.is or self.states.focus.is) and over or teal,2)
    else
      local function shelf(colour,d)
        g.setColor(colour)
        local edge = 1.5
        g.polygon('fill',{d,edge+d,edge+d,d,w-edge-d,d,w-d,edge+d,w-d,h-edge-d,w-edge-d,h-d,edge+d,h-d,d,h-edge-d})
      end
      shelf(ink,0)
      shelf(brass,0.65)
      shelf(glint,1.35)
      shelf(self.config.colour,1.9)
    end
  end
end
`;

  // Exiting the receipt or a booster destroys dozens of UI children at once.
  // Keep the original per-node cleanup, but compact the two large registries
  // once per tree, in place and in the original iteration order.
  function batchShopExit(files) {
    const node = 'engine/node.lua', move = 'engine/moveable.lua', callbacks = 'functions/button_callbacks.lua';
    const stageLoop = /    for k, v in pairs\(G\.STAGE_OBJECTS\[G\.STAGE\]\) do\s+if v == self then\s+table\.remove\(G\.STAGE_OBJECTS\[G\.STAGE\], k\)\s+break;\s+end\s+end/;
    const moveLoop = /    for k, v in pairs\(G\.MOVEABLES\) do\s+if v == self then\s+table\.remove\(G\.MOVEABLES, k\)\s+break;\s+end\s+end/;
    const calls = ['G.round_eval', 'G.booster_pack', 'G.blind_select', 'G.blind_prompt_box'];
    if (!stageLoop.test(files[node]) || !moveLoop.test(files[move]) ||
        !calls.every(id => files[callbacks].split(id + ':remove()').length === 2)) {
      console.warn('V4 shop exit anchors unavailable');
      return;
    }
    const defer = (key, loop, registry) => {
      files[key] = files[key].replace(loop, original =>
        '    if G.damei_shop_removals then G.damei_shop_removals.' + registry + '[self] = true else\n' + original + '\n    end');
    };
    defer(node, stageLoop, 'staged');
    defer(move, moveLoop, 'moved');
    files[callbacks] = `
local function damei_shop_compact(list, removed)
    local keep = 0
    for i = 1, #list do
        local item = list[i]
        if not removed[item] then
            keep = keep + 1
            if keep ~= i then list[keep] = item end
        end
    end
    for i = #list, keep+1, -1 do list[i] = nil end
end
local function damei_shop_remove(box)
    if G.damei_shop_removals then return box:remove() end
    local removed = {staged={}, moved={}}
    local stage = G.STAGE_OBJECTS[G.STAGE]
    G.damei_shop_removals = removed
    local ok, err = pcall(box.remove, box)
    G.damei_shop_removals = nil
    damei_shop_compact(stage, removed.staged)
    damei_shop_compact(G.MOVEABLES, removed.moved)
    if not ok then error(err, 0) end
end
` + files[callbacks];
    for (const id of calls) {
      files[callbacks] = files[callbacks].replace(id + ':remove()', 'damei_shop_remove(' + id + ')');
    }
  }

  // Prepare the two store-only programs during separate idle slices. Let the
  // renderer compile on demand if idle time is unavailable or WebGL is off.
  function bind(host, gfx) {
    if (!gfx.gl || !gfx.getProgram || !root.requestIdleCallback) return;
    const queue = ['voucher', 'booster'];
    function warm(deadline) {
      if (gfx.gl.isContextLost()) return;
      if (deadline.timeRemaining() >= 6) gfx.getProgram(queue.shift());
      if (queue.length) root.requestIdleCallback(warm);
    }
    root.requestIdleCallback(warm);
  }

  function patch(files) {
    batchShopExit(files);
    // Shorten only the shop transitions. Keep ordered events and explicit pack timings intact.
    const callbacks = 'functions/button_callbacks.lua';
    files[callbacks] = files[callbacks]
      .replace(/G\.FUNCS\.cash_out = function\(e\)[\s\S]*?\nend\b/, block =>
        block.replace('delay(0.3)', 'delay(0.12)').replace('delay(0.6)', 'delay(0.08)'))
      .replace(/(G\.FUNCS\.end_consumeable = function\(e, delayfac\)\s+delayfac = delayfac or )1\b/,
        '$1((G.shop and G.GAME.PACK_INTERRUPT == G.STATES.SHOP) and 0.45 or 1)');
    const events = 'functions/common_events.lua';
    files[events] = files[events].replace(
      /trigger = 'before',delay = 0\.5,(?=\s+func = function\(\)\s+UIBox\{\s+definition = [^\n]+\n\s+\{n=G\.UIT\.R, config=\{id = 'cash_out_button')/,
      "trigger = 'before',delay = 0.08,");
    const ui = 'functions/UI_definitions.lua';
    const marker = '          card.children.price = UIBox{';
    if (files[ui].split(marker).length === 2) {
      files[ui] = files[ui].replace(marker, `          t1.config.colour, t1.config.shadow = G.C.CLEAR, false
          local price = t1.nodes[1].config
          price.colour, price.dusk, price.emboss = HEX('120E21'), 'damei_price', nil
          price.minw = 1.22
` + marker);
    } else console.warn('V4 shop price marker unavailable');
    files[ui] = files[ui].replace(/local shop_sign = AnimatedSprite[^]*?G\.SHOP_SIGN = UIBox\{\s*definition = [^]*?config = \{\s*align="cm",\s*offset = \{x=0,y=-15\},\s*major = G\.HUD:get_UIE_by_ID\('row_blind'\),/, `G.SHOP_SIGN = UIBox{
      definition = {n=G.UIT.ROOT,config={align='cm',colour=HEX('101329'),padding=0.09,r=0.09},nodes={
        {n=G.UIT.C,config={align='cm',colour=HEX('CA153C'),padding=0.1},nodes={
          {n=G.UIT.T,config={text=G.SETTINGS.language=='zh_CN' and '商店' or 'SHOP',scale=0.48,colour=G.C.WHITE}}
        }},
        {n=G.UIT.T,config={text=localize('ph_improve_run'),scale=0.32,colour=G.C.GOLD}}
      }},
      config = {align="cm",offset = {x=0,y=-15},major = G.HUD:get_UIE_by_ID('row_blind'),`)
      .replace('G.SHOP_SIGN.alignment.offset.y = 0','G.SHOP_SIGN.alignment.offset.y = -2.12');
    files[ui] += shop;
    files['engine/ui.lua'] += trim;
  }
  root.DameiShop = {host, patch, bind, assets};
})(window);

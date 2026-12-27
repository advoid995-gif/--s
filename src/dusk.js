(function (root) {
  function surface(width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas.getContext('2d');
  }

  const art = root.DameiArt = Object.create(null);
  const views = [root.DameiBlind, root.DameiGame, root.DameiShop, root.DameiGuide, root.DameiVoiceEvents, root.DameiVoice].filter(Boolean);

  function emblem(c, index, x, y, size) {
    if (art.icons) c.drawImage(art.icons, index % 8 * 64, Math.floor(index / 8) * 64, 64, 64, x, y, size, size);
  }

  function jokers(img) {
    const c = surface(1420, 3040);
    c.drawImage(img, 0, 0);
    // Only the six floating slots are animated by the original shaders.
    c.clearRect(284, 1710, 852, 190);
    [20, 18, 19, 24, 17, 21].forEach((icon, i) => {
      const x = (2 + i) * 142;
      emblem(c, icon, x + 89, 1841, 43);
      c.fillStyle = '#fff4bf';
      c.fill(new Path2D('M'+(x+87)+' 1830l3 9 8 3-8 3-3 9-3-9-8-3 8-3Z'));
    });
    return c.canvas;
  }

  function table() {
    const c = surface(1440, 810);
    const fill = (color, path) => { c.fillStyle = color; c.fill(new Path2D(path)); };
    if (art.table) {
      c.drawImage(art.table, 0, 0, 1440, 810);
      return c.canvas;
    }
    const sky = c.createLinearGradient(0, 0, 0, 145);
    sky.addColorStop(0, '#8875bc');
    sky.addColorStop(.46, '#fb9392');
    sky.addColorStop(1, '#ffdf9d');
    c.fillStyle = sky;
    c.fillRect(0, 0, 1440, 180);
    c.fillStyle = '#ffefb0';
    c.beginPath(); c.arc(1095, 68, 42, 0, Math.PI * 2); c.fill();
    fill('#ffceaf', 'M430 38l130-9 25-13 160 10-39 5 104 7ZM921 54l144-9 82 6Z');
    for (let layer = 0; layer < 2; layer++) {
      for (let i = 0; i < 48; i++) {
        const x = i * 31 + layer * 13, y = 103 - (i * 17 + i * i * 33) % 51 + layer * 20;
        c.fillStyle = layer ? '#504770' : '#ac6581';
        c.fillRect(x, y, 29, 96);
        c.fillStyle = '#ffcf97';
        for (let j = 0; j < 9; j++) c.fillRect(x + 4 + j % 3 * 8, y + 5 + Math.floor(j / 3) * 8, 4, 3);
      }
    }
    c.strokeStyle = '#352e51'; c.lineWidth = 3;
    c.stroke(new Path2D('M191 -12Q545 105 938 -17M1180 -10Q1330 60 1440 17M1355 133l24-70 6-59 7 59 24 70M1376 54h19M1370 79h30M1363 112l36-33m-28 0 37 33'));
    const felt = c.createLinearGradient(0, 140, 0, 810);
    felt.addColorStop(0, '#218680'); felt.addColorStop(1, '#103e52');
    fill('#151733', 'M0 147Q760 83 1440 144V810H0Z');
    fill('#ffd69a', 'M0 154Q760 90 1440 151V810H0Z');
    fill(felt, 'M0 157Q760 93 1440 154V810H0Z');
    fill('#ffecb319', 'M1030 127h88L300 525v-48zm170 10 180 19L235 725V583zm229 26h11v48L301 765v-40z');
    fill('#fff9ec15', 'M1440 310l-220 79 220-61zm0 33-146 57 146-42zm0 33-92 38 92-23z');
    c.fillStyle = '#10223b30';
    for (let y = 360; y < 810; y += 6) for (let x = 1800 - y; x < 1440; x += 6) c.fillRect(x, y, 2, 2);
    return c.canvas;
  }

  function deck(img, contrast) {
    if (img.width !== 1846 || img.height !== 760) return img;
    const c = surface(img.width, img.height);
    const colors = contrast ? ['#ce2823','#0076bb','#bc6600','#313e46'] : ['#ba163d','#006050','#c04216','#19263e'];
    const suits = ['♥','♣','♦','♠'];
    const ranks = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    suits.forEach((suit, row) => ranks.forEach((rank, col) => {
      const x = col * 142, y = row * 190;
      c.save(); c.translate(x, y);
      c.save();
      c.clip(new Path2D('M38 0H142V123H104V190H0V67H38Z'));
      c.drawImage(img, x, y, 142, 190, 0, 0, 142, 190);
      c.restore();
      for (let corner = 0; corner < 2; corner++) {
        c.fillStyle = colors[row];
        c.font = '900 32px Arial, sans-serif';
        c.fillText(rank, 19, 23, 32);
        c.font = 'bold 29px Arial, sans-serif';
        c.fillText(suit, 19, 51, 29);
        c.translate(142, 190); c.rotate(Math.PI);
      }
      c.restore();
    }));
    return c.canvas;
  }

  function redBack(img) {
    if (img.width !== 994 || img.height !== 950) return img;
    const c = surface(img.width, img.height);
    c.drawImage(img, 0, 0);
    c.save();
    c.beginPath(); c.roundRect(3, 3, 136, 184, 9); c.clip();
    c.fillStyle = '#fff3ce'; c.fillRect(0, 0, 142, 190);
    c.translate(71, 95);
    c.beginPath(); c.roundRect(-63, -87, 126, 174, 6); c.clip();
    for (let i = 0; i < 36; i++) {
      c.fillStyle = i % 2 ? '#df2448' : '#fc5463';
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 120, i * Math.PI / 18, (i + 1.08) * Math.PI / 18); c.fill();
    }
    c.lineWidth = 2; c.strokeStyle = '#fff3ce'; c.strokeRect(-56, -80, 112, 160);
    const star = new Path2D('M0 -49Q7 -13 39 0Q7 12 0 49Q-7 12 -39 0Q-7 -13 0 -49Z');
    c.fillStyle = '#ffdb61'; c.fill(star);
    c.lineWidth = 6; c.strokeStyle = '#18162f'; c.stroke(star);
    c.restore();
    return c.canvas;
  }

  function scenes(gfx, resolve) {
    const cache = new Map();
    async function image(name) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      try {
        const response = await fetch(resolve(name), { signal: controller.signal });
        if (!response.ok) throw Error(name + ' ' + response.status);
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        try {
          const img = new Image();
          img.src = url;
          await img.decode();
          const [w, h] = name === 'title' ? [1500, 600] : [1920, 1080];
          if (img.width !== w || img.height !== h) throw Error('Invalid size: ' + name);
          return img;
        } finally { URL.revokeObjectURL(url); }
      } finally { clearTimeout(timer); }
    }

    async function prepare(key) {
      cache.set(key, {});
      try {
        const [bg, logo] = await Promise.all([image(key), key === 'home' ? image('title') : null]);
        let background = bg;
        if (key === 'shop') {
          const c = surface(1440, 810);
          c.drawImage(bg, 0, 0, 1440, 810);
          background = c.canvas;
          const shade = c.createLinearGradient(0, 0, 0, 300);
          shade.addColorStop(0, '#20183318');
          shade.addColorStop(.73, '#20183363');
          shade.addColorStop(1, '#20183300');
          c.fillStyle = shade;
          c.fillRect(0, 0, 1440, 300);
          root.DameiShop?.host(c, art);
        }
        const title = logo ? gfx.addImage(logo) : null;
        cache.set(key, { background: gfx.addImage(background), title });
      } catch (e) { cache.set(key, null); console.warn('Using default scene', key, e.message); }
    }
    if (art.home && art.title) {
      cache.set('home', {background: gfx.addImage(art.home), title: gfx.addImage(art.title)});
      delete art.home;
    } else prepare('home');
    const warmShop = () => { if (!cache.has('shop')) prepare('shop'); };
    if (root.requestIdleCallback) root.requestIdleCallback(warmShop, {timeout: 3500});
    else setTimeout(warmShop, 1200);
    return key => {
      if (!cache.has(key)) prepare(key);
      return cache.get(key);
    };
  }

  /*
   * Swap the character atlases before the runtime creates its textures. Each
   * replacement is optional: a missing or invalid skill file leaves the
   * existing atlas in place, so the original table stays playable.
   */
  async function atlasSkin(images, resolve, progress) {
    const slots = Object.create(null);
    const specs = [
      ...views.flatMap(view => view.assets || []),
      ['BlindChips.png', 'skin/refine1/BlindChips.png', 1428, 2108],
      ['Vouchers.png', 'skin/v41/Vouchers.png', 1278, 760],
      ['tags.png', 'skin/v5/tags.png', 408, 340],
      ['boosters.png', 'skin/v41/boosters.png', 568, 1710],
      ['Enhancers.png', 'skin/v41/Enhancers.png', 994, 950],
      ['home', 'skin/v41/terrace-27.webp', 1920, 1080],
      ['title', 'skin/v41/title.png', 1500, 600],
      ['table', 'skin/ink1/table.webp', 1920, 1080],
      ['icons', 'skin/v5/icons-ui.png', 512, 256],
      ['Jokers.png', 'skin/v41/Jokers.webp', 1420, 3040],
      ['Tarots.png', 'skin/refine1/Tarots.webp', 1420, 1140],
      ['8BitDeck.png', 'skin/v41/8BitDeck.png', 1846, 760],
      ['8BitDeck_opt2.png', 'skin/v41/8BitDeck_opt2.png', 1846, 760],
    ];
    let loaded = 0;
    await Promise.all(specs.map(([slot, assetPath, width, height]) => new Promise((done) => {
      const probe = new Image();
      const finish = ok => {
        clearTimeout(timer);
        probe.onload = probe.onerror = null;
        if (ok) {
          if (slot.endsWith('.png')) images[slot] = probe.src;
          art[slot] = probe;
          slots[slot] = true;
        } else console.warn('Character atlas unavailable', slot);
        loaded++;
        progress?.(loaded, specs.length);
        done();
      };
      const timer = setTimeout(() => finish(false), 25000);
      probe.onload = () => finish(probe.naturalWidth === width && probe.naturalHeight === height);
      probe.onerror = () => finish(false);
      try {
        const url = resolve(assetPath);
        if (url) probe.src = url;
        else finish(false);
      } catch { finish(false); }
    })));
    root.ATB_SKIN_SLOTS = slots;
    return slots;
  }

  function sceneHooks(files) {
    const source = files['game.lua'];
    const background = '    if G.SPLASH_BACK then\n';
    const logo = '    if G.SPLASH_LOGO then\n';
    const cards = 'for k, v in pairs(self.I.CARDAREA) do\n            if not v.parent then';
    if (![background, logo, cards].every(part => source.includes(part))) {
      console.warn('Scene layout changed, retaining original backgrounds');
      return;
    }
    files['game.lua'] = source.replace(background, `
    local dusk_home = G.STATE == G.STATES.MENU and G.SPLASH_LOGO and ATB_DUSK_SCENE('home')
    local dusk_shop = G.STATE == G.STATES.SHOP and ATB_DUSK_SCENE('shop')
    if G.SPLASH_BACK and not dusk_home and not dusk_shop then
`).replace(logo, '    if G.SPLASH_LOGO and not dusk_home then\n')
      .replaceAll(cards, cards.replace('not v.parent then', 'not v.parent and not (dusk_home and v == G.title_top) then'));
  }

  // Style the existing UI nodes without changing their layout or callbacks.
  const panels = `
do
  local ink, paper, pink = HEX('19172F'), HEX('FFF2D3'), HEX('CF193F')
  local function visit(node, style)
    if type(node) ~= 'table' then return end
    if node.config then style(node.config, node.n) end
    for _, child in pairs(node.nodes or {}) do visit(child, style) end
  end
  local function panel(c, colour, kind)
    c.colour, c.dusk, c.r = colour, kind, 0.1
    c.emboss, c.outline = nil, nil
  end
  local options = create_UIBox_generic_options
  function create_UIBox_generic_options(args)
    args = args or {}
    local box = options(args)
    local rim = box.nodes[1]
    local body = rim.nodes[1]
    if not args.outline_colour then panel(rim.config, paper, 'panel') end
    if not args.colour then panel(body.config, HEX('122038'), 'chapter') end
    for _, row in ipairs(body.nodes) do
      if row and row.config and row.config.id == 'overlay_menu_back_button' then
        panel(row.config, pink, 'action')
      end
    end
    return box
  end
  local popup = G.UIDEF.card_h_popup
  function G.UIDEF.card_h_popup(...)
    local box = popup(...)
    local rim = box and box.nodes and box.nodes[1]
    if rim and rim.config and rim.config.emboss then panel(rim.config, paper, 'panel') end
    return box
  end
  local profile = create_UIBox_profile_button
  function create_UIBox_profile_button(...)
    local box = profile(...)
    visit(box,function(c)
      if c.button == 'profile_select' then panel(c, HEX('393452'), 'tab')
      elseif c.colour == G.C.L_BLACK then panel(c,ink,'panel') end
    end)
    return box
  end
  local menu = create_UIBox_main_menu_buttons
  function create_UIBox_main_menu_buttons(...)
    local box = menu(...)
    local column = box.nodes[1]
    local actions = column.nodes[1]
    if #actions.nodes == 3 and not G.F_QUIT_BUTTON then
      local play, options, collection = unpack(actions.nodes)
      box.nodes[2].config.minw = 11.5
      actions.nodes = {options, collection}
      column.nodes = {{n=G.UIT.R,config={align='cm'},nodes={play}},actions}
    end
    visit(box, function(c)
      if c.id == 'main_menu_play' or c.button == 'setup_run' or c.button == 'start_run' then
        panel(c, pink, 'action')
      elseif c.button == 'options' or c.button == 'your_collection' or c.button == 'language_selection' then
        panel(c, ink, 'tab')
      elseif c.colour == G.C.L_BLACK then c.colour = G.C.CLEAR end
    end)
    return box
  end
  local shop = G.UIDEF.shop
  function G.UIDEF.shop(...)
    local box = shop(...)
    visit(box, function(c)
      if c.id == 'next_round_button' then panel(c, pink, 'action')
      elseif c.button == 'reroll_shop' then panel(c, c.colour, 'tab')
      elseif c.colour == G.C.DYN_UI.BOSS_MAIN then panel(c, ink, 'panel')
      elseif c.vert and c.text then c.colour = paper
      elseif c.colour == G.C.L_BLACK then panel(c, HEX('393452'), 'shelf')
      elseif c.colour == G.C.BLACK then panel(c, HEX('22223B'), 'shelf') end
    end)
    return box
  end
  local hud = create_UIBox_HUD
  function create_UIBox_HUD(...)
    local box = hud(...)
    local rail = box.nodes[1]
    rail.config.colour = ink
    rail.nodes[1].config.colour = paper
    for _,slot in ipairs(rail.nodes[1].nodes) do
      if slot.config and slot.config.id == 'row_blind' then
        G.FUNCS.dusk_receipt_title = function(e)
          e.states.visible = G.STATE == G.STATES.ROUND_EVAL
        end
        slot.nodes = {{n=G.UIT.R,config={align='cm', minw=3.5, padding=0.15,
          colour=ink, dusk='banner',r=0.1,func = "dusk_receipt_title"},nodes={
          {n=G.UIT.T,config={text=localize('k_round')..'  ',scale=0.48,colour=paper}},
          {n=G.UIT.T,config={ref_table=G.GAME,ref_value='round',scale=0.65,colour=G.C.GOLD}}
        }}}
      end
    end
    visit(box, function(c)
      if c.id == 'hand_text_area' then panel(c, ink, 'panel')
      elseif c.id == 'hand_chip_area' then panel(c, HEX('1477C7'), 'chips')
      elseif c.id == 'hand_mult_area' then panel(c, HEX('DA2549'), 'mult')
      elseif c.id == 'row_dollars_chips' then panel(c, pink, 'panel')
      elseif c.button == 'run_info' or c.button == 'options' then panel(c, ink, 'tab')
      elseif c.colour == G.C.DYN_UI.BOSS_MAIN then panel(c, ink, 'panel')
      elseif c.colour == G.C.DYN_UI.BOSS_DARK then panel(c, HEX('312D46'), 'inset')
      end
    end)
    return box
  end
  local blind = create_UIBox_HUD_blind
  function create_UIBox_HUD_blind(...)
    local box = blind(...)
    panel(box.config, ink, 'panel')
    panel(box.nodes[1].config, pink, 'banner')
    panel(box.nodes[2].config, HEX('34304D'), 'burst')
    visit(box, function(c)
      if c.minw == 2.9 and c.colour == G.C.BLACK then panel(c, ink, 'panel') end
    end)
    return box
  end
  local function handLabel(node, id)
    if not node or not node.config then return end
    if node.n == G.UIT.T then
      local label = node.config
      local original = label.func
      label.func = 'dusk_'..id
      if not G.FUNCS[label.func] then
        G.FUNCS[label.func] = function(e)
          if original then G.FUNCS[original](e) end
          local parent = e.parent
          while parent and parent.config and parent.config.id ~= id do parent = parent.parent end
          local enabled = parent and parent.config and parent.config.button
          e.config.colour = enabled and (id == 'discard_button' and ink or G.C.WHITE) or paper
        end
      end
    end
    for _, child in ipairs(node.nodes or {}) do handLabel(child, id) end
  end
  local buttons = create_UIBox_buttons
  function create_UIBox_buttons(...)
    local box = buttons(...)
    local function mark(node)
      if not node or not node.config then return end
      local id = node.config.id
      if id == 'play_button' or id == 'discard_button' then
        handLabel(node, id)
        return
      end
      for _, child in ipairs(node.nodes or {}) do mark(child) end
    end
    mark(box)
    visit(box, function(c)
      if c.id == 'play_button' or c.id == 'discard_button' then panel(c, c.colour, 'action')
      elseif c.button == 'sort_hand_value' then panel(c, HEX('1477C7'), 'tab')
      elseif c.button == 'sort_hand_suit' then panel(c, HEX('BC2A57'), 'tab')
      elseif c.colour == G.C.UI.TRANSPARENT_DARK then panel(c, ink, 'panel') end
    end)
    return box
  end
  local blindChoice = create_UIBox_blind_choice
  local muted, teal, blue = HEX('414159'), HEX('126964'), HEX('275489')
  function create_UIBox_blind_choice(kind, info)
    local row = blindChoice(kind, info)
    if not row or not row.nodes or not row.nodes[1] then return row end
    local body = row.nodes[1]
    panel(body.config, HEX('0B3940'), 'shelf')
    if body.nodes[1] then panel(body.nodes[1].config, HEX('0C2631'), 'inset') end
    for _, section in ipairs(body.nodes) do
      if section.config.id == 'blind_name' then
        local title = section.nodes[1].config
        panel(title, kind == 'Small' and teal or kind == 'Big' and blue or HEX('A31F42'), 'tab')
        title.line_emboss = nil
      end
    end
    visit(row, function(c)
      if c.id == 'select_blind_button' then panel(c, info and c.colour or muted, info and 'panel' or 'action')
      elseif c.button == 'skip_blind' then panel(c, muted, 'tab')
      elseif c.minw == 3.1 and c.colour == G.C.BLACK then panel(c, ink, 'panel')
      elseif c.colour == G.C.UI.TEXT_INACTIVE then c.colour = paper end
    end)
    if not info then
      G.FUNCS.dusk_blind_choice = G.FUNCS.dusk_blind_choice or function(e)
        local previous = e.config.ref_table.deck
        G.FUNCS.blind_choice_handler(e)
        if previous == e.config.ref_table.deck then return end
        if e.config.ref_table.deck == 'off' then e.config.colour = {0.09,0.08,0.18,0.28} end
        local choice = e.UIBox:get_UIE_by_ID('select_blind_button')
        local tag = e.UIBox:get_UIE_by_ID('tag_'..e.config.id)
        local skip = tag and tag.children[2]
        if choice and choice.children[1] then
          choice.config.colour = choice.config.button and pink or muted
          choice.children[1].config.colour = G.C.WHITE
        end
        if skip and skip.children[1] then
          skip.config.colour = skip.config.button and paper or muted
          skip.children[1].config.colour = skip.config.button and ink or paper
        end
      end
      row.config.func = 'dusk_blind_choice'
    end
    return row
  end

  local dynamicContainer = UIBox_dyn_container
  function UIBox_dyn_container(children, ...)
    local frame = dynamicContainer(children, ...)
    local first = children and children[1]
    if first and first.config and first.config.func == 'dusk_blind_choice' then
      local inner = frame.nodes[1].nodes[1]
      inner.config.minh, first.config.minh = 0, 7.4
      panel(inner.config, ink, 'inset')
    end
    return frame
  end

  local evaluation = create_UIBox_round_evaluation
  function create_UIBox_round_evaluation(...)
    local box = evaluation(...)
    local function receipt(node)
      local lines = node.nodes or {}
      if lines[2] and lines[2].config.id == 'base_round_eval' and lines[3] and lines[3].config.id == 'bonus_round_eval' then
        panel(node.config, ink, 'receipt')
        return true
      end
      for _, child in ipairs(lines) do
        if receipt(child) then
          node.config.colour = G.C.CLEAR
          return true
        end
      end
    end
    receipt(box)
    return box
  end

  local initRoundBox = UIBox.init
  local signTitles = {zh_CN = '商店', zh_TW = '商店', en = 'SHOP', ['en-us'] = 'SHOP', ja = 'ショップ'}
  function UIBox:init(args)
    local root = args and args.definition
    local top = root and root.nodes and root.nodes[1]
    if top and top.config and top.config.id == 'cash_out_button' then
      panel(top.config, pink, 'action')
    elseif top and top.config and top.config.minw == 4.72 and top.nodes then
      local heading = top.nodes[1]
      local slot = heading and heading.nodes and heading.nodes[1]
      local sprite = slot and slot.config and slot.config.object
      local title = signTitles[G.SETTINGS.language]
      if title and sprite and sprite.atlas and sprite.atlas == G.ANIMATION_ATLAS.shop_sign then
        sprite:remove()
        panel(root.config, ink, 'panel')
        panel(top.config, ink, 'panel')
        panel(heading.config, pink, 'action')
        heading.config.minw, heading.config.minh = 4.4, 2.2
        heading.nodes[1] = {n=G.UIT.T, config={text=title, scale=1.15, maxw=3.75, colour=G.C.WHITE, shadow=true}}
      end
    end
    return initRoundBox(self, args)
  end

  do
    local plum, shade = HEX('243955'), HEX('13253F')
    local families = {
      tarots = HEX('813166'), planets = HEX('384A92'), spectrals = HEX('336478'),
      jokers = HEX('A12947'), decks = HEX('186357')
    }
    local nav = {settings=true,high_scores=true,customize_deck=true,show_credits=true,
      your_collection=true,go_to_menu=true,usage=true,challenge_list=true}
    local function interior(c, n)
      if n ~= G.UIT.R and n ~= G.UIT.C then return end
      if c.dusk or c.object or c.progress_bar then return end
      local b = c.button
      if b == 'toggle_button' then return end
      if c.id == 'cycle_main' and c.colour == G.C.RED then
        panel(c,plum,'inset')
      elseif b and c.colour then
        if nav[b] then panel(c,plum,'tab')
        elseif b == 'change_lang' or b == 'warn_lang' then
          panel(c, b == 'warn_lang' and families.tarots or plum, 'tab')
        elseif c.func == 'can_start_run' then
          panel(c, pink, 'action')
        elseif b == 'change_tab' or c.func or c.choice then
          panel(c, c.colour, 'tab')
        elseif b == 'start_run' or b == 'start_setup_run' or c.id == 'from_game_over' then
          panel(c, pink, 'action')
        elseif b == 'delete_profile' or b == 'unlock_all' or b == 'reset_achievements' then
          panel(c, c.colour, 'tab')
        elseif type(b) == 'string' and b:match('^your_collection_') then
          panel(c, families[b:sub(17)] or plum, 'index')
        elseif (c.hover and c.colour == G.C.RED) or b == 'copy_seed' or b == 'go_to_menu' then
          panel(c, plum, 'tab')
        end
      elseif c.r and not c.func and not c.ref_table then
        if c.colour == G.C.BLACK then panel(c, ink, 'inset')
        elseif c.colour == G.C.L_BLACK then panel(c, shade, 'inset')
        elseif c.colour == G.C.WHITE then panel(c, paper, 'inset') end
      end
    end
    local generic = create_UIBox_generic_options
    function create_UIBox_generic_options(args)
      local box = generic(args)
      if not (args and args.bg_colour) then box.config.colour = {0.08,0.07,0.16,0.76} end
      visit(box, function(c,n)
        if c.id == 'overlay_menu_back_button' and c.button and not (args and args.back_colour) then
          panel(c, plum, 'tab')
        elseif c.vert and c.text and c.colour == G.C.L_BLACK then c.colour = paper
        else interior(c,n) end
      end)
      return box
    end
    local collection = create_UIBox_your_collection
    function create_UIBox_your_collection(...)
      local box = collection(...)
      local body = box.nodes[1].nodes[1]
      local columns = body.nodes[1]
      table.insert(body.nodes,1,{n=G.UIT.R,config={align='cm',padding=0.08},nodes={
        {n=G.UIT.C,config={align='cm',colour=pink,dusk='banner',r=0.1,minw=5.1,padding=0.08},nodes={
          {n=G.UIT.T,config={text=localize('b_collection'),scale=0.53,maxw=4.4,colour=G.C.WHITE}}
        }}
      }})
      columns.config.padding = 0.10
      return box
    end

    local tabs = create_tabs
    function create_tabs(args)
      for _,tab in ipairs(args and args.tabs or {}) do
        local make = tab.tab_definition_function
        if make and not tab.duskWrapped then
          tab.duskWrapped = true
          tab.tab_definition_function = function(...)
            local page = make(...)
            if page and page.config and page.config.colour == G.C.BLACK then panel(page.config,ink,'inset') end
            visit(page,function(c,n)
              if c.outline_colour == G.C.JOKER_GREY and c.outline and not c.button then
                panel(c,shade,'panel')
              else interior(c,n) end
            end)
            return page
          end
        end
      end
      return tabs(args)
    end

    local function chapter(owner,key)
      local original = owner[key]
      if type(original) ~= 'function' then return end
      owner[key] = function(...)
        local box = original(...)
        visit(box, interior)
        return box
      end
    end
    for _,key in ipairs({'settings_tab','custom_deck_tab','run_setup_option','challenge_list_page',
      'challenge_description_tab','challenge_description','profile_option','current_blinds','deck_preview','current_stake','view_deck','used_vouchers','viewed_stake_option'}) do
      chapter(G.UIDEF,key)
    end
    for _,key in ipairs({'current_hands','usage','high_scores','card_unlock','deck_unlock'}) do
      chapter(_G,'create_UIBox_'..key)
    end
    local progressBox = create_progress_box
    function create_progress_box(...)
      local box = progressBox(...)
      visit(box,function(c,n)
        if c.progress_bar then
          c.progress_bar.empty_col = ink
          c.progress_bar.filled_col = families.decks
          c.emboss = nil
        elseif n == G.UIT.R and c.emboss and c.colour then
          panel(c, c.colour == G.C.BLACK and ink or plum, 'inset')
        end
      end)
      return box
    end
    local record = create_UIBox_high_scores_row
    function create_UIBox_high_scores_row(...)
      local row = record(...)
      if row and row.config then
        panel(row.config,plum,'inset')
        visit(row,interior)
      end
      return row
    end
    local handRow = create_UIBox_current_hand_row
    function create_UIBox_current_hand_row(...)
      local row = handRow(...)
      if row and row.config then panel(row.config,plum,'inset') end
      return row
    end
    local scoreRow = create_UIBox_round_scores_row
    function create_UIBox_round_scores_row(...)
      local row = scoreRow(...)
      if row and row.config then panel(row.config,plum,'inset') end
      return row
    end
    local function ending(original,won)
      return function(...)
        local box = original(...)
        local rim = box.nodes[1]
        panel(rim.config, won and pink or paper, 'panel')
        panel(rim.nodes[1].config, ink, 'inset')
        visit(box,function(c)
          if won and (c.id == 'from_game_won' or c.button == 'go_to_menu') then panel(c,plum,'tab')
          elseif won and c.button == 'exit_overlay_menu' then panel(c,pink,'action')
          elseif c.id == 'from_game_over' and c.button then panel(c,pink,'action') end
        end)
        return box
      end
    end
    create_UIBox_win = ending(create_UIBox_win,true)
    create_UIBox_game_over = ending(create_UIBox_game_over,false)
    local character_button = create_UIBox_character_button
    function create_UIBox_character_button(args)
      local box = character_button(args)
      if G.OVERLAY_TUTORIAL and G.OVERLAY_TUTORIAL.damei_speaker and args.func=='tut_next' then
        local action=box.nodes[1]
        action.config.colour=HEX('FFD564')
        action.nodes[1].nodes[1].config.colour=ink
      end
      return box
    end
    local speech = G.UIDEF.speech_bubble
    function G.UIDEF.speech_bubble(...)
      local box = speech(...)
      local body = box.nodes[1]
      panel(box.config,ink,'panel')
      panel(body.config,paper,'inset')
      panel(body.nodes[1].config,paper,'inset')
      local speaker=G.OVERLAY_TUTORIAL and G.OVERLAY_TUTORIAL.damei_speaker
      if speaker then
        local content=body.nodes[1]
        panel(box.config,paper,'inset')
        panel(body.config,ink,'inset')
        panel(content.config,ink,'inset')
        visit(content,function(c,n)
          if n==G.UIT.T and (c.colour==G.C.UI.TEXT_DARK or c.colour==G.C.BLACK) then c.colour=paper end
        end)
        table.insert(content.nodes,1,{n=G.UIT.R,config={align='cl',padding=0.04},nodes={
          {n=G.UIT.C,config={align='cm',colour=pink,r=0.08,padding=0.07},nodes={
            {n=G.UIT.T,config={text=' '..speaker..' ',scale=0.33,colour=paper,shadow=true}}
          }}
        }})
      end
      return box
    end
    local function pack(original,accent)
      return function(...)
        local box = original(...)
        visit(box,function(c,n)
          if c.button == 'skip_booster' then panel(c,c.colour,'tab')
          elseif n == G.UIT.R and c.colour == G.C.DYN_UI.MAIN then panel(c,accent,'panel')
          elseif n == G.UIT.R and c.colour == G.C.DYN_UI.BOSS_DARK then panel(c,ink,'inset')
          elseif n == G.UIT.R and c.align == 'bm' and c.padding == 0.05 then panel(c,accent,'inset') end
        end)
        return box
      end
    end
    create_UIBox_arcana_pack = pack(create_UIBox_arcana_pack,families.tarots)
    create_UIBox_celestial_pack = pack(create_UIBox_celestial_pack,families.planets)
    create_UIBox_spectral_pack = pack(create_UIBox_spectral_pack,families.spectrals)
    create_UIBox_standard_pack = pack(create_UIBox_standard_pack,families.decks)
    create_UIBox_buffoon_pack = pack(create_UIBox_buffoon_pack,families.jokers)
  end

end
`;

  const outlines = `
do
  local draw = UIElement.draw_pixellated_rect
  local ink, paper = {0.08,0.07,0.16,1}, {1,0.96,0.83,1}
  local muted, crimson, yellow = HEX('414159'), HEX('CF193F'), HEX('FFD25C')
  function UIElement:draw_pixellated_rect(kind, parallax, emboss, progress)
    local style = self.config.dusk
    if not style or progress then return draw(self, kind, parallax, emboss, progress) end
    if kind ~= 'fill' then return end
    local g, w, h = love.graphics, self.VT.w*G.TILESIZE, self.VT.h*G.TILESIZE
    local action = style == 'action'
    local live = self.config.button
    local reroll = self.config.func == 'can_reroll'
    local score = style == 'chips' or style == 'mult'
    local tilt = style == 'index' or score or action or style == 'banner' or style == 'tab'
    local dx = tilt and math.min(w*0.09,h*0.14) or 0
    local id = self.config.id
    local handAction = id == 'play_button' or id == 'discard_button'
    local inactive = handAction and not live
    local function shape(colour, inset, y)
      g.setColor(colour)
      g.polygon('fill', {dx+inset,inset+y, w-inset,inset+y, w-dx-inset,h-inset+y, inset,h-inset+y})
    end
    if style == 'chapter' then
      shape(self.config.colour,0,0)
      local span = math.min(26,w*0.16,h*0.12)
      g.setColor(crimson)
      g.polygon('fill',{0,0,span,0,span-4,3,0,3})
      g.polygon('fill',{w,h,w-span,h,w-span+4,h-3,w,h-3})
      g.setColor(paper)
      for i=0,2 do
        local p = 4+3*i
        g.polygon('fill',{p,0,p+1.5,0,p,3,p-1.5,3})
        g.polygon('fill',{w-p,h,w-p-1.5,h,w-p,h-3,w-p+1.5,h-3})
      end
      return
    end
    if style ~= 'inset' then
      shape(ink, -0.5, inactive and 0 or 0.9)
      if action or style == 'shelf' or style == 'receipt' then shape(paper, 0.55, 0) end
    end
    local hover = not inactive and self.config.hover and self.states.hover.is
    local colour = self.config.colour
    if self.config.func == 'can_start_run' then colour = live and crimson or muted end
    if self.config.button == 'change_lang' then colour = muted end
    if self.config.choice then colour = self.config.chosen and crimson or muted end
    if reroll then colour = live and {0.05,0.39,0.31,1} or muted end
    if handAction then
      local focus = self.states.focus and self.states.focus.is
      if inactive then colour = muted
      elseif id == 'play_button' then colour = crimson
      else colour = yellow end
      if not inactive and (hover or focus) then shape(paper, -0.3, 0) end
    end
    shape(hover and not handAction and lighten(colour,0.10) or colour, (action or style == 'shelf' or style == 'receipt') and 2 or score and 0 or 0.9, 0)
    if inactive then
      g.setColor(paper)
      g.polygon('fill',{dx+2,h*0.35,dx+3,h*0.35,dx+2,h*0.65,dx+1,h*0.65})
      return
    end
    if style == 'index' then
      g.setColor(paper)
      for i=0,2 do
        local x = dx+3+i*2.3
        g.polygon('fill',{x,2,x+1.2,2,x-1,h*0.38,x-2.2,h*0.38})
      end
    elseif score then
      local left = style == 'chips'
      local x = left and dx+1 or w-dx-1
      local sign = left and 1 or -1
      g.setColor(1,0.96,0.83,0.33)
      for i = 1,3 do
        local y = h*i/5
        g.polygon('fill',{x,y, x+sign*w*(0.22-i*0.03),h*0.5, x,y+h*0.08})
      end
    elseif style == 'shelf' then
      g.setColor(crimson)
      g.polygon('fill',{2,2,w*0.32,2,w*0.32-4,5,2,5})
      g.setColor(paper)
      g.polygon('fill',{w-16,h-2,w-2,h-12,w-2,h-2})
    elseif action or style == 'banner' then
      g.setColor(paper)
      for i = 0,2 do
        local x = dx+3+i*2.1
        g.polygon('fill',{x,3,x+1.1,3,x-1,7,x-2.1,7})
        g.polygon('fill',{w-x,h-3,w-x-1.1,h-3,w-x+1,h-7,w-x+2.1,h-7})
      end
    elseif style == 'burst' then
      g.setColor(0.95,0.24,0.36,0.55)
      for i = 0,6 do
        local y = 3+i*(h-6)/7
        g.polygon('fill',{1,y,1,y+3,w*0.21,h*0.58})
      end
    end
  end
end
`;

  const slotLabels = `
                if card_count and (self == G.jokers or self == G.consumeables) then
                  local label = self == G.jokers and 'b_jokers' or 'k_cap_consumables'
                  table.insert(card_count.nodes, 2, {n=G.UIT.T, config={
                    text = localize(label)..' ', scale = 0.32, shadow = false,
                    colour = self == G.jokers and HEX('FFE79D') or HEX('F2D9FF')
                  }})
                  if self == G.consumeables then card_count.config.align = 'cl' end
                  card_count.nodes = {{n=G.UIT.C,config={
                    align='cm',padding=0.035,colour=HEX('19172F'),dusk='inset',no_fill=true
                  },nodes=card_count.nodes}}
                end
`;

  function palette(files) {
    sceneHooks(files);
    files['game.lua'] = files['game.lua'].replace('G.FILE_HANDLER.update_queued and (',
      'G.FILE_HANDLER.update_queued and (G.FILE_HANDLER.run or ');
    if (art.home && art.title) {
      files['game.lua'] = files['game.lua'].replace("if G.SETTINGS.skip_splash == 'Yes' then",
        "if G.SETTINGS.skip_splash == nil or G.SETTINGS.skip_splash == 'Yes' then\n        if not G.SETTINGS.tutorial_complete and not G.SETTINGS.tutorial_progress then G.FUNCS.tutorial_controller() end");
    }
    if (root.ATB_SKIN_SLOTS['Jokers.png']) {
      files['game.lua'] = files['game.lua'].replace(/j_wee=[^\n]+/, line =>
        line.replace('pos = {x=0,y=0}', 'pos = {x=1,y=9}'));
    }
    const area = 'cardarea.lua';
    const marker = '                self.children.area_uibox = UIBox{';
    if (files[area].split(marker).length === 2) files[area] = files[area].replace(marker, slotLabels + marker);
    else console.warn('Missing card count marker');
    const ui = 'functions/UI_definitions.lua';
    for (const line of ['ph_choose_blind_1', 'ph_choose_blind_2']) {
      const prompt = "localize('" + line + "'), colours = {G.C.WHITE}";
      if (files[ui].includes(prompt)) files[ui] = files[ui].replace(prompt, prompt.replace('G.C.WHITE', "HEX('19172F')"));
      else console.warn('Missing blind label', line);
    }
    files[ui] += panels;
    const engine = 'engine/ui.lua';
    const inactiveText = 'love.graphics.setColor(G.C.UI.TEXT_INACTIVE)';
    if (files[engine].split(inactiveText).length === 2) {
      files[engine] = files[engine].replace(inactiveText, `
                local owner = self.config.button_UIE
                local themed = owner and owner.config.dusk
                love.graphics.setColor(themed and {1,0.95,0.83,1} or G.C.UI.TEXT_INACTIVE)`);
    } else console.warn('Missing disabled text marker');
    files[engine] += outlines;
    // A direct click can arrive before the first hover frame in Craft.
    const controller = 'engine/controller.lua';
    const pressTarget = 'local press_node =  (self.HID.touch and self.cursor_hover.target) or self.hovering.target or self.focused.target';
    if (files[controller].includes(pressTarget)) {
      files[controller] = files[controller].replace(pressTarget, pressTarget + `
    if self.HID.mouse and x == self.cursor_position.x and y == self.cursor_position.y then
        press_node = self.cursor_hover.target
    end`);
    } else console.warn('Missing mouse press target');
    const winLabel = "id = 'from_game_won', button = 'notify_then_setup_run', label = {localize('b_start_new_run')}, minw = 2.5";
    if (files[ui].split(winLabel).length === 2) files[ui] = files[ui].replace(winLabel, winLabel + ', scale = 0.31');
    else console.warn('Missing win label marker');
    const common = 'functions/common_events.lua';
    files[common] = files[common].replace(/(definition = create_UIBox_main_menu_buttons\(\),\s+config = \{align="bmi", offset = \{x=)0,/, '$1-4.25,');
    const play = /id = 'main_menu_play'[^\n]+?scale = text_scale\*2,/;
    if (play.test(files[ui])) files[ui] = files[ui].replace(play, line => line.replace('text_scale*2,', 'text_scale*1.62,'));
    else console.warn('Missing play label marker');
    for (const view of views) view.patch?.(files);
  }
  root.ATBDusk = { views, scenes, atlasSkin, jokers, table, deck, redBack, palette };
})(window);

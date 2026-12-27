(()=>{
const names={"j_joker": "藤原千花", "j_greedy_joker": "娜美", "j_lusty_joker": "波雅·汉库克", "j_wrathful_joker": "碎蜂", "j_gluttenous_joker": "玛露西尔", "j_jolly": "伊地知虹夏", "j_zany": "巴麻美", "j_mad": "中野四叶", "j_crazy": "东海帝王", "j_droll": "由比滨结衣", "j_sly": "蕾姆", "j_wily": "天天", "j_clever": "阿妮亚·福杰", "j_devious": "绫濑千早", "j_crafty": "黄前久美子", "j_half": "逢坂大河", "j_stencil": "白", "j_four_fingers": "宫园薰", "j_mime": "古见硝子", "j_credit_card": "福贺久留美", "j_ceremonial": "弥海砂", "j_banner": "芙拉蒂蕾娜", "j_mystic_summit": "志摩凛", "j_marble": "小川杠", "j_loyalty_card": "小鸟游六花", "j_8_ball": "八九寺真宵", "j_misprint": "相生祐子", "j_dusk": "七草荠", "j_raised_fist": "丽日御茶子", "j_chaos": "凉宫春日", "j_fibonacci": "初春饰利", "j_steel_joker": "温莉·洛克贝尔", "j_scary_face": "桃喰绮罗莉", "j_abstract": "森丸", "j_delayed_grat": "伊井野弥子", "j_hack": "露西", "j_pareidolia": "夏目玲子", "j_gros_michel": "椎名真由理", "j_even_steven": "秋山澪", "j_odd_todd": "田井中律", "j_scholar": "羽川翼", "j_business": "早乙女芽亚里", "j_supernova": "天海春香", "j_ride_the_bus": "草壁皋月", "j_space": "高屋法子", "j_egg": "日奈森亚梦", "j_burglar": "峰不二子", "j_blackboard": "伊莉娜·耶拉维奇", "j_runner": "特别周", "j_ice_cream": "千反田爱瑠", "j_dna": "御坂妹妹", "j_splash": "艾玛", "j_blue_joker": "美树沙耶香", "j_sixth_sense": "朽木露琪亚", "j_constellation": "露西·哈特菲利亚", "j_hiker": "雪村葵", "j_faceless": "菲奥娜·弗罗斯特", "j_green_joker": "栗花落香奈乎", "j_superposition": "茵蒂克丝", "j_todo_list": "托尔", "j_cavendish": "阿万音铃羽", "j_card_sharp": "艾姬多娜", "j_red_card": "加藤惠", "j_madness": "我妻由乃", "j_square": "史蒂芬妮·多拉", "j_seance": "白鸟爱罗", "j_riff_raff": "伊地知星歌", "j_vampire": "忍野忍", "j_shortcut": "白井黑子", "j_hologram": "结衣", "j_vagabond": "壹岐日和", "j_baron": "雅儿贝德", "j_cloud_9": "漩涡玖辛奈", "j_rocket": "琥珀", "j_obelisk": "艾露莎", "j_midas_mask": "百江渚", "j_luchador": "米尔科", "j_photograph": "高坂丽奈", "j_gift": "琪琪", "j_turtle_bean": "布尔玛", "j_erosion": "磷叶石", "j_reserved_parking": "佐藤真子", "j_mail": "薇尔莉特·伊芙加登", "j_to_the_moon": "谭雅", "j_hallucination": "战场原黑仪", "j_fortune_teller": "大道寺知世", "j_juggler": "玛奇", "j_drunkard": "葛城美里", "j_stone": "露莉", "j_golden": "伊什塔尔", "j_lucky_cat": "四枫院夜一", "j_baseball": "佐仓睦子", "j_bull": "皇伊月", "j_diet_cola": "土间埋", "j_trading": "伊兹米·卡迪斯", "j_flash": "早坂爱", "j_popcorn": "有马加奈", "j_trousers": "喜多川海梦", "j_ancient": "日暮戈薇", "j_ramen": "小泉同学", "j_walkie_talkie": "井之上泷奈", "j_selzer": "佐天泪子", "j_castle": "希斯特利亚·雷斯", "j_smiley": "一之濑千鹤", "j_campfire": "各务原抚子", "j_ticket": "荻野千寻", "j_mr_bones": "灶门祢豆子", "j_acrobat": "苗木野空", "j_sock_and_buskin": "爱城华恋", "j_swashbuckler": "妮可·罗宾", "j_troubadour": "山田凉", "j_certificate": "观月歌帆", "j_smeared": "桑名真纪", "j_throwback": "绀野真琴", "j_hanging_chad": "碧翠丝", "j_rough_gem": "钻石", "j_bloodstone": "渡我被身子", "j_arrowhead": "井上织姬", "j_onyx_agate": "诺艾尔·希尔瓦", "j_glass": "南极石", "j_ring_master": "时崎狂三", "j_flower_pot": "芙拉梅", "j_blueprint": "黑川茜", "j_wee": "02", "j_merry_andy": "神乐", "j_oops": "蛇喰梦子", "j_idol": "星野瑠美衣", "j_seeing_double": "日向雏田", "j_matador": "玛茵", "j_hit_the_road": "平泽唯", "j_duo": "锦木千束", "j_trio": "钉崎野蔷薇", "j_family": "堀京子", "j_order": "艾斯德斯", "j_tribe": "蝴蝶忍", "j_stuntman": "禅院真希", "j_invisible": "叶隐透", "j_brainstorm": "牧濑红莉栖", "j_satellite": "长门有希", "j_shoot_the_moon": "倩妮迪女王", "j_drivers_license": "赤木律子", "j_cartomancer": "猫猫", "j_astronomer": "木之幡米拉", "j_burnt": "茉希尾濑", "j_bootstraps": "诺儿菈·艾伦", "j_caino": "雷欧奈", "j_triboulet": "藤冈春绯", "j_yorick": "丽贝卡", "j_chicot": "绫濑桃", "j_perkeo": "空条徐伦", "c_fool": "阿库娅", "c_magician": "洛琪希", "c_high_priestess": "桔梗", "c_empress": "惣流·明日香", "c_emperor": "尼禄·克劳狄乌斯", "c_heirophant": "爱丽丝", "c_lovers": "四宫辉夜、白银御行", "c_chariot": "西住美穗", "c_justice": "常守朱", "c_hermit": "后藤一里", "c_wheel_of_fortune": "菲·瓦伦丁", "c_strength": "约尔·福杰", "c_hanged_man": "三笠·阿克曼", "c_death": "宫水三叶", "c_temperance": "雪之下雪乃", "c_devil": "莉雅丝", "c_tower": "阿妮", "c_star": "星野爱", "c_moon": "月野兔", "c_sun": "木之本樱", "c_judgement": "贞德", "c_world": "DIO", "c_mercury": "水野亚美", "c_venus": "爱野美奈子", "c_earth": "初音未来", "c_mars": "火野丽", "c_jupiter": "木野真琴", "c_saturn": "土萠萤", "c_uranus": "天王遥", "c_neptune": "海王满", "c_pluto": "冥王雪奈", "c_planet_x": "御坂美琴", "c_ceres": "赫萝", "c_eris": "厄里斯", "c_familiar": "露易丝", "c_grim": "赤瞳", "c_incantation": "惠惠", "c_talisman": "本田透", "c_aura": "椎名真白", "c_wraith": "阎魔爱", "c_sigil": "莓", "c_ouija": "食蜂操祈", "c_ectoplasm": "樱岛麻衣", "c_immolate": "罗伊·马斯坦古", "c_ankh": "绫波丽", "c_deja_vu": "C.C.", "c_hex": "间桐樱", "c_trance": "中野三玖", "c_medium": "恐山安娜", "c_cryptid": "漩涡鸣人", "c_soul": "玛嘉", "c_black_hole": "五条悟", "H_J": "帕瓦", "H_Q": "蕾塞", "H_K": "玛奇玛", "C_J": "尤贝尔", "C_Q": "菲伦", "C_K": "芙莉莲", "D_J": "伊莉雅", "D_Q": "远坂凛", "D_K": "阿尔托莉雅", "S_J": "佐仓杏子", "S_Q": "晓美焰", "S_K": "鹿目圆", "v_overstock_norm": "伊地知星歌", "v_overstock_plus": "布尔玛", "v_clearance_sale": "娜美", "v_liquidation": "峰不二子", "v_hone": "温莉·洛克贝尔", "v_glow_up": "喜多川海梦", "v_reroll_surplus": "阿万音铃羽", "v_reroll_glut": "绀野真琴", "v_crystal_ball": "观月歌帆", "v_omen_globe": "艾姬多娜", "v_telescope": "木之幡米拉", "v_observatory": "长门有希", "v_grabber": "薇尔莉特·伊芙加登", "v_nacho_tong": "小泉同学", "v_wasteful": "土间埋", "v_recyclomancy": "玛露西尔", "v_tarot_merchant": "茵蒂克丝", "v_tarot_tycoon": "碧翠丝", "v_planet_merchant": "露西·哈特菲利亚", "v_planet_tycoon": "倩妮迪女王", "v_seed_money": "赫萝", "v_money_tree": "伊什塔尔", "v_blank": "白", "v_antimatter": "牧濑红莉栖", "v_magic_trick": "琪琪", "v_illusion": "小鸟游六花", "v_hieroglyph": "妮可·罗宾", "v_petroglyph": "夏目玲子", "v_directors_cut": "大道寺知世", "v_retcon": "凉宫春日", "v_paint_brush": "桑名真纪", "v_palette": "钻石", "p_arcana_normal_1": "木之本樱", "p_arcana_normal_2": "日奈森亚梦", "p_arcana_normal_3": "芙莉莲", "p_arcana_normal_4": "菲伦", "p_arcana_jumbo_1": "远坂凛", "p_arcana_jumbo_2": "惠惠", "p_arcana_mega_1": "鹿目圆", "p_arcana_mega_2": "晓美焰", "p_celestial_normal_1": "土萠萤", "p_celestial_normal_2": "水野亚美", "p_celestial_normal_3": "火野丽", "p_celestial_normal_4": "木野真琴", "p_celestial_jumbo_1": "爱野美奈子", "p_celestial_jumbo_2": "天王遥", "p_celestial_mega_1": "海王满", "p_celestial_mega_2": "冥王雪奈", "p_standard_normal_1": "中野四叶", "p_standard_normal_2": "绫濑千早", "p_standard_normal_3": "黄前久美子", "p_standard_normal_4": "秋山澪", "p_standard_jumbo_1": "平泽唯", "p_standard_jumbo_2": "伊地知虹夏", "p_standard_mega_1": "星野爱", "p_standard_mega_2": "有马加奈", "p_buffoon_normal_1": "蛇喰梦子", "p_buffoon_normal_2": "藤原千花", "p_buffoon_jumbo_1": "早乙女芽亚里", "p_buffoon_mega_1": "桃喰绮罗莉", "p_spectral_normal_1": "桔梗", "p_spectral_normal_2": "朽木露琪亚", "p_spectral_jumbo_1": "阎魔爱", "p_spectral_mega_1": "时崎狂三", "b_red": "月野兔", "b_blue": "蕾姆", "b_yellow": "阿妮亚·福杰", "b_green": "志摩凛", "b_black": "玛奇玛", "b_magic": "露易丝", "b_nebula": "南极石", "b_ghost": "壹岐日和", "b_abandoned": "绫波丽", "b_checkered": "四宫辉夜", "b_zodiac": "栗花落香奈乎", "b_painted": "初音未来", "b_anaglyph": "蕾塞", "b_plasma": "御坂美琴", "b_erratic": "相生祐子", "b_challenge": "三笠·阿克曼", "bl_small": "小野寺小咲", "bl_big": "中野二乃", "bl_ox": "东山小红", "bl_house": "友利奈绪", "bl_club": "希露菲叶特", "bl_fish": "雾岛董香", "bl_window": "可蕾娜", "bl_hook": "缠流子", "bl_manacle": "达克妮丝", "bl_wall": "拉芙塔莉雅", "bl_wheel": "双叶理央", "bl_arm": "艾莉丝", "bl_psychic": "中野五月", "bl_goad": "长瀞早濑", "bl_water": "爱蜜莉雅", "bl_serpent": "千石抚子", "bl_pillar": "夏莉", "bl_eye": "车海印", "bl_mouth": "西宫硝子", "bl_plant": "亚丝娜", "bl_needle": "朝田诗乃", "bl_head": "甘露寺蜜璃", "bl_tooth": "萨莎", "bl_mark": "柊筱娅", "bl_flint": "艾丝", "bl_final_heart": "七海麻美", "bl_final_bell": "贾碧", "bl_final_acorn": "龙卷", "bl_final_leaf": "姬岛朱乃", "bl_final_vessel": "康娜"}
function patch(files){
  hook('card_character.lua','function Card_Character:draw(dt)',"    if self.damei_quip and self.children.speech_bubble and DAMEI_BOOK_QUIET() then self:remove_speech_bubble() end")
  const g='game.lua',c='card.lua',b='functions/button_callbacks.lua',s='functions/state_events.lua'
  function hook(file,key,body,before=false){
    if(files[file].split(key).length!==2)throw Error('Journal hook '+key)
    files[file]=files[file].replace(key,()=>before?body+'\n'+key:key+'\n'+body+'\n')
  }
  files[g]=`
Journal={}
function Journal.cards()
  local list={}
  for _,c in ipairs(G.jokers and G.jokers.cards or {}) do
    if c.facing=='front' and not c.getting_sliced then list[#list+1]=c.config.center.key end
  end
  return table.concat(list,',')
end
function Journal.update(dt)
  local j=Journal
  local covered=not not (G.OVERLAY_TUTORIAL or G.OVERLAY_MENU or G.SETTINGS.paused or G.screenwipe or G.deck_preview)
  if j.covered~=covered then
    j.covered=covered
    DAMEI_BOOK('covered',covered)
  end
  j.dt=(j.dt or 0)+dt
  if j.dt<0.10 then return end
  j.dt=0
  local t=G.OVERLAY_TUTORIAL
  if t and t.Jimbo and t.Jimbo.damei_guide and t.Jimbo.damei_guide~=j.guide then
    j.guide=t.Jimbo.damei_guide
    DAMEI_BOOK('guide',j.guide)
  end
  local a=G.GAME or {}
  local stage='off'
  if j.collection and j.collection~=G.OVERLAY_MENU then j.collection=nil end
  if not G.screenwipe and not t then
    if j.collection then stage='collection'
    elseif j.result and G.OVERLAY_MENU and G.SETTINGS.paused then stage=j.result
    elseif not G.OVERLAY_MENU and not G.SETTINGS.paused then
      if j.home then stage='home'
      elseif G.STATE_COMPLETE and not G.CONTROLLER.locked and (a.STOP_USE or 0)<=0 then
        if G.STATE==G.STATES.BLIND_SELECT and G.blind_select then stage='blind'
        elseif G.STATE==G.STATES.SHOP and G.shop_jokers and j.shop and not G.CONTROLLER.locks.shop_reroll and not G.CONTROLLER.locks.toggle_shop then stage='shop'
        elseif G.STATE==G.STATES.ROUND_EVAL and G.round_eval then stage='cash' end
      end
    end
  end
  DAMEI_BOOK('view',stage,(a.round_resets or {}).ante or 0,a.win_ante or 8,a.blind_on_deck or '',a.round or 0,Journal.cards(),a.hands_played or 0,G.STATE==G.STATES.SELECTING_HAND or G.STATE==G.STATES.HAND_PLAYED or G.STATE==G.STATES.DRAW_TO_HAND,G.hand and G.hand.highlighted and #G.hand.highlighted>0 or false,G.STATE==G.STATES.SELECTING_HAND and G.STATE_COMPLETE and not G.CONTROLLER.locked and (a.STOP_USE or 0)<=0)
end
`+files[g]
  hook(g,"    send('reset')",`    Journal.home=not start;Journal.shop=nil;Journal.result=nil;Journal.guide=nil;Journal.collection=nil
    DAMEI_BOOK('profile',G.SETTINGS.profile or 1)
    if start then
      G.GAME.dameiJournal=DAMEI_BOOK('start',resumed and G.GAME.dameiJournal or '',resumed)
    else DAMEI_BOOK('menu') end`)
  hook(b,'    if G.focused_profile == G.SETTINGS.profile then',"    DAMEI_BOOK('erase',G.focused_profile)",true)
  hook(g,'    TableStory.update(dt);Cast.poll(dt)','    Journal.update(dt)')
  hook(b,'    definition = create_UIBox_your_collection(),\n  }','  Journal.collection=G.OVERLAY_MENU')
  hook(g,"if not TableStory.shop(restored) and not restored then DameiEvents.once('shop_open') end","    Journal.shop=true;Journal.result=nil;DAMEI_BOOK('shop',restored or false)")
  hook(g,'    TableStory.leave()', "    Journal.shop=nil;DAMEI_BOOK('leave')")
  hook(g,'    TableStory.reroll()', "    DAMEI_BOOK('trade',true)")
  hook(g,"    if selling == c then selling = nil; DameiEvents.once('sell_success') end","    if selling==c then DAMEI_BOOK('trade',false) end",true)
  hook(g,'  function DameiEvents.buy(c, use)',"    if shopping then DAMEI_BOOK('trade',false) end")
  hook(s,"if not hook then DameiEvents.once('discard_success') end","            if not hook then DAMEI_BOOK('discard',G.GAME.round) end")
  hook(g,'    TableStory.round()', "    DAMEI_BOOK('enter',G.GAME.blind.config.blind.key)")
  hook(g,'    Cast.result(outcome)',`    if not ended then
      if outcome=='loss' or outcome=='clear' then Journal.result=outcome end
      DAMEI_BOOK('finish',outcome,G.GAME.round_resets.ante,G.GAME.win_ante,G.GAME.hands_played or 0,G.GAME.blind and G.GAME.blind:get_type() or '',G.GAME.chips,G.GAME.blind and G.GAME.blind.chips,pending and pending.left,pending and pending.score,pending and pending.before)
    end`)
  hook(g,"    send('hand_submit',pending)","    DAMEI_BOOK('submit',Journal.cards(),g.round,hand,g.blind.chips,g.current_round.hands_left,pending.boss)")
  hook(g,'    pending.valid, pending.key = true, names[display]',"    DAMEI_BOOK('valid',display)")
  hook(g,'    if pending then pending.score = score end',"    if pending and pending.valid then DAMEI_BOOK('score',score,G.SETTINGS.GAMESPEED) end")
  hook(s,'            if scoring_hand[i].debuff then',`            local dc=scoring_hand[i]
            if not dc.debuff and dc.facing=='front' and dc.ability.effect~='Stone Card' then
              if dc.base.suit=='Spades' and dc.base.value=='Queen' then DAMEI_BOOK('face','S_Q')
              elseif dc.base.suit=='Hearts' and dc.base.value=='King' then DAMEI_BOOK('face','H_K') end
            end`,true)
  hook(c,'      Cast.effect(self,context,type(result)==\'table\' and result or nil)',`      if self.facing=='front' and self.area==G.jokers and (result or triggered) and not context.retrigger_joker_check then DAMEI_BOOK('effect',self.config.center.key) end`)
  hook(c,'    if not copier and not self.debuff then Cast.use(self) end',"    if not copier and not self.debuff and self.facing=='front' then DAMEI_BOOK('meet',self.config.center.key) end")
}
const lines=window.DameiDateLines,ids=Object.fromEntries(Object.keys(lines).map(id=>[id.split('_')[2],id]))
const roles={'蕾塞':'reze','雾岛董香':'shop_touka','福贺久留美':'kurumi','蛇喰梦子':'yumeko','玛奇玛':'makima','早坂爱':'j_flash','薇尔莉特·伊芙加登':'j_mail','牧濑红莉栖':'j_brainstorm','时崎狂三':'j_ring_master'}
const titles={intro:'初次见面',cup:'☕ 糖要几块？',mid:'刚才那个人',a:'一桌晚饭',b:'谢信',c:'♠Q 第一句话',d:'✎ 迟到几分钟',e:'她来之前',final:'决战前',clear:'回程票',loss:'蕾塞'}
const key='damei.journal.v1'
function setup(v,host,artURL){
  let quiet=false
  host.setGlobalFn('DAMEI_BOOK_QUIET',()=>quiet||!v.companion)
  function claim(){
    if(stage==='clear'||stage==='loss')quiet=true
    v.talk.clear()
    v.cast.close()
    v.cancel()
  }
  const db={},volatile=new Map(),blocked=new Set()
  const storageKey=n=>Number(n)===1?key:key+'.'+n
  let store
  function status(message){
    warning.textContent=message
    warning.hidden=!message
  }
  function profile(n){
    const next=storageKey(n)
    if(next===store)return
    if(store){
      flush()
      if(dirty)volatile.set(store,{...db})
      run=hand=shop=null;resetSeat();close();collapsed=false
    }
    store=next
    dirty=volatile.has(store)
    for(const k of Object.keys(db))delete db[k]
    Object.assign(db,{people:{},runs:[],clips:[],cut:1})
    status('')
    if(dirty){Object.assign(db,volatile.get(store));status('陪伴记录暂未保存');return}
    try{
      const raw=localStorage.getItem(store)
      if(raw===null)return
      const old=JSON.parse(raw)
      if(!old?.people||typeof old.people!=='object'||Array.isArray(old.people)||!Array.isArray(old.clips)||!Array.isArray(old.runs))throw Error()
      Object.assign(db,old)
    }catch{
      blocked.add(store)
      status('陪伴记录读取失败，本次仅临时保存')
    }
  }
  let run,hand,stage='',ante,round,deck,target,shop,held=[],stable=0,signature='',serial=0,collapsed=false,lastCut=0,tier=0,boost=false,dirty=false
  const now=()=>performance.now()
  function save(){dirty=true}
  function flush(){
    if(!dirty||!store||blocked.has(store))return
    try{
      localStorage.setItem(store,JSON.stringify(db));dirty=false;volatile.delete(store);status('')
    }catch{status('陪伴记录暂未保存，请检查浏览器存储空间或权限')}
  }
  window.addEventListener('pagehide',flush)
  const interval=setInterval(flush,600)
  const node=(tag,text='',style='')=>{let el=document.createElement(tag);el.textContent=text;el.style.cssText=style;return el}
  const ui=node('section','','position:absolute;inset:0;pointer-events:none;z-index:16;font:600 clamp(13px,1.9vh,18px)/1.5 system-ui;color:#fff3d9;text-align:left')
  ui.id='journal'
  const warning=node('div','','position:absolute;top:1%;left:50%;transform:translateX(-50%);z-index:20;background:#52212d;color:#fff4cd;padding:.35em .7em;font-size:13px;border-radius:5px;pointer-events:none')
  warning.hidden=true;warning.setAttribute('role','status');ui.append(warning)
  const dock=node('div','','position:absolute;right:1%;top:4%;max-width:26%;text-align:right')
  const panel=node('div','','position:absolute;right:1%;top:4%;width:min(435px,96%);max-height:90%;overflow:auto;overscroll-behavior:contain;pointer-events:auto;touch-action:pan-y;background:#10152cfb;border:2px solid #ffe8bb;border-radius:14px;box-shadow:0 5px 18px #0007;padding:12px;box-sizing:border-box')
  const basePanel=panel.style.cssText
  const style=node('style',`
    .castLine .castPortrait{height:clamp(60px,12vh,120px);flex:none;pointer-events:none}
    .castLine button:hover,.talkEntry:hover,#journal .story .answer:hover{filter:brightness(1.15)}
    .atb-tools .interactionToggle{font:bold 15px system-ui;white-space:nowrap;color:#fff2d4;background:#10142b;border:2px solid #fff2d4;border-radius:3px;padding:0 13px;box-shadow:0 3px #080919}
    .atb-tools .interactionToggle[aria-pressed=true]{background:linear-gradient(115deg,#c91740 53%,#ffda74 54% 57%,#171930 58%)}
    #journal[data-covered] .seat,#journal[data-covered]~.castLine,#journal[data-covered]~.talkEntry{display:none!important}
    #journal .seat{display:none;position:absolute;right:2%;top:32%;width:min(13vw,19vh);pointer-events:none;text-shadow:0 2px 3px #031628}
    #journal .seat>button{display:block;padding:0!important;margin:0!important;width:100%;border:none!important;background:none!important;opacity:.7;clip-path:polygon(25% 0,75% 0,94% 40%,100% 100%,0 100%,6% 40%)}
    #journal .seat>button:disabled{pointer-events:none!important}
    #journal .seat>button:is(.speaking,:hover,:focus-visible){opacity:1}
    #journal .seat>button>*{pointer-events:none;mask-image:linear-gradient(black 75%,transparent)}
    #journal .seat>div{position:absolute;right:98%;top:8%;width:30vw;text-align:center;font-size:clamp(12px,min(1.55vw,2.7vh),24px)}
    #journal .seat strong{color:#ffda74}
    #journal .seat>div button{font-size:.88em!important}
    #journal[data-picked] .seat>div{width:16vw;right:0;top:0;line-height:1.15;font-size:clamp(10px,1.14vw,19px)}
    #journal[data-picked] .seat:has(>div:not(:empty))>button{opacity:.18}
    #journal[data-picked] .seat>div button{padding:.35em!important;margin:.18em!important}
    #journal .invite .cafePair{display:flex;justify-content:center;align-items:flex-end;margin:0 auto .4em;max-width:min(100%,28vh)}
    #journal .cafePair>div{width:56%;flex:none}
    #journal .cafePair>div+div{margin-left:-12%}
    #journal .cafePair .listen{opacity:.64;transform:scale(.85);transform-origin:bottom}
    #journal .cafePair .lead{z-index:1}
    @media(max-height:560px),(max-width:700px){#journal .cafePair .listen{display:none}#journal .cafePair>div{max-width:13vh}}
    #journal .seat canvas{display:block;width:78%!important;height:auto!important;margin:auto!important}
    #journal[data-hand]:not(:has(~.castLine,.story:not([hidden]))) .seat:not(:empty){display:block}
    #journal:has(~.castLine) .welcome,#journal:has(~.castLine) .introThumb{display:none}
    #journal[data-hand]~.castLine[data-pair]{width:48%!important}
    #journal[data-hand]~.castLine[data-pair]>:is(canvas,.castPortrait){height:min(19vh,11vw)!important;margin:0!important;flex:none}
    #journal[data-hand]~.castLine[data-pair]>canvas{height:min(14vh,8vw)!important}
    #journal[data-hand]~.castLine>canvas,#journal .seat canvas{clip-path:circle(37% at 50% 40%);box-shadow:none!important;transform:none!important}
    #journal[data-hand]~.castLine .listening{opacity:.6;filter:saturate(.6);transform:scale(.92)!important;transform-origin:bottom}
    #journal[data-hand]~.castLine .speaking{filter:drop-shadow(0 0 4px #ffdb9455)}
    #journal[data-hand]~.castLine{left:auto!important;right:1%;top:31.3%!important;width:39%!important;height:23%;transform:none!important;flex-direction:row-reverse!important;gap:0!important;font-size:clamp(12px,min(2.25vh,1.4vw),22px)!important}
    #journal[data-hand]~.castLine>.castPortrait{height:min(26vh,15vw)!important;width:auto!important;flex:none;margin:3vh 0 0!important}
    #journal[data-hand]~.castLine>canvas{height:min(15vh,9vw)!important;width:auto!important}
    #journal[data-hand]~.castLine>div:not(.castPortrait){position:relative;min-width:0;text-align:center;text-shadow:0 2px 3px #08132a;background:radial-gradient(ellipse,#07152c99,transparent 72%)!important;border:0!important;box-shadow:none!important;padding:0!important}
    #journal[data-hand]~.castLine strong{display:flex!important;align-items:center;justify-content:center;gap:.55em;background:none!important;color:#ffda74;clip-path:none!important;padding:0!important}
    #journal[data-hand]~.castLine strong::before,#journal[data-hand]~.castLine strong::after{content:"";width:1.6em;height:1px;background:#ffda7499}
    #journal[data-hand]~.castLine>div:not(.castPortrait)>div{margin:.3em 0 .45em!important;text-wrap:balance}
    #journal[data-hand]~.castLine button[aria-label]{position:absolute;right:0;top:-.2em;padding:.2em .5em!important}
    #journal[data-hand]~.castLine button:not([aria-label]){padding:.2em 1.1em!important;clip-path:polygon(6% 0,100% 0,94% 100%,0 100%)}
    #journal[data-hand][data-picked]~.castLine{right:.6%;width:16%!important;height:36%;top:32%!important;flex-flow:row wrap!important;align-content:center;justify-content:center;font-size:clamp(11px,min(1.13vw,2vh),18px)!important;line-height:1.22}
    #journal[data-hand][data-picked]~.castLine>:is(canvas,.castPortrait){height:min(16vh,10vw)!important;margin:0!important}
    #journal[data-hand][data-picked]~.castLine[data-pair]>:is(canvas,.castPortrait){height:min(12vh,7vw)!important}
    #journal[data-hand][data-picked]~.castLine>div:not(.castPortrait){flex:0 0 100%!important}
    #journal[data-hand][data-picked]~.castLine button:not([aria-label]){margin:1px!important;padding:.3em .62em!important}
    #journal[data-hand][data-picked]~.castLine>div:not(.castPortrait)>div{margin:.2em 0!important}
    #journal[data-hand]~.talkEntry{top:59%!important;right:1%!important;width:min(14%,26vh);font:bold clamp(10px,1.65vh,16px) system-ui;padding:.35em 0!important;white-space:nowrap}
    #journal[data-hand]:has(~.castLine)~.talkEntry{display:none}
    @media(max-aspect-ratio:4/5) and (min-height:520px){
      #journal[data-hand] .seat{top:56%;width:min(32vw,19vh);right:3%}
      #journal[data-hand] .seat>div{top:0;right:100%;width:61vw;font-size:14px;line-height:1.35}
      #journal[data-hand] .seat:has(>div:not(:empty))>button{opacity:1}
      #journal[data-hand] .seat>div button{min-height:44px}
      #journal[data-hand]~.talkEntry{top:87%!important;right:3%!important;width:38%;min-height:44px}
    }
    #journal .story{scrollbar-width:none;overflow-x:hidden;position:absolute;box-sizing:border-box;text-align:center;pointer-events:auto;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;max-height:92%;font:bold clamp(12px,1.35vw,24px)/1.38 system-ui;color:#fff5dc;text-shadow:0 2px 4px #160b18;padding:2em 1em 1.4em;background:linear-gradient(transparent,#140e20ed 19%,#140e20f5 86%,transparent)}
    #journal .story strong{color:#ffda86;font-size:.91em;letter-spacing:.12em;display:flex;align-items:center;justify-content:center;gap:.55em;margin-bottom:.23em}
    #journal .story strong:before,#journal .story strong:after{content:"";height:1px;width:2em;background:linear-gradient(90deg,transparent,#ffda86)}
    #journal .story strong:after{transform:rotate(180deg)}
    #journal .story small{display:block;font-size:.78em;margin:.25em}
    #journal .story button{box-sizing:border-box;margin:0!important;border-radius:0!important}
    #journal .story .answer{transform:skew(-6deg);border:1px solid #eac992!important;background:#14142df5!important;font-size:.94em!important;box-shadow:0 3px #110d2077;padding:.4em .7em!important}
    #journal .order .answer,#journal .invite .answer{width:89%}
    #journal .story .answer:hover,#journal .answer:focus-visible{color:#ffda86!important;border-color:white!important}
    #journal .answer:hover:before,#journal .answer:focus-visible:before{content:'◆ ';font-size:.72em}
    #journal .story .gift{background:#ffda84!important;color:#1b152b!important}
    #journal .story .next,#journal .story .dismiss{background:none!important;border:none!important;color:#ffedc7!important;text-shadow:0 1px 3px #140e20;font-size:.85em!important}
    #journal .story .next{width:100%;padding:3px!important}
    #journal .story .dismiss{position:absolute;right:3%;top:2%;z-index:2;font-size:clamp(12px,1.5vh,17px)!important;padding:.4em .65em!important;background:#101328bb!important;border-radius:6px!important}
    #journal .art.bustArt .pairArt{width:375%;transform:translateX(-3.3333%);clip-path:inset(0 66.667% 50% 0)}
    #journal .introThumb{width:min(14vw,24vh);margin:0 auto}
    #journal .invite{right:0;bottom:28%;width:19%;max-height:70%;padding:1em .8em}
    #journal .invite .bust{width:min(10vw,16vh)}
    #journal .invite .answer{width:100%;font-size:.83em!important}
    #journal .order .bust,#journal .aside .bust{width:min(12vw,18vh)}
    #journal .story:has(.storyPair){top:49%;bottom:auto;transform:translateY(-50%);width:21%;max-height:74%;padding:1.5em .3em;background:linear-gradient(transparent 25%,#051e31d9 62%,#051e31cc 78%,transparent)}
    #journal .storyPair{display:flex;justify-content:center;align-items:start;margin:.4em auto .7em}
    #journal .storyPair>div{width:50%;line-height:1.3;font-size:.78em;text-wrap:balance}
    #journal .storyPair .speaking{color:#ffda86;font-weight:800}
    #journal .storyPair .listening{color:#ddd}
    #journal .storyPair .listening>:first-child{opacity:.66;filter:saturate(.65);transform:scale(.94);transform-origin:bottom}
    #journal .storyPair .speaking>:first-child{filter:drop-shadow(0 0 4px #ffe8bb55)}
    #journal .story:has(.storyPair) strong{display:none}
    @media(orientation:portrait){#journal .story:has(.storyPair){width:64%;max-height:60%}}
    #journal .order{right:0;bottom:28%;width:20%;max-height:48%}
    #journal .aside{right:0;bottom:22%;width:21%;max-height:65%}
    #journal .bust{width:min(11vw,17vh);margin:0 auto}
    #journal .result{left:0;bottom:1%;width:42%;padding:0 1em 1em;background:linear-gradient(transparent 16%,#111125f0 57%,#111125f5 92%,transparent)}
    #journal .story.result.loss{background:radial-gradient(ellipse 50% 48% at 50% 69%,#462439ed 20%,#58253a99 62%,transparent 100%);text-shadow:0 1px 3px #280e1c,0 2px 7px #280e1c}
    #journal .story.missed{background:none}
    #journal .missed>:not(button){mask-image:linear-gradient(to right,black 85%,transparent)}
    @media(max-aspect-ratio:1/1){
      #journal .missed>:not(button){mask-image:linear-gradient(to bottom,black 96%,transparent)}
    }
    #journal .result .bust{margin-left:2%;width:min(13vw,20vh)}
    #journal .result strong,#journal .result strong+div{max-width:52%}
    #journal .result small{max-width:86%;margin:auto}
    #journal .story::-webkit-scrollbar{display:none}
    #journal .story img{image-rendering:auto}
    #journal img{pointer-events:none;-webkit-user-drag:none;user-select:none}
    #journal .story .answer{white-space:normal}
    @media(max-height:650px){#journal .invite .bust{display:none}}
    #journal .story.result.grief:not([hidden]){left:0;bottom:0;width:44.6%;height:100%;max-height:100%;padding:0;overflow:hidden;background:radial-gradient(ellipse at 24% 0%,#773b48,#392238 43%,#151026 86%)}
    #journal .grief img{position:absolute;inset:0;object-fit:contain;object-position:center bottom;height:100%}
    #journal .grief .next{position:absolute;bottom:5%;left:20%;width:60%;min-height:44px}
    #journal .grief .dismiss{top:auto;bottom:5%;min-width:44px;min-height:44px}
    #journal .reunion{inset:0 auto 0 0;width:45.5%;max-height:none;overflow:hidden;padding:0;background:#301b20;font-size:clamp(14px,1.95vw,42px)}
    @media(max-width:800px),(max-height:510px){
      #journal .story:not(.reunion){width:32%;max-height:71%;bottom:27%;padding:1.5em .6em 1em}
      #journal .story.result{bottom:0;width:44%;max-height:90%}
      #journal .story:not(.reunion) .bust{display:none}
    }
    @media(max-aspect-ratio:1/1){
      body:has(#journal[data-result]) .atb-rotate{display:none!important}
      #view:has(#journal[data-result]){height:min(58vw,46dvh);top:48%;background:#102432}
      #stage:has(#journal[data-result]){background:linear-gradient(#092735,#15172a)}
      #journal[data-result]{position:fixed!important}
      #journal[data-result] .story.result{top:auto;bottom:52%;max-height:47%;width:100%;font-size:clamp(14px,4vw,19px)}
      #journal[data-result] .story.result strong,#journal[data-result] .story.result strong+div{max-width:none}
      #journal[data-result] .story.result .bust{display:block;width:min(29vw,14vh);margin:0 auto}
      #journal[data-result]>div:first-child{width:100%!important;text-align:center!important;top:22%!important;bottom:auto!important;font-size:15px!important}
      #journal[data-result] .story.result .dismiss{bottom:auto;top:2%}
      #journal[data-result] .story.grief:not([hidden]){top:0;bottom:auto;height:48%;max-height:48%;width:100%;padding:0}
      #journal[data-result] .story.grief .dismiss{top:3%;left:3%;right:auto;bottom:auto}
      #journal[data-result] .reunion{height:48%;width:100%;top:0}

      #journal .story:not(.reunion){width:62%;bottom:32%;max-height:60%}
      #journal .story.result{bottom:0;width:100%;max-height:31%}
      #journal .reunion{width:100%;height:min(100vw,46%);bottom:auto;font-size:4vw}
    }
    #journal .story.invite:not([hidden]){width:18%;bottom:28%;max-height:70%;padding:1.55em .55em .65em}
    #journal .invite .cafePair>div>div{mask-image:linear-gradient(black 83%,transparent)}
    @media(orientation:landscape) and (max-height:510px){
      #journal .story.invite:not([hidden]){padding:1.35em .45em .55em}
      #journal .story.invite .answer{font-size:11px!important}
      #journal .story.invite .bust{display:block;width:10vh;margin:auto}
    }
    @media(orientation:portrait){
      #journal .story.invite:not([hidden]){width:96%;right:2%;top:48%;bottom:auto;max-height:51%;font-size:clamp(14px,3.8vw,20px);padding:.5em 1.6em}
      #journal .story.invite .answer{font-size:.94em!important;min-height:38px}
      #journal .story.invite .bust{display:block;width:10vh;margin:auto}
      #journal .story.invite .cafePair>div{max-width:10vh}
      #journal .story.invite .dismiss{min-height:40px}
      #journal .story.invite .next{min-height:44px}
      #journal [data-position*="top:30%"]:has(.introThumb,.inviteTrigger){top:53%!important;width:100%!important;right:0!important}
    }
    #journal .story.confession:not([hidden]){background:none;right:.4%;width:17%;top:49%;bottom:auto;transform:translateY(-50%);max-height:84%;padding:.3em;font-size:clamp(12px,min(1.25vw,2.3vh),21px);text-shadow:0 1px 3px #080718,0 2px 5px #090315}
    #journal .confession .confidePose{display:block;margin:auto;width:min(15vw,24vh);mask-image:linear-gradient(black 78%,transparent)}
    #journal .confession .answer{font-size:.84em!important;padding:.34em .6em!important}
    #journal .confession .toLoss{margin-top:.65em;color:#ffdc84!important}
    @media(max-width:900px){#journal .story.confession:not([hidden]){width:21%}#journal .confession .confidePose{width:min(18vw,20vh)}}
    @media(orientation:portrait){#journal .story.confession:not([hidden]){top:26%;width:68%;max-height:42%;font-size:14px}#journal .confession .confidePose{width:min(34vw,13vh)}}
  `)
  ui.append(style)
  const seat=node('div')
  seat.className='seat'
  let seatButton,seatSpeech,seatFrame,seatKind,seatReady=false,seatDue=0,seatIdle=0,seatTaps=[],seatCooldown=0,seatPending
  const seatRole=name=>window.DameiSeat?.roster.find(row=>row.name===name)
  function seatOnce(name,id){
    if(!name||!id)return false
    const seen=db.seatSeen??={},key=name+'|'+id
    if(seen[key])return false
    seen[key]=true;save()
    return true
  }
  function availableLine(who,kind){
    const id=seatRole(who)?.lines[kind]
    return id&&!db.seatSeen?.[who+'|'+id]?lines[id]:null
  }
  function offerReaction(at,...kinds){
    const who=activeHome()
    const kind=kinds.find(Boolean)
    run.reaction=kind&&availableLine(who,kind)&&v.companion&&v.mode!=='quiet'?{at,who,kind}:null
    save()
  }
  function tryReaction(){
    const pending=run?.reaction,result=stage==='loss'||stage==='clear'
    if(!pending||pending.at!==stage||!panel.hidden||now()-stable<500||document.hidden||
      v.dialog?.open||v.talk.blocked||v.cast.active||v.pending||v.current||flash.childElementCount||
      (!result&&ui.hasAttribute('data-covered'))||!v.companion||v.mode==='quiet')return
    const {who,kind}=pending
    const row=availableLine(who,kind)
    if(!row||who!==activeHome()){delete run.reaction;return}
    const id=seatRole(who).lines[kind]
    const auto=!result&&!v.paused&&run.reactionRound!==round&&!run.seat?.auto&&(run.seatCount||0)<3&&Date.now()-(run.seatTime||0)>=45000
    const play=manual=>{
      if(run?.reaction!==pending||!panel.hidden||v.dialog?.open||activeHome()!==who)return
      if(manual&&result)claim()
      if(v.current||v.pending||v.cast.active||v.talk.blocked)return
      if(!seatOnce(who,id))return
      delete run.reaction
      if(!manual){
        run.seatCount=(run.seatCount||0)+1;run.seatTime=Date.now();run.reactionRound=round
      }
      flush()
      dock.querySelector('.seatPrompt')?.remove()
      const note=node('div','','color:#fff4d6;text-shadow:0 2px 4px #09081b;font-weight:800;pointer-events:none')
      if(result)note.className='seatResult'
      note.append(node('strong',who,'color:#ffdc77'))
      const caption=node('div',row.text_zh)
      note.append(caption);dock.append(note)
      const n=serial
      v.date.show({id,scene:'seat',speaker:who,caption,manual,stage:round,windowMs:3000,idle:()=>n===serial&&note.isConnected}).then(save)
      setTimeout(()=>{if(n===serial)note.remove()},Math.max(3500,row.seconds*1000+650))
    }
    if(auto)play(false)
    else if(!dock.querySelector('.seatPrompt'))btn(dock,who+' · 聊聊',()=>play(true)).className='seatPrompt'
  }
  function seatPose(frame){
    if(!seatButton||frame===seatFrame)return
    const who=seat.dataset.who
    const art=window.DameiSeat?.portrait(who,frame)||castArt(who,'idle')||face(who)
    if(art){seatButton.replaceChildren(art);seatFrame=frame}
  }
  function hushSeat(){
    if(seatKind){
      v.date.stop()
      seatSpeech?.replaceChildren()
      seatButton?.classList.remove('speaking')
      seatKind=''
    }
    seatDue=0;seatTaps=[];seatIdle=now()+45000;seatPose(0)
  }
  function resetSeat(changed=false){
    if(changed)for(const item of db.runs)if(item.seat)delete item.seat
    seatCooldown=0;seatPending=null
    updateSeat(false)
  }
  function seatBusy(){
    return !seatReady||v.current&&v.current.kind!=='date'||v.pending||v.cast.active||v.talk.blocked||v.paused||flash.childElementCount
  }
  function seatSay(kind,options=false,manual=true,silent=false){
    const who=seat.dataset.who,role=seatRole(who),state=run?.seat
    if(!state||state.who!==who||seatBusy())return
    const id=role?.lines[kind],info=lines[id]
    if(!info)return
    const expand=options&&seatKind===kind
    if(!expand){
      const fresh=seatOnce(who,id)
      if(!fresh&&!manual&&kind==='guess')return
      hushSeat()
      seatPose(({tap:3,guess:1,promise:1,secret:2,hit:2,wait:1,luck:2,rest:0})[kind])
      seatDue=now()+Math.max(3200,info.seconds*1000+600)
      if(!fresh&&!options)return
      seatKind=kind;seatButton.classList.add('speaking')
      seatSpeech.append(node('strong',who))
      if(fresh){
        const caption=node('div',info.text_zh)
        seatSpeech.append(caption)
        if(!silent)v.date.show({id,scene:info.scene,speaker:who,caption,manual,stage:round,windowMs:3000,
          idle:()=>run?.seat===state&&seatKind===kind&&!seatBusy()}).then(save)
      }
    }
    if(options&&!seatSpeech.querySelector('button')){
      seatDue=Infinity
      if(!state.answered)role.options.forEach((label,i)=>btn(seatSpeech,label,()=>{
        if(run?.seat!==state||state.answered||seatBusy())return
        state.answered=true;state.promise=i===0;save();flush()
        seatSay(i?'secret':'promise')
      },!i))
      for(const [key,label] of [['luck','借点好运'],['rest','歇一会儿']]){
        if(availableLine(who,key))btn(seatSpeech,label,()=>{
          if(run?.seat===state&&!seatBusy()&&availableLine(who,key))seatSay(key)
        })
      }
      if(!seatSpeech.querySelector('button'))seatDue=now()+3500
    }
    return true
  }
  function touchSeat(){
    if(seatBusy()||!run?.seat)return
    const t=now(),taps=seatTaps.filter(time=>t-time<=1500)
    taps.push(t)
    if(taps.length>=3&&t>=seatCooldown){
      seatCooldown=t+10000
      if(seatKind&&v.current){
        seatPose(3)
        const button=seatButton
        if(seatDue===Infinity)setTimeout(()=>{if(seatButton===button&&seatKind==='guess'&&seatReady)seatPose(1)},900)
      }else seatSay('tap',seatDue===Infinity)
      seatTaps=[]
      return
    }
    if(!seatKind||seatKind==='guess'){
      if(!run.seat.answered)seatSay('guess',true)
      else seatSay('wait',!!(availableLine(run.seat.who,'luck')||availableLine(run.seat.who,'rest')))
    }
    seatTaps=taps
  }
  function updateSeat(inHand,ready=false){
    const who=run&&inHand&&v.companion&&v.mode!=='quiet'&&!v.dialog?.open&&!document.hidden&&!ui.hasAttribute('data-covered')&&panel.hidden&&((innerWidth>=600&&innerWidth>innerHeight)||matchMedia('(max-aspect-ratio:4/5) and (min-height:520px)').matches)?activeHome():''
    seatReady=!!who&&ready
    if(seat.dataset.who!==who){
      if(seatButton)hushSeat()
      seat.dataset.who=who;seat.replaceChildren()
      seatButton=seatSpeech=seatFrame=seatPending=null
      if(!who)return
      seatButton=btn(seat,'',touchSeat)
      seatButton.setAttribute('aria-label',who+' · 聊聊')
      seatSpeech=node('div');seat.append(seatSpeech)
      seatPose(0);seatIdle=now()+45000
    }
    if(!who)return
    if(seatButton.disabled!==!seatReady)seatButton.disabled=!seatReady
    if(seatDue&&(now()>=seatDue||seatBusy()))hushSeat()
    if(!ready)return
    if(run.seat?.who!==who||run.seat.round!==round){
      run.seat={who,round,discards:0};save()
    }
    const state=run.seat
    if(seatPending){
      const {kind,owner}=seatPending;seatPending=null
      if(owner!==state||seatBusy()||seatDue)return
      const canSpeak=run.reactionRound!==round&&!state.auto&&(run.seatCount||0)<3&&Date.now()-(run.seatTime||0)>=45000
      if(canSpeak&&seatSay(kind,false,false)){
        state.auto=true;run.seatCount=(run.seatCount||0)+1;run.seatTime=Date.now();save()
      }else if(kind==='hit'){
        seatSay(kind,false,false,true)
      }
    }
    if(!state.idled&&!seatDue&&now()>=seatIdle&&!seatBusy()){
      state.idled=true;seatPose(1);seatDue=now()+1800;save()
    }
  }
  const flash=node('div','','pointer-events:none')
  const crew=window.DameiCompanion.setup({ui,panel,dock,flash,face,artURL:(path='story/poses.png')=>artURL(path),db,close,page,handLabel,
    activeHome,person,greet,stopPreview:()=>v.date.stop(),
    commit(changed){if(changed)resetSeat(true);save();flush()}
  })
  panel.hidden=true;ui.append(dock,panel,flash,seat);v.canvas.parentElement.append(ui)
  for(const type of ['pointerdown','mousedown','touchstart','touchend','pointerup','mouseup','keydown','wheel','click'])ui.addEventListener(type,e=>e.stopPropagation())
  function btn(el,title,fn,accent=false){
    const b=node('button',title,'pointer-events:auto;touch-action:manipulation;cursor:pointer;vertical-align:middle;max-width:100%;font:inherit;line-height:1.3;border-radius:7px;margin:3px;padding:6px 9px;border:1px solid #ffdb94;color:#fff2d7;background:'+(accent?'#c91b43':'#1b2949'))
    b.onclick=fn;el.append(b);return b
  }
  function storyHint(button){
    button.append(node('span','点击查看剧情 ›','display:block;width:fit-content;margin:4px auto;padding:4px 9px;background:#191528ee;color:#ffde94;border:1px solid #e6c582;border-radius:12px;font-size:clamp(11px,1vw,16px);line-height:1.2;white-space:nowrap'))
  }
  const portraits=new Map()
  function sprite(pose){
    const i=pose===true?4:pose===false?0:pose
    if(!portraits.has(i)){
      const frame=node('span','','display:block;overflow:hidden;aspect-ratio:4/5;mask-image:linear-gradient(black 76%,transparent)')
      const image=node('img','','display:block;max-width:none;width:375%;transform:translate('+(-100*(i%3)/3-3.3333)+'%,'+(i>=3?-50:0)+'%)')
      image.alt='蕾塞';image.draggable=false;image.decoding='async'
      image.src=artURL('story/poses.png')
      frame.append(image);portraits.set(i,frame)
    }
    const frame=portraits.get(i)
    frame.className=''
    return frame
  }
  const castOrder=['蛇喰梦子','福贺久留美','早坂爱','薇尔莉特·伊芙加登','晓美焰','牧濑红莉栖','时崎狂三','玛奇玛']
  function castArt(person,k){
    const i=castOrder.indexOf(person)
    const atlas={'雾岛董香':'tk','惣流·明日香':'as','蕾姆':'rm','玛奇玛':'mk'}[person]
    if(atlas&&(i<0||k==='idle')){
      const url=artURL('story/seat-'+atlas+'.png')
      if(url){
        const frame=node('div','','overflow:hidden;aspect-ratio:1;mask-image:linear-gradient(black 75%,transparent)')
        const img=node('img','','display:block;width:200%;max-width:none')
        img.alt=person;img.draggable=false;img.src=url
        frame.append(img)
        return frame
      }
    }
    if(i<0&&person!=='蕾塞')return
    const frame=node('div','','overflow:hidden;aspect-ratio:1;mask-image:linear-gradient(black 80%,transparent);margin-bottom:.3em')
    if(person==='蕾塞'){
      const pose=sprite(k==='idle'?1:k==='c'?3:k==='e'?2:0).cloneNode(true)
      pose.style.width='100%'
      frame.append(pose)
    }else if(i>=0){
      const img=node('img','','display:block;width:200%;max-width:none;transform:translate('+(-50*(i%2))+'%,'+(i%4>=2?-50:0)+'%)')
      img.draggable=false;img.alt=person;img.src=artURL('story/duo'+Math.floor(i/4)+'.png')
      if([2,5,7].includes(i))frame.style.scale='-1 1'
      frame.append(img)
    }
    return frame
  }
  function duo(k,actor){
    const pair=node('div');pair.className='storyPair'
    for(const person of new Set(exchanges[k].map(key=>lines[ids[key]].speaker))){
      const side=node('div');side.className=person===actor?'speaking':'listening'
      const frame=castArt(person,k)
      if(frame)side.append(frame)
      side.append(node('span',person));pair.append(side)
    }
    return pair
  }
  function face(who,h=54){
    try{const img=window.DameiFaces?.portrait(db.people[who]?.art)||v.cast.portrait(roles[who]||db.people[who]?.art)
      if(img){img.style.height=h+'px';img.style.verticalAlign='middle';img.style.marginRight='8px';return img}
    }catch{}
  }
  function meet(who,art){
    if(!who)return
    who=who.replace('雷塞','蕾塞')
    const p=db.people[who]??={art,n:0,p:0,fresh:true}
    if(!run)save()
    if(run&&!run.seen[who]){run.seen[who]=true;p.n++;save()}
  }
  function capture(who,text,art,clip,reply){
    if(!who||!text||!panel.hidden||document.hidden)return
    who=who.replace('雷塞','蕾塞')
    meet(who,art)
    if(!db.people[who]||db.clips.some(x=>x.who===who&&x.text===text&&x.reply===reply))return
    db.clips.unshift({who,text,art,clip,reply});save()
  }
  function rank(){
    let list=Object.entries(run.stats)
    if(!list.length)return
    const best=!run.uncertain&&list.some(([,x])=>x.a)
    const [[who,x]]=list.sort(([n,a],[m,b])=>(best?b.a-a.a:0)||b.p-a.p||b.r.length-a.r.length||a.first-b.first||n.localeCompare(m))
    return {who,...x,best}
  }
  function score(value,speed){
    if(!hand?.type||!Number.isFinite(value)||run.done[hand.id])return
    const h=hand;hand=null;run.done[h.id]=true
    const record={score:value,type:h.type,target:h.goal,people:h.people,endless:run.result==='clear'}
    const state=run.seat
    if(state?.promise&&state.round===h.round&&state.who===activeHome()&&seatRole(state.who)?.targets.includes(h.type)){
      state.promise=false;state.hit=true
      if(!h.boss&&h.left>1&&!h.active.length&&value<h.goal*2)seatPending={kind:'hit',owner:state}
    }
    const active=[...new Set(h.active.map(k=>names[k]).filter(Boolean))]
    for(const who of h.people){
      let x=run.stats[who]??={p:0,a:0,r:[],first:Object.keys(run.done).length}
      if(!x.r.includes(h.round))x.r.push(h.round)
      x.p++;if(active.includes(who))x.a++
      const p=db.people[who];p.p++
      if(!p.best||value>p.best.score)p.best=record
      if(!x.bestHand||value>x.bestHand.score)x.bestHand=record
    }
    save()
    const ratio=h.goal>0?value/h.goal:0,t=ratio>=20?3:ratio>=5?2:ratio>=2?1:0
    if(!t||h.left===1||h.boss||!db.cut||!v.companion||v.mode==='quiet'||v.talk.blocked)return
    const cooling=now()-lastCut<8000&&lastCut>0
    const full=!cooling||(!boost&&t>tier)
    if(full){lastCut=now();tier=t;boost=cooling}
    const showCard=full&&active.length&&h.left>1&&!v.cast.active&&!v.current&&!v.pending
    crew.burst({who:showCard?active[0]:'',value,ratio,type:h.type,tier:full?t:0,
      compact:t===1||!full||db.cut!==2||speed>2||matchMedia('(prefers-reduced-motion: reduce)').matches,
      ms:full?[0,550,950,1350][t]:360})
  }
  function event(k,x,y,z,u,w,c,hands,inHand,selected,ready){
    if(k==='profile'){profile(x);return}
    if(k==='erase'){
      const slot=storageKey(x)
      volatile.delete(slot);blocked.delete(slot)
      if(slot===store){dirty=false;store=null;run=hand=shop=null;resetSeat();close();collapsed=false}
      try{localStorage.removeItem(slot)}catch{
        volatile.set(slot,{people:{},runs:[],clips:[],cut:1})
        status('陪伴记录未能清除，请检查存储权限')
      }
      if(!store)profile(x)
      return
    }
    if(k==='start'||k==='menu'||k==='view'){
      const result=k==='view'&&(x==='clear'||x==='loss')
      if(ui.hasAttribute('data-result')!==result){
        ui.toggleAttribute('data-result',result)
        if(innerWidth<=innerHeight)requestAnimationFrame(()=>window.ATB_RT?.fit(true))
      }
    }
    if(k==='start'||k==='menu'){
      updateSeat(false);seatPending=null;flash.replaceChildren();quiet=false;close();stage='';dock.replaceChildren();shop=hand=null;lastCut=0
      run=k==='menu'?null:db.runs.find(r=>r.id===x)
      if(!run&&k==='start'){
        run={id:Date.now().toString(36),stats:{},seen:{},done:{},log:{},audio:{},used:{},intro:!y}
        db.runs.unshift(run);db.runs.splice(20);save()
      }
      v.date.begin(run?.audio||{})
      return run?.id||''
    }
    if(k==='covered'){
      ui.toggleAttribute('data-covered',!!x)
      return
    }
    if(k==='view'){
      if(ui.hasAttribute('data-picked')!==!!selected)ui.toggleAttribute('data-picked',!!selected)
      if(ui.hasAttribute('data-hand')!==!!inHand)ui.toggleAttribute('data-hand',!!inHand)
      ;[ante,target,deck,round]=[y,z,u,w]
      const sig=[x,y,u,w,c,shop?.reroll,v.companion,v.mode,v.dialog?.open].join('/')
      if(stage!==x||sig!==signature){
        if(stage==='blind'&&x!=='blind'&&run)run.intro=false
        held=c?c.split(','):[]
        if(run)for(const a of held)meet(names[a],a)
        if(stage!==x&&x==='home')collapsed=false
        close();stage=x;signature=sig;stable=now()
        if(x==='blind'&&run?.intro&&round===0&&deck==='Small'&&v.companion&&innerWidth>=640&&!portraits.has(0)){
          sprite(false).firstChild.decode().catch(()=>{})
        }
      }
      updateSeat(inHand,ready)
      if(now()-stable>300&&panel.hidden){
        refresh()
        if(run?.reaction)tryReaction()
      }
      return
    }
    if(!run)return
    if(k==='guide'){const who=Object.keys(roles).find(n=>roles[n]===x)||names[x];meet(who,x)}
    if(k==='meet'||k==='enter')meet(names[x],x)
    if(k==='shop'){
      if(run.reaction?.at==='cash')delete run.reaction
      shop=x&&run.shopState?run.shopState:{cup:!run.mid&&!run.result&&(x?!!run.drink||!run.shopSeen:!run.shopSeen)}
      run.shopState=shop
      save()
      run.shopSeen=true
    }
    if(k==='leave'){if(run.reaction?.at==='shop')delete run.reaction;delete run.shopState;shop=null;save();run.midOffer=false;close()}
    if(k==='trade'&&shop){
      shop.paid=true;shop.reroll=!!x
      shop.refreshes=x?(shop.refreshes||0)+1:0
      if(shop.refreshes===3)offerReaction('shop','shop')
      if(!x&&run.reaction?.at==='shop')delete run.reaction
      save();stable=now();close()
    }
    if(k==='finish'){
      const total=c,goal=hands,left=inHand,points=selected,before=ready
      if(x==='loss'&&!run.result){
        const previous=db.runs.slice(db.runs.indexOf(run)+1).find(r=>r.result&&r.played)
        const near=goal>0&&total<goal&&goal-total<=Math.max(1,goal*.05)
        offerReaction('loss',near&&'near',previous?.result==='loss'&&u>0&&'streak')
      }else if(['win','boss','clear'].includes(x)&&goal>0&&total>=goal){
        offerReaction(x==='clear'?'clear':'cash',left===1&&before<goal&&'clutch',points>=5*goal&&'big')
      }
      if(x!=='continue'&&run.seat)run.seat.promise=false
      if(x==='boss'&&y>=Math.ceil(z/2)&&y<z&&!run.mid){run.mid=true;run.midOffer=true}
      if(!run.result&&(x==='clear'||x==='loss')){
        run.result=x;run.played=u>0||!!Object.keys(run.done).length;run.partner=rank()
        run.missed=x==='loss'&&y===z&&w==='Boss'&&!!run.read&&!!run.log.final?.includes('108')
        save()
      }
    }
    if(k==='discard'&&run.seat?.round===x&&++run.seat.discards===2&&!run.seat.answered){
      seatPending={kind:'guess',owner:run.seat}
    }
    if(k==='submit'){
      delete run.reaction
      if(run.seat)run.seat.discards=0
      seatPending=null
      flash.replaceChildren()
      const keys=x?x.split(','):[]
      for(const a of keys){meet(names[a],a);if(!names[a]||['j_blueprint','j_brainstorm'].includes(a))run.uncertain=true}
      hand={id:y+'-'+z,round:y,goal:u,left:w,boss:!!c,people:[...new Set(keys.map(a=>names[a]).filter(Boolean))],active:[]}
    }
    if(k==='valid'&&hand)hand.type=x
    if(k==='effect'&&hand&&hand.people.includes(names[x]))hand.active.push(x)
    if(k==='score')score(x,y)
    if(k==='face'&&hand){
      const themed=window.DameiFaces?.actor(x)
      meet(themed?.name||names[x],themed?.art||x)
      if(!themed&&x==='S_Q'&&!run.result)run.queen=true
    }
    save()
  }
  host.setGlobalFn('DAMEI_BOOK',(...args)=>{try{return event(...args)}catch(e){console.error('Journal',e)}})
  let stopBell
  function close(){
    if(seatButton)hushSeat()
    panel.cleanup?.();panel.cleanup=null
    stopBell?.();stopBell=null
    serial++;v.date.stop();panel.onscroll=null;panel.hidden=true;panel.replaceChildren();dock.replaceChildren()
  }
  function hide(){if(document.hidden){close();flush()}}
  document.addEventListener('visibilitychange',hide)
  function dismiss(e){
    if(!panel.hidden&&panel.classList.contains('story')&&e.key!=='Escape')return
    if(ui.contains(e.target)&&e.key!=='Escape')return
    if(e.key==='Escape'&&!panel.hidden){e.stopImmediatePropagation();(panel.querySelector('.crew .exit')||panel.querySelector('button'))?.click();return}
    if(e.type==='keydown'&&ui.contains(e.target))return
    close();stable=now();flash.replaceChildren()
    if(shop&&shop.reroll){shop.reroll=false;save()}
    if(e.target===v.canvas&&!ui.hasAttribute('data-hand'))v.cast.close()
  }
  for(const t of ['pointerdown','keydown'])document.addEventListener(t,dismiss,true)
  function page(title,back=close){
    updateSeat(false)
    panel.cleanup?.();panel.cleanup=null
    panel.className='';panel.style.cssText=basePanel
    if(panel.hidden)claim()
    serial++;v.date.stop();panel.hidden=false;dock.replaceChildren()
    panel.style.top='4%';panel.style.bottom='auto'
    panel.style.width=innerWidth<600?'97%':stage==='blind'||stage==='shop'?'27%':'min(435px,44%)'
    panel.style.left=['blind','cash','shop','clear','loss'].includes(stage)?'1%':'auto'
    panel.style.right=panel.style.left==='1%'?'auto':'1%'
    const bar=node('div','','position:sticky;top:-12px;z-index:1;background:#11172f;padding:5px 0;border-bottom:1px solid #806050;color:#ffd065')
    btn(bar,back===close?'×':'‹ 返回',back);bar.append(' '+title)
    panel.replaceChildren(bar);panel.scrollTop=0
  }
  const text=(s,paper=false)=>panel.append(node('div',s,'white-space:pre-line;padding:8px;margin:6px 0;border-radius:6px;'+(paper?'color:#2a1e29;background:#ffe9b9;border-left:5px solid #cf2244':'color:#cbd3eb')))
  const first=k=>({intro:'hello',a:'dinner1',b:'letter1',mid:'place',final:'direct'})[k]
  function refresh(){
    if(!panel.hidden)return
    if((stage!=='collection'&&(!v.companion||v.talk.blocked))||dock.childNodes.length||document.hidden||v.dialog?.open||stage==='off')return
    if(!['collection','home','clear','loss'].includes(stage)&&(v.current||v.pending))return
    const position=stage==='shop'?'bottom:30%;right:1%;max-width:18%;text-align:right;font-size:clamp(10px,1.05vw,17px)':stage==='blind'?'top:30%;right:1%;width:17%;text-align:center;font-size:clamp(11px,1.15vw,19px)':'right:1%;top:4%;max-width:26%;text-align:right'
    if(dock.dataset.position!==position){
      dock.style.cssText='position:absolute;'+position
      dock.dataset.position=position
    }
    if(stage==='collection'){
      btn(dock,'卡牌',close);btn(dock,'人物',()=>people());btn(dock,'回忆',()=>album());return
    }
    if(stage==='home'){
      const who=activeHome(),p=db.people[who]
      if(!v.companion||v.mode==='quiet')return
      delete dock.dataset.position
      dock.style.cssText='position:absolute;right:4%;bottom:17%'
      const caption=crew.welcome(who)
      if(!collapsed&&!db.hide&&innerWidth>innerHeight){
        if(p?.best)caption.textContent='那手'+handLabel(p.best.type)+'，'+p.best.score.toLocaleString()+' 分。'
        else greet(who,caption)
      }
      collapsed=true
      return
    }
    if(!run||!v.companion||v.mode==='quiet'||(v.cast.active&&!['clear','loss'].includes(stage)))return
    const r=run,add=k=>btn(dock,titles[k],()=>open(r,k))
    if(stage==='clear'||stage==='loss'){
      delete dock.dataset.position
      dock.style.cssText='position:absolute;left:1%;bottom:7%;width:14%;text-align:center;font-size:clamp(11px,1.1vw,18px)'
      const win=r.result==='clear'
      if(!win&&!r.invited&&!r.drink&&!r.log.mid?.length&&!r.log.final?.length){
        if(r.partner)btn(dock,'本局搭档 · '+r.partner.who,()=>partner(r))
        if(innerWidth>=700)btn(dock,'回忆',()=>album())
        return
      }
      const entry=btn(dock,'',()=>open(r,r.result))
      entry.style.cssText+=';display:block;background:none;border:none;width:100%;margin:0;padding:0'
      entry.setAttribute('aria-label',win?'蕾塞 · 回程票':'蕾塞')
      if(innerWidth>=700)entry.append(win?sprite(3):sprite(5))
      const paper=node('span','✦ 回程票','display:inline-block;background:#ffe6b1;color:#531f22;font-weight:900;border-block:4px double #96373a;padding:5% 7%;transform:rotate(-5deg);box-shadow:0 3px 6px #0008;margin-bottom:6px')
      if(win)entry.append(paper);else entry.append('蕾塞')
      storyHint(entry)
      if(r.partner)btn(dock,'本局搭档 · '+r.partner.who,()=>partner(r))
      if(innerWidth>=700)btn(dock,'回忆',()=>album());return
    }
    let k
    if(stage==='blind'&&!r.result){
      if(ante===target&&deck==='Boss')k='final'
      else if(r.intro&&round===0&&deck==='Small'){
        if(!r.agreed&&!r.introDismissed)k='intro'
        else if(innerWidth>=600&&innerWidth>innerHeight){
          const guest=window.DameiSeat?.portrait(activeHome(),0)
          if(guest){guest.style.cssText+=';width:80%;opacity:.7;mask-image:linear-gradient(black 75%,transparent);margin:auto';dock.append(guest)}
        }
        if(r.introDismissed&&!r.agreed)btn(dock,'和蕾塞聊聊',()=>open(r,'intro'))
      }
    }
    if(stage==='shop'||stage==='cash'){
      if(stage==='cash'&&r.queen&&!r.result)r.c=true
      if(r.midOffer&&(!r.used.mid||r.midRound===round))k='mid'
      if(stage==='shop'&&shop&&!r.result){
        if(shop.cup){
          const cup=btn(dock,'☕ '+(r.drink?'杯子':'点单'),()=>open(r,'cup'))
          cup.style.cssText+=';background:none;color:#fff3ce;border:none;text-shadow:0 2px 3px #120708;padding:2px'
        }
        if(r.log.mid?.length&&r.seen['牧濑红莉栖']&&r.seen['时崎狂三']){r.d=true;add('d')}
        if(!k&&!shop.side&&r.sideRound!==round){
          if(r.mid&&held.includes('j_flash')&&held.includes('j_mail')&&!r.used.b)k='b'
          else if(shop.reroll&&held.includes('j_credit_card')&&held.includes('j_oops')&&!r.used.a)k='a'
        }
      }
      if(r.c)add('c')
    }
    if(r.read&&r.seen['玛奇玛']&&stage!=='blind')add('e')
    if(k){
      const id=first(k),row=lines[ids[id]]
      const b=btn(dock,'',()=>open(r,k),true)
      b.style.cssText+=';background:none;border:0;padding:0;margin:0;color:#ffd569;text-shadow:0 2px 3px #080c19'
      const thumb=stage==='blind'&&innerWidth>=640?sprite(k==='final'):face(row.speaker,38)
      if(stage==='blind'&&thumb&&innerWidth>=640)thumb.className='introThumb'
      if(thumb)b.append(thumb)
      b.append(row.speaker)
      if(k==='intro'&&!r.used[k]&&innerWidth>=640){
        const caption=node('div',row.text_zh,'color:#fff2d4;font-size:.94em');b.append(caption)
        r.used[k]=true
        log(r,k,id)
        play(id,caption,false,r)
        const n=serial
        setTimeout(()=>{if(serial===n&&b.isConnected){caption.remove();v.date.stop()}},3000)
      }else b.append(' · '+titles[k])
      if(k==='intro')b.className='inviteTrigger'
      if(stage==='blind')storyHint(b)
    }
    if(stage==='shop'&&shop?.side&&k!==shop.side&&held.includes(shop.side==='a'?'j_credit_card':'j_flash')&&held.includes(shop.side==='a'?'j_oops':'j_mail'))add(shop.side)
    if(r.result==='clear'&&!r.choice)btn(dock,'待回答 · 回程票',()=>open(r,'clear'))
    if(stage==='cash')btn(dock,'回忆',()=>album())
  }
  function log(r,k,id){
    const list=r.log[k]??=[]
    if(!list.includes(id))list.push(id)
    const line=lines[ids[id]]
    if(line&&r===run){
      meet(line.speaker,roles[line.speaker])
      if(line.speaker==='蕾塞')r.met=true
    }
    if(id==='108')r.read=true
    save()
  }
  async function play(code,caption,manual,r,replay=false){
    const id=ids[code],row=lines[id]
    const n=serial
    const ok=await v.date.show({id,scene:row.scene,speaker:row.speaker,caption,manual,replay,stage:ante,windowMs:3000,branch:r,idle:()=>n===serial})
    save();return ok
  }
  function row(code,r,readonly=false){
    const info=lines[ids[code]]
    if(!info){text(code,code.startsWith('票')||code.startsWith('目的地')||code.startsWith('《'));return}
    const box=node('div','','display:flex;gap:4px;align-items:center;margin:8px 0;padding:8px;border-radius:9px;background:#233151')
    const image=face(info.speaker)
    if(image)box.append(image)
    const body=node('div'),caption=node('div',info.text_zh)
    body.append(node('strong',info.speaker,'color:#ffcf63'),caption);box.append(body)
    btn(box,'▶',()=>{serial++;play(code,caption,true,r,true)})
    panel.append(box)
    return caption
  }
  function present(r,k,back){
    updateSeat(false)
    if(panel.hidden)claim()
    panel.cleanup?.();panel.cleanup=null
    serial++;v.date.stop();dock.replaceChildren();panel.replaceChildren()
    panel.hidden=false;panel.className='story '+k
    panel.style.cssText=''
    panel.scrollTop=0
    const cancel=()=>{
      close();stable=now()
      if(back!==close)back()
      else if(k==='invite'&&stage==='blind'&&r.intro&&r.used.intro){
        if(round===0&&deck==='Small'&&!r.agreed){r.introDismissed=true;save()}
        refresh()
      }
    }
    const exit=btn(panel,'跳过',cancel)
    exit.className='dismiss'
    return serial
  }
  async function finishStory(n,playback,caption){
    const spoken=await playback
    if(n!==serial)return
    const finish=()=>{
      if(n===serial&&!panel.hidden&&!panel.querySelector('.answer,.next'))panel.querySelector('.dismiss')?.click()
    }
    const audio=spoken&&v.current?.kind==='date'&&v.current.node
    if(audio)audio.addEventListener('ended',()=>setTimeout(finish,450),{once:true})
    else setTimeout(finish,Math.max(3200,caption.textContent.length*230))
  }
  function reunion(r,back=close){
    const n=present(r,'reunion',back)
    const art=node('img','','position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:48% center')
    art.alt='蕾塞推门，看见窗边抱着花的电次。'
    const label=node('div','','position:absolute;bottom:0;left:0;right:0;padding:17% 5% 8%;background:linear-gradient(transparent,#210f1894 52%,#1a0c19da)')
    const caption=node('div',lines[ids['135a']].text_zh)
    label.append(node('strong','蕾塞'),caption)
    panel.append(art,label)
    const speak=()=>{if(n===serial)finishStory(n,play('135a',caption,true,r,true),caption)}
    art.onload=speak
    art.onerror=()=>{art.remove();speak()}
    art.src=artURL('story/reunion.png')
  }
  function scenePanel(art,sheet,column,total){
    const frame=node('div','','position:absolute;inset:0;overflow:hidden;container-type:size')
    const square=node('div','','position:absolute;left:50%;top:50%;width:max(100cqw,100cqh);aspect-ratio:1;transform:translate(-50%,-50%) scale(1.005)')
    art.style.cssText='position:absolute;top:0;width:'+total*100+'%;max-width:none;height:100%;left:'+(-column*100)+'%'
    art.src=artURL('story/'+sheet+'.png')
    square.append(art);frame.append(square);panel.append(frame)
  }
  function missed(r,back,step=0){
    const n=present(r,'reunion missed',back)
    const code=['almost','question',r.mouseEnd,'startled'][step]
    const street=step>=1&&step<=3
    const alt=['蕾塞低下头','身后传来一个声音','玛奇玛','蕾塞怔住了','电次抱着花低下头，对面的座位空着。'][step]
    const art=node('img','','position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;')
    art.alt=alt
    art.onerror=()=>art.replaceWith(node('div',alt,'padding:16% 5%;color:white'))
    if(street){
      scenePanel(art,step===2?'confess':'dusk',step===2?1:step-1,step===2?2:3)
    }else if(step===0){
      const portrait=sprite(5).cloneNode(true)
      const frame=node('div','','position:absolute;inset:0;display:flex;justify-content:center;align-items:end;background:radial-gradient(ellipse at 48% 60%,#995769,#70364b 46%,#472337 95%);container-type:size')
      portrait.style.width='min(96cqw,78cqh)'
      frame.append(portrait);panel.append(frame)
    }else{
      art.src=artURL('story/empty.png')
      panel.append(art)
    }
    const label=node('div','','position:absolute;bottom:0;left:0;right:0;padding:12% 4% 4%;background:linear-gradient(transparent,#402037b8 62%,#53253999);font-size:clamp(14px,min(2.1vw,3vh),26px)')
    panel.append(label)
    const advance=(title,next)=>{
      const b=btn(label,title,()=>{
        if(n!==serial)return
        if(step===1&&!r.mouseEnd){
          log(r,'loss','question')
          r.mouseEnd=next
          log(r,'loss','你　'+title)
        }
        missed(r,back,step+1)
      })
      b.className=next?'answer':'next'
      if(next&&next===r.mouseFirst)b.title='上次的回答'
    }
    if(code){
      const line=lines[ids[code]]
      if(step!==1&&!r.mouseSeen)log(r,'loss',code)
      const caption=node('div',line.text_zh)
      label.append(node('strong',step===1?'？？？':line.speaker),caption)
      play(code,caption,true,r,true)
    }
    if(step===1&&!r.mouseEnd){
      const answers=[['乡下的老鼠','country'],['城里的老鼠','town']]
      if(r.mouseFirst==='town')answers.reverse()
      for(const pair of answers)advance(...pair)
    }else if(step<4)advance('继续 ›')
    else{
      label.append(node('strong','电次'),node('div','还是没来么？'))
      r.mouseSeen=true;save()
      finishStory(n,false,label)
      const ctx=v.audio.ctx
      if(v.enabled&&v.master&&v.level&&ctx?.state==='running'){
        const gain=ctx.createGain(),t=ctx.currentTime
        gain.connect(v.audio.masterGain)
        gain.gain.setValueAtTime(.025*v.level,t)
        gain.gain.exponentialRampToValueAtTime(.00001,t+.86)
        for(const hz of [1420,2110]){
          const osc=ctx.createOscillator()
          osc.frequency.value=hz;osc.connect(gain);osc.start(t);osc.stop(t+.87)
        }
        stopBell=()=>gain.disconnect()
      }
    }
  }
  const exchanges={a:['dinner1','dinner2','dinner3','dinner4'],b:['letter1','letter2','letter3','letter4'],c:['meet1','meet2','meet3','meet4'],d:['mirror1','mirror2','mirror3'],e:['end1','end2','end3']}
  function confession(r){
    return r.confession||[...(r.invited?[r.agreed?'asked':'offered','request']:['direct']),r.log.final?.includes('name')?'name':r.knowsCafe?'cafe':'name','108']
  }
  function open(r,k,back=close){
    if(k==='loss'&&r.missed)return missed(r,back)
    const list=r.log[k]??=[]
    const has=id=>list.includes(id)
    const clerk=!!face('雾岛董香')
    const witness=k==='intro'&&stage==='blind'&&run===r?seatRole(activeHome()):null
    const bridge=witness?.lines.join?[witness.lines.join,witness.lines.back,witness.lines.left].map(id=>id.split('_')[2]):[]
    const summary='蕾塞想用回程票，去咖啡店见电次。'
    const last=()=>list.slice().reverse().find(id=>ids[id])
    const slot=exchanges[k]?'aside':k==='final'?'confession':k==='clear'||k==='loss'?'result':stage==='shop'?'order':stage==='blind'?'invite':'aside'
    function show(queue,again=false){
      const n=present(r,slot,back)
      if(k==='loss')panel.classList.add('loss')
      const code=queue[0],info=lines[ids[code]]
      const step=bridge.indexOf(code)
      if(step>=0)seatOnce(witness.name,ids[code])
      else if(!again&&code)log(r,k,code)
      if(['regular','last','waiting','find','name','cafe','spoon'].includes(code))r.other=true
      if(['place','return','waiting','regular'].includes(code))r.knowsCafe=true
      const actor=info?.speaker||'蕾塞'
      let dialogue=panel
      if(bridge.length&&step>=0){
        const pair=node('div');pair.className='cafePair'
        for(const person of step===2?[witness.name]:['蕾塞',witness.name]){
          const side=node('div');side.className=person===actor?'lead':'listen'
          const art=window.DameiSeat.portrait(person,step===0&&person===actor?2:step===2?1:0)||castArt(person,'idle')
          if(art)side.append(art)
          pair.append(side)
        }
        panel.append(pair)
      }else if(exchanges[k]){
        panel.append(duo(k,actor))
      }else if(k==='final'){
        const art=sprite(4);art.className='confidePose'
        panel.append(art)
        dialogue=node('div');dialogue.className='dialogue';panel.append(dialogue)
      }else if(actor==='蕾塞'){
        const pose=k==='intro'?0:k==='cup'?1:k==='loss'?5:k==='mid'&&!['field','like','really','oh'].includes(code)?2:3
        const img=sprite(pose);img.className='bust';panel.append(img)
      }else{
        const img=face(actor,Math.min(innerHeight*.105,82))
        if(img)panel.append(img)
      }
      if(k==='clear'&&!r.read&&!r.choice)panel.append(node('small',summary))
      if(k==='clear'&&!r.choice&&!r.ticketSeen&&!r.read)panel.append(node('small','回程票可以自留，也可以送人。'))
      const caption=node('div',info?.text_zh||code||'')
      if(info||!code)dialogue.append(node('strong',actor))
      dialogue.append(caption)
      const controls=node('div','','display:flex;justify-content:center;flex-wrap:wrap;gap:.46em;margin-top:.55em')
      dialogue.append(controls)
      function action(label,fn,style='answer'){
        const b=btn(controls,label,()=>{if(n===serial)fn()});b.className=style;return b
      }
      function ask(label,next,apply,style){
        const reply='你　'+label
        if(!has(reply))action(label,()=>{
          log(r,k,reply);apply?.()
          if(r.choice==='give'&&k==='clear'){
            log(r,k,'135a');flush();reunion(r,back)
          }else show(next)
        },style)
      }
      const playback=info&&!again&&play(code,caption,true,r,true)
      if(bridge.length&&!again&&(code==='agree'||step>=0)){
        const next=bridge.slice(step+1).find(key=>!db.seatSeen?.[witness.name+'|'+ids[key]])
        const advance=()=>{
          if(n!==serial||r!==run||document.hidden||activeHome()!==witness.name)return
          if(next)show([next])
          else close()
        }
        action(next?'继续 ›':'收起',advance,'next')
        Promise.resolve(playback).then(spoken=>{
          if(n!==serial)return
          const timer=setTimeout(advance,Math.max(2100,spoken?info.seconds*1000+350:info.text_zh.length*190))
          panel.cleanup=()=>clearTimeout(timer)
        })
      }else if(queue.length>1){
        const advance=()=>{if(n===serial)show(queue.slice(1))}
        action('继续 ›',advance,'next')
      }else if(k==='intro'&&!r.agreed&&!has('wait')){
        ask('就一杯？',['one'])
        ask('好啊，说定了。',['agree'],()=>r.agreed=true)
        ask('等我赢了再说吧。',['wait'])
      }else if(k==='cup'){
        if(!r.drink){
          ask('甜一点',['sweet'],()=>{r.drink='sweet';r.slip=true})
          ask('不加糖',['black'],()=>r.drink='black')
          ask('我不怎么喝咖啡',clerk?['milk','more']:['milk'],()=>r.drink='milk')
        }else if(r.cupChanged&&r.invited)ask('不是赢了才请吗？',['debt'])
        else if(r.slip&&!r.cupChanged)ask('我跟谁？',['spoon'])
      }else if(k==='mid'){
        if(code==='field'&&!r.mouseFirst){
          for(const [title,value] of [['乡下的老鼠','country'],['城里的老鼠','town']]){
            action(title,()=>{r.mouseFirst=value;log(r,k,'你　'+title);close()})
          }
        }else if(r.slip&&!has('last'))ask('那个人后来还来吗？',r.other?['last']:['regular','last'])
        else if(!r.slip&&r.invited&&!has('waiting'))ask('怎么偏偏是那家？',['waiting'])
        else if(!r.slip&&!r.invited&&!has('find'))ask('回去上班？',['find'])
        else if(!has('like'))ask('喜欢的人？',['like'])
        else if(code==='like'){
          ask('有一点',['really']);ask('只是好奇',['oh']);ask('别岔开',['她点点头。'])
        }
        else if(!r.mouseFirst)action('换你问我吧。',()=>show(['field']),'next')
      }else if(k==='final'){
        if(!r.ticketSeen){
          const question=action('回程票是什么？',()=>{
            r.ticketSeen=true;save()
            question.replaceWith(node('small','赢家可以用回程票去赴一次错过的约，也可以把票送人。'))
          },'next')
        }
        ask('你一开始就想要这张票？',['truth'])
        ask('怎么现在说了？',['why'])
        if(r.cupChanged)ask('那两杯咖啡也是为了哄我？',['cups'])
        ask('我要是不给呢？',['refuse'])
        if(r.read&&r.seen['玛奇玛'])action('她来之前',()=>open(r,'e',()=>open(r,k,back)),'next')
      }else if(k==='clear'&&!r.choice){
        if(!r.read)action('补看决战前',()=>replay(r,confession(r),()=>open(r,k,back)),'next')
        ask('送她赴约',[],()=>r.choice='give','answer gift')
        const bill=r.drink?(clerk?['bill',r.drink==='milk'?'bothmilk':'both']:['treat']):r.agreed?['go']:[]
        ask('我想留下这张票',['keep',...bill],()=>r.choice='keep')
        ask('那天你去了吗？',['went'],null,'next')
      }else if(k==='loss'&&r.read)ask('你要走了吗？',['sit'])
      if(!controls.childElementCount)finishStory(n,playback,caption)
      const portrait=panel.querySelector('.bust')
      if(portrait&&panel.scrollHeight>panel.clientHeight+2)portrait.style.display='none'
      save();flush()
    }
    if(exchanges[k]){
      r.used[k]=true
      if(shop&&(k==='a'||k==='b')){shop.side=k;r.sideRound=round}
      return show(exchanges[k])
    }
    switch(k){
      case 'intro':
        r.invited=true
        return show([has('invite')?last():'invite'],has('invite'))
      case 'cup':
        if(shop?.paid&&r.drink&&r.drink!=='milk'&&!r.cupChanged){r.cupChanged=true;return show(['swap'])}
        return show([last()||'sugar'],!!last())
      case 'mid':
        r.used.mid=true;r.midRound=round
        return show([list.at(-1)||(r.slip?'regular':r.invited?'place':'return')],!!list.length)
      case 'final':{
        if(r.read)return show([last()||'108'],true)
        const route=r.confession??=confession(r)
        return show(route.filter(id=>!has(id)))
      }
      case 'clear':
        if(r.choice==='give')return has('135a')?reunion(r,back):replay(r,list,back)
        if(r.choice==='keep')return show([last()||'keep'],true)
        return show([has('went')?'went':'won'],has('won'))
      case 'loss':
        return show([has('sit')?'sit':r.read||r.other?'close':'again'])
    }
  }
  function partner(r){crew.award(r)}
  function handLabel(type){
    return ({'High Card':'高牌',Pair:'对子','Two Pair':'两对','Three of a Kind':'三条',Straight:'顺子',Flush:'同花','Full House':'葫芦','Four of a Kind':'四条','Straight Flush':'同花顺','Royal Flush':'皇家同花顺','Five of a Kind':'五条','Flush House':'同花葫芦','Flush Five':'同花五条'})[type]||type
  }
  function activeHome(){
    return db.people[db.home]&&window.DameiSeat?.roster.some(r=>r.name===db.home)?db.home:'蕾塞'
  }
  function greet(who,caption){
    const id=window.DameiSeat?.roster.find(r=>r.name===who)?.lines.greet
    const entry=lines[id]
    if(!entry||!v.companion||v.mode==='quiet'||document.hidden||!seatOnce(who,id))return
    caption.textContent=entry.text_zh
    const n=serial
    if(!run)v.date.begin({})
    v.date.show({id,scene:entry.scene,speaker:who,caption,manual:true,replay:true,idle:()=>n===serial&&caption.isConnected})
  }
  function people(){crew.select()}
  function directory(back,query='',starred=false,pos=0){
    page('相遇的人物',back)
    const search=node('input','','max-width:58%;padding:.5em;font:inherit;border-radius:6px')
    search.type='search';search.placeholder='搜索已相遇的人物';search.value=query
    panel.append(search)
    const stars=btn(panel,'只看星标',()=>{starred=!starred;draw()})
    const list=node('div');panel.append(list)
    function draw(){
      stars.textContent=starred?'★ 已星标':'☆ 只看星标'
      const term=search.value.trim().replace('雷塞','蕾塞')
      list.replaceChildren()
      for(const [who,p] of Object.entries(db.people)){
        if(!who.includes(term)||starred&&!(who==='蕾塞'?db.rezeStar??p.star:p.star))continue
        btn(list,who,()=>{
          const y=panel.scrollTop
          person(who,()=>directory(back,search.value,starred,y))
        })
      }
      if(!list.childNodes.length)list.append(node('p','没有匹配的人物'))
    }
    search.oninput=draw;draw();panel.scrollTop=pos
  }
  function person(who,back){
    const p=db.people[who]
    if(!p)return back()
    page(who,back)
    const restore=()=>person(who,back)
    const img=face(who,78);if(img)panel.append(img)
    const star=who==='蕾塞'?db.rezeStar??p.star:p.star
    btn(panel,star?'★ 已星标':'☆ 星标',()=>{
      if(who==='蕾塞')db.rezeStar=!star
      else p.star=!star
      save();flush();restore()
    })
    text('相遇 '+p.n+' 局 · 共同出牌 '+p.p+' 手')
    const h=p.best
    if(h)text((h.endless?'无尽 · ':'')+'代表手 · '+handLabel(h.type)+'  '+h.score.toLocaleString()+' 分\n目标 '+(h.target??'—').toLocaleString()+' 分\n'+(h.people||[who]).join('、'),true)
    btn(panel,'已见片段',()=>album(who,restore))
    if(window.DameiSeat?.roster.some(r=>r.name===who)){
      const selected=activeHome()===who
      btn(panel,selected?'当前看板娘':'设为看板娘',()=>crew.select(who,restore)).disabled=selected
    }
  }
  function album(who='',back=close,pos=0){
    page((who||'收藏')+' · 回忆',back)
    let count=0
    const restore=()=>{const y=panel.scrollTop;return ()=>album(who,back,y)}
    if(!who)btn(panel,'按人物查看',()=>directory(restore()))
    for(const r of db.runs){
      if(r.result==='clear'&&!r.choice&&(!who||who==='蕾塞')){
        btn(panel,'待回答 · 回程票 '+r.id.slice(-5),()=>open(r,'clear',restore()),true);count++
      }
      if(r.mouseSeen&&(!who||who==='蕾塞'||who==='玛奇玛')){
        btn(panel,'乡下的老鼠 · '+r.id.slice(-5),()=>missed(r,restore()));count++
      }
      const catchup=r.result==='clear'&&!r.read&&(!who||who==='蕾塞')
      if(catchup){btn(panel,'决战前 · '+r.id.slice(-5),()=>replay(r,confession(r),restore()));count++}
      for(const [k,list] of Object.entries(r.log)){
        if(k==='final'&&catchup||k==='loss'&&r.mouseSeen)continue
        if(k==='clear'&&r.choice==='give'&&list.includes('135a')&&(!who||who==='蕾塞')){
          btn(panel,'重逢 · '+r.id.slice(-5),()=>reunion(r,restore()));count++
        }
        if(!list.length||who&&!list.some(id=>lines[ids[id]]?.speaker===who))continue
        const gift=list.indexOf('你　送她赴约')
        const seen=k==='clear'&&gift>=0&&list.includes('135a')?list.slice(0,gift+1):list
        if(seen.length){btn(panel,titles[k]+' · '+r.id.slice(-5),()=>replay(r,seen,restore()));count++}
      }
    }
    for(const clip of db.clips)if(!who||who===clip.who){
      btn(panel,clip.who+' · '+clip.text.slice(0,13),()=>replay(run,[clip],restore()));count++
    }
    if(!count)text('还没有收录对话')
    panel.scrollTop=pos
  }
  function replay(r,list,back,i=0){
    page('回忆 · '+(i+1)+' / '+list.length,back)
    const item=list[i],old=typeof item==='object'
    let caption
    if(old){
      const img=face(item.who);if(img)panel.append(img)
      if(item.reply)text('你　'+item.reply)
      text(item.who+'　'+item.text,true)
    }else caption=row(item,r,true)
    if(i)btn(panel,'上一句',()=>replay(r,list,back,i-1))
    if(caption||old&&item.clip)btn(panel,'播放 / 暂停',async()=>{
      if(v.current?.kind==='date'){v.date.stop();return}
      v.unlock()
      if(!old)return play(item,caption,true,r,true)
      const n=++serial
      if(!v.enabled||!v.level||!v.master||v.current||v.pending)return
      try{
        const buffer=await v.decode(item.clip)
        if(!buffer||serial!==n||v.current||v.pending)return
        const ctx=v.audio.ctx,node=ctx.createBufferSource(),gain=ctx.createGain()
        node.buffer=buffer;node.connect(gain);gain.connect(v.audio.masterGain)
        v.current={id:item.clip,kind:'date',node,gain,trim:1}
        node.onended=()=>{if(v.current?.node===node)v.date.stop()}
        v.volume();node.start()
      }catch{}
    })
    if(i+1<list.length)btn(panel,'下一句',()=>replay(r,list,back,i+1))
    btn(panel,'关闭',close)
  }
  return {capture,quiet:()=>quiet,castArt,hideInteraction(){updateSeat(false);close();flash.replaceChildren()},reading:()=>!panel.hidden||!!dock.querySelector('.seatResult'),customHome:event=>event!=='home_tap'||!!db.home&&db.home!=='蕾塞'||db.hide,dispose(){
    window.removeEventListener("pagehide",flush);document.removeEventListener("visibilitychange",hide);close();clearInterval(interval);flush();ui.remove()
    for(const t of ['pointerdown','keydown'])document.removeEventListener(t,dismiss,true)
  }}
}
window.DateJournal={setup,patch}
})()

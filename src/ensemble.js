(function(root){
  const {lines,faces}=root.DameiCastIndex;
  const answers={
    c02:["多少？", "这次你掌舵。抵了。"],
    c03:["敲一下", "嗯，这个速度我跟得上。"],
    c04:["你也坐", "那……就到这回合结束。"],
    c05:["晚饭", "阿妮亚也在想这个！", "分数", "（她翻过画着花生的纸。）"],
    c06:["谁？", "空白。"],
    c08:["坐这里", "你要坐这边？这里背风。"],
    c09:["天都亮了", "（她拉下遮光帘。）现在呢？"],
    c10:["看看计划", "（她摊开计划书。）"],
    c11:["检修单", "钢铁牌 {value}"],
    c12:["谁最重要？", "不如问问，谁决定了他们坐在哪儿？"],
    c13:["窗边", "靠窗的位子留给你。", "靠门", "那就坐门口吧。"],
    c14:["我不看", "那只看标题好了。《偶数的下午》"],
    c15:["看回放", "计分顺序　{value}"],
    c16:["谁付了？", "{value}。我记得，清清楚楚。"],
    c17:["时间", "（她看了看钟。）", "出牌", "（她记下了这一手。）"],
    c18:["先来的那张", "已记录。按到达顺序辨认，御坂这样总结。"],
    c19:["喜欢", "那就算没有奖励也会选它吗？", "有效", "好诚实。"],
    c20:["看简介", "看资料的那个，正好站着。"],
    c21:["点亮空隙", "{value}。送到这里，误差为零。"],
    c22:["保修呢？", "你先告诉我上回合塞了多少东西。"],
    c23:["下一关的我", "（信已封好。）", "不寄", "（她把信还给你。）"],
    c24:["辛苦了", "……这句倒挺管用。"],
    c25:["看着你呢", "（她朝你眨了眨眼。）"],
    c26:["亮色", "看，我真搭好了。", "深色", "看，我真搭好了。"],
    c27:["收到", "通信正常。", "听不清", "4　·　10"],
    c28:["分我一半", "（她把大的一半推给你。）"],
    c29:["看看", "{value}。把空白也读进去，故事才完整。"],
    c30:["省下时间做什么？", "吃饭。你请？"],
    c31:["看看同款", "刚才跟您说话的是哪一个我呢？"],
    c32:["你学得真像", "这是我的习惯，还是她的？"],
    c33:["下一场呢？", "下一场的应援色，等开场再告诉你。"],
    c34:["看看盘子", "咦？我什么时候吃掉的？"],
    c35:["左边", "那我掩护右边。", "右边", "那我掩护左边。"],
    c36:["顺序", "（她记下了排列。）", "结果", "本手得分　{value}"],
    c37:["看目录", "{value}"],
    c38:["再来一次？", "你先让我享受一下被感谢的时间嘛！"],
    c39:["记住这两张", "（她把两张牌并排放好。）"],
    c40:["正好", "太好了。下次我还是会轻一点的。"],
    c41:["记得", "那就好。", "忘了", "还好，我记得。"],
    c42:["看见我了吗", "嗯。就是现在点我的那个。"],
    c43:["晴天", "☀ 晴天", "小火苗", "小火苗"],
    c44:["看等级", "对子等级　{value}。好，按你的速度来。"],
    c45:["三张", "● ● ●　○ ○", "两张", "○ ○ ○　● ●"],
    c46:["数完了？", "……这次就算你快。"],
    c47:["哪一刻？", "就是这里。接下来麻烦你了。"],
    c48:["你", "那我就放心了。", "位置", "真坦白。"],
    c49:["点一下", "✿ 本来想等你过关再画的。"],
    c50:["听你说", "那就看着我选。选哪边都行。"],
    c51:["我知道", "（她捂住了眼睛。）"],
    c52:["等揭晓", "（她举起了相框。）"],
    c53:["再看看", "暗牌　{value}。样本先留着。"],
    c54:["再想想", "（她又数了一遍。）"],
    c56:["一口", "（她张大嘴巴。）", "慢慢吃", "（她小口尝了尝。）"],
    d01:["看奇偶", "{value}"],
    d02:["谁付场租？", "（两人同时看向你。）"],
    d03:["收到", "（两人隔着气泡碰拳。）"],
    d05:["再看一次", "（两人同时停了一拍。）"],
    d06:["点灯", "（她朝你笑了。）"],
    d07:["记录星球", "{value}"],
    d08:["借个位置", "（两人往旁边让了让，中间放好一口锅。）"],
    d09:["保密", "（她折起小票。）"],
    d10:["记下来", "（笔记上多了两只碗。）"],
    d11:["从左数", "①　②　③　④　⑤"],
    d12:["看收据", "{value}　✓ 已到账"],
    c01:['翻开纸板','＋4！这题大家都满分，别告诉会长。'],
    c07:['翻过便签','谢…　谢…　谢谢！'],
    c55:['准备好了','（她摘下了耳机。）'],
    d04:['贴一颗星','★ 约尔·福杰']
  };
  function portrait(id){
    const art=root.DameiArt;
    if(!faces[id]){
      const source=art[id]||((id==='shop_touka'||id==='shop_reze')&&art.shopDuo);
      if(!source)return;
      const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
      if(id.startsWith('shop_')){canvas.width=310;canvas.height=405;ctx.drawImage(source,id==='shop_touka'?147:640,id==='shop_touka'?8:10,310,405,0,0,310,405)}
      else if(id==='yumeko'){canvas.width=135;canvas.height=180;ctx.drawImage(source,662,104,135,180,0,0,135,180)}
      else{canvas.width=source.width;canvas.height=source.height;ctx.drawImage(source,0,0)}
      canvas.style.cssText='width:auto;border-radius:7px;box-shadow:0 0 0 2px #ffcf67;transform:rotate(-3deg)';
      return canvas;
    }
    const [x,y]=faces[id],blind=id.startsWith('bl_'),joker=id.startsWith('j_');
    const i=blind?root.DameiBlind.ids.indexOf(id):0;
    const image=blind?art.blindCast:joker?art['cue'+Math.floor(y/8)]:art['Tarots.png'];
    if(!image||i<0)return;
    const canvas=document.createElement('canvas');
    const w=canvas.width=blind?230:joker?240:142,h=canvas.height=blind?345:joker?320:190;
    canvas.getContext('2d').drawImage(image,(blind?i%6:x)*w,(blind?Math.floor(i/6):y%8)*h,w,h,0,0,w,h);
    canvas.style.cssText='height:clamp(64px,14vh,128px);width:auto;border-radius:7px;box-shadow:0 0 0 2px #ffcf67;transform:rotate(-3deg)';
    return canvas;
  }
  const captions={
    "home_greet_01":"来啦来啦，等你好久了！",
    "home_greet_02":"今天怎么打？",
    "home_greet_03":"好，一起玩吧！",
    "home_night_01":"还没睡呀？我也是。",
    "home_night_02":"夜里真安静。",
    "home_night_03":"困了就休息吧。",
    "home_tap_01":"嗯？叫我吗？",
    "home_tap_02":"哎呀，好痒！",
    "home_tap_03":"怎么啦？要商量战术吗？",
    "home_idle_01":"慢慢想就好。",
    "home_idle_02":"我也歇一会儿。",
    "home_idle_03":"我在这里等你。",
    "repeat_high_01":"又要打高牌吗？",
    "repeat_high_02":"你喜欢这手牌呀？",
    "repeat_flush_01":"咦，又凑齐了？",
    "repeat_flush_02":"连续同花呢！",
    "close_win_01":"差一点就输了。",
    "close_win_02":"赶上了，太好了！",
    "last_chance_01":"最后一手，一起想想吧。",
    "last_chance_02":"别着急。",
    "boss_one_shot_01":"不会吧，一击就赢了？",
    "boss_one_shot_02":"这可是首领，已经结束了？",
    "win_streak_01":"三连胜啦！",
    "win_streak_02":"又赢了！太强了！",
    "win_streak_03":"今天状态真好。",
    "win_streak_04":"继续保持！",
    "glass_break_01":"啊，碎掉了。",
    "glass_break_02":"哇，刚才那声音！",
    "glass_break_03":"那孩子尽力了。",
    "glass_break_04":"玻璃碎了呢。",
    "lucky_mult_01":"来了，倍率提升！",
    "lucky_mult_02":"真幸运！",
    "lucky_mult_03":"倍率加上去啦！",
    "lucky_mult_04":"来得正好。",
    "lucky_cash_01":"哦，意外收入！",
    "lucky_cash_02":"好耶，有钱啦！",
    "lucky_cash_03":"钱包鼓起来了。",
    "lucky_cash_04":"拿来买什么呢？",
    "wheel_hit_01":"中了，快看！",
    "wheel_hit_02":"真的中了！",
    "wheel_hit_03":"闪闪发亮！",
    "wheel_hit_04":"还好转了这次。",
    "wheel_miss_01":"咦？没中呀。",
    "wheel_miss_02":"什么？这次不算吗？",
    "wheel_miss_03":"我还挺期待的。",
    "wheel_miss_04":"也会有这种时候啦。",
    "shop_repeat_01":"在找什么吗？",
    "shop_repeat_02":"真难选啊。",
    "shop_repeat_03":"又换了一批？",
    "shop_short_01":"哎呀，还差一点。",
    "shop_short_02":"现在钱不够呀。",
    "shop_short_03":"超预算了。",
    "shop_rare_01":"找到好东西了！",
    "shop_rare_02":"哦，是稀有牌！",
    "shop_rare_03":"这位要怎么用呢？",
    "shop_leave_01":"这次先算了吧。",
    "shop_leave_02":"把钱留着吧。",
    "shop_leave_03":"走，去下一站。",
    "react_surprise_01":"咦，刚才看到了吗？",
    "react_surprise_02":"这样也行？",
    "react_pride_01":"看，我说吧？",
    "react_pride_02":"瞧，成了！",
    "react_think_01":"选哪个？",
    "react_think_02":"好难选啊。",
    "react_tense_01":"拜托了，够分吧！",
    "react_tense_02":"能行吗？",
    "react_relief_01":"这下没问题了。",
    "react_relief_02":"松了口气。",
    "react_01":"咦，真的吗？",
    "react_02":"哇，好厉害！",
    "react_03":"嘿嘿，真有一手！",
    "react_04":"成功了！看见了吗？",
    "react_05":"怎么办呢？",
    "react_06":"选这个吗？",
    "react_07":"等一下！",
    "react_08":"拜托，冲啊！",
    "react_09":"太好了……",
    "react_10":"啊，得救了！",
    "aside_01":"又是一张？",
    "aside_02":"我相信这张牌。",
    "aside_03":"又是同花？",
    "aside_04":"嘿嘿，花色越来越齐了！",
    "aside_05":"好险啊……",
    "aside_06":"刚好够了！",
    "aside_07":"还有一次……你能行。",
    "aside_08":"没事，冷静点。",
    "aside_09":"一击就赢了？",
    "aside_10":"已经打倒了？",
    "hand_high_card_01":"高牌。",
    "hand_high_card_02":"就靠这一张吧。",
    "hand_pair_01":"嗯，一对。就这么打。",
    "hand_pair_02":"一对，从这里开始吧。",
    "hand_two_pair_01":"哦，两对！",
    "hand_two_pair_02":"两对，感觉不错！",
    "hand_three_kind_01":"三条，凑齐了！",
    "hand_three_kind_02":"哦，三张齐了！",
    "hand_straight_01":"顺子！连起来了！",
    "hand_straight_02":"好，顺子！",
    "hand_flush_01":"啊，同花！太好了！",
    "hand_flush_02":"同花！凑得真漂亮！",
    "hand_full_house_01":"葫芦！成了！",
    "hand_full_house_02":"哦，葫芦！不错！",
    "hand_four_kind_01":"四条！真厉害！",
    "hand_four_kind_02":"四张齐了！这可真强！",
    "hand_straight_flush_01":"同花顺！厉害！",
    "hand_straight_flush_02":"来了！同花顺！",
    "hand_royal_flush_01":"皇家同花顺！太棒了！",
    "hand_royal_flush_02":"竟然是皇家同花顺？太厉害了！",
    "hand_five_kind_01":"五条！五张齐了！",
    "hand_five_kind_02":"五条！成功啦！",
    "hand_flush_house_01":"同花葫芦！漂亮！",
    "hand_flush_house_02":"来了！同花葫芦！",
    "hand_flush_five_01":"同花五条！太棒了！",
    "hand_flush_five_02":"同花五条？厉害！",
    "run_start_01":"来，开始吧！",
    "run_start_02":"准备好了吗？要上了！",
    "boss_start_01":"胜负就在这里。",
    "boss_start_02":"好，稳住。",
    "score_good_01":"嗯，感觉不错！",
    "score_big_01":"好厉害！还能再涨吗？",
    "score_huge_01":"哇，完全不是一个量级！",
    "record_run_01":"太好了，刷新纪录！",
    "record_personal_01":"个人最佳！恭喜！",
    "comeback_01":"最后一手拿下了！",
    "comeback_clear_01":"最后一手过关！恭喜！",
    "comeback_boss_01":"大逆转！击败首领！",
    "round_win_01":"过关啦！",
    "round_win_02":"漂亮！状态不错。",
    "boss_win_01":"击败首领！太好了！",
    "boss_win_02":"呼，挺过去了！",
    "run_win_01":"全部通关！恭喜！",
    "run_win_02":"成功啦！坚持到最后，辛苦了！",
    "run_loss_01":"好可惜，再挑战一次吧。",
    "run_loss_02":"下次一定可以。",
    "shop_open_01":"找找下一步怎么打吧。",
    "shop_open_02":"选点什么呢？",
    "buy_success_01":"这个看起来不错！",
    "buy_success_02":"嗯，买得好！",
    "sell_success_01":"为下一次做准备吧。",
    "reroll_success_01":"换一批看看！",
    "reroll_success_02":"来张好牌吧！",
    "pack_open_01":"会开出什么呢？",
    "discard_success_01":"赌下一手吧。",
    "discard_success_02":"试试换手牌吧。",
    "planet_used_01":"太好了，升级啦！",
    "planet_used_02":"嗯，又变强了。",
    "tarot_used_01":"借我力量吧！",
    "tarot_used_02":"哦，变得不错！",
    "spectral_used_01":"神奇的力量呢。",
    "spectral_used_02":"好好利用这股力量吧。",
    "legendary_created_01":"传说牌出现了！",
    "black_hole_used_01":"强化所有牌型！"
  };
  function exchange(kind){
    if(kind.startsWith('home_'))return ['c01','一起玩吧','好呀！'];
    if(/^(shop|buy|sell|reroll)/.test(kind))return ['c24','再看看','慢慢挑。'];
    if(/^(planet|black_hole)/.test(kind))return ['c37','记下了','已记录。'];
    if(/^(tarot|spectral|wheel)/.test(kind))return ['c40','谢谢','不用客气。'];
    if(/^(boss|comeback|run_win|round_win)/.test(kind))return ['c35','击掌','啪！'];
    if(kind==='run_loss')return ['c04','再接再厉','我会陪着你。'];
    if(kind==='hand')return ['c03','接得好','下一拍交给你！'];
    if(/^(score|record|lucky|win_streak)/.test(kind))return ['c05','庆祝一下','耶！'];
    return ['c08','收到','一起加油。'];
  }
  function dialogue(who,text){
    for(const part of text.split('\n')){
      const entry=root.DameiDialogue[who+'|'+part];
      if(entry)return entry[0];
    }
  }
  function setup(voice){
    const seen=new Set();
    let panel,timer,brief=false,response,token=0;
    let betweenLines=false;
    function close(){
      if(betweenLines){betweenLines=false;voice.audio.duck(false)}
      token++;brief=false;clearTimeout(timer);panel?.remove();panel=null;
      if(voice.current?.kind==='cast')voice.cancel();
    }
    function show(id,value,note,job){
      if(voice.journal?.reading()||!voice.companion||(!job&&voice.talk?.quiet))return;
      if(brief)close();
      const revisit=!!note;
      const key=id.slice(0,3);
      let turns=lines[id],answer=answers[key];
      if(job?.role){
        turns=[[job.role,job.name,job.text||captions[id],null]];answer=job.answers.flat();
      }else if(job){
        const [role,...options]=exchange(job.kind);
        const [card,name]=lines[role][0];
        turns=[[card,name,captions[id],null]];answer=options;
      }
      if(!turns||!answer||(!job&&!revisit&&seen.has(key))||panel||(voice.paused&&!job?.manual)||voice.dialog?.open||document.hidden||(!job&&voice.mode==='quiet'))return;
      if(!job&&[voice.current,voice.pending].some(v=>v&&(v.priority>=5||v.result)))return;
      const images=turns.map(t=>{
        const art=voice.journal?.castArt(t[1]);
        if(art)art.className='castPortrait';
        return art||portrait(t[0]);
      });
      if(!job&&images.some(x=>!x))return;
      brief=!!job;
      if((!job&&(revisit||turns.length===1))||job?.story)voice.cancel(0,true);
      if(!job)seen.add(key);
      const seq=++token;
      panel=document.createElement('aside');
      panel.className='castLine';panel.setAttribute('aria-live','polite');
      panel.style.cssText='position:absolute;z-index:12;top:33%;left:56%;transform:translateX(-50%);display:flex;align-items:center;gap:12px;width:min(440px,68%);pointer-events:none;color:#fff4d7;font:bold clamp(13px,2vh,19px)/1.35 sans-serif';
      if(job){
        panel.style.width='min(350px,66%)';
        panel.style.top=/^(shop|buy|sell|reroll|home)/.test(job.kind)?'5%':'33%';
        if(images[0])images[0].style.height='clamp(56px,11vh,96px)';
      }
      if(innerHeight>innerWidth*1.3){
        panel.style.cssText+=';left:50%;top:9%;width:92%;gap:8px';
      }else if(id==='M1'||id==='M3'||id==='Y4'||id==='M5'||id==='K2'){
        panel.style.cssText+=';left:1%;transform:none;width:22%;top:25%;flex-direction:column;gap:6px';
      }else if(innerHeight<520){
        panel.style.cssText+=';top:26%;gap:6px;font-size:13px;width:62%';
      }
      const bubble=document.createElement('div'),name=document.createElement('strong'),text=document.createElement('div');
      bubble.style.cssText='flex:1;background:#0d1028f5;border:2px solid #fff1d4;border-radius:4px;padding:7px 12px;box-shadow:0 5px #080919';
      name.style.cssText='display:inline-block;background:#cc163f;padding:2px 18px 2px 9px;clip-path:polygon(0 0,100% 0,calc(100% - 10px) 100%,0 100%)';
      text.style.cssText='margin:6px 0';
      function button(label,fn){
        const b=document.createElement('button');b.textContent=label;
        b.style.cssText='pointer-events:auto;cursor:pointer;background:#ffda74;color:#181527;border:0;border-radius:2px;font:inherit;padding:3px 10px';
        for(const type of ['pointerdown','mousedown','touchstart','touchend','pointerup','mouseup','keydown'])b.addEventListener(type,e=>e.stopPropagation());
        b.onclick=e=>{e.stopPropagation();fn()};return b;
      }
      const dismiss=button('×',close);dismiss.style.cssText+=';float:right;margin-left:6px;background:none;color:#fff2d4';dismiss.setAttribute('aria-label','收起对话');
      bubble.append(dismiss,name,text);
      voice.canvas.parentElement.append(panel);
      let utterance=0;
      function turn(n){
        const [,who,zh,clip]=turns[n];
        const compact=job?.shop&&job.role==='shop_touka';
        if(images[n]&&(innerWidth<500||innerHeight<520))images[n].style.height='60px';
        const second=turns.findIndex(t=>t[1]!==turns[0][1]);
        if(!revisit&&second>0&&turns.every(t=>t[1]===turns[0][1]||t[1]===turns[second][1])&&voice.canvas.parentElement.querySelector('#journal[data-hand]')){
          if(!panel.hasAttribute('data-pair')){
            panel.setAttribute('data-pair','');
            panel.replaceChildren(images[second],images[0],bubble);
          }
          for(const i of [0,second]){
            images[i].classList.toggle('speaking',turns[i][1]===who);
            images[i].classList.toggle('listening',turns[i][1]!==who);
          }
        }else panel.replaceChildren(...(!compact&&images[n]?[images[n]]:[]),bubble);
        name.textContent=who;text.textContent=zh;
        if(!revisit)voice.journal?.capture(who,zh,turns[n][0],clip||job?.id||dialogue(who,zh));
        if(revisit){
          text.textContent=note;
          speak(dialogue(who,id==='c17'?note.slice(note.indexOf('。')+1):note),()=>linger(3300));
          return;
        }
        const done=()=>{
          if(seq!==token)return;
          if(n+1<turns.length){timer=setTimeout(()=>turn(n+1),180);return}
          if(id==='c17'&&!job&&!revisit&&!bubble.dataset.asked){
            const ask=button('你发现了？',()=>{
              clearTimeout(timer);bubble.dataset.asked='1';ask.remove();
              const reply='它到底是什么时候变少的？我很好奇！';
              text.textContent=reply;
              voice.journal?.capture(who,reply,turns[n][0],dialogue(who,reply),'你发现了？');
              speak(dialogue(who,reply),done);
            });
            bubble.append(ask);timer=setTimeout(close,8500);return;
          }
          for(let i=0;i<answer.length;i+=2){
            const reply=button(answer[i],()=>{
              if(seq!==token)return;
              if(!job)response=key+(i===0?'a':'b');
              clearTimeout(timer);bubble.replaceChildren(dismiss,name,text);
              const raw=answer[i+1];
              const result=typeof raw==='function'?raw():raw;
              text.textContent=result.replace('{value}',value||'');
              voice.journal?.capture(who,text.textContent,turns[n][0],dialogue(who,result),answer[i]);
              speak(dialogue(who,result),()=>linger(2600));
            });
            reply.style.marginRight='6px';bubble.append(reply);
          }
          timer=setTimeout(close,job?Math.max(2000,job.ends-performance.now()+400):8500);
        };
        if(job?.story){
          done();
          clearTimeout(timer);
          speak(dialogue(who,zh),()=>linger(Math.max(2000,job.ends-performance.now()+400)));
        }else speak(clip,done,n+1<turns.length);
      }
      function linger(ms){timer=setTimeout(close,ms)}
      async function speak(clip,done,more=false){
        if(seq!==token)return;
        const part=++utterance;
        if(!clip){done();return}
        if(voice.current||voice.pending)voice.cancel(0,true);
        const ctx=voice.audio.ctx;
        if(ctx?.state==='running'&&voice.enabled&&voice.master&&voice.level){
          try{
            const buffer=await voice.decode(clip);
            if(seq!==token||part!==utterance)return;
            if(buffer&&!document.hidden&&ctx.state==='running'&&voice.enabled&&voice.master&&voice.level){
              const node=ctx.createBufferSource(),gain=ctx.createGain();
              node.buffer=buffer;node.connect(gain);gain.connect(voice.audio.masterGain);
              voice.current={kind:'cast',node,gain,trim:1,id:clip};
              node.onended=()=>{if(seq===token){voice.current=null;betweenLines=more;if(!betweenLines)voice.audio.duck(false);done()}};
              voice.volume();node.start();betweenLines=false;
              root.dispatchEvent(new CustomEvent('damei-voice',{detail:clip}));voice.audio.duck(true);return;
            }
          }catch(e){console.warn('Cast audio',clip,e.message)}
        }
        if(part!==utterance)return;
        if(seq===token&&betweenLines){betweenLines=false;voice.audio.duck(false)}
        if(seq===token){if(more)timer=setTimeout(done,Math.max(2200,text.textContent.length*140));else done()}
      }
      if(!job&&!revisit&&turns.length>1){
        const invite=button(turns[0][1]+' · '+turns[1][1]+'  ›',()=>{
          if(seq!==token)return;
          clearTimeout(timer);voice.cancel(0,true);
          turn(0);
        });
        invite.style.cssText+=';background:#10162be8;border:1px solid #ffdd94;color:#ffe7ae;font-size:.85em';
        panel.style.justifyContent='center';
        panel.append(invite);
        linger(3000);
      }else turn(0);
      return true;
    }
    return {show,close,portrait,announce(job){
      if(voice.talk?.blocked||!voice.companion)return;
      voice.talk?.decorate(job);
      const speaker=root.DameiSpeakers[job.id];
      if(speaker){
        [job.role,job.name]=speaker;
        if(!job.answers?.length){
          const [,label,reply]=exchange(job.kind);
          job.answers=[[label,reply]];
        }
      }
      if(captions[job.id])show(job.id,null,null,job);
    },clearBrief(){if(brief)close()},read(){const r=response;response=null;return r},get active(){return !!panel&&!brief},reset(){close();response=null;seen.clear()}};
  }
  root.DameiCast={setup};
})(window);

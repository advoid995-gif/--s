(function(root){
  const roles={M:'makima',R:'reze',K:'kurumi',Y:'yumeko',T:'shop_touka'};
  const names={M:'玛奇玛',R:'蕾塞',K:'福贺久留美',Y:'蛇喰梦子',T:'雾岛董香'};
  function setup(v){
    let run={},round={},shop=null,home,waiting,entry,reminder,epoch=0,last=-Infinity,roundNo=0;
    const now=()=>performance.now();
    function clear(){
      epoch++;clearTimeout(waiting);clearTimeout(reminder);reminder=null;entry?.remove();entry=null;
      v.cast?.clearBrief();
    }
    function reset(start,resume){
      clear();run={seen:new Set(),count:0,types:new Set(),promise:start&&!resume?home:null};
      home=null;round={};shop=null;roundNo=0;last=-Infinity;
    }
    reset();
    function ready(){return !v.journal?.reading()&&v.companion&&!document.hidden&&!v.dialog?.open&&!v.cast.active&&!round.tutorial}
    function allowed(){
      return !round.quiet&&!shop?.quiet&&v.mode!=='quiet'&&now()-last>=45000&&
        (v.mode==='lively'?run.asked!==roundNo:run.count<2&&(run.asked==null||roundNo-run.asked>=3));
    }
    function line(id,text,answers=[],manual=false,follow=false){
      if(!ready()||(!manual&&(v.paused||round.quiet||shop?.quiet||v.mode==='quiet'))||
         (!follow&&!manual&&(run.seen.has(id)||!allowed()||v.current||v.pending)))return false;
      const role=id[0],stamp=epoch;
      const job={kind:'story',story:true,role:roles[role],name:names[role],text,manual,
        answers:answers.map(([label,reply,fn])=>[label,()=>{if(stamp!==epoch)return '';fn?.();return reply}]),
        shop:!!shop,ends:now()+(answers.length?7600:3000)};
      if(!v.cast.show(id,null,null,job))return false;
      if(!manual&&!follow){run.count++;last=now();run.asked=roundNo}
      run.seen.add(id);return true;
    }
    function later(id,text){
      clearTimeout(waiting);
      const stamp=epoch,until=now()+6500;
      function tryLine(){
        if(stamp!==epoch||document.hidden||now()>until||!v.companion)return;
        if(v.current||v.pending||v.cast.active){waiting=setTimeout(tryLine,160);return}
        line(id,text,[],false,true);
      }
      waiting=setTimeout(tryLine,260);
    }
    function chip(label,fn,menu=false){
      if(!ready()||entry&&!menu)return;
      const b=document.createElement('button');if(!menu)entry=b;
      b.textContent=label;b.style.cssText='position:absolute;right:2%;top:39%;z-index:11;padding:6px 10px;border:1px solid #ffe8b5;border-radius:3px;background:#10142b;color:#ffdc79;cursor:pointer';
      if(innerHeight>innerWidth*1.3)b.style.top='22%';
      for(const e of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','keydown'])b.addEventListener(e,x=>x.stopPropagation());
      b.onclick=e=>{e.stopPropagation();b.remove();entry=null;fn()};
      if(label==='蛇喰梦子'){
        b.setAttribute('aria-label',label);
        b.textContent='梦子 · 挑战 ›';
      }
      if(menu){
        b.style.position='static';b.style.maxWidth='100%';
        b.onclick=e=>{e.stopPropagation();fn(b)};
        menu.append(b);return
      }
      b.className='talkEntry';v.canvas.parentElement.append(b);
    }
    function resume(){if(shop){shop.quiet=false;shop.idle=now()}}
    function counter(){
      if(!shop||!v.enabled)return;
      if(shop.quiet){resume();entry?.remove();entry=null;return}
      line('T3','要我陪你聊两句，还是让你自己挑？',[
        ['陪我一会儿','嗯。我就在这儿。'],['安静一点','行。',()=>{shop.quiet=true;chip('恢复闲聊',resume)}]],true);
    }
    function tap(x,y){
      if(!ready())return;
      if(shop){shop.idle=now();if(x>1150&&y>130&&y<490)counter()}
    }
    function challenge(){
      chip('蛇喰梦子',()=>line('Y2','这一回合，您想试试一次都不弃牌吗？',[
        ['接受','那么，来赌个痛快吧。',()=>round.bet=true],['不了','好呀。那我看您怎么打。']],true));
    }
    function cue(kind,key,ctx){
      if(kind==='tutorial'){round.tutorial=true;clear()}
      if(kind==='tutorial_end')round.tutorial=false;
      if(kind==='pause'&&run.won&&!shop&&reminder){v.cast.clearBrief();return}
      if(['scene','pause','hand_submit','pack_selected','pack_close','home_exit','discard_success'].includes(kind))clear();
      if(kind==='pause')round.pause=document.hidden?0:now();
      if(kind==='resume'){
        v.cast.clearBrief();
        if(run.won)clear();
        if(round.details){
          round.details=null;
          if(round.play&&v.companion&&v.mode!=='quiet'&&!run.won){
            event('openDetails');
            return;
          }
        }
      }
      if(kind==='resume'&&round.pause&&now()-round.pause>=90000&&!run.seen.has('R3')&&round.play){
        line('R3','回来啦。刚才我们说到哪儿了？',[
          ...(run.final?[['提醒我','上一手是'+run.final.name+'。\n接下来嘛，听你的。']]:[]),['我记得','那我就不揭晓啦。']],true)
      }
      if(kind==='home_tap'&&!home&&v.mode!=='quiet'){
        chip('定个暗号',()=>line('R5','等你打出顺子，我说「下雨了」。你接什么？',[
          ['借你一把伞','那就说定了。',()=>home='umbrella'],['一起跑吧','好呀！',()=>home='rain']],true));
      }
      if(kind==='hand_submit')round.challenge=false;
      if(kind==='discard_success'&&round.bet){round.bet=false;later('Y2','原来，这手牌值得您改主意。');return true}
      if(kind==='hand'&&key==='straight'&&['rain','umbrella'].includes(run.promise)){
        later('R5',run.promise==='rain'?'下雨了。数到三就跑哦。':'下雨了。你的伞呢？');run.promise=null
      }
      if(kind==='last_chance')round.left=Math.max(0,ctx[5]-ctx[6]);
      if(kind==='wheel_hit'||kind==='wheel_miss')round.wheel=false;
      if(kind==='run_loss')run.promise=null;
    }
    function preferred(kind,key,ctx){
      if(!v.companion||v.mode==='quiet')return;
      if(kind==='home_greet'&&!home)return 'home_greet_02';
      if(kind==='hand'&&key==='flush'&&run.promise==='flush'){run.promise=null;return 'hand_flush_01'}
      if(kind==='round_win'&&run.promise==='safe'&&ctx[5]>0&&ctx[15]>=ctx[5]&&ctx[15]<=ctx[5]*1.05){run.promise=null;return 'aside_05'}
      return {shop_repeat:'shop_repeat_03',wheel_hit:'wheel_hit_01',wheel_miss:'wheel_miss_03',last_chance:'last_chance_01'}[kind];
    }
    function decorate(job){
      const k=job.kind;
      let r=/^(boss_start|last_chance)/.test(k)?'M':/^(shop_repeat|lucky_cash|buy_success|sell_success|reroll_success)/.test(k)?'K':
        /^(wheel_|boss_win|glass_break)/.test(k)?'Y':k==='shop_open'?'T':/^(home_|hand|run_loss|react_think|round_win)/.test(k)?'R':null;
      if(!r)return;
      job.role=roles[r];job.name=names[r];job.answers=[];job.shop=!!shop;
      if(job.id==='home_greet_02'&&!home&&v.mode!=='quiet'){
        job.answers=[['想凑同花',()=>{home='flush';return '那我帮你记着，等第一手同花。'}],['先稳一手',()=>{home='safe';return '好，咱们慢慢来。'}]];
        job.ends=now()+7600;
      }
      if(k==='last_chance'&&round.left!=null)job.answers=[['还差多少？',()=> '还差这些分。\n'+round.left+' 分']];
      if(k==='boss_start'&&round.rule)job.answers=[['再看规则',()=>{round.read=true;return '再看一遍规则。\n'+round.rule}],['知道了',()=> '好。']];
      if(k==='shop_repeat'&&shop)shop.reply=true;
      if(job.id==='lucky_cash_04'&&round.cash>0&&!run.booked){
        const amount=round.cash;
        job.answers=[['记一笔',()=>{run.booked=true;run.credit=amount;return '记下了。\n$'+amount}]];
      }
    }
    function event(k,a,b,c,d,priority){
      if(k==='reset'){reset(a,b);return}
      if(k==='round'){
        const tag=round.tag;clear();round={play:true,challenge:a,rule:b};shop=null;roundNo++;
        if(tag)later('Y3','那就亲手把奖金拿回来吧。');return
      }
      if(k==='dealt'&&!round.tutorial&&!run.promise&&!round.bet&&!run.seen.has('Y2')&&v.mode!=='quiet'){
        round.challenge=true;
        challenge();
      }
      if(k==='guide'){round.tutorial=a;if(a)clear();return}
      if(!v.companion||round.tutorial)return;
      if(k==='details'&&a>0&&b>0&&!run.seen.has('M1')){
        round.details=[a,b];return
      }
      if(k==='openDetails'){
        line('M1','这一回合，你最舍不得用掉哪一个？',[
          ['出牌次数','那我替你数最后剩下几次。',()=>round.keep='hands'],
          ['弃牌次数','好。那就看你愿意等多久。',()=>round.keep='discards']],true)
      }
      if(k==='order')return round.order=line('M2','你把它放到了前面。');
      if(k==='orderBack'&&round.order){round.order=false;later('M2','想过以后，还是选了原来的顺序。')}
      if(k==='orderHit'&&round.order){round.order=false;later('M2','刚才先开口的，果然是它。')}
      if(k==='bench')return line('R1','那张牌，怎么每次都差一点被你选上？');
      if(k==='first'||k==='hold'||k==='return')later('R1',{first:'哎，首发！',hold:'好吧，再给它一次机会。',return:'看吧。它等到你了。'}[k]);
      if(k==='again')line('R4','我们刚才是不是来过这里？',[['没有呀','嗯，第一次。绝对是第一次。'],['让我再想想','好，我转过去。',()=>round.quiet=true]]);
      if(k==='score'){
        const item={name:a,score:b};run.final=item;run.types.add(a);
        if(!run.best||b>run.best.score)run.best=item;
        const pairs=(c||'').split('|').filter(Boolean);
        if(round.pair&&pairs.some(p=>p.split(' ')[0]===round.pair)){round.pair=null;later('R2','你的那一对又来了。')}
        else if(d&&pairs.length===2&&!run.promise&&!round.bet&&!run.twice){
          run.twice=true;round.pairs=pairs;
        }
      }
      if(k==='result'){
        round.play=a==='continue';
        if(a==='loss'){clear();round.bet=false;round.keep=null;return}
        if(a==='continue'){
          if(priority){round.pairs=null;return}
          if(b===1&&c>=2)line('M4','还差一分。',[['1 分','是的。一分也得由你来拿。']]);
          else if(round.pairs&&!run.seen.has('R2')){
            const pairs=round.pairs;round.pairs=null;
            line('R2','两对，正好能分。你挑哪一对？',pairs.map(p=>[p,'那另一对归我啦。',()=>round.pair=p.split(' ')[0]]))
          }
          return
        }
        clear();
        if(a==='clear'){
          run.won=true;
          if(run.types.size>1)reminder=setTimeout(function recall(){
            if(shop||!run.best||document.hidden)return;
            if(v.current||v.pending){reminder=setTimeout(recall,250);return}
            const describe=t=>t.name+' · '+t.score+' 分\n';
            chip('这一局',()=>line('M5','如果只能留下一手，你会留下哪一手？',run.best===run.final?
              [['就是这一手','嗯。结束得很漂亮。']]:[['最高分',describe(run.best)+'你喜欢有证据的答案。'],['最后一手',describe(run.final)+'我也记得。']],true))
          },6000);
        }else if(round.keep){
          const n=round.keep==='hands'?c:d;later('M1',n?'还剩 '+n+' 次\n你留住了。':'一次也没浪费。')
        }else if(round.bet)later('Y2','到最后，您真的一次都没碰。');
        round.bet=false;round.keep=null;
      }
      if(k==='rulesRead')round.read=true;
      if(k==='cashOut'){round.review=null;clear();return}
      if(k==='review'||k==='receipt'){
        if(!ready()||round.tutorial)return;
        const actions=round.review??=new Map();
        if(k==='review'&&a&&c)round.rule=c;
        if(k==='review'&&a&&round.rule)actions.set('盲注规则',btn=>{
          if(btn.dataset.open){
            btn.textContent='盲注规则';delete btn.dataset.open;
            if(round.late){round.late=false;line('M3','嗯。至少下次你认得它了。',[],true,true)}
          }else{
            btn.dataset.open='1';btn.textContent=round.rule+'　收起';
            if(!round.read&&!run.seen.has('M3'))round.late=line('M3','现在才来读？',[],true);
            round.read=true;
          }
        });
        if(k==='review'&&b>0)actions.set('碎牌记录',btn=>{
          btn.textContent='本手计分玻璃牌自碎 '+b+' 张';
          if(!run.seen.has('Y4'))line('Y4','赢了。可您刚刚一直看着那张碎掉的牌呢。',[
            ['可惜了','那就记住它替您赢下的这一手。'],['值得','回答得真快。']],true)
        });
        if(k==='receipt'&&a>0&&b>0)actions.set('结算明细',()=>line('K2','这两笔，你更喜欢哪笔？',[
        ['利息 $'+a,'这笔最乖。刚才我可是盯着它一动没动。'],['余手 $'+b,'原来早点下班也有钱拿！']],true));
        if(actions.size){
          entry?.remove();
          entry=document.createElement('div');
          entry.style.cssText='position:absolute;right:1%;top:30%;width:21%;display:grid;gap:7px;z-index:11';
          if(innerHeight>innerWidth*1.3)entry.style.cssText+=';top:3%;width:48%';
          v.canvas.parentElement.append(entry);
          for(const [label,fn] of actions)chip(label,fn,entry);
        }
      }
      if(k==='exact')return line('Y5','多一分，就看不到这两个一模一样的数字了。',[[String(a),'是算好的，还是……算了，先别告诉我。']]);
      if(k==='cash')round.cash=a;
      if(k==='shop'){
        clear();round.tutorial=false;round.play=false;
        shop={idle:now(),credit:run.credit,old:run.last};run.credit=null;run.visits=(run.visits||0)+1;
        if(run.won&&!run.seen.has('T5'))return line('T5','我还以为今天可以早点打烊。',[['再坐一会儿','坐吧。刚好还剩一杯。']]);
      }
      if(k==='skipLeave')return !!(shop?.price||shop?.reply);
      if(k==='leave'&&shop){
        clear();
        run.last=shop.last;
        if(shop.reply&&!shop.bought)line('K','把钱留到下一家，也好。',[],false,true);
        shop=null;
      }
      if(k==='reroll'&&shop){
        shop.idle=now();shop.last=null;
        if(shop.reply){shop.reply=false;later('K','我都快忘了第一排长什么样了。')}
      }
      if(k==='buy'&&shop){
        if(run.won&&run.seen.has('T5')&&!shop.bought)v.cast.clearBrief();
        const first=!shop.bought;shop.bought=true;shop.idle=now();
        if(shop.reply){shop.reply=false;if(c)later('K','原来你一直在等它啊。');return}
        if(first&&shop.credit){
          const delta=shop.credit-b;later('K5',delta===0?'一分不差！这行我能直接划掉了。':delta>0?'只算这一笔，还有剩。\n余额 $'+delta:'超出的部分，我另起一行。\n超出 $'+(-delta));shop.credit=null
        }else if(a>0&&a===b)shop.zero=line('K3','……怎么按都一样啊。');
        else if(first&&d)line('K1','这笔花完，利息一块都没少……你刚才算过了？',[['算过','等一下，我把你这行抄进笔记。'],['碰巧','嘘。对账的时候就说算过了。']])
      }
      if(k==='sold'&&shop?.zero&&a>0){shop.zero=false;later('K3','好，数字又长出来了。')}
      if(k==='shelf'&&shop&&shop.old==='Booster'&&run.visits===2&&!shop.last)shop.seat=line('T1','你上次站了半天的地方，在这边。');
      if(k==='view'&&shop){
        shop.last=a;shop.idle=now();if(shop.seat&&a==='Booster')later('T1','慢慢看。又没人催你。');shop.seat=false
      }
      if(k==='price'&&shop&&!shop.bought)shop.price=line('K4','我差点把那张牌的价钱，记到收入里去了。',[['为什么？','忍住没买，就觉得自己赚了。可惜账本不同意。']]);
      if(k==='full'&&shop)shop.full=line('T4','先看看放哪儿。',[['哪里满了？','这里已经满了。\n'+a+' '+b+'/'+c]],true);
      if(k==='space'&&shop?.full){shop.full=false;later('T4','现在放得下了。')}
      if(k==='idle'&&shop){
        if(a||document.hidden)shop.idle=now();
        if(!shop.quiet&&now()-shop.idle>=45000&&!run.seen.has('T2'))chip('☕',()=>line('T2','水。免费的，别翻钱包了。',[],true))
      }
      if(k==='wheel'&&v.mode==='lively')round.wheel=line('Y','你也想知道，它会停在哪儿吗？');
      if(k==='cancel'&&round.wheel){round.wheel=false;later('Y','好，悬念留着。')}
      if(k==='guess')return line('Y1','在它翻过来之前，您愿意猜一个颜色吗？',[
        ['红','一起等吧。',()=>round.guess='red'],['黑','一起等吧。',()=>round.guess='black'],['不猜','那就一起等吧。']],true);
      if(k==='reveal'&&round.guess){if(a)later('Y1',round.guess===a?'猜中了。您刚才就有把握吗？':'啊，原来是另一边。刚才那一秒真好。');round.guess=null}
      if(k==='tag'&&!run.seen.has('Y3'))round.tag=line('Y3',a>=2?'您刚才看了两遍的，是标签，还是那笔奖金？':'标签和奖金，哪边更吸引您？',[],true);
      if(k==='skip'&&round.tag){round.tag=false;later('Y3','您选了还没发生的事。')}
    }
    return {reset,event,cue,preferred,decorate,tap,clear,hidden(){round.pause=null;if(shop)shop.idle=now();clear()},get quiet(){return !!shop?.quiet||!!round.quiet},get blocked(){return round.tutorial},get shop(){return shop}};
  }
  root.TableTalk={setup};
})(window);

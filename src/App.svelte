<script>
import { onMount } from 'svelte'
import { asset } from './assets.mjs'
import './fengari.min.js'
import './lua_bridge.js'
import './core.js'
import './gfx_gl.js'
import './gfx_text.js'
import './gfx_2d.js'
import './audio.js'
import './v4blind.js'
import './v4game.js'
import './v4shop.js'
import './v4guide.js'
import './voiceIndex.js'
import './castIndex.js'
import './tableTalk.js'
import './ensemble.js'
import './castEvents.js'
import './companionUI.js'
import './journal.js'
import './voice.js'
import './voiceEvents.js'
import './dusk.js'
import './jqkData.js'
import './jqk.js'
import './main.js'
import './ui.js'
window.__atbBootstrap = function () {
  var ATB = window.ATB;
  var stage = document.getElementById('view');
  var canvas = document.getElementById('game');
  var loading = document.getElementById('loading');
  ATB.ui.banner();
  var rt = new ATB.Runtime(canvas, stage);
  const paths = { home: 'skin/v41/terrace-27.webp', title: 'skin/v41/title.png', shop: 'skin/ink1/shop.webp' };
  rt.scene = window.ATBDusk.scenes(rt.gfx, name => asset(paths[name]));
  window.ATB_RT = rt;
  rt.onError = function (e) { ATB.ui.errorOverlay(e); };
  function restart() {
    rt.stop();
    rt.audio.srcStopAll();
    try { rt.boot(); rt.start(); } catch (e) { rt.fail(e); }
  }
  Promise.all([rt.init(), window.DameiFaces.ready]).then(function () {
    rt.boot();
    ATB.ui.buildChrome(rt, restart);
    ATB.ui.orientationHint();
    rt.start();
    loading.classList.add('done');
    setTimeout(function () { loading.remove(); }, 600);
    canvas.focus();
  }).catch(function (e) { rt.fail(e); loading.remove(); });
};

onMount(() => {
  let stopped = false
  const loading = document.getElementById('loading')
  const cover = asset('skin/v41/terrace-27.webp')
  loading.style.setProperty('--cover', 'url("' + cover + '")')
  const names = ['LUA','DATA','IMAGES','SHADERS','FONT_M6X11','CJK_FONTS']
  async function start() {
    const data = {}, images = {}
    let count = 0, pictures = 0, total = 0
    const report = () => {
      if (!stopped) loading.textContent = '整理牌桌  ' + count + ' / 6' + (total ? '　加载插画  ' + pictures + ' / ' + total : '')
    }
    report()
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 30000)
    try {
      const files = Promise.all(names.map(async name => {
        const key = 'ATB_' + name
        const response = await fetch(asset(key + '.json'), {signal: controller.signal})
        if (!response.ok) throw Error(key + ' ' + response.status)
        data[key] = await response.json()
        count++
        report()
      }))
      const art = window.ATBDusk.atlasSkin(images, path => path === 'skin/v41/terrace-27.webp' ? cover : asset(path),
        (n, size) => { pictures = n; total = size; report() })
      const [result, artwork] = await Promise.allSettled([files, art])
      if (stopped) return
      if (result.status === 'rejected') throw result.reason
      if (artwork.status === 'rejected') throw artwork.reason
      Object.assign(data.ATB_IMAGES, images)
      Object.assign(window, data)
      loading.textContent = '正在布置牌桌…'
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      if (stopped) return
      window.ATBDusk.palette(window.ATB_LUA.files)
      window.__atbBootstrap()
    } catch (e) {
      if (stopped) return
      loading.textContent = controller.signal.aborted ? '加载超时　' : '资源加载失败 · ' + e.message + '　'
      const retry = document.createElement('button')
      retry.textContent = '重新加载'
      retry.onclick = start
      loading.appendChild(retry)
    } finally { clearTimeout(timer); controller.abort() }
  }
  start()
  return () => { stopped = true; window.ATB_RT?.stop(); window.ATB_RT?.voice?.dispose() }
})
</script>

<div id="stage"><div id="view"><canvas id="game" tabindex="0"></canvas></div></div>
<div id="loading">正在整理牌桌…</div>

<style>
:global {

  html, body { margin: 0; height: 100%; background: #000; overflow: hidden; overscroll-behavior: none; }
  body { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; font-family: system-ui, sans-serif; }
  #stage { position: fixed; inset: 0; height: 100dvh; box-sizing: border-box; touch-action: none;
           padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); background: #000; }
  #view { position: relative; width: 100%; height: 100%; }
  #game { display: block; touch-action: none; outline: none; }
  #loading { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; color: #fff4d8; font-weight: 900; font-size: 18px; letter-spacing: .08em; background: linear-gradient(180deg, #10173336, #101733df), var(--cover, none) center / cover, #101733; text-shadow: 0 2px 5px #090f21; z-index: 5; transition: opacity .4s; }
  #loading::after { content: ''; position: absolute; bottom: 0; inset-inline: 0; height: 6px; background: repeating-linear-gradient(115deg,#da1a3c 0 25px,#ffcf6a 25px 27px); }
  #loading.done { opacity: 0; pointer-events: none; }
  .atb-bar { position: fixed; top: max(6px, env(safe-area-inset-top)); right: max(6px, env(safe-area-inset-right)); display: flex; gap: 4px; align-items: center; z-index: 10; opacity: .28; transition: opacity .2s; }
  .atb-bar:hover, .atb-bar:focus-within, .atb-bar.open { opacity: 1; }
  .atb-tools { display: none; gap: 4px; align-items: center; }
  .atb-bar.open .atb-tools { display: flex; }
  .atb-btn { min-width: 44px; min-height: 44px; border: 1px solid #fff3; border-radius: 8px; background: #111827cc; color: #e2e8f0; font-size: 18px; cursor: pointer; }
  .atb-btn:hover { background: #1f2937; }
  .atb-badge { color: #38bdf8; font-size: 12px; text-decoration: none; padding: 0 8px; min-height: 44px; display: inline-flex; align-items: center; background: #111827cc; border-radius: 8px; border: 1px solid #fff3; }
  .voicebox { padding:0; width:min(390px,90vw); max-height:92dvh; background:#121e37; color:#fff2d4; border:2px solid #fff2d4; box-shadow:6px 6px 0 #080c1a; font:700 16px system-ui; }
  .voicebox::backdrop { background:#050915aa; }
  .voicebox form { padding:18px; }
  .voicebox header,.voicebox label,.voicebox .samples { display:flex; align-items:center; justify-content:space-between; gap:6px; }
  .voicebox header { padding:5px 10px; background:#cc173d; font-size:22px; font-style:italic; }
  .voicebox label { margin-top:14px; }
  .voicebox input { accent-color:#f4c247; }
  .voicebox input[type=checkbox] { width:22px; height:22px; }
  .voicebox button,.voicebox select { cursor:pointer; padding:7px 12px; border:1px solid #ffe9b8; background:#243855; font:inherit; color:#fff2d4; }
  .voicebox button:hover,.voicebox button:focus-visible { background:#ffcf53; color:#0b1428; }
  .voicebox p,.voicebox small { font-size:13px; color:#c0ccde; }
  .voicebox output { color:#ffce5d; min-width:3em; }
  .atb-toast { position: fixed; left: 50%; bottom: 8%; transform: translate(-50%, 20px); background: #111827ee; color: #f8fafc; padding: 10px 16px; border-radius: 10px; opacity: 0; transition: all .35s; z-index: 30; font-size: 14px; max-width: 86vw; text-align: center; }
  .atb-toast.show { opacity: 1; transform: translate(-50%, 0); }
  .atb-modal { position: fixed; inset: 0; background: #0009; display: flex; align-items: center; justify-content: center; z-index: 40; }
  .atb-card { background: #0f172a; color: #e2e8f0; border: 1px solid #38bdf855; border-radius: 14px; padding: 20px 22px; max-width: min(92vw, 460px); box-shadow: 0 10px 40px #000a; }
  .atb-card pre { white-space: pre-wrap; font-size: 12px; max-height: 40vh; overflow: auto; background: #020617; padding: 8px; border-radius: 6px; }
  .atb-card a { color: #38bdf8; }
  .atb-card button { margin-top: 6px; padding: 10px 18px; min-height: 44px; border-radius: 8px; border: 0; background: #38bdf8; color: #082f49; font-weight: 700; cursor: pointer; }
  .atb-title { font-size: 18px; font-weight: 700; margin-bottom: 8px; }
  .atb-rotate { position: fixed; left: 50%; top: 10px; transform: translateX(-50%); background: #111827ee; color: #fde68a; padding: 8px 14px; border-radius: 10px; z-index: 20; font-size: 13px; display: none; }
  @media (max-width: 600px) { .atb-badge { display: none; } }

}
</style>

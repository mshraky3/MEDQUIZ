/**
 * The lesson player as one HTML page, run in a WebView (an iframe in the web
 * preview). A page, not a native video view, so it needs no new native module:
 * subtitles, double-tap to skip 10 seconds, speed, chapters on the timeline and
 * full screen behave as on the website, and it can reach phones as a JS update.
 */
export type PlayerCue = { start: number; end: number; text: string };
export type PlayerPrefs = { rate: number; captions: boolean; size: 'small' | 'medium' | 'large'; place: 'video' | 'below' };
export const DEFAULT_PREFS: PlayerPrefs = { rate: 1, captions: true, size: 'medium', place: 'below' };

export type PlayerLabels = Record<
  | 'play' | 'pause' | 'captions' | 'settings' | 'speed' | 'captionSize' | 'captionPlace' | 'small' | 'medium' | 'large'
  | 'onVideo' | 'underVideo' | 'fullscreen' | 'exitFullscreen' | 'startOver' | 'replay' | 'answer' | 'next' | 'error'
  | 'again' | 'timeline',
  string
> & {
  /** "10 seconds", "20 seconds"... as the website words them. */
  seconds: string[];
};

export type PlayerConfig = {
  src: string;
  poster: string;
  cues: PlayerCue[];
  chapters: { at: number; label: string }[];
  resumeAt: number;
  hasQuiz: boolean;
  hasNext: boolean;
  prefs: PlayerPrefs;
  rtl: boolean;
  labels: PlayerLabels;
};

export type PlayerMessage =
  | { type: 'progress'; t: number; d: number }
  | { type: 'prefs'; prefs: PlayerPrefs }
  | { type: 'full'; on: boolean }
  | { type: 'quiz' }
  | { type: 'next' }
  /** It would not play: answer with `reload(link)` or `fail()`. `asked`: the student pressed Try again. */
  | { type: 'error'; asked: boolean };

/** The height of the line under the picture, when subtitles sit there. */
export const CAPTION_STRIP = 62;

export const embed = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

const CSS = `
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;user-select:none}
html,body{height:100%;background:#000;color:#fff;font-family:system-ui,Roboto,sans-serif;overflow:hidden}
#box{display:flex;flex-direction:column;width:100%;height:100%;background:#000;direction:ltr}
#stage{position:relative;flex:1;min-height:0;overflow:hidden}
video{width:100%;height:100%;object-fit:contain;background:#000}
#touch{position:absolute;inset:0}
.cap{text-align:center;line-height:1.35;font-weight:600}
.cap span{background:rgba(0,0,0,.78);border-radius:6px;padding:2px 8px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
#over{position:absolute;left:8px;right:8px;bottom:60px;pointer-events:none}
#under{flex:none;height:${CAPTION_STRIP}px;display:flex;align-items:center;justify-content:center;padding:4px 8px;overflow:hidden}
.small{font-size:13px}.medium{font-size:15px}.large{font-size:18px}
button{font:inherit;color:#fff;background:none;border:0;cursor:pointer}
#big,#mid{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;border-radius:50%}
#big{width:72px;height:72px;background:#2563eb;border:3px solid #fff}
#mid{width:60px;height:60px;background:rgba(0,0,0,.55)}
#bar{position:absolute;left:0;right:0;bottom:0;padding:14px 8px 4px;background:linear-gradient(transparent,rgba(0,0,0,.82))}
#rail{position:relative;display:flex;gap:2px;height:4px;margin:0 4px}
#rail span{position:relative;height:100%;background:rgba(255,255,255,.3);overflow:hidden}
#rail i{position:absolute;left:0;top:0;bottom:0;background:#3b82f6}
#seek{position:absolute;left:4px;right:4px;top:4px;width:calc(100% - 8px);height:24px;opacity:0}
#knob{position:absolute;top:10px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#3b82f6;pointer-events:none}
#row{display:flex;align-items:center;gap:2px;margin-top:4px}
#row button{min-width:44px;height:40px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700}
#time{font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}
#chapter{flex:1;min-width:0;font-size:12px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 8px}
#cc[aria-pressed=true]{color:#ffe14a}
#menu{position:absolute;right:8px;bottom:56px;max-width:calc(100% - 16px);max-height:calc(100% - 64px);overflow:auto;background:rgba(15,23,42,.97);border-radius:12px;padding:8px;font-size:13px}
#menu p{margin:4px 4px 2px;opacity:.75}
#menu div{display:flex;flex-wrap:wrap;gap:4px}
#menu button{padding:7px 10px;border-radius:8px;background:rgba(255,255,255,.1)}
#menu button[aria-checked=true]{background:#2563eb}
#end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:rgba(0,0,0,.72);text-align:center;padding:12px}
#end button{min-height:40px;padding:0 16px;border-radius:10px;background:rgba(255,255,255,.16);font-weight:700}
#end button.main{background:#2563eb}
#restart{position:absolute;left:8px;top:8px;background:rgba(0,0,0,.65);border-radius:999px;padding:8px 14px;font-size:13px}
.skip{position:absolute;top:0;bottom:0;width:40%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(255,255,255,.14);font-size:13px;font-weight:700;pointer-events:none}
.back{left:0;border-radius:0 50% 50% 0}.forward{right:0;border-radius:50% 0 0 50%}
#spin{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px;border:4px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:r 1s linear infinite;pointer-events:none}
@keyframes r{to{transform:rotate(360deg)}}
[hidden]{display:none!important}
`;

const SCRIPT = `
var C = window.CONFIG, L = C.labels, P = C.prefs, SKIP = 10, GAP = 300;
var $ = function (id) { return document.getElementById(id); };
var v = $('v'), box = $('box');
var started = false, ended = false, idle = false, broken = false, lastTap = null, run = null, savedAt = 0, timers = {};
// While a new link is on its way: where to go on from, and whether to play.
// The browser pauses a video that fails, before it says so: wants is what the student last chose.
var asking = false, keepAt = null, goOn = false, wants = false;
function post(m) {
  if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(m));
  else if (window.parent !== window) window.parent.postMessage({ sqbPlayer: m }, '*');
}
function later(k, fn, ms) { clearTimeout(timers[k]); timers[k] = setTimeout(fn, ms); }
function clock(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
var ICON = {
  play: '<path d="M7.5 4.6v14.8L19.5 12z"/>',
  pause: '<rect x="5.6" y="4.4" width="4.6" height="15.2" rx="1.5"/><rect x="13.8" y="4.4" width="4.6" height="15.2" rx="1.5"/>',
  full: '<path fill="none" stroke="currentColor" stroke-width="2" d="M4.5 9V4.5H9M15 4.5h4.5V9M19.5 15v4.5H15M9 19.5H4.5V15"/>',
  shrink: '<path fill="none" stroke="currentColor" stroke-width="2" d="M9 4.5V9H4.5M19.5 9H15V4.5M15 19.5V15h4.5M4.5 15H9v4.5"/>'
};
function icon(n, s) { return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="currentColor">' + ICON[n] + '</svg>'; }

var chapters = C.chapters || [];
function pieces() {
  var d = v.duration || 0, starts = [0];
  chapters.forEach(function (c) { if (c.at > 0 && c.at < d && starts.indexOf(c.at) < 0) starts.push(c.at); });
  return starts.map(function (from, i) { return { from: from, to: starts[i + 1] || d || 1 }; });
}
function drawRail() {
  var t = v.currentTime || 0;
  var list = pieces(), rail = $('rail');
  if (rail.children.length !== list.length) rail.innerHTML = list.map(function () { return '<span><i></i></span>'; }).join('');
  list.forEach(function (p, i) {
    var el = rail.children[i];
    el.style.flexGrow = p.to - p.from;
    el.firstChild.style.width = Math.max(0, Math.min(1, (t - p.from) / (p.to - p.from))) * 100 + '%';
  });
  $('knob').style.left = 'calc(' + (v.duration ? (t / v.duration) * 100 : 0) + '% )';
}
function cueText() {
  if (!P.captions || !started) return '';
  var t = v.currentTime, found = null;
  for (var i = 0; i < C.cues.length && C.cues[i].start <= t + 0.05; i++) found = C.cues[i];
  return found && t <= found.end + 0.4 ? found.text : '';
}
function chapterAt(t) { var f = ''; chapters.forEach(function (c) { if (t >= c.at) f = c.label; }); return f; }
function render() {
  var playing = !v.paused && !v.ended;
  var shown = !playing || !idle || !$('menu').hidden;
  var cap = cueText();
  ['over', 'under'].forEach(function (id) {
    var el = $(id);
    el.className = 'cap ' + P.size;
    el.firstChild.textContent = cap;
    el.firstChild.hidden = !cap;
  });
  $('over').hidden = P.place !== 'video';
  $('over').style.bottom = shown && started ? '60px' : '10px';
  $('under').hidden = !(P.captions && P.place === 'below') || full();
  if (full() && P.place === 'below') { $('over').hidden = false; }
  $('big').hidden = started || broken || asking;
  $('mid').hidden = !started || ended || broken || asking || !shown;
  $('mid').innerHTML = icon(playing ? 'pause' : 'play', 30);
  $('bar').hidden = !started || !shown || asking || broken;
  $('play').innerHTML = icon(playing ? 'pause' : 'play', 20);
  $('play').setAttribute('aria-label', playing ? L.pause : L.play);
  $('time').textContent = clock(v.currentTime) + ' / ' + clock(v.duration);
  $('chapter').textContent = chapterAt(v.currentTime);
  $('seek').max = Math.floor(v.duration || 0);
  $('seek').value = Math.floor(v.currentTime || 0);
  $('cc').setAttribute('aria-pressed', P.captions ? 'true' : 'false');
  $('gear').textContent = P.rate + '\\u00d7';
  $('fs').innerHTML = icon(full() ? 'shrink' : 'full', 20);
  $('fs').setAttribute('aria-label', full() ? L.exitFullscreen : L.fullscreen);
  $('end').hidden = !(ended || broken);
  if (!$('bar').hidden) drawRail();
}
function wake() { idle = false; later('idle', function () { idle = true; render(); }, 2600); render(); }
function report(force) {
  if (!v.duration) return;
  if (!force && Math.abs(v.currentTime - savedAt) < 5) return;
  savedAt = v.currentTime;
  post({ type: 'progress', t: v.currentTime, d: v.duration });
}
function toggle() { if (asking) { goOn = !goOn; return; } if (v.paused || v.ended) v.play().catch(function () {}); else { wants = false; v.pause(); } wake(); }
function seek(to) {
  if (asking || broken) { keepAt = Math.max(0, to); return; }
  v.currentTime = Math.max(0, Math.min(to, v.duration || to));
  ended = false;
  $('restart').hidden = true;
  render();
}
function skip(side) {
  if (asking || broken) return;
  seek(v.currentTime + side * SKIP);
  var now = Date.now();
  var goesOn = run && run.side === side && now - run.at < 800;
  run = { side: side, at: now, seconds: (goesOn ? run.seconds : 0) + SKIP };
  var el = $('skip');
  el.className = 'skip ' + (side < 0 ? 'back' : 'forward');
  el.hidden = false;
  el.textContent = (side < 0 ? '\\u00ab ' : '\\u00bb ') + (L.seconds[run.seconds / SKIP - 1] || run.seconds);
  later('skip', function () { el.hidden = true; }, 800);
}
function full() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
function fullscreen() {
  if (full()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
  var request = box.requestFullscreen || box.webkitRequestFullscreen;
  if (!request) return;
  Promise.resolve(request.call(box)).then(function () {
    if (screen.orientation && screen.orientation.lock) return screen.orientation.lock('landscape');
  }).catch(function () {});
}
['fullscreenchange', 'webkitfullscreenchange'].forEach(function (n) {
  document.addEventListener(n, function () { post({ type: 'full', on: full() }); wake(); });
});

$('touch').addEventListener('click', function (e) {
  if (!$('menu').hidden) { $('menu').hidden = true; return render(); }
  if (!started) return toggle();
  var r = e.currentTarget.getBoundingClientRect();
  var share = r.width ? (e.clientX - r.left) / r.width : 0.5;
  var side = share < 0.4 ? -1 : share > 0.6 ? 1 : 0;
  var now = Date.now();
  lastTap = { side: side, at: now, count: lastTap && lastTap.side === side && now - lastTap.at < GAP ? lastTap.count + 1 : 1 };
  clearTimeout(timers.tap);
  if (lastTap.count > 1) { if (side) skip(side); return; }
  var shown = !idle;
  later('tap', function () { if (shown && !v.paused) { idle = true; render(); } else wake(); }, GAP);
});
$('big').onclick = toggle;
$('mid').onclick = toggle;
$('play').onclick = toggle;
$('fs').onclick = fullscreen;
$('cc').onclick = function () { P.captions = !P.captions; save(); };
$('gear').onclick = function () { $('menu').hidden = !$('menu').hidden; wake(); };
$('seek').addEventListener('input', function (e) { seek(Number(e.target.value)); wake(); });
$('restart').onclick = function () { seek(0); };

function save() { v.playbackRate = P.rate; post({ type: 'prefs', prefs: P }); menu(); render(); }
function option(key, value, label) {
  var b = document.createElement('button');
  b.textContent = label;
  b.setAttribute('role', 'menuitemradio');
  b.setAttribute('aria-checked', P[key] === value ? 'true' : 'false');
  b.onclick = function () { P[key] = value; save(); };
  return b;
}
function group(title, key, options) {
  var p = document.createElement('p'), d = document.createElement('div');
  p.textContent = title;
  options.forEach(function (o) { d.appendChild(option(key, o[0], o[1])); });
  $('menu').appendChild(p);
  $('menu').appendChild(d);
}
function menu() {
  $('menu').innerHTML = '';
  group(L.speed, 'rate', [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(function (s) { return [s, s + '\\u00d7']; }));
  group(L.captionSize, 'size', [['small', L.small], ['medium', L.medium], ['large', L.large]]);
  group(L.captionPlace, 'place', [['video', L.onVideo], ['below', L.underVideo]]);
}

// The link may have died (they last two hours): the app fetches a new one.
function askLink(byHand) {
  if (v.currentTime > 0) keepAt = v.currentTime;
  broken = false; asking = true;
  $('spin').hidden = false;
  render();
  post({ type: 'error', asked: byHand });
}
function endButtons() {
  var end = $('end');
  end.innerHTML = '';
  function add(label, fn, main) {
    var b = document.createElement('button');
    b.textContent = label;
    if (main) b.className = 'main';
    b.onclick = fn;
    end.appendChild(b);
  }
  if (broken) {
    var s = document.createElement('p');
    s.textContent = L.error;
    end.appendChild(s);
    add(L.again, function () { goOn = true; askLink(true); }, true);
    return;
  }
  if (C.hasQuiz) add(L.answer, function () { if (full()) fullscreen(); post({ type: 'quiz' }); }, true);
  if (C.hasNext) add(L.next, function () {
    var go = function () { post({ type: 'next' }); };
    if (full()) Promise.resolve((document.exitFullscreen || document.webkitExitFullscreen).call(document)).then(go, go); else go();
  });
  add(L.replay, function () { seek(0); v.play().catch(function () {}); });
}

v.addEventListener('loadedmetadata', function () {
  v.playbackRate = P.rate;
  if (keepAt !== null) { v.currentTime = Math.min(keepAt, v.duration); keepAt = null; }
  else if (C.resumeAt > 5 && C.resumeAt < v.duration - 5) { v.currentTime = C.resumeAt; $('restart').hidden = false; }
  $('spin').hidden = true; // a paused video may never say it can play
  if (goOn) { goOn = false; v.play().catch(function () {}); }
  render();
});
v.addEventListener('timeupdate', function () { render(); report(false); });
v.addEventListener('seeked', function () { render(); report(true); });
v.addEventListener('play', function () { started = wants = true; ended = false; wake(); later('restart', function () { $('restart').hidden = true; }, 6000); });
v.addEventListener('pause', function () { render(); report(true); });
v.addEventListener('ended', function () { ended = true; wants = false; endButtons(); render(); report(true); });
v.addEventListener('waiting', function () { $('spin').hidden = false; });
['playing', 'canplay'].forEach(function (n) { v.addEventListener(n, function () { $('spin').hidden = true; }); });
v.addEventListener('error', function () {
  if (asking) return;
  goOn = goOn || wants;
  askLink(false);
});

window.sqb = {
  jump: function (at) {
    seek(at);
    if (asking) goOn = true;
    else if (broken) { goOn = true; askLink(true); }
    else v.play().catch(function () {});
  },
  pause: function () { goOn = wants = false; v.pause(); },
  reload: function (src) { asking = false; v.src = src; v.load(); render(); },
  fail: function () { asking = false; broken = true; $('spin').hidden = true; endButtons(); render(); },
  exitFull: function () { if (full()) fullscreen(); }
};
$('big').innerHTML = icon('play', 32);
$('big').setAttribute('aria-label', L.play);
$('cc').setAttribute('aria-label', L.captions);
$('gear').setAttribute('aria-label', L.settings);
$('seek').setAttribute('aria-label', L.timeline);
$('restart').textContent = L.startOver;
menu();
render();
`;

export function playerHtml(config: PlayerConfig): string {
  const poster = config.poster ? ` poster="${config.poster.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"` : '';
  const src = config.src.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<style>${CSS}</style></head>
<body><div id="box">
<div id="stage">
<video id="v" playsinline preload="metadata"${poster} src="${src}"></video>
<div id="touch"></div>
<div id="over" class="cap"><span></span></div>
<div id="skip" class="skip" hidden></div>
<div id="spin" hidden></div>
<button id="big"></button>
<button id="mid" hidden></button>
<button id="restart" hidden></button>
<div id="bar" hidden>
<div style="position:relative"><div id="rail"></div><em id="knob"></em><input id="seek" type="range" min="0" step="1" value="0"></div>
<div id="row">
<button id="play"></button><span id="time"></span><span id="chapter"${config.rtl ? ' dir="auto"' : ''}></span>
<button id="cc">CC</button><button id="gear"></button><button id="fs"></button>
</div></div>
<div id="menu" hidden${config.rtl ? ' dir="rtl"' : ''}></div>
<div id="end" hidden${config.rtl ? ' dir="rtl"' : ''}></div>
</div>
<div id="under" class="cap" hidden><span></span></div>
</div>
<script>window.CONFIG=${embed(config)};</script>
<script>${SCRIPT}</script>
</body></html>`;
}

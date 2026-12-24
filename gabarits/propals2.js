// Shared helpers of the second round of directions (24/12/2026) for the 2026 quiz
// (propals2-quiz-2026.html) and the January beta reminder (propals2-rappel-beta.html).
// Load after posts-emblems.js and stickers.js. Each page holds five directions, one per
// hash entry (#d1 ... #d5), each a real Reel (window.TOTAL, deterministic window.render(t),
// built with reel() of stickers.js), so the one TanPib picks can be rendered as is:
//   node rendu.mjs propals2-quiz-2026.html#d3 plans 0,20.4,42   (key frames)
//   node rendu.mjs propals2-quiz-2026.html#d3 video             (the whole Reel, no music)
// #bandes draws the title band of each direction's sheet (images mode).
//
// On top of reel()'s data-at/data-out entrances, an element can carry:
//   data-bar="t0,t1"          a timer bar that empties from t0 to t1 (scaleX 1 -> 0)
//   data-zoom="t0,t1,s0,s1"   a slow push-in / pull-out of a background
//   data-fit="w[,max]"        its font-size is set once, after the fonts load, so the text
//                             spans exactly w px, never above max px (the giant words)
//   data-cut="t0,t1"          shown from t0 to t1 with no transition (hard cuts on the beat)
const INKD = '#141018', PAPER = '#F4F0E6';
// The wordmark with another colour for « boost » (dark ink on light backgrounds).
const wm = (size, ink = '#fff') => wordmark(size).replace('color:#fff', `color:${ink}`);
// A heavy outline drawn with a ring of text shadows (the platforms' caption style), plus a soft drop.
const ring = (r, c = '#000') => Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return `${(Math.cos(a) * r).toFixed(1)}px ${(Math.sin(a) * r).toFixed(1)}px 0 ${c}`; }).join(',') + `,0 ${r + 4}px ${r * 2}px rgba(0,0,0,.45)`;
// Absolute boxes of text.
const box = (x, y, w, html, css = '', attrs = '') => `<div class="abs" ${attrs} style="left:${x}px;top:${y}px;width:${w}px;z-index:10;${css}">${html}</div>`;
// The platform caption: lines on white (or black) boxes that follow the text.
const cap = (txt, size, o = {}) => `<span style="display:inline;background:${o.bg || '#fff'};color:${o.ink || '#000'};font-family:Poppins;font-weight:800;font-size:${size}px;line-height:${o.lh || 1.5};padding:${size * .12}px ${size * .38}px;border-radius:${size * .28}px;-webkit-box-decoration-break:clone;box-decoration-break:clone">${txt}</span>`;
// A real card lying on a surface: rounded corners, a soft realistic shadow, optional sleeve.
const photoCard = (img, x, y, w, h, rot = 0, attrs = '', o = {}) => `<div class="abs" ${attrs} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${o.z || 6}">
  <div style="width:100%;height:100%;transform:rotate(${rot}deg);border-radius:${o.rad ?? w * .045}px;overflow:hidden;background:${o.bg || '#111'};box-shadow:${o.shadow || '0 34px 46px rgba(0,0,0,.42),0 6px 12px rgba(0,0,0,.35)'};${o.sleeve ? 'outline:14px solid rgba(255,255,255,.16);outline-offset:0' : ''}">
  <img src="${img}" style="width:100%;height:100%;display:block;object-fit:${o.fit || 'cover'}">
  ${o.glare === false ? '' : '<div style="position:absolute;inset:0;background:linear-gradient(125deg,rgba(255,255,255,.22) 0%,rgba(255,255,255,0) 32%,rgba(255,255,255,0) 70%,rgba(255,255,255,.08) 100%)"></div>'}</div></div>`;
// A full-bleed background image (blur/brightness via filter), optionally zooming.
const bleed = (img, css = '', attrs = '', zoom = '', pad = 0) => `<div class="abs" ${attrs} style="left:0;top:0;width:1080px;height:1920px;overflow:hidden;z-index:0"><div ${zoom ? `data-zoom="${zoom}"` : ''} style="position:absolute;inset:${-pad}px;background:url('${img}') center/cover;${css}"></div></div>`;
// A drawn check mark and cross, for the answers.
const tick = (s, c = INKD) => `<svg width="${s}" height="${s}" viewBox="0 0 50 50" style="flex:none"><path d="M9 26 L21 38 L42 12" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function reel2(html, total) {
  reel(html, total);
  const base = window.render;
  const bars = [...document.querySelectorAll('[data-bar]')];
  const zooms = [...document.querySelectorAll('[data-zoom]')];
  const fits = [...document.querySelectorAll('[data-fit]')];
  const cuts = [...document.querySelectorAll('[data-cut]')];
  let fitted = false;
  const fit = (el) => { const [w, max = 9999] = el.dataset.fit.split(',').map(Number);
    for (let i = 0; i < 3; i++) { const fs = parseFloat(getComputedStyle(el).fontSize); el.style.fontSize = Math.min(max, fs * w / el.scrollWidth) + 'px'; } };
  window.render = (t) => {
    if (!fitted && document.fonts.status === 'loaded') { fits.forEach(fit); fitted = true; }
    base(t);
    bars.forEach((b) => { const [a, c] = b.dataset.bar.split(',').map(Number); b.style.transform = `scaleX(${1 - clamp((t - a) / (c - a))})`; });
    cuts.forEach((c) => { const [a, b] = c.dataset.cut.split(',').map(Number); c.style.opacity = t >= a && t < b ? 1 : 0; });
    zooms.forEach((z) => { const [a, c, s0, s1] = z.dataset.zoom.split(',').map(Number); z.style.transform = `scale(${s0 + (s1 - s0) * out3((t - a) / (c - a))})`; });
  };
}
// The title band of a direction's sheet: number, name, idea, then how it moves and what is real.
const bandes = (dirs) => {
  document.head.insertAdjacentHTML('beforeend', '<style>.p.t{width:2280px;height:300px;background:#0B0812}</style>');
  carousel(dirs.map(([t, idea, meta], i) => [`t${i + 1}`, `<div style="position:absolute;left:40px;top:26px;width:2200px;display:flex;flex-direction:column;gap:12px">
    <div class="h" style="font-size:92px;color:#fff"><span style="background:linear-gradient(90deg,#FF4FA0,#8B3DFF,#3AA9FF);-webkit-background-clip:text;background-clip:text;color:transparent">${i + 1}.</span> ${t}</div>
    <div class="ui" style="font-size:37px;line-height:1.2;color:#fff;font-weight:600">${idea}</div>
    <div class="ui" style="font-size:27px;line-height:1.25;color:rgba(196,181,253,.9);font-weight:600">${meta}</div></div>`]));
  document.querySelectorAll('.p').forEach((p) => p.classList.add('t'));
};

// « Les types de collectionneurs » (type 28): the stage, the characters' rig and
// the timing shared by every episode. Load it after stickers.js; a page only
// declares its TYPES and calls collectorReel(TYPES, options).
//
// Reworked on 16/12/2026 after TanPib's remark on the base template (« A revoir
// niveau animation et explications, ça fait ultra cheap »). What read cheap:
// stick arms that slid in straight lines, faces that switched expression in
// one frame, gestures looping on a sine forever, characters standing in an
// empty void, a floating pop-up attached to nobody, a caption block at the
// bottom (under the apps' own captions) that repeated the title, and hard fades
// between types. Now:
// - one stage for the whole video: a counter (the table) the characters rise
//   from behind, their props on it, a soft spotlight in the type's colour;
// - a rig: rubber-hose arms with an elbow, a head that tilts and lags, blinking
//   eyes that look at things, eyebrows, a mouth that eases between shapes,
//   squash and stretch on every landing;
// - every move goes through keyframes with easing, anticipation (a small move
//   the other way first) and follow-through (a damped wobble after it stops);
// - each type: its title and one short « Il… » line right under it, word by
//   word, then one gesture acted in beats, and a speech bubble with a tail
//   pointing at the mouth for the punchline;
// - between types the character ducks behind the counter while its props slide
//   off, and the next one pops up with the next colour.
// Everything is a pure function of t (window.render(t)): frames are captured one
// by one by rendu.mjs. Our own characters only: no licensed character, no real
// person, no grading company.

// ---------- motion ----------
const EASE = {
  lin: (u) => u,
  in: (u) => u * u * u,
  out: (u) => 1 - Math.pow(1 - u, 3),
  io: (u) => (u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  sine: (u) => .5 - .5 * Math.cos(Math.PI * u),
  // Overshoots then settles (a landing).
  back: (u) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); },
  // Goes the other way first (anticipation).
  ant: (u) => { const c1 = 1.70158, c3 = c1 + 1; return c3 * u * u * u - c1 * u * u; },
};
const mixv = (a, b, u) => (Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * u) : a + (b - a) * u);
// kf(t, [[t0, v0], [t1, v1, ease], ...]): the value at t, eased segment by segment (numbers or arrays).
const kf = (t, keys) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1, e = 'io'] = keys[i];
    if (t <= t1) { const [t0, v0] = keys[i - 1]; return mixv(v0, v1, EASE[e](clamp((t - t0) / (t1 - t0 || 1)))); }
  }
  return keys[keys.length - 1][1];
};
// A damped wobble starting at t0 (follow-through after a stop).
const wob = (t, t0, amp = 1, f = 2.4, d = 5) => (t < t0 ? 0 : amp * Math.exp(-d * (t - t0)) * Math.sin(2 * Math.PI * f * (t - t0)));
// 0 -> 1 -> 0 between a and b.
const hump = (t, a, b) => (t <= a || t >= b ? 0 : Math.sin(Math.PI * (t - a) / (b - a)));
const prog = (t, a, b) => clamp((t - a) / (b - a));

// ---------- element access ----------
const NOOP_EL = { setAttribute() {}, style: {} };
const ELC = {};
const elc = (id) => ELC[id] || (ELC[id] = document.getElementById(id) || NOOP_EL);
const tf = (id, v) => elc(id).setAttribute('transform', v);
const opa = (id, v) => elc(id).setAttribute('opacity', Math.max(0, Math.min(1, v)));

// ---------- palette of the characters ----------
const SKIN = '#FCE3CC', SKIN_D = '#E3B08F', WHITE = '#FFFFFF', EYE = '#3A2A2E', BLUSH = '#F7A1A8';
const C1 = '#B9A6F2', C2 = '#F59A8C', C3 = '#7FB8EE', C4 = '#8FD9A8', C5 = '#F7C873';
const SHADE = { [C1]: '#8C76D6', [C2]: '#D9705F', [C3]: '#4F8FCF', [C4]: '#5DB07C', [C5]: '#D29A3A' };
const PASTEL = ['#B9A6F2', '#F59A8C', '#7FB8EE', '#8FD9A8', '#F7C873', '#F7A1A8', '#9FD3F5', '#C9A8F0', '#FFD66B'];
const PASTEL_D = ['#8C76D6', '#D9705F', '#4F8FCF', '#5DB07C', '#D29A3A', '#E07A86', '#5FA7DA', '#9B76CF', '#C98A2E'];
const ln = (c, w = 5) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
// Hair: [shape, brow colour].
const HAIR = {
  brown: [`<path d="M74 196 Q62 66 200 60 Q338 66 326 196 Q312 132 262 120 Q250 150 210 138 Q186 156 150 132 Q100 136 74 196 Z" fill="#8A5A3C" ${ln('#6A4229')}/>`, '#6A4229'],
  cap: [`<path d="M76 188 Q70 112 110 92 L290 92 Q330 112 324 188 Q300 150 200 146 Q100 150 76 188 Z" fill="#F2B04E" ${ln('#C98A2E')}/>
    <path d="M86 136 Q96 50 200 48 Q304 50 314 136 Q200 118 86 136 Z" fill="${C2}" ${ln(SHADE[C2])}/><path d="M298 128 Q336 120 360 136 Q340 150 304 146 Z" fill="${C2}" ${ln(SHADE[C2])}/><circle cx="200" cy="52" r="10" fill="${WHITE}" ${ln(SHADE[C2])}/>`, '#C98A2E'],
  spiky: [`<path d="M74 196 Q66 120 96 96 L92 54 L130 80 L150 36 L178 72 L206 30 L226 72 L258 40 L270 84 L306 62 L304 100 Q334 130 326 196 Q300 140 200 134 Q100 140 74 196 Z" fill="#E08A3C" ${ln('#B4672A')}/>`, '#B4672A'],
  bun: [`<circle cx="200" cy="58" r="40" fill="#B8573A" ${ln('#8E3F28')}/><path d="M72 214 Q60 74 200 70 Q340 74 328 214 Q318 140 276 124 Q200 150 124 124 Q82 140 72 214 Z" fill="#B8573A" ${ln('#8E3F28')}/>`, '#8E3F28'],
  bob: [`<path d="M70 230 Q52 70 200 62 Q348 70 330 230 Q320 250 304 246 Q312 160 280 130 Q200 160 120 130 Q88 160 96 246 Q80 250 70 230 Z" fill="#3C3346" ${ln('#28212F')}/>`, '#28212F'],
  curly: [`<path d="M74 200 Q50 150 84 118 Q70 76 120 70 Q130 38 174 50 Q200 24 230 48 Q272 34 286 72 Q334 80 318 124 Q350 156 326 200 Q300 140 200 136 Q100 140 74 200 Z" fill="#5A3E8C" ${ln('#3E2A66')}/>`, '#3E2A66'],
  grey: [`<path d="M74 214 Q60 120 96 112 Q120 150 150 132 Q140 100 176 104 L224 104 Q260 100 250 132 Q280 150 304 112 Q340 120 326 214 Q316 168 290 156 Q200 172 110 156 Q84 168 74 214 Z" fill="#C9C6D2" ${ln('#9C98A8')}/>`, '#9C98A8'],
};
const GLASSES_ROUND = (c) => `<g fill="none" stroke="${c}" stroke-width="5"><circle cx="156" cy="206" r="30"/><circle cx="244" cy="206" r="30"/><path d="M186 204 H214"/></g>`;
const GLASSES_SQUARE = (c) => `<g fill="none" stroke="${c}" stroke-width="5"><rect x="124" y="180" width="64" height="50" rx="12"/><rect x="212" y="180" width="64" height="50" rx="12"/><path d="M188 200 H212"/></g>`;
const MOUSTACHE = `<path d="M160 238 Q180 222 200 236 Q220 222 240 238 Q222 252 200 242 Q178 252 160 238 Z" fill="#C9C6D2" ${ln('#9C98A8')}/>`;

// ---------- the rig ----------
// A character is drawn in a 400 x 600 box: head centred at (200, 190), shoulders
// at y 322, waist at y 430 (the counter's edge). look: {shirt, hair, glasses, extra}.
// The body (behind the counter) and the arms (in front of it) are two groups
// that get the same transform.
const SH_L = [156, 324], SH_R = [244, 324];
const bhBody = (p, k) => {
  const [hair, brow] = HAIR[k.hair];
  return `<g id="${p}rig"><path d="M138 300 Q200 286 262 300 Q284 380 276 470 L124 470 Q116 380 138 300 Z" fill="${k.shirt}" ${ln(SHADE[k.shirt])}/>
  <path d="M176 296 L200 322 L224 296" fill="${WHITE}" ${ln(SHADE[k.shirt])}/>
  <g id="${p}hd"><ellipse cx="200" cy="190" rx="128" ry="116" fill="${SKIN}" ${ln(SKIN_D)}/>
    <ellipse cx="72" cy="200" rx="16" ry="22" fill="${SKIN}" ${ln(SKIN_D)}/><ellipse cx="328" cy="200" rx="16" ry="22" fill="${SKIN}" ${ln(SKIN_D)}/>
    ${hair}
    <g id="${p}ck" opacity=".7"><ellipse cx="128" cy="242" rx="21" ry="12" fill="${BLUSH}"/><ellipse cx="272" cy="242" rx="21" ry="12" fill="${BLUSH}"/></g>
    <g id="${p}eL"><ellipse cx="156" cy="206" rx="14" ry="18" fill="${EYE}"/><circle cx="151" cy="199" r="5" fill="${WHITE}"/></g>
    <g id="${p}eR"><ellipse cx="244" cy="206" rx="14" ry="18" fill="${EYE}"/><circle cx="239" cy="199" r="5" fill="${WHITE}"/></g>
    <path id="${p}hp" d="M140 212 Q156 192 172 212 M228 212 Q244 192 260 212" fill="none" ${ln(EYE, 6)} opacity="0"/>
    <path id="${p}cl" d="M140 204 Q156 218 172 204 M228 204 Q244 218 260 204" fill="none" ${ln(EYE, 6)} opacity="0"/>
    <g id="${p}st" opacity="0">${star4(156, 206, 22, SUN)}${star4(244, 206, 22, SUN)}</g>
    <path id="${p}wL" d="M134 162 Q156 152 178 162" fill="none" ${ln(brow, 9)}/><path id="${p}wR" d="M222 162 Q244 152 266 162" fill="none" ${ln(brow, 9)}/>
    <path id="${p}m" fill="${EYE}" ${ln(EYE, 5)}/>
    ${k.glasses ? k.glasses(brow) : ''}${k.extra || ''}</g></g>`;
};
const bhArms = (p, k) => `<g id="${p}arm">${['L', 'R'].map((s) => `<path id="${p}ao${s}" fill="none" ${ln(SHADE[k.shirt], 40)}/><path id="${p}ai${s}" fill="none" ${ln(k.shirt, 30)}/>`).join('')}</g>`;
const bhHands = (p) => ['L', 'R'].map((s) => `<circle id="${p}h${s}" r="21" fill="${SKIN}" ${ln(SKIN_D)}/>`).join('');
// A rubber-hose arm: the elbow folds out more as the hand comes closer to the shoulder.
const armD = (sx, sy, hx, hy, side, bend = 26) => {
  const dx = hx - sx, dy = hy - sy, l = Math.hypot(dx, dy) || 1;
  let nx = -dy / l, ny = dx / l;
  if ((side === 'L' && nx > 0) || (side === 'R' && nx < 0) || (Math.abs(nx) < .2 && ny < 0)) { nx = -nx; ny = -ny; }
  const b = bend * Math.max(.35, 1.7 - l / 120);
  return `M${sx} ${sy} Q${(sx + hx) / 2 + nx * b} ${(sy + hy) / 2 + ny * b} ${hx} ${hy}`;
};
// Mouth: smile -1 (frown) .. 1, open 0 .. 1, half-width w.
const mouthD = (s, o, w = 15) => {
  const y = 250, cy = y - s * 5;
  return `M${200 - w} ${cy} Q200 ${y + s * 13} ${200 + w} ${cy} Q200 ${y + s * 13 + o * 44} ${200 - w} ${cy} Z`;
};
const autoBlink = (t, seed) => { const ph = (t + seed * 1.37) % 3.3; return hump(ph, 0, .17); };
// The resting pose: breathing, a slow sway, blinking, hands on the counter.
const pose0 = (t, seed = 0) => ({
  x: 0, y: 0, rot: Math.sin(t * 1.3 + seed) * 1.2, sq: Math.sin(t * 2.4 + seed) * .012,
  hx: 0, hy: 0, tilt: Math.sin(t * 1.1 + seed * 2) * 2.2,
  look: [0, 0], eye: 1, blink: autoBlink(t, seed), happy: 0, closed: 0, stars: 0,
  brow: [0, 0], mouth: [.6, 0, 15], blush: .7,
  L: [128, 410], R: [272, 410], bL: 26, bR: 26,
});
const bhSet = (p, P) => {
  const rig = `translate(${P.x} ${P.y}) rotate(${P.rot} 200 470) translate(200 470) scale(${1 + P.sq * .6} ${1 - P.sq}) translate(-200 -470)`;
  tf(p + 'rig', rig); tf(p + 'fr', rig);
  tf(p + 'hd', `translate(${P.hx} ${P.hy}) rotate(${P.tilt} 200 300)`);
  const sy = Math.max(.06, 1 - P.blink);
  for (const [s, cx] of [['L', 156], ['R', 244]]) {
    tf(p + 'e' + s, `translate(${P.look[0]} ${P.look[1]}) translate(${cx} 206) scale(${P.eye} ${P.eye * sy}) translate(${-cx} -206)`);
    opa(p + 'e' + s, 1 - Math.max(P.happy, P.closed, P.stars));
  }
  opa(p + 'hp', P.happy); opa(p + 'cl', P.closed);
  opa(p + 'st', P.stars); tf(p + 'st', `translate(${P.look[0]} ${P.look[1]})`);
  tf(p + 'wL', `translate(0 ${-P.brow[0]}) rotate(${-P.brow[1]} 156 158)`);
  tf(p + 'wR', `translate(0 ${-P.brow[0]}) rotate(${P.brow[1]} 244 158)`);
  elc(p + 'm').setAttribute('d', mouthD(...P.mouth));
  opa(p + 'ck', P.blush);
  for (const s of ['L', 'R']) {
    const [hx, hy] = P[s], d = armD(...(s === 'L' ? SH_L : SH_R), hx, hy, s, P['b' + s]);
    elc(p + 'ao' + s).setAttribute('d', d); elc(p + 'ai' + s).setAttribute('d', d);
    const h = elc(p + 'h' + s); h.setAttribute('cx', hx); h.setAttribute('cy', hy);
  }
};

// ---------- props and effects (local units, centred on 0,0 unless said) ----------
function star4(x, y, r, fill = SUN) {
  return `<path d="M${x} ${y - r} L${x + r * .28} ${y - r * .28} L${x + r} ${y} L${x + r * .28} ${y + r * .28} L${x} ${y + r} L${x - r * .28} ${y + r * .28} L${x - r} ${y} L${x - r * .28} ${y - r * .28} Z" fill="${fill}" ${ln('#C98A2E', 4)}/>`;
}
const heartD = 'M0 8 C-14 -8 -30 6 0 28 C30 6 14 -8 0 8 Z';
const fxHearts = (p, n = 3) => Array.from({ length: n }, (_, i) => `<path id="${p}ht${i}" d="${heartD}" fill="${BLUSH}" ${ln('#E07A86')} opacity="0"/>`).join('');
// Hearts rising from (x, y) while on is 1.
const fxHeartsAt = (p, t, on, x, y, n = 3, spread = 80) => {
  for (let i = 0; i < n; i++) {
    const k = (t * .55 + i / n) % 1;
    opa(p + 'ht' + i, on * Math.sin(Math.PI * k));
    tf(p + 'ht' + i, `translate(${x + (i - (n - 1) / 2) * spread + Math.sin(t * 2.6 + i * 2) * 14} ${y - k * 150}) scale(${.75 + k * .45})`);
  }
};
const fxDrop = (id) => `<path id="${id}" d="M0 -18 Q14 6 0 16 Q-14 6 0 -18 Z" fill="#9FD3F5" ${ln('#5FA7DA', 4)} opacity="0"/>`;
// A comic mark above the head: « ! » or « ? ».
const fxMark = (id, ch, fill = SUN) => `<g id="${id}" opacity="0"><text x="0" y="0" text-anchor="middle" dominant-baseline="central" font-family="Outfit" font-weight="800" font-size="110" fill="${fill}" stroke="${DARK}" stroke-width="10" paint-order="stroke" stroke-linejoin="round">${ch}</text></g>`;
const markAt = (id, t, a, b, x, y, r = 10) => {
  const u = prog(t, a, a + .3), v = 1 - prog(t, b - .25, b);
  opa(id, Math.min(u * 3, v));
  tf(id, `translate(${x} ${y - 30 * EASE.out(u)}) rotate(${r + wob(t, a + .2, 8, 3, 4)}) scale(${EASE.back(u) * v})`);
};
// Impact lines around a point.
const fxBang = (id, n = 8, r0 = 40, r1 = 90, c = SUN) => `<g id="${id}" opacity="0">${Array.from({ length: n }, (_, i) => { const a = 2 * Math.PI * i / n + .2;
  return `<path d="M${(Math.cos(a) * r0).toFixed(1)} ${(Math.sin(a) * r0).toFixed(1)} L${(Math.cos(a) * r1).toFixed(1)} ${(Math.sin(a) * r1).toFixed(1)}" ${ln(c, 9)}/>`; }).join('')}</g>`;
const bangAt = (id, t, a, x, y, d = .45) => { const u = prog(t, a, a + d); opa(id, u > 0 && u < 1 ? 1 - u * u : 0); tf(id, `translate(${x} ${y}) scale(${.6 + .7 * EASE.out(u)})`); };
// Small dust puffs (a landing on the counter).
const fxPuff = (id) => `<g id="${id}" opacity="0">${[-1, 1].map((s) => `<circle cx="${s * 30}" cy="0" r="16" fill="rgba(245,242,251,.55)"/><circle cx="${s * 56}" cy="-6" r="10" fill="rgba(245,242,251,.4)"/>`).join('')}</g>`;
const puffAt = (id, t, a, x, y) => { const u = prog(t, a, a + .5); opa(id, u > 0 && u < 1 ? 1 - u : 0); tf(id, `translate(${x} ${y - 14 * u}) scale(${.6 + u * .9} ${.6 + u * .5})`); };
// A trading card (80 x 112): white frame, art window in a colour, two text lines.
const pCard = (fill, dark, extra = '', w = 80) => { const h = w * 1.4, s = w / 80;
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${9 * s}" fill="#F5F2FB" ${ln(dark, 4)}/><rect x="${-w / 2 + 9 * s}" y="${-h / 2 + 10 * s}" width="${w - 18 * s}" height="${50 * s}" rx="${4 * s}" fill="${fill}"/>
  <path d="M${-w / 2 + 12 * s} ${12 * s} H${w / 2 - 12 * s} M${-w / 2 + 12 * s} ${26 * s} H${8 * s}" ${ln('#C9C2DA', 6 * s)}/>${extra}`; };
// A booster (78 x 120): crimped ends, an emblem disc.
const pPack = (fill, dark, w = 78) => { const h = w * 1.54, s = w / 78, z = Array.from({ length: 7 }, (_, i) => `L${(-w / 2 + (i + 1) * w / 7).toFixed(1)} ${(-h / 2 + (i % 2 ? 0 : 8 * s)).toFixed(1)}`).join(' ');
  return `<path d="M${-w / 2} ${-h / 2 + 8 * s} ${z} L${w / 2} ${h / 2 - 8 * s} ${Array.from({ length: 7 }, (_, i) => `L${(w / 2 - (i + 1) * w / 7).toFixed(1)} ${(h / 2 - (i % 2 ? 0 : 8 * s)).toFixed(1)}`).join(' ')} Z" fill="${fill}" ${ln(dark, 4)}/>
  <circle cx="0" cy="${4 * s}" r="${20 * s}" fill="rgba(255,255,255,.55)" ${ln(dark, 4)}/><path d="M${-20 * s} ${4 * s} H${20 * s}" ${ln(dark, 4)}/><path d="M${-w / 2 + 6 * s} ${-h / 2 + 22 * s} H${w / 2 - 6 * s}" ${ln('rgba(255,255,255,.45)', 5 * s)}/>`; };
// A magnifier: lens centre at 0,0, handle down-right.
const pLoupe = `<line x1="26" y1="26" x2="66" y2="66" ${ln('#6B4B3E', 16)}/><circle cx="0" cy="0" r="38" fill="rgba(220,240,255,.42)" stroke="#9AA3B5" stroke-width="8"/><path d="M-20 -14 Q-14 -24 -4 -26" fill="none" ${ln(WHITE, 5)}/>`;

// ---------- the stage ----------
const TT = 1240;          // y of the counter's top edge (page px)
const SC = 1.45;          // scale of a character in its scene
const CTOP = TT + 14 - 430 * SC;   // page y of a scene character's box
// Page <-> character coordinates for a character centred at cx.
const toPage = (cx, x, y, s = SC, top = CTOP) => [cx - 200 * s + x * s, top + y * s];
const counter = (h) => `<g><path d="M44 ${TT + 12} L1056 ${TT + 12} L1072 ${TT + 58} L28 ${TT + 58} Z M28 ${TT + 58} H1072 V${TT + 58 + h} H28 Z" fill="${SHADOW}" transform="translate(12 12)"/>
  <path d="M28 ${TT + 58} H1072 V${TT + 58 + h} H28 Z" fill="#9A6A44" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M60 ${TT + 58 + h * .42} H500 M620 ${TT + 58 + h * .42} H1040 M120 ${TT + 58 + h * .74} H760" ${ln('#87593A', 7)}/>
  <path d="M44 ${TT + 12} L1056 ${TT + 12} L1072 ${TT + 58} L28 ${TT + 58} Z" fill="#C2905F" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M70 ${TT + 30} H600" ${ln('rgba(255,255,255,.18)', 6)}/></g>`;
// Text with *accent* marks: the accent takes the type's colour.
const accent = (s, c) => s.replace(/\*([^*]+)\*/g, `<span style="color:${c}">$1</span>`);
// Words of a line, each in its own span so they can come in one by one (*accents* kept per word).
const wordSplit = (p, lines, c) => { let i = 0;
  return lines.map((l) => { let on = false; return l.split(' ').map((w) => { let out = '';
    for (const part of w.split(/(\*)/)) { if (part === '*') on = !on; else if (part) out += on ? `<span style="color:${c}">${part}</span>` : part; }
    return `<span id="${p}w${i++}" style="display:inline-block;will-change:transform;opacity:0">${out}</span>`; }).join(' '); }).join('<br>'); };
const wordCount = (lines) => lines.join(' ').split(' ').length;
// A speech bubble whose tail points at (ax, ay), page px; text centred on (x, y).
const bubble = (id, text, x, y, ax, ay, fill) => {
  const w = Math.round(text.replace(/&nbsp;/g, ' ').length * 27 + 96), h = 112, L = x - w / 2, T = y - h / 2;
  const bx = Math.max(L + 50, Math.min(L + w - 50, ax)), tx = ax - L, ty = ay - T;
  return `<div id="${id}" class="abs" style="left:${L}px;top:${T}px;width:${w}px;height:${h}px;z-index:7;opacity:0;transform-origin:${tx}px ${ty}px">
    <svg class="abs" width="${w}" height="${h}" style="left:0;top:0;overflow:visible;filter:drop-shadow(10px 10px 0 ${SHADOW})">
      <path d="M${bx - L - 26} ${h - 8} L${tx} ${ty} L${bx - L + 26} ${h - 8} Z" fill="${fill}"/><path d="M${bx - L - 26} ${h - 3} L${tx} ${ty} L${bx - L + 26} ${h - 3}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></svg>
    <div class="h" style="position:absolute;left:0;top:0;width:${w}px;height:${h}px;border-radius:40px;background:${fill};border:6px solid ${INK};box-shadow:10px 10px 0 ${SHADOW};display:flex;align-items:center;justify-content:center;font-size:52px;color:${DARK};white-space:nowrap">${text}</div>
    <svg class="abs" width="${w}" height="${h}" style="left:0;top:0;overflow:visible"><path d="M${bx - L - 20} ${h - 9} L${tx} ${ty} L${bx - L + 20} ${h - 9} Z" fill="${fill}"/><path d="M${bx - L - 26} ${h - 3} L${tx} ${ty} L${bx - L + 26} ${h - 3}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></svg></div>`;
};

// ---------- the reel ----------
// TYPES: [{look, c (colour), name, line: [lines], bub: [text, x, y, at, out?], cx (page x of the
// character), back(p), table(p), under(p), over(p), top(p) (svg strings), act(p, lt, P)}].
// o: {kicker, title, endTitle, deco, ghosts, SD}.
function collectorReel(TYPES, o = {}) {
  const N = TYPES.length, I0 = 2.9, SD = o.SD || 5.6, E0 = I0 + N * SD, TOTAL = E0 + 4.8;
  const SOLO = location.hash === '#bonhommes';
  const sp = 1000 / N, SL = Math.min(.92, sp / 272);
  const LX = (i) => 40 + sp * (i + .5), LTOP = TT + 14 - 430 * SL;
  const place = (cx, s, top) => `translate(${cx - 200 * s} ${top}) scale(${s})`;
  const scenes = TYPES.map((ty, k) => ({ ...ty, p: 's' + k, cx: ty.cx || 540, at: I0 + k * SD }));
  const lineup = (q) => TYPES.map((ty, i) => ({ look: ty.look, p: q + i, cx: LX(i) }));
  const LI = lineup('i'), LE = lineup('e');
  const bodies = [...scenes.map((s) => `<g transform="${place(s.cx, SC, CTOP)}">${bhBody(s.p, s.look)}</g>`),
    ...[...LI, ...LE].map((l) => `<g transform="${place(l.cx, SL, LTOP)}">${bhBody(l.p, l.look)}</g>`)].join('');
  const fronts = [...scenes.map((s) => `<g transform="${place(s.cx, SC, CTOP)}"><g id="${s.p}fr">${s.under ? s.under(s.p) : ''}${bhArms(s.p, s.look)}${bhHands(s.p)}${s.over ? s.over(s.p) : ''}</g></g>`),
    ...[...LI, ...LE].map((l) => `<g transform="${place(l.cx, SL, LTOP)}"><g id="${l.p}fr">${bhArms(l.p, l.look)}${bhHands(l.p)}</g></g>`)].join('');
  const stage = `<svg class="abs" width="1080" height="1920" viewBox="0 0 1080 1920" style="left:0;top:0;overflow:visible;z-index:3">
    <defs><clipPath id="cpB"><rect x="-400" y="-600" width="1880" height="${TT + 120 + 600}"/></clipPath><clipPath id="cpF"><rect x="-400" y="-600" width="1880" height="${TT + 52 + 600}"/></clipPath>
      ${scenes.map((s, k) => `<radialGradient id="sg${k}"><stop offset="0" stop-color="${s.c}" stop-opacity=".38"/><stop offset=".55" stop-color="${s.c}" stop-opacity=".12"/><stop offset="1" stop-color="${s.c}" stop-opacity="0"/></radialGradient>`).join('')}
      <radialGradient id="sgw"><stop offset="0" stop-color="${VSOFT}" stop-opacity=".22"/><stop offset="1" stop-color="${VSOFT}" stop-opacity="0"/></radialGradient></defs>
    <g id="stg">
      <circle id="spw" cx="540" cy="${TT - 200}" r="560" fill="url(#sgw)" opacity="0"/>
      ${scenes.map((s, k) => `<circle id="sp${k}" cx="${s.cx}" cy="${TT - 260}" r="520" fill="url(#sg${k})" opacity="0"/>`).join('')}
      ${scenes.map((s) => `<g id="${s.p}bk" opacity="0">${s.back ? s.back(s.p) : ''}</g>`).join('')}
      <g clip-path="url(#cpB)">${bodies}</g>
      ${counter(SOLO ? 96 : 230)}
      ${scenes.map((s) => `<g id="${s.p}tb" opacity="0">${s.table ? s.table(s.p) : ''}</g>`).join('')}
      <g clip-path="url(#cpF)">${fronts}</g>
      ${scenes.map((s) => `<g id="${s.p}tp">${s.top ? s.top(s.p) : ''}</g>`).join('')}
    </g></svg>`;
  const texts = scenes.map((s, k) => {
    // Out early enough (gone at SD - .27) that the next type's title, which arrives at
    // SD - .25, never fades in over this one (control of 16/12/2026).
    const o2 = s.at + SD - .62, [bt, bx, by, , ] = s.bub;
    const [ax, ay] = toPage(s.cx, ...(s.bubTo || [200, 250]));
    return `<div class="abs lab" style="left:0;top:150px;width:1080px;text-align:center;font-size:28px;color:${s.c}" ${A(s.at - .25, o2, 0, 'fade')}>TYPE ${k + 1}/${N}</div>
    <div class="abs h" style="left:40px;width:1000px;top:198px;text-align:center;font-size:${s.name.replace(/\*/g, '').length > 21 ? 84 : 100}px" ${A(s.at - .2, o2, 0, 'rise')}>${accent(s.name, s.c)}</div>
    <div id="${s.p}ln" class="abs ui" style="left:60px;width:960px;top:${s.name.replace(/\*/g, '').length > 21 ? 318 : 332}px;text-align:center;font-size:46px;line-height:1.32;font-weight:600;color:${INK}">${wordSplit(s.p, s.line, s.c)}</div>
    ${bubble(s.p + 'bb', bt, bx, by, ax, ay, s.bubFill || SUN)}`;
  }).join('');
  // The intro's title is already there at frame 0, where the hook has it, so the hook dissolves into it.
  const intro = `<div class="abs lab" style="left:0;top:290px;width:1080px;text-align:center;font-size:28px;letter-spacing:8px;color:${VSOFT}" ${A(-1, I0 - .62, 0, 'fade')}>${o.kicker || 'LES TYPES DE COLLECTIONNEURS'}</div>
    <div class="abs h" style="left:70px;right:70px;top:360px;text-align:center;font-size:${o.titleSize || 150}px" ${A(-1, I0 - .62, 0, 'rise')}>${o.title || `Tu es<br><span style="color:${SUN}">lequel ?</span>`}</div>`;
  const end = `<div class="abs h" style="left:0;top:220px;width:1080px;text-align:center;font-size:${o.endSize || 104}px" ${A(E0 + .1, null, 0, 'rise')}>${o.endTitle || `Et toi,<br><span style="color:${SUN}">tu es lequel ?</span>`}</div>
    <div class="abs ui" style="left:0;top:${o.endSize && o.endSize < 100 ? 450 : 470}px;width:1080px;text-align:center;font-size:44px;color:${VSOFT}" ${A(E0 + .5, null, 0, 'rise')}>Tague celui qui se reconnaît</div>
    <div ${A(E0 + 1.1, null, 0, 'fade')} class="abs" style="left:0;top:0;width:1080px;height:1920px">${closing(1330)}</div>`;
  reel(SOLO ? stage : `${ghosts(o.ghosts || [[60, 560, 70, -8], [950, 560, 70, 7], [64, 1770, 70, 8], [930, 1770, 80, -6]])}${o.deco ? deco(o.deco) : ''}
    ${intro}${texts}${end}${stage}`, TOTAL);
  if (SOLO) { document.body.style.background = 'transparent'; document.getElementById('stage').style.background = 'transparent'; }
  const base = window.render;
  const nw = scenes.map((s) => wordCount(s.line));
  window.render = (t) => {
    base(t);
    // The whole stage rises at the end to leave room for the closing lines.
    const lift = SOLO ? -(TT - (44 + 372 * SL)) : kf(t, [[E0 - .2, 0], [E0 + .6, -250, 'io']]);
    const cur = scenes.find((s) => t >= s.at && t < s.at + SD);
    const push = cur ? 1 + .022 * EASE.sine(prog(t, cur.at, cur.at + SD)) + wob(t, cur.at + cur.bub[3], .014, 2.2, 5) : 1;
    tf('stg', `translate(0 ${lift}) translate(540 ${TT}) scale(${push}) translate(-540 ${-TT})`);
    opa('spw', SOLO ? 0 : kf(t, [[0, 0], [.6, 1], [I0 - .3, 1], [I0 + .2, 0], [E0, 0], [E0 + .6, 1]]));
    scenes.forEach((s, k) => {
      const lt = t - s.at, on = lt > -.32 && lt < SD + .05 && !SOLO;
      opa('sp' + k, on ? kf(lt, [[-.3, 0], [.3, 1], [SD - .5, 1], [SD, 0]]) : 0);
      tf('sp' + k, `translate(${s.cx} ${TT - 260}) scale(${.85 + .15 * EASE.out(prog(lt, 0, .8)) + .03 * Math.sin(lt * 1.4)}) translate(${-s.cx} ${-(TT - 260)})`);
      // Rise from behind the counter (overshoot, then a squash as it settles), duck at the end.
      const ry = lt < SD / 2 ? kf(lt, [[-.3, 640], [.3, -38, 'out'], [.55, 0, 'io']]) : kf(lt, [[SD - .62, 0], [SD - .48, -24, 'out'], [SD - .1, 660, 'in']]);
      const P = pose0(lt, k);
      if (on) s.act(s.p, lt, P);
      P.y += on ? ry : 900;
      P.sq += wob(lt, .32, .07, 2.6, 6) + (lt < .32 ? -.05 * hump(lt, -.3, .32) : 0);
      bhSet(s.p, P);
      // Back props fade, counter props slide in from the right and off to the left.
      opa(s.p + 'bk', on ? kf(lt, [[0, 0], [.5, 1], [SD - .5, 1], [SD - .1, 0]]) : 0);
      opa(s.p + 'tb', on ? 1 : 0);
      tf(s.p + 'tb', `translate(${lt < SD / 2 ? kf(lt, [[0, 1000], [.62, 0, 'back']]) : kf(lt, [[SD - .55, 0], [SD - .45, 18, 'out'], [SD - .05, -1100, 'in']])} 0)`);
      opa(s.p + 'tp', on ? kf(lt, [[SD - .6, 1], [SD - .2, 0]]) : 0);
      // The « Il… » line, word by word.
      for (let i = 0; i < nw[k]; i++) {
        const u = prog(lt, .35 + i * .075, .35 + i * .075 + .35), v = prog(lt, SD - .62, SD - .3);
        const w = elc(s.p + 'w' + i).style; w.opacity = on ? EASE.out(u) * (1 - v) : 0;
        w.transform = `translateY(${22 * (1 - EASE.out(u)) - 24 * v}px)`;
      }
      // The bubble pops from its tail, wiggles gently, shrinks away.
      const [, , , ba, bo = SD - .55] = s.bub, bu = prog(lt, ba, ba + .38), bv = prog(lt, bo, bo + .22);
      const b = elc(s.p + 'bb').style;
      b.opacity = on && bu > 0 ? Math.min(1, bu * 4) * (1 - bv) : 0;
      b.transform = `scale(${EASE.back(bu) * (1 - .6 * EASE.in(bv))}) rotate(${Math.sin(lt * 2.2) * 1.6 + wob(lt, ba + .3, 3, 2.5, 4)}deg)`;
    });
    // Line-ups: the intro pops them up one by one, each waves, then they duck for the first scene;
    // at the end they come back and stay.
    const lineAt = (L, t0, t1) => L.forEach((l, i) => {
      const a = t0 + i * .14, lt = t - a;
      const P = pose0(t, i + 3);
      let y = kf(lt, [[0, 640], [.42, -30, 'out'], [.62, 0, 'io']]);
      if (t1 != null) y += kf(t, [[t1 + i * .05, 0], [t1 + i * .05 + .12, -18, 'out'], [t1 + i * .05 + .42, 640, 'in']]);
      // Intro: a wave each. End: each in turn points at the viewer (« tague-le »), glancing at its neighbour.
      const wave = t1 != null ? hump(lt, .55, 1.75) : 0, point = t1 == null ? hump(lt, .9 + i * .45, 2.1 + i * .45) : 0;
      if (point > 0) { P.R = [mixv(272, 300, point), mixv(410, 300, point)]; P.L = [128, 410]; P.mouth = [.9, .3 * point, 18]; P.look = [0, 6 * point]; P.tilt += 6 * point; }
      else if (t1 == null && lt > .9) P.look = [(i < L.length / 2 ? 12 : -12) * hump((t + i * .7) % 2.6, .2, 1.6), 0];
      if (wave > 0) { P.R = [kf(wave, [[0, 272], [1, 318]]) + Math.sin(lt * 15) * 22 * wave, kf(wave, [[0, 410], [1, 230]])]; }
      if (t1 != null) { P.happy = hump(lt, .5, 1.9) > .3 ? 1 : 0; P.mouth = [.8, .55 * hump(lt, .5, 1.9), 16]; }
      else if (point <= 0) { P.happy = hump(lt, .4, 1.1) > .3 ? 1 : 0; P.mouth = [.8, .4 * hump(lt, .4, 1.1), 16]; }
      P.sq += wob(lt, .62, .08, 2.6, 6);
      P.y += t < t0 - .1 || (t1 != null && t > t1 + 1) ? 900 : y;
      bhSet(l.p, P);
    });
    if (SOLO) { LI.forEach((l, i) => { const P = pose0(1.2, i + 3); P.blink = 0; P.mouth = [.8, .25, 16]; bhSet(l.p, P); }); LE.forEach((l) => { const P = pose0(0); P.y = 900; bhSet(l.p, P); }); }
    else { lineAt(LI, .45, I0 - .55); lineAt(LE, E0 + .35, null); }
  };
  window.render(0);
  return { N, I0, SD, E0, TOTAL };
}

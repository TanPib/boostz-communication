// « Les types de collectionneurs » (type 28), version 2 of the characters: the stage,
// the characters' rig and the timing shared by the episodes that load it (load it
// after stickers.js, instead of collectionneurs.js; a page declares its TYPES and
// calls collectorReel(TYPES, options), exactly as with version 1).
//
// Drawn on 22/12/2026 after TanPib's remark on the Christmas episode (« Look affreux
// des personnages »). What looked awful in version 1: generic clip-art kids (a huge
// beige oval head on a tiny sack body), bead eyes, thin outlines in the skin's own
// colour, sausage arms ending in balls, the same pastel shirts, nothing telling the
// types apart, and a plain brown counter - none of it in the BoostZ sticker look.
// Version 2:
// - the brand's sticker finish: dark line art (DARK), flat fills with one cel-shade
//   tone, and around each character, as a whole, a white die-cut outline and a hard
//   offset shadow (the #stk filters), like the deco icons and the .st blocks;
// - proportions: a smaller head on real shoulders and a neck, mitten hands with a
//   thumb and a cuff that turn along the forearm;
// - faces: big eyes with an iris, a pupil, two highlights and eyelids that close
//   from the top (so a glare or a sleepy look is a lid, not a squashed eye), thick
//   brows, a small nose, a mouth with teeth and a tongue when it opens;
// - looks: a skin tone, hair (part, cap, puffs, spiky, bun, beanie) and an accessory
//   per character, given by the page (look.wear on the chest, look.extra on the head);
// - a dark sticker counter (white edge, hard shadow) instead of the brown one;
//   characters 1.62x instead of 1.45x in their scene.
// The rig keeps version 1's coordinates and pose fields, so a version 1 act runs
// unchanged; only the looks need rewriting (see collectionneurs-noel-reel.html).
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
// Line art in DARK, flat fills with one cel-shade tone, and the sticker finish of
// the brand (a white die-cut outline and a hard offset shadow, added by the
// stage's #stk filter around each character as a whole).
const LINE = DARK, WHITE = '#FFFFFF', EYE = '#2A1F35', BLUSH = '#FF8FA8';
// Darker tone of a colour (cel shade).
const shade = (hex, k = .76) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const SKINS = { light: '#FFDDC6', peach: '#F5C29C', tan: '#D9A06E', brown: '#A86B45', deep: '#6F4329' };
// Kept for the props of older acts (the hand that sneaks in, etc.).
const SKIN = SKINS.peach, SKIN_D = LINE;
const C1 = '#C4B5FD', C2 = '#FF7EB6', C3 = '#6CC4FF', C4 = '#5FD3A3', C5 = '#FCD34D';
const PASTEL = ['#B9A6F2', '#F59A8C', '#7FB8EE', '#8FD9A8', '#F7C873', '#F7A1A8', '#9FD3F5', '#C9A8F0', '#FFD66B'];
const PASTEL_D = PASTEL.map((c) => shade(c));
const SHADE = new Proxy({}, { get: (_, c) => shade(String(c)) });
const ln = (c = LINE, w = 5) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const L5 = ln(LINE, 5);

// Hair: { back (behind the head), front (over the forehead), brow }. Head: ellipse
// centred (200, 192), rx 112, ry 104; top of the skull at y 88.
const HAIR = {
  // Neat side parting (the mint maniac).
  part: (c) => ({ brow: shade(c, .7), back: `<path d="M84 230 Q64 120 120 86 L300 92 Q336 130 318 230 Z" fill="${shade(c, .8)}" ${L5}/>`,
    front: `<path d="M86 220 Q72 100 176 78 Q300 62 320 190 Q318 214 310 226 Q306 164 280 140 Q250 156 216 132 Q170 168 104 150 Q92 180 92 224 Z" fill="${c}" ${L5}/>
      <path d="M112 140 Q150 118 214 128 M232 112 Q272 110 296 140" fill="none" ${ln(shade(c, .72), 6)}/><path d="M150 96 Q190 82 236 88" fill="none" ${ln('rgba(255,255,255,.3)', 7)}/>` }),
  // Backwards cap, a tuft through the snap gap.
  cap: (c, cap) => ({ brow: shade(c, .7), back: `<path d="M282 112 Q340 96 362 118 Q352 140 300 140 Z" fill="${shade(cap, .85)}" ${L5}/>`,
    front: `<path d="M92 206 Q84 170 100 156 L118 170 L124 148 L146 164 L156 140 L176 160 L188 136 L206 158 L222 136 L234 160 L254 140 L262 164 L284 148 L286 172 L302 158 Q316 172 308 206 Q290 170 200 166 Q110 170 92 206 Z" fill="${c}" ${L5}/>
      <path d="M90 156 Q92 72 200 68 Q308 72 310 156 Q200 132 90 156 Z" fill="${cap}" ${L5}/><path d="M90 156 Q200 132 310 156 L308 172 Q200 148 92 172 Z" fill="${shade(cap)}" ${L5}/>
      <path d="M178 144 Q178 116 200 116 Q222 116 222 144 Z" fill="${c}" ${L5}/>
      <path d="M140 100 Q200 82 262 100" fill="none" ${ln('rgba(255,255,255,.45)', 7)}/>` }),
  // Two big puffs (the sealed keeper).
  puffs: (c) => ({ brow: c, back: `<circle cx="96" cy="104" r="66" fill="${c}" ${L5}/><circle cx="304" cy="104" r="66" fill="${c}" ${L5}/>
      <path d="M62 92 Q72 70 92 64 M276 64 Q298 66 314 82" fill="none" ${ln(shade(c, 1.6), 5)}/>`,
    front: `<path d="M90 196 Q84 92 200 86 Q316 92 310 196 Q296 140 250 126 Q204 140 150 126 Q104 140 90 196 Z" fill="${c}" ${L5}/>
      <circle cx="214" cy="84" r="16" fill="${C3}" ${L5}/>` }),
  // Spikes (the chase hunter), under a head torch.
  spiky: (c) => ({ brow: shade(c, .72), back: '',
    front: `<path d="M86 204 Q80 138 104 112 L84 74 L134 88 L146 40 L182 78 L208 30 L230 78 L268 44 L270 92 L318 82 L298 118 Q322 146 314 204 Q298 150 270 140 L254 158 L240 136 L214 154 L196 132 L170 152 L156 132 L132 150 Q100 156 86 204 Z" fill="${c}" ${L5}/>` }),
  // Top bun and side bangs (the multi-TCG collector).
  bun: (c) => ({ brow: shade(c, 1.3), back: `<circle cx="200" cy="66" r="44" fill="${c}" ${L5}/><path d="M170 60 Q200 40 230 60" fill="none" ${ln(shade(c, 1.8), 5)}/>
      <path d="M92 190 Q70 260 96 300 L120 290 Q108 240 112 190 Z M308 190 Q330 260 304 300 L280 290 Q292 240 288 190 Z" fill="${c}" ${L5}/>`,
    front: `<path d="M88 214 Q76 96 200 86 Q324 96 312 214 Q306 160 282 138 Q246 150 212 128 Q180 156 120 140 Q96 162 88 214 Z" fill="${c}" ${L5}/>
      <path d="M172 104 Q196 96 222 106" fill="none" ${ln(shade(c, 1.8), 5)}/>` }),
  // Short curls under a knitted bobble hat (the multi-TCG collector at Christmas).
  beanie: (c, cap) => ({ brow: c, back: '',
    front: `<path d="M90 222 Q82 180 96 146 L132 146 Q118 170 118 204 Q104 200 90 222 Z M310 222 Q318 180 304 146 L268 146 Q282 170 282 204 Q296 200 310 222 Z" fill="${c}" ${L5}/>
      <path d="M92 142 Q88 56 200 50 Q312 56 308 142 Z" fill="${cap}" ${L5}/>
      <path d="M140 64 Q132 100 136 136 M200 52 V136 M260 64 Q268 100 264 136" fill="none" ${ln(shade(cap, .8), 6)}/>
      <path d="M84 126 Q200 104 316 126 L318 160 Q200 138 82 160 Z" fill="${WHITE}" ${L5}/>
      <path d="M110 125 V155 M140 120 V150 M170 116 V146 M200 115 V144 M230 116 V146 M260 120 V150 M290 125 V155" fill="none" ${ln('#DCD6EA', 5)}/>
      <circle cx="200" cy="40" r="30" fill="${WHITE}" ${L5}/><path d="M184 30 Q192 22 202 24" fill="none" ${ln('#DCD6EA', 5)}/>` }),
};
const GLASSES_ROUND = () => `<g fill="rgba(200,230,255,.18)" ${ln(LINE, 7)}><circle cx="158" cy="204" r="38"/><circle cx="242" cy="204" r="38"/></g><path d="M196 200 Q200 192 204 200" fill="none" ${ln(LINE, 7)}/>
  <path d="M136 186 Q146 176 158 176" fill="none" ${ln('rgba(255,255,255,.75)', 5)}/><path d="M220 186 Q230 176 242 176" fill="none" ${ln('rgba(255,255,255,.75)', 5)}/>`;
const GLASSES_SQUARE = GLASSES_ROUND;
const MOUSTACHE = '';
// Head torch on a band.
const HEADTORCH = `<path d="M90 128 Q200 96 310 128 L308 148 Q200 116 92 148 Z" fill="#3A3350" ${L5}/><rect x="170" y="94" width="60" height="44" rx="12" fill="#4A4266" ${L5}/>
  <circle cx="200" cy="116" r="14" fill="${SUN}" ${L5}/><circle cx="195" cy="111" r="4" fill="${WHITE}"/>`;
const FRECKLES = `<g fill="#C7744A">${[[118, 232], [132, 242], [112, 248], [282, 232], [268, 242], [288, 248]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6"/>`).join('')}</g>`;

// ---------- the rig ----------
// A character is drawn in a 400 x 600 box: head centred at (200, 192), shoulders
// at y 340, waist at y 430 (the counter's edge). look: {shirt, skin, hair, hairC,
// cap, iris, glasses, gloves, wear (on the chest), extra (on the head)}.
// The body (behind the counter) and the arms (in front of it) are two groups
// that get the same transform.
const SH_L = [146, 344], SH_R = [254, 344];
const EX = { L: 158, R: 242 }, EY = 204;
const bhBody = (p, k) => {
  const skin = SKINS[k.skin || 'peach'], sk2 = shade(skin, .84), sh = k.shirt, sh2 = shade(sh);
  const H = HAIR[k.hair](k.hairC || '#4A2E22', k.cap || C2), brow = H.brow;
  const eye = (s) => { const cx = EX[s];
    return `<g id="${p}e${s}"><clipPath id="${p}zc${s}"><ellipse cx="${cx}" cy="${EY}" rx="25" ry="29"/></clipPath>
      <ellipse cx="${cx}" cy="${EY}" rx="25" ry="29" fill="${WHITE}"/>
      <g clip-path="url(#${p}zc${s})"><g id="${p}zp${s}"><ellipse cx="${cx}" cy="${EY + 3}" rx="16" ry="19" fill="${k.iris || '#6B4A3A'}"/><ellipse cx="${cx}" cy="${EY + 3}" rx="9" ry="11" fill="${EYE}"/>
        <circle cx="${cx - 6}" cy="${EY - 5}" r="5.5" fill="${WHITE}"/><circle cx="${cx + 6}" cy="${EY + 9}" r="2.6" fill="${WHITE}"/></g>
        <g id="${p}zl${s}"><rect x="${cx - 30}" y="${EY - 90}" width="60" height="60" fill="${skin}"/><path d="M${cx - 30} ${EY - 30} H${cx + 30}" ${ln(LINE, 6)}/></g></g>
      <ellipse cx="${cx}" cy="${EY}" rx="25" ry="29" fill="none" ${L5}/></g>`; };
  return `<g id="${p}rig">
  <path d="M176 270 H224 V330 H176 Z" fill="${sk2}" ${L5}/>
  <path d="M100 480 L102 380 Q104 328 156 318 Q200 334 244 318 Q296 328 298 380 L300 480 Z" fill="${sh}" ${L5}/>
  <path d="M266 324 Q296 334 298 380 L300 480 L272 480 Q278 400 266 324 Z" fill="${sh2}"/>
  <path d="M100 480 L102 380 Q104 328 156 318 Q200 334 244 318 Q296 328 298 380 L300 480" fill="none" ${L5}/>
  ${k.wear ? k.wear(k) : `<path d="M156 318 Q200 352 244 318" fill="none" ${ln(sh2, 10)}/>`}
  <g id="${p}hd">${H.back}
    <ellipse cx="88" cy="206" rx="18" ry="25" fill="${skin}" ${L5}/><ellipse cx="312" cy="206" rx="18" ry="25" fill="${skin}" ${L5}/>
    <path d="M84 196 Q94 204 88 216 M316 196 Q306 204 312 216" fill="none" ${ln(sk2, 5)}/>
    <clipPath id="${p}zf"><ellipse cx="200" cy="192" rx="112" ry="104"/></clipPath>
    <ellipse cx="200" cy="192" rx="112" ry="104" fill="${sk2}"/>
    <ellipse cx="186" cy="178" rx="112" ry="104" fill="${skin}" clip-path="url(#${p}zf)"/>
    <ellipse cx="200" cy="192" rx="112" ry="104" fill="none" ${L5}/>
    <g id="${p}ck" opacity=".7"><ellipse cx="128" cy="246" rx="21" ry="12" fill="${BLUSH}"/><ellipse cx="272" cy="246" rx="21" ry="12" fill="${BLUSH}"/></g>
    ${k.freckles ? FRECKLES : ''}
    <path d="M198 226 Q190 240 200 242 Q206 242 208 238" fill="none" ${ln(shade(skin, .68), 5)}/>
    ${eye('L')}${eye('R')}
    <path id="${p}hp" d="M134 210 Q158 182 182 210 M218 210 Q242 182 266 210" fill="none" ${ln(LINE, 8)} opacity="0"/>
    <path id="${p}cl" d="M134 200 Q158 218 182 200 M218 200 Q242 218 266 200" fill="none" ${ln(LINE, 8)} opacity="0"/>
    <g id="${p}st" opacity="0">${star4(158, 204, 26, SUN)}${star4(242, 204, 26, SUN)}</g>
    ${H.front}
    <path id="${p}wL" d="M130 164 Q154 150 184 160" fill="none" ${ln(brow, 11)}/><path id="${p}wR" d="M216 160 Q246 150 270 164" fill="none" ${ln(brow, 11)}/>
    <clipPath id="${p}zm"><path id="${p}zq"/></clipPath>
    <path id="${p}m" fill="#5B1F33"/>
    <g clip-path="url(#${p}zm)"><rect id="${p}zt" x="170" y="0" width="60" height="14" fill="${WHITE}"/><ellipse id="${p}zg" cx="200" cy="300" rx="16" ry="14" fill="#F27C93"/></g>
    <path id="${p}zo" fill="none" ${L5}/>
    ${k.glasses ? k.glasses(brow) : ''}${k.extra || ''}</g></g>`;
};
const bhArms = (p, k) => `<g id="${p}arm">${['L', 'R'].map((s) => `<path id="${p}ao${s}" fill="none" ${ln(LINE, 46)}/><path id="${p}ai${s}" fill="none" ${ln(k.shirt, 36)}/>`).join('')}</g>`;
// Mitten hands pointing along +x (rotated along the forearm), a cuff at the wrist.
const bhHands = (p, k = {}) => ['L', 'R'].map((s) => { const f = k.gloves ? WHITE : SKINS[k.skin || 'peach'], ty = s === 'L' ? -1 : 1;
  return `<g id="${p}h${s}"><rect x="-30" y="-20" width="17" height="40" rx="7" fill="${k.gloves ? WHITE : shade(k.shirt || C1)}" ${L5}/>
  <path d="M-12 -16 Q-8 -24 8 -22 Q30 -20 30 0 Q30 20 8 22 Q-8 24 -12 16 Z" fill="${f}" ${L5}/>
  <path d="M16 ${-9 * ty} Q24 ${-6 * ty} 26 ${-1 * ty}" fill="none" ${ln(shade(f, .75), 4)}/>
  <path d="M-2 ${14 * ty} Q2 ${29 * ty} 15 ${27 * ty} Q24 ${24 * ty} 18 ${13 * ty}" fill="${f}" ${L5}/></g>`; }).join('');
// A rubber-hose arm: the elbow folds out more as the hand comes closer to the shoulder.
const armQ = (sx, sy, hx, hy, side, bend = 26) => {
  const dx = hx - sx, dy = hy - sy, l = Math.hypot(dx, dy) || 1;
  let nx = -dy / l, ny = dx / l;
  if ((side === 'L' && nx > 0) || (side === 'R' && nx < 0) || (Math.abs(nx) < .2 && ny < 0)) { nx = -nx; ny = -ny; }
  const b = bend * Math.max(.35, 1.7 - l / 120);
  return [(sx + hx) / 2 + nx * b, (sy + hy) / 2 + ny * b];
};
const armD = (sx, sy, hx, hy, side, bend = 26) => { const [qx, qy] = armQ(sx, sy, hx, hy, side, bend); return `M${sx} ${sy} Q${qx} ${qy} ${hx} ${hy}`; };
// Mouth: smile -1 (frown) .. 1, open 0 .. 1, half-width w.
const MY = 258;
const mouthD = (s, o, w = 15) => {
  const y = MY, cy = y - s * 5;
  return `M${200 - w} ${cy} Q200 ${y + s * 13} ${200 + w} ${cy} Q200 ${y + s * 13 + o * 44} ${200 - w} ${cy} Z`;
};
const autoBlink = (t, seed) => { const ph = (t + seed * 1.37) % 3.3; return hump(ph, 0, .17); };
// The resting pose: breathing, a slow sway, blinking, hands on the counter.
const pose0 = (t, seed = 0) => ({
  x: 0, y: 0, rot: Math.sin(t * 1.3 + seed) * 1.2, sq: Math.sin(t * 2.4 + seed) * .012,
  hx: 0, hy: 0, tilt: Math.sin(t * 1.1 + seed * 2) * 2.2,
  look: [0, 0], eye: 1, blink: autoBlink(t, seed), happy: 0, closed: 0, stars: 0,
  brow: [0, 0], mouth: [.6, 0, 16], blush: .7,
  L: [128, 412], R: [272, 412], bL: 26, bR: 26,
});
const bhSet = (p, P) => {
  const rig = `translate(${P.x} ${P.y}) rotate(${P.rot} 200 470) translate(200 470) scale(${1 + P.sq * .6} ${1 - P.sq}) translate(-200 -470)`;
  tf(p + 'rig', rig); tf(p + 'fr', rig); tf(p + 'fa', rig); tf(p + 'fo', rig);
  tf(p + 'hd', `translate(${P.hx} ${P.hy}) rotate(${P.tilt} 200 300)`);
  // Lids: 0 open .. 1 shut; the resting lid sits just above the white.
  const lid = clamp(P.blink);
  const lx = Math.max(-11, Math.min(11, P.look[0] * .55)), ly = Math.max(-11, Math.min(11, P.look[1] * .55));
  for (const s of ['L', 'R']) {
    const cx = EX[s];
    tf(p + 'e' + s, `translate(${P.look[0] * .22} ${P.look[1] * .18}) translate(${cx} ${EY}) scale(${P.eye} ${P.eye}) translate(${-cx} ${-EY})`);
    opa(p + 'e' + s, 1 - Math.max(P.happy, P.closed, P.stars));
    tf(p + 'zp' + s, `translate(${lx} ${ly})`);
    tf(p + 'zl' + s, `translate(0 ${lid * 60})`);
  }
  opa(p + 'hp', P.happy); opa(p + 'cl', P.closed);
  opa(p + 'st', P.stars); tf(p + 'st', `translate(${P.look[0] * .3} ${P.look[1] * .3})`);
  tf(p + 'wL', `translate(0 ${-P.brow[0]}) rotate(${-P.brow[1]} 158 158)`);
  tf(p + 'wR', `translate(0 ${-P.brow[0]}) rotate(${P.brow[1]} 242 158)`);
  const [ms, mo, mw] = P.mouth, md = mouthD(ms, mo, mw * 1.1);
  elc(p + 'm').setAttribute('d', md); elc(p + 'zq').setAttribute('d', md); elc(p + 'zo').setAttribute('d', md);
  const cy = MY - ms * 5;
  elc(p + 'zt').setAttribute('y', (cy + MY + 13 * ms) / 2 - 7); elc(p + 'zt').setAttribute('x', 200 - mw); elc(p + 'zt').setAttribute('width', mw * 2);
  opa(p + 'zt', mo > .2 ? 1 : 0);
  const tg = elc(p + 'zg'); tg.setAttribute('cy', MY + ms * 13 + mo * 44 * .82); tg.setAttribute('rx', mw * .75);
  opa(p + 'ck', P.blush);
  for (const s of ['L', 'R']) {
    const [hx, hy] = P[s], [sx, sy] = s === 'L' ? SH_L : SH_R, b = P['b' + s];
    const [qx, qy] = armQ(sx, sy, hx, hy, s, b), d = `M${sx} ${sy} Q${qx} ${qy} ${hx} ${hy}`;
    elc(p + 'ao' + s).setAttribute('d', d); elc(p + 'ai' + s).setAttribute('d', d);
    const ang = Math.atan2(hy - qy, hx - qx) * 180 / Math.PI;
    tf(p + 'h' + s, `translate(${hx} ${hy}) rotate(${ang.toFixed(1)})`);
  }
};

// ---------- props and effects (local units, centred on 0,0 unless said) ----------
function star4(x, y, r, fill = SUN) {
  return `<path d="M${x} ${y - r} L${x + r * .28} ${y - r * .28} L${x + r} ${y} L${x + r * .28} ${y + r * .28} L${x} ${y + r} L${x - r * .28} ${y + r * .28} L${x - r} ${y} L${x - r * .28} ${y - r * .28} Z" fill="${fill}" ${ln(LINE, 4)}/>`;
}
const heartD = 'M0 8 C-14 -8 -30 6 0 28 C30 6 14 -8 0 8 Z';
const fxHearts = (p, n = 3) => Array.from({ length: n }, (_, i) => `<path id="${p}ht${i}" d="${heartD}" fill="${BLUSH}" ${ln(LINE, 4)} opacity="0"/>`).join('');
// Hearts rising from (x, y) while on is 1.
const fxHeartsAt = (p, t, on, x, y, n = 3, spread = 80) => {
  for (let i = 0; i < n; i++) {
    const k = (t * .55 + i / n) % 1;
    opa(p + 'ht' + i, on * Math.sin(Math.PI * k));
    tf(p + 'ht' + i, `translate(${x + (i - (n - 1) / 2) * spread + Math.sin(t * 2.6 + i * 2) * 14} ${y - k * 150}) scale(${.75 + k * .45})`);
  }
};
const fxDrop = (id) => `<path id="${id}" d="M0 -18 Q14 6 0 16 Q-14 6 0 -18 Z" fill="#9FD3F5" ${ln(LINE, 4)} opacity="0"/>`;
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
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${9 * s}" fill="#F5F2FB" ${ln(LINE, 5)}/><rect x="${-w / 2 + 9 * s}" y="${-h / 2 + 10 * s}" width="${w - 18 * s}" height="${50 * s}" rx="${4 * s}" fill="${fill}"/>
  <path d="M${-w / 2 + 12 * s} ${12 * s} H${w / 2 - 12 * s} M${-w / 2 + 12 * s} ${26 * s} H${8 * s}" ${ln('#BDB4D0', 6 * s)}/>${extra}`; };
// A booster (78 x 120): crimped ends, an emblem disc.
const pPack = (fill, dark, w = 78) => { const h = w * 1.54, s = w / 78, z = Array.from({ length: 7 }, (_, i) => `L${(-w / 2 + (i + 1) * w / 7).toFixed(1)} ${(-h / 2 + (i % 2 ? 0 : 8 * s)).toFixed(1)}`).join(' ');
  return `<path d="M${-w / 2} ${-h / 2 + 8 * s} ${z} L${w / 2} ${h / 2 - 8 * s} ${Array.from({ length: 7 }, (_, i) => `L${(w / 2 - (i + 1) * w / 7).toFixed(1)} ${(h / 2 - (i % 2 ? 0 : 8 * s)).toFixed(1)}`).join(' ')} Z" fill="${fill}" ${ln(LINE, 5)}/>
  <circle cx="0" cy="${4 * s}" r="${20 * s}" fill="rgba(255,255,255,.6)" ${ln(LINE, 5)}/><path d="M${-20 * s} ${4 * s} H${20 * s}" ${ln(LINE, 5)}/><path d="M${-w / 2 + 6 * s} ${-h / 2 + 22 * s} H${w / 2 - 6 * s}" ${ln('rgba(255,255,255,.45)', 5 * s)}/>`; };
// A magnifier: lens centre at 0,0, handle down-right.
const pLoupe = `<line x1="26" y1="26" x2="68" y2="68" ${ln(LINE, 24)}/><line x1="26" y1="26" x2="68" y2="68" ${ln('#8B5CF6', 14)}/><circle cx="0" cy="0" r="40" fill="rgba(220,240,255,.38)" stroke="${LINE}" stroke-width="14"/><circle cx="0" cy="0" r="40" fill="none" stroke="#C9CFDD" stroke-width="6"/><path d="M-20 -14 Q-14 -24 -4 -26" fill="none" ${ln(WHITE, 5)}/>`;

// ---------- the stage ----------
const TT = 1240;          // y of the counter's top edge (page px)
const SC = 1.62;          // scale of a character in its scene (1.45 in collectionneurs.js)
const CTOP = TT + 14 - 430 * SC;   // page y of a scene character's box
// Page <-> character coordinates for a character centred at cx.
const toPage = (cx, x, y, s = SC, top = CTOP) => [cx - 200 * s + x * s, top + y * s];
// The counter: a dark sticker table like the brand's blocks (white edge, hard shadow).
const counter = (h) => `<g><path d="M40 ${TT + 10} L1040 ${TT + 10} L1064 ${TT + 60} L16 ${TT + 60} Z M16 ${TT + 60} H1064 V${TT + 60 + h} H16 Z" fill="${SHADOW}" transform="translate(14 14)"/>
  <path d="M16 ${TT + 60} H1064 V${TT + 60 + h} H16 Z" fill="#1D1730" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M16 ${TT + 60} H1064 V${TT + 96} H16 Z" fill="#251D3B"/><path d="M16 ${TT + 96} H1064" ${ln('rgba(255,255,255,.08)', 4)}/>
  <path d="M40 ${TT + 10} L1040 ${TT + 10} L1064 ${TT + 60} L16 ${TT + 60} Z" fill="#3A2D5C" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M70 ${TT + 28} H520 M600 ${TT + 28} H680" ${ln('rgba(255,255,255,.14)', 6)}/></g>`;
// The sticker finish: a white die-cut outline (dilated alpha) and a hard offset shadow,
// in the filtered group's own units (r and d are scaled by the group).
const stickerFilter = (id, r, d) => `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">
  <feMorphology in="SourceAlpha" operator="dilate" radius="${r}" result="dl"/>
  <feFlood flood-color="${INK}"/><feComposite in2="dl" operator="in" result="wt"/>
  <feOffset in="dl" dx="${d}" dy="${d}" result="of"/><feFlood flood-color="${SHADOW}"/><feComposite in2="of" operator="in" result="sd"/>
  <feMerge><feMergeNode in="sd"/><feMergeNode in="wt"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
// The same outline and shadow without the graphic itself: drawn under a character's arms
// and masked off wherever the arms lie over its own body, so an arm crossing the chest
// has its dark line only, not a white die-cut seam at the shoulder (control of 22/12/2026:
// with the arms filtered on their own, every sleeve read as a separate sticker pasted on).
const stickerOutline = (id, r, d) => `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">
  <feMorphology in="SourceAlpha" operator="dilate" radius="${r}" result="dl"/>
  <feFlood flood-color="${INK}"/><feComposite in2="dl" operator="in" result="wt"/>
  <feOffset in="dl" dx="${d}" dy="${d}" result="of"/><feFlood flood-color="${SHADOW}"/><feComposite in2="of" operator="in" result="sd"/>
  <feMerge><feMergeNode in="sd"/><feMergeNode in="wt"/></feMerge></filter>`;
// A character's body as a black silhouette, cut at the counter's back edge (y in the
// character's placed box): where its arms' outline must not be drawn.
const bodyMask = (p, yc) => `<clipPath id="${p}mc" clipPathUnits="userSpaceOnUse"><rect x="-600" y="-900" width="1600" height="${900 + yc}"/></clipPath>
  <mask id="${p}mk" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000"><rect x="-2000" y="-2000" width="5000" height="5000" fill="#FFFFFF"/>
  <g clip-path="url(#${p}mc)"><use href="#${p}rig" filter="url(#blk)"/></g></mask>`;
// Arms and hands: the masked outline under, the arms themselves over.
const armsLayer = (p, k, f) => `<g mask="url(#${p}mk)"><use href="#${p}fa" filter="url(#${f})"/></g><g id="${p}fa">${bhArms(p, k)}${bhHands(p, k)}</g>`;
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
  const bodies = [...scenes.map((s) => `<g transform="${place(s.cx, SC, CTOP)}"><g filter="url(#stkS)">${bhBody(s.p, s.look)}</g></g>`),
    ...[...LI, ...LE].map((l) => `<g transform="${place(l.cx, SL, LTOP)}"><g filter="url(#stkL)">${bhBody(l.p, l.look)}</g></g>`)].join('');
  // Props held under the arms (s.under) and over them (s.over) keep their own die-cut outline.
  const fronts = [...scenes.map((s) => `<g transform="${place(s.cx, SC, CTOP)}"><g filter="url(#stkS)"><g id="${s.p}fr">${s.under ? s.under(s.p) : ''}</g></g>
      ${armsLayer(s.p, s.look, 'stkSo')}<g filter="url(#stkS)"><g id="${s.p}fo">${s.over ? s.over(s.p) : ''}</g></g></g>`),
    ...[...LI, ...LE].map((l) => `<g transform="${place(l.cx, SL, LTOP)}">${armsLayer(l.p, l.look, 'stkLo')}</g>`)].join('');
  const masks = [...scenes.map((s) => bodyMask(s.p, (TT + 10 - CTOP) / SC)), ...[...LI, ...LE].map((l) => bodyMask(l.p, (TT + 10 - LTOP) / SL))].join('');
  const stage = `<svg class="abs" width="1080" height="1920" viewBox="0 0 1080 1920" style="left:0;top:0;overflow:visible;z-index:3">
    <defs><clipPath id="cpB"><rect x="-400" y="-600" width="1880" height="${TT + 120 + 600}"/></clipPath><clipPath id="cpF"><rect x="-400" y="-600" width="1880" height="${TT + 52 + 600}"/></clipPath>
      ${scenes.map((s, k) => `<radialGradient id="sg${k}"><stop offset="0" stop-color="${s.c}" stop-opacity=".38"/><stop offset=".55" stop-color="${s.c}" stop-opacity=".12"/><stop offset="1" stop-color="${s.c}" stop-opacity="0"/></radialGradient>`).join('')}
      ${stickerFilter('stkS', 5.5, 7)}${stickerFilter('stkL', 8, 10)}${stickerFilter('stkP', 8, 10)}${stickerOutline('stkSo', 5.5, 7)}${stickerOutline('stkLo', 8, 10)}
      <filter id="blk" x="-30%" y="-30%" width="160%" height="160%"><feFlood flood-color="#000000"/><feComposite in2="SourceAlpha" operator="in"/></filter>${masks}
      <radialGradient id="sgw"><stop offset="0" stop-color="${VSOFT}" stop-opacity=".22"/><stop offset="1" stop-color="${VSOFT}" stop-opacity="0"/></radialGradient></defs>
    <g id="stg">
      <circle id="spw" cx="540" cy="${TT - 200}" r="560" fill="url(#sgw)" opacity="0"/>
      ${scenes.map((s, k) => `<circle id="sp${k}" cx="${s.cx}" cy="${TT - 260}" r="520" fill="url(#sg${k})" opacity="0"/>`).join('')}
      ${scenes.map((s) => `<g id="${s.p}bk" opacity="0" filter="url(#stkP)">${s.back ? s.back(s.p) : ''}</g>`).join('')}
      <g clip-path="url(#cpB)">${bodies}</g>
      ${counter(SOLO ? 96 : 230)}
      ${scenes.map((s) => `<g id="${s.p}tb" opacity="0" filter="url(#stkP)">${s.table ? s.table(s.p) : ''}</g>`).join('')}
      <g clip-path="url(#cpF)">${fronts}</g>
      ${scenes.map((s) => `<g id="${s.p}tp" filter="url(#stkP)">${s.top ? s.top(s.p) : ''}</g>`).join('')}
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

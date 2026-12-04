// scene.js: rewards-explainer (16:9). Faire-style editorial look: cream paper, ink serif headlines, one green accent.
// "LocalPerks" is a SAMPLE brand; the website section is a mock UI that the client's own screen recordings replace.
const { ease } = P;
const S = (id) => P.cue(id).start;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
P.wait(Promise.all(['500', '600', '700', '800'].map((w) => document.fonts.load(`${w} 40px Inter`))));

const BG = '#F7F3EC', CARD = '#FFFFFF', EDGE = '#E6DFD3', INK = '#1D1B18', SUB = '#6E675C';
const GREEN = '#1F6B4E', GREEN2 = '#E3F0E9', GOLD = '#E9A93A', GOLD2 = '#FBF0DA', CORAL = '#E0694A', CORAL2 = '#FBE6DF', SKY = '#5B8DEF', SKY2 = '#E5EDFD';
const SANS = (w, s) => `${w} ${s}px Inter, "Segoe UI", Arial, sans-serif`;
const SERIF = (s, w = 500) => `${w} ${s}px Georgia, "Times New Roman", serif`;
const EMOJI = (s) => `${s}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;

let NOW = 0;
const since = (t0, d = 0.35) => clamp01((NOW - t0) / d);
const pop = (t0, d = 0.35) => { const k = since(t0, d); return k <= 0 ? 0 : ease.back(k); };
const sm = (t0, d = 0.5) => ease.inOut(since(t0, d));
const at = (w, cue, fb) => { const v = P.at(w, cue); return Number.isFinite(v) ? v : fb; };
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function txt(ctx, s, x, y, o = {}) { ctx.font = o.serif ? SERIF(o.s || 32, o.w || 500) : SANS(o.w || 600, o.s || 32); ctx.fillStyle = o.c || INK; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
function emoji(ctx, s, x, y, size) { ctx.font = EMOJI(size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#000'; ctx.fillText(s, x, y); }
function shadow(ctx, a = 0.10, b = 34, y = 12) { ctx.shadowColor = `rgba(40,30,15,${a})`; ctx.shadowBlur = b; ctx.shadowOffsetY = y; }
function noShadow(ctx) { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; }
function box(ctx, x, y, w, h, o = {}) { // top-left box
  ctx.save(); if (o.shadow !== false) shadow(ctx, o.sa ?? 0.1); rr(ctx, x, y, w, h, o.r ?? 18); ctx.fillStyle = o.fill || CARD; ctx.fill(); noShadow(ctx);
  if (o.edge !== null) { ctx.lineWidth = o.lw || 2; ctx.strokeStyle = o.edge || EDGE; ctx.stroke(); } ctx.restore();
}
function chip(ctx, s, x, y, o = {}) {
  const k = o.scale ?? 1; if (k <= 0) return; const size = o.s || 28; ctx.font = SANS(700, size);
  const w = ctx.measureText(s).width + 48, h = size + 28; ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(k, k);
  shadow(ctx, 0.1, 18, 6); rr(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = o.bg || CARD; ctx.fill(); noShadow(ctx);
  ctx.lineWidth = 2; ctx.strokeStyle = o.edge || EDGE; ctx.stroke(); txt(ctx, s, 0, 1, { w: 700, s: size, c: o.c || INK }); ctx.restore();
}
// a headline revealed word by word (rise + fade)
function headline(ctx, s, x, y, t0, o = {}) {
  const words = s.split(' '), size = o.s || 76; ctx.font = SERIF(size, o.w || 500);
  const sp = ctx.measureText(' ').width, ws = words.map((w) => ctx.measureText(w).width);
  const total = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  let cx = o.align === 'left' ? x : x - total / 2;
  words.forEach((w, i) => { const k = ease.out(since(t0 + i * (o.gap ?? 0.07), 0.45)); if (k > 0) {
    ctx.save(); ctx.globalAlpha *= k; ctx.font = SERIF(size, o.w || 500); ctx.fillStyle = (o.hi && o.hi.includes(i)) ? GREEN : (o.c || INK);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(w, cx, y + (1 - k) * 26); ctx.restore(); }
    cx += ws[i] + sp; });
}
function person(ctx, x, y, s, c, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s);
  ctx.fillStyle = c; rr(ctx, -16, -6, 32, 34, 14); ctx.fill(); ctx.fillStyle = '#F1C9A5'; ctx.beginPath(); ctx.arc(0, -20, 12, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
const SHIRTS = [CORAL, SKY, GOLD, GREEN, '#9B6BD6', '#3FA7A0'];

// ── the two businesses (busy 0..1) ─────────────────────────────────────────
function restaurant(ctx, x, y, w, h, busy, t0) {
  box(ctx, x, y, w, h, { r: 28 });
  ctx.save(); rr(ctx, x, y, w, h, 28); ctx.clip();
  ctx.fillStyle = '#F3E3CF'; ctx.fillRect(x, y, w, h * 0.42);                         // wall
  ctx.fillStyle = '#E9D3B6'; ctx.fillRect(x, y + h * 0.42, w, h * 0.58);             // floor
  for (let i = 0; i < 3; i++) { const wx = x + 70 + i * (w - 140) / 3 + 20; box(ctx, wx, y + 50, (w - 140) / 3 - 40, 120, { r: 10, fill: busy > 0.5 ? '#FFE7A8' : '#CFE0EA', edge: '#B89B78', shadow: false, lw: 6 }); }
  ctx.fillStyle = '#B5463A'; rr(ctx, x + w / 2 - 150, y + 14, 300, 30, 15); ctx.fill(); txt(ctx, "BELLA'S BISTRO", x + w / 2, y + 30, { s: 18, w: 800, c: '#fff' });
  const tables = [[0.22, 0.6], [0.5, 0.6], [0.78, 0.6], [0.22, 0.85], [0.5, 0.85], [0.78, 0.85]];
  tables.forEach(([fx, fy], i) => { const tx = x + w * fx, ty = y + h * fy;
    const k = busy > 0 ? pop(t0 + 0.15 + i * 0.12, 0.4) : 0;
    person(ctx, tx - 60, ty - 8, 1.5, SHIRTS[i % 6], k); person(ctx, tx + 60, ty - 8, 1.5, SHIRTS[(i + 3) % 6], k);
    ctx.fillStyle = '#8A5A3B'; ctx.beginPath(); ctx.ellipse(tx, ty + 10, 52, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(tx, ty + 6, 46, 15, 0, 0, Math.PI * 2); ctx.fill();
    if (k > 0) { ctx.save(); ctx.globalAlpha *= clamp01(k); emoji(ctx, ['🍝', '🍕', '🥗'][i % 3], tx, ty + 2, 24); ctx.restore(); } });
  ctx.restore();
}
function garage(ctx, x, y, w, h, busy, t0) {
  box(ctx, x, y, w, h, { r: 28 });
  ctx.save(); rr(ctx, x, y, w, h, 28); ctx.clip();
  ctx.fillStyle = '#DCE3EA'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#AEB8C2'; ctx.fillRect(x, y + h * 0.82, w, h * 0.18);
  ctx.fillStyle = '#2E3A46'; rr(ctx, x + w / 2 - 150, y + 14, 300, 30, 15); ctx.fill(); txt(ctx, 'MIKE’S AUTO', x + w / 2, y + 30, { s: 18, w: 800, c: '#fff' });
  for (let i = 0; i < 3; i++) { const bx = x + 40 + i * (w - 80) / 3, bw = (w - 80) / 3 - 24, by = y + 70, bh = h * 0.82 - 70;
    ctx.fillStyle = '#5A6672'; ctx.fillRect(bx, by, bw, bh);
    const k = busy > 0 ? ease.out(since(t0 + 0.2 + i * 0.25, 0.7)) : 0;
    const door = busy > 0 ? 1 - ease.out(since(t0 + i * 0.25, 0.5)) * 0.72 : 1;      // roller door lifts
    ctx.fillStyle = '#C9D1D9'; ctx.fillRect(bx, by, bw, bh * door);
    ctx.strokeStyle = '#AEB8C2'; ctx.lineWidth = 3; for (let ly = by + 18; ly < by + bh * door; ly += 22) { ctx.beginPath(); ctx.moveTo(bx, ly); ctx.lineTo(bx + bw, ly); ctx.stroke(); }
    if (k > 0) { const cx = lerp(bx - 260, bx + bw / 2, k), cy = by + bh - 34; ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
      ctx.fillStyle = [CORAL, SKY, GOLD][i]; rr(ctx, cx - 78, cy - 34, 156, 46, 14); ctx.fill(); rr(ctx, cx - 48, cy - 62, 96, 34, 12); ctx.fill();
      ctx.fillStyle = '#9FD3F5'; rr(ctx, cx - 38, cy - 56, 76, 24, 6); ctx.fill();
      ctx.fillStyle = '#222'; [cx - 46, cx + 46].forEach((wx) => { ctx.beginPath(); ctx.arc(wx, cy + 14, 16, 0, Math.PI * 2); ctx.fill(); }); ctx.restore();
      person(ctx, bx + bw - 26, by + bh - 40, 1.05, '#2F5D8A', pop(t0 + 0.8 + i * 0.25)); } }
  ctx.restore();
}
function counter(ctx, label, x, y, from, to, t0, d, c, c2) {
  const v = Math.round(lerp(from, to, ease.out(since(t0, d))));
  chip(ctx, `${label}  ${v}`, x, y, { scale: pop(t0 - 0.2), bg: c2, edge: c, c: c, s: 26 });
}

// ── logo ─────────────────────────────────────────────────────────────────────
function logo(ctx, x, y, k, size = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k * size, k * size);
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(-190, 0, 46, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 11 : 26, a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(-190 + Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill();
  ctx.font = SERIF(84, 600); ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('Local', -122, 4);
  const lw = ctx.measureText('Local').width; ctx.fillStyle = GREEN; ctx.fillText('Perks', -122 + lw, 4); ctx.restore(); }

// ── the website (mock UI; client screen recordings drop in here) ─────────────
const BW = 1480, BH = 790, BX = (1920 - BW) / 2, BY = 150;
const BIZ = [['Bella’s Bistro', 'Italian · 0.4 mi', '15% off', '#F2C6A0', '🍝'], ['Mike’s Auto', 'Auto repair · 1.1 mi', 'Free check', '#BFD3E6', '🔧'],
  ['Bean There', 'Café · 0.2 mi', '2-for-1', '#E8D5B5', '☕'], ['Glow Studio', 'Salon · 0.9 mi', '20% off', '#F3CFE0', '💇'],
  ['Green Basket', 'Grocer · 0.6 mi', '$5 off', '#CFE6C8', '🥕'], ['Fit Hub', 'Gym · 1.4 mi', '1 week free', '#D6D3F0', '🏋️'],
  ['Petal & Stem', 'Florist · 0.8 mi', '10% off', '#F6D9C9', '💐'], ['Slice Co.', 'Pizza · 0.3 mi', 'Free drink', '#F5E0A8', '🍕']];
function stars(ctx, x, y, n, s = 26) { ctx.font = EMOJI(s); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; for (let i = 0; i < n; i++) ctx.fillText('⭐', x + i * (s + 4), y); }

function pageDirectory(ctx, t) {
  const t0 = S('directory'), q = 'Restaurants near me', n = Math.floor(clamp01((t - t0 - 0.2) / 1.1) * q.length);
  box(ctx, 60, 40, BW - 120, 76, { r: 38, shadow: false, fill: '#F6F3EE' }); emoji(ctx, '🔍', 110, 78, 28);
  txt(ctx, q.slice(0, n) + ((t * 2) % 1 < 0.5 && n < q.length ? '|' : ''), 150, 79, { align: 'left', s: 30, w: 500, c: INK });
  chip(ctx, '📍 Near me', BW - 190, 78, { s: 22, bg: GREEN2, edge: GREEN, c: GREEN, scale: pop(t0 + 1.2) });
  const scroll = ease.inOut(clamp01((t - t0 - 1.8) / 2.0)) * 250;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 140, BW, BH - 190); ctx.clip(); ctx.translate(0, -scroll);
  BIZ.forEach(([name, meta, deal, col, em], i) => { const c = i % 4, r = Math.floor(i / 4), w = 310, h = 330, x = 60 + c * (w + 30), y = 160 + r * (h + 30);
    const k = pop(t0 + 0.5 + i * 0.09, 0.4); if (k <= 0) return; ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-w / 2, -h / 2);
    box(ctx, 0, 0, w, h, { r: 20 }); ctx.save(); rr(ctx, 0, 0, w, 180, [20, 20, 0, 0]); ctx.fillStyle = col; ctx.fill(); ctx.restore(); emoji(ctx, em, w / 2, 90, 72);
    txt(ctx, name, 24, 220, { align: 'left', s: 28, w: 700 }); txt(ctx, meta, 24, 258, { align: 'left', s: 21, w: 500, c: SUB });
    chip(ctx, deal, 24 + 70, 300, { s: 20, bg: GOLD2, edge: GOLD, c: '#8A5A0A' }); ctx.restore(); });
  ctx.restore();
}
function pageProfile(ctx, t) {
  const t0 = S('profile');
  ctx.save(); rr(ctx, 60, 40, BW - 120, 300, 22); ctx.clip(); const g = ctx.createLinearGradient(0, 40, 0, 340); g.addColorStop(0, '#F2C6A0'); g.addColorStop(1, '#E39E73'); ctx.fillStyle = g; ctx.fillRect(60, 40, BW - 120, 300);
  emoji(ctx, '🍝', 360, 190, 150); emoji(ctx, '🍷', 1120, 200, 120); ctx.restore();
  txt(ctx, 'Bella’s Bistro', 60, 400, { align: 'left', serif: true, s: 64, w: 600 });
  txt(ctx, 'Family-run Italian kitchen · Downtown', 60, 455, { align: 'left', s: 26, w: 500, c: SUB });
  const ph = at('photos', 'profile', t0 + 1.5), hr = at('hours', 'profile', t0 + 2.2), rv = at('reviews', 'profile', t0 + 2.8);
  // photos
  ['🥖', '🍰', '🧀', '🍕'].forEach((e, i) => { const k = pop(ph + i * 0.1); if (k <= 0) return; ctx.save(); ctx.translate(120 + i * 150, 590); ctx.scale(k, k);
    box(ctx, -62, -62, 124, 124, { r: 16, fill: ['#F6E3C6', '#F3D3DA', '#F7EBB8', '#F5D6B8'][i] }); emoji(ctx, e, 0, 0, 60); ctx.restore(); });
  chip(ctx, '📸 Photos', 330, 700, { s: 22, scale: pop(ph), bg: SKY2, edge: SKY, c: '#2C56B0' });
  // hours
  const hk = pop(hr); if (hk > 0) { ctx.save(); ctx.globalAlpha *= clamp01(hk); box(ctx, 720, 520, 300, 200, { r: 18 }); txt(ctx, '🕒 Hours', 750, 556, { align: 'left', s: 24, w: 700 });
    [['Mon–Thu', '11–9'], ['Fri–Sat', '11–11'], ['Sun', '12–8']].forEach(([d, h], i) => { txt(ctx, d, 750, 604 + i * 38, { align: 'left', s: 22, w: 500, c: SUB }); txt(ctx, h, 990, 604 + i * 38, { align: 'right', s: 22, w: 700 }); }); ctx.restore(); }
  // reviews
  const rk = pop(rv); if (rk > 0) { ctx.save(); ctx.translate(1230, 620); ctx.scale(rk, rk); box(ctx, -190, -100, 380, 200, { r: 18, fill: GOLD2, edge: GOLD });
    txt(ctx, '4.9', -160, -48, { align: 'left', serif: true, s: 64, w: 600 }); stars(ctx, -60, -46, 5, 24);
    txt(ctx, '“Best pasta in town!”', -160, 20, { align: 'left', s: 24, w: 600, c: '#6B4A0A' }); txt(ctx, '212 reviews', -160, 62, { align: 'left', s: 20, w: 500, c: SUB }); ctx.restore(); }
}
function pageOffers(ctx, t) {
  const t0 = S('offers'), rd = at('redeem', 'offers', t0 + 3.2);
  txt(ctx, 'Member offers', 60, 90, { align: 'left', serif: true, s: 56, w: 600 });
  const OFF = [['20% off dinner for two', 'Bella’s Bistro', CORAL, CORAL2, '🍝'], ['Free oil check with any service', 'Mike’s Auto', SKY, SKY2, '🔧'], ['2-for-1 coffee, weekdays', 'Bean There', GOLD, GOLD2, '☕']];
  OFF.forEach(([title, who, c, c2, em], i) => { const k = pop(t0 + 0.4 + i * 0.35, 0.45); if (k <= 0) return; const y = 170 + i * 165;
    ctx.save(); ctx.translate(60 + (1 - clamp01(k)) * -80, y); ctx.globalAlpha *= clamp01(k); box(ctx, 0, 0, 860, 140, { r: 20 });
    ctx.fillStyle = c2; rr(ctx, 20, 20, 100, 100, 16); ctx.fill(); emoji(ctx, em, 70, 70, 50);
    txt(ctx, title, 150, 55, { align: 'left', s: 30, w: 700 }); txt(ctx, who, 150, 98, { align: 'left', s: 22, w: 500, c: SUB });
    chip(ctx, 'Claim', 770, 70, { s: 22, bg: c, edge: c, c: '#fff' }); ctx.restore(); });
  // phone with the redeemed pass
  const pk = ease.out(since(t0 + 1.2, 0.6)); if (pk <= 0) return; ctx.save(); ctx.translate(1180, lerp(900, 380, pk));
  box(ctx, -150, -300, 300, 600, { r: 44, fill: INK, edge: null }); box(ctx, -134, -284, 268, 568, { r: 32, shadow: false, edge: null });
  txt(ctx, 'Your pass', 0, -230, { s: 26, w: 700 }); txt(ctx, '20% off dinner', 0, -190, { s: 22, w: 500, c: SUB });
  ctx.fillStyle = INK; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if ((i * 7 + j * 3 + i * j) % 3 !== 0 || (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5)) ctx.fillRect(-90 + i * 20, -140 + j * 20, 18, 18);
  const rk = pop(rd, 0.4); if (rk > 0) { ctx.save(); ctx.translate(0, 150); ctx.rotate(-0.12); ctx.scale(lerp(1.8, 1, clamp01(rk)), lerp(1.8, 1, clamp01(rk))); ctx.globalAlpha *= clamp01(rk);
    ctx.strokeStyle = GREEN; ctx.lineWidth = 6; rr(ctx, -110, -40, 220, 80, 14); ctx.stroke(); txt(ctx, 'REDEEMED ✓', 0, 2, { s: 30, w: 800, c: GREEN }); ctx.restore(); }
  ctx.restore();
}
function pageSignup(ctx, t) {
  const t0 = S('signup');
  txt(ctx, 'List your business', BW / 2, 90, { serif: true, s: 56, w: 600 });
  [1, 2, 3].forEach((n, i) => { const on = t > t0 + 0.3 + i * 0.6; ctx.fillStyle = on ? GREEN : '#E4DED3'; ctx.beginPath(); ctx.arc(BW / 2 - 120 + i * 120, 160, 22, 0, Math.PI * 2); ctx.fill(); txt(ctx, on && t > t0 + 0.9 + i * 0.6 ? '✓' : String(n), BW / 2 - 120 + i * 120, 161, { s: 22, w: 800, c: on ? '#fff' : SUB }); });
  const F = [['Business name', 'Bella’s Bistro'], ['Category', 'Restaurant'], ['Email', 'hello@bellas.com']];
  F.forEach(([l, v], i) => { const y = 230 + i * 120, ts = t0 + 0.2 + i * 0.55, n = Math.floor(clamp01((t - ts) / 0.5) * v.length);
    txt(ctx, l, BW / 2 - 330, y, { align: 'left', s: 22, w: 600, c: SUB }); box(ctx, BW / 2 - 330, y + 18, 660, 64, { r: 14, shadow: false, fill: '#FBF9F5', edge: n > 0 ? GREEN : EDGE });
    txt(ctx, v.slice(0, n), BW / 2 - 306, y + 51, { align: 'left', s: 26, w: 500 }); });
  const bt = t0 + 1.9, press = since(bt, 0.15) - since(bt + 0.15, 0.15), live = pop(bt + 0.3, 0.45);
  ctx.save(); ctx.translate(BW / 2, 640); ctx.scale(1 - press * 0.06, 1 - press * 0.06); shadow(ctx, 0.15); rr(ctx, -330, -40, 660, 80, 40); ctx.fillStyle = GREEN; ctx.fill(); noShadow(ctx);
  txt(ctx, live > 0 ? "🎉  You're live!" : 'Create my listing', 0, 2, { s: 30, w: 700, c: '#fff' }); ctx.restore();
}
const PAGES = { how: pageDirectory, directory: pageDirectory, profile: pageProfile, offers: pageOffers, signup: pageSignup };
const TABS = [['Directory', 'directory'], ['Profiles', 'profile'], ['Offers', 'offers'], ['Join', 'signup']];
const LABELS = { directory: ['01', 'Get discovered'], profile: ['02', 'Show who you are'], offers: ['03', 'Post exclusive offers'], signup: ['04', 'Join in minutes'] };

function website(ctx, t, id) {
  const t0 = S('how'), up = ease.out(since(t0, 0.7));
  // camera: gentle push-in on the profile's reviews, settle elsewhere
  const zoom = 1;
  ctx.save(); ctx.translate(1150, 820 + (1 - up) * 700); ctx.scale(zoom, zoom); ctx.translate(-1150, -820);
  ctx.translate(BX, BY);
  box(ctx, 0, 0, BW, BH, { r: 26, sa: 0.16 });
  ctx.fillStyle = '#EFEAE2'; rr(ctx, 0, 0, BW, 64, [26, 26, 0, 0]); ctx.fill();
  ['#E86A5A', '#F2B544', '#5DBB63'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(34 + i * 28, 32, 9, 0, Math.PI * 2); ctx.fill(); });
  box(ctx, 140, 14, 520, 36, { r: 18, shadow: false, edge: null }); txt(ctx, '🔒 localperks.com', 160, 33, { align: 'left', s: 19, w: 500, c: SUB });
  // nav with moving underline
  const ix = Math.max(0, TABS.findIndex(([, c]) => c === (id === 'how' ? 'directory' : id)));
  TABS.forEach(([n], i) => txt(ctx, n, 820 + i * 160, 33, { s: 21, w: i === ix ? 800 : 500, c: i === ix ? GREEN : SUB }));
  const ux = 820 + ix * 160; ctx.fillStyle = GREEN; rr(ctx, ux - 45, 52, 90, 5, 3); ctx.fill();
  // page with slide transition
  ctx.save(); rr(ctx, 0, 64, BW, BH - 64, [0, 0, 26, 26]); ctx.clip(); ctx.translate(0, 64);
  const k = id === 'how' || id === 'directory' ? 1 : ease.out(since(S(id), 0.5));
  const prev = { profile: 'directory', offers: 'profile', signup: 'offers' }[id];
  if (prev && k < 1) { ctx.save(); ctx.translate(-k * BW * 0.35, 0); ctx.globalAlpha *= 1 - k; PAGES[prev](ctx, t); ctx.restore(); }
  ctx.save(); ctx.translate((1 - k) * BW * 0.35, 0); ctx.globalAlpha *= k; PAGES[id](ctx, t); ctx.restore();
  ctx.restore(); ctx.restore();
  // overlay label (outside the zoom)
  const L = LABELS[id]; if (L) { const lk = pop(S(id) + 0.1, 0.45); if (lk > 0) { ctx.save(); ctx.translate(140, 92); ctx.scale(lk, lk);
    ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill(); txt(ctx, L[0], 0, 1, { s: 24, w: 800, c: '#fff' });
    txt(ctx, L[1], 54, 2, { align: 'left', serif: true, s: 50, w: 600 }); ctx.restore(); } }
  if (id === 'how') headline(ctx, 'Here’s how it works.', 960, 90, t0, { s: 56, hi: [2] });
}

// ── scenes ─────────────────────────────────────────────────────────────────
const SCENES = {
  challenge(ctx, t) {
    const a = S('challenge'), b = S('challenge2');
    restaurant(ctx, 110, 300, 820, 600, 0); garage(ctx, 990, 300, 820, 600, 0);
    chip(ctx, '🍽️  0 reservations tonight', 520, 860, { scale: pop(a + 0.6), bg: CORAL2, edge: CORAL, c: '#9A3E1C', rot: -2 });
    chip(ctx, '🔧  0 bookings today', 1400, 860, { scale: pop(a + 1.6), bg: SKY2, edge: SKY, c: '#2C56B0', rot: 2 });
    if (t < b) { headline(ctx, 'Empty tables.', 520, 190, a + 0.1, { s: 80 }); headline(ctx, 'Quiet service bays.', 1400, 190, at('Quiet', 'challenge', a + 1.2), { s: 80 }); }
    else { ctx.save(); ctx.globalAlpha *= 1 - since(b, 0.2); headline(ctx, 'Empty tables.', 520, 190, -9, { s: 80 }); headline(ctx, 'Quiet service bays.', 1400, 190, -9, { s: 80 }); ctx.restore();
      headline(ctx, 'Finding new customers is harder than ever.', 960, 190, b + 0.2, { s: 76, hi: [1, 2] });
      // sales graph dipping
      const gk = sm(b + 0.8, 1.4); if (gk > 0) { ctx.save(); ctx.translate(960, 560); box(ctx, -170, -110, 340, 220, { r: 20 }); txt(ctx, 'Monthly sales', -140, -76, { align: 'left', s: 22, w: 700, c: SUB });
        const pts = [[-130, -30], [-70, -10], [-10, 10], [50, 40], [130, 80]]; ctx.strokeStyle = CORAL; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
        const m = gk * (pts.length - 1); for (let i = 0; i <= Math.floor(m); i++) ctx.lineTo(...pts[i]); const f = m - Math.floor(m); if (f > 0) ctx.lineTo(lerp(pts[Math.floor(m)][0], pts[Math.ceil(m)][0], f), lerp(pts[Math.floor(m)][1], pts[Math.ceil(m)][1], f)); ctx.stroke();
        txt(ctx, '▼ 32%', 120, -76, { align: 'right', s: 24, w: 800, c: CORAL }); ctx.restore(); } }
  },
  solution(ctx, t) {
    const a = S('solution'), lk = pop(at('LocalPerks', 'solution', a + 1.0), 0.55);
    const th = at('thousands', 'solution', a + 4.2), kb = at('coming', 'solution', a + 7.2);
    // map pins (local shoppers) radiating out
    for (let i = 0; i < 26; i++) { const ang = i * 2.399, r = 260 + (i * 53) % 360, x = 960 + Math.cos(ang) * r * 1.6, y = 540 + Math.sin(ang) * r * 0.9;
      const k = pop(th + (i % 13) * 0.05, 0.35); if (k <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); person(ctx, 0, 0, 1.1, SHIRTS[i % 6]); ctx.restore(); }
    const lift = ease.inOut(since(th - 0.4, 0.6)) * 70;
    logo(ctx, 1000, 470 - lift, lk, 1.15);
    headline(ctx, 'The rewards program for local business', 960, 590 - lift, at('rewards', 'solution', a + 2), { s: 46, c: SUB, gap: 0.05 });
    if (t > th) chip(ctx, '👥  Thousands of local shoppers', 760, 660, { scale: pop(th + 0.3), bg: GREEN2, edge: GREEN, c: GREEN, s: 30 });
    if (t > kb - 0.3) { chip(ctx, '🔁  Coming back again', 1180, 660, { scale: pop(kb - 0.2), bg: GOLD2, edge: GOLD, c: '#8A5A0A', s: 30, rot: 2 }); }
  },
  site(ctx, t, id) { website(ctx, t, id); },
  result(ctx, t) {
    const a = S('result'), f = at('Fuller', 'result', a + 0.9), bz = at('Busier', 'result', a + 2.2), rt = at('return', 'result', a + 4.3);
    restaurant(ctx, 110, 300, 820, 600, 1, f - 0.2); garage(ctx, 990, 300, 820, 600, 1, bz - 0.3);
    counter(ctx, '🍽️ Reservations', 520, 860, 0, 86, f, 2.2, GREEN, GREEN2); counter(ctx, '🔧 Bookings', 1400, 860, 0, 24, bz, 2.0, GREEN, GREEN2);
    if (t < rt - 0.15) { headline(ctx, 'The result?', 960, 110, a, { s: 52, c: SUB }); headline(ctx, 'Fuller tables.', 520, 210, f, { s: 80, hi: [0] }); headline(ctx, 'Busier bays.', 1400, 210, bz, { s: 80, hi: [0] }); }
    else headline(ctx, 'Customers who return again and again.', 960, 180, rt - 0.15, { s: 76, hi: [3, 4, 5] });
  },
  cta(ctx, t) {
    const a = S('cta'), w = at('localperks', 'cta', a + 1.6), g = at('Grow', 'cta', a + 3.5);
    const glow = ctx.createRadialGradient(960, 480, 50, 960, 480, 800); glow.addColorStop(0, 'rgba(31,107,78,0.10)'); glow.addColorStop(1, 'rgba(31,107,78,0)'); ctx.fillStyle = glow; ctx.fillRect(0, 0, 1920, 1080);
    logo(ctx, 1010, 330, pop(a + 0.1, 0.55), 1.4);
    headline(ctx, 'Grow with your community.', 960, 470, g, { s: 64, hi: [3] });
    const uk = pop(w, 0.4); if (uk > 0) { ctx.save(); ctx.translate(960, 600); ctx.scale(uk, uk); txt(ctx, 'localperks.com', 0, 0, { s: 46, w: 600, c: SUB }); ctx.restore(); }
    const bk = pop(w + 0.6, 0.45); if (bk > 0) { const pulse = 1 + Math.sin((t - w) * 4) * 0.02 * clamp01(t - w - 1);
      ctx.save(); ctx.translate(960, 730); ctx.scale(bk * pulse, bk * pulse); shadow(ctx, 0.2, 30, 10); rr(ctx, -260, -50, 520, 100, 50); ctx.fillStyle = GREEN; ctx.fill(); noShadow(ctx);
      txt(ctx, 'Join free today  →', 0, 2, { s: 36, w: 700, c: '#fff' }); ctx.restore(); }
  },
};
const GROUP = { challenge: 'challenge', challenge2: 'challenge', solution: 'solution', how: 'site', directory: 'site', profile: 'site', offers: 'site', signup: 'site', result: 'result', cta: 'cta' };
const GSTART = {}; Object.keys(GROUP).forEach((id) => { const gname = GROUP[id]; if (!(gname in GSTART)) GSTART[gname] = id; });

// ── captions: ink on a white pill ────────────────────────────────────────────
let CHUNKS = null;
function captions(ctx, t) {
  if (!CHUNKS) { CHUNKS = []; let cur = [];
    P.words.forEach((w, i) => { cur.push(w); const n = P.words[i + 1];
      if (!n || cur.length >= 6 || /[.,!?;:"]$/.test(w.text) || n.start - w.end > 0.3) { CHUNKS.push(cur); cur = []; } }); }
  const i = CHUNKS.findIndex((c, k) => t >= c[0].start && t < (CHUNKS[k + 1] ? CHUNKS[k + 1][0].start : c[c.length - 1].end + 0.5));
  if (i < 0) return;
  const s = CHUNKS[i].map((w) => w.text).join(' ').replace(/[,;:]$/, '').replace('localperks dot com', 'localperks.com');
  ctx.font = SANS(700, 36); const W = ctx.measureText(s).width;
  ctx.save(); shadow(ctx, 0.14, 20, 6); rr(ctx, 960 - W / 2 - 26, 1010 - 31, W + 52, 62, 31); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.fill(); noShadow(ctx);
  txt(ctx, s, 960, 1011, { w: 700, s: 36 }); ctx.restore();
}

// ── the frame ───────────────────────────────────────────────────────────────
const ORDER = Object.keys(GROUP);
Eduba.frame({ overlay: true, step: 30, draw(g, t) {
  NOW = t; const ctx = g.photo.ctx;
  ctx.fillStyle = BG; ctx.fillRect(0, 0, 1920, 1080);
  let id = ORDER[0]; for (const k of ORDER) if (t >= S(k)) id = k;
  const grp = GROUP[id], gs = S(GSTART[grp]);
  const k = grp === 'challenge' ? 1 : ease.out(clamp01((t - gs) / 0.4));
  ctx.save(); ctx.globalAlpha = k; ctx.translate(960, 540); ctx.scale(lerp(1.04, 1, k), lerp(1.04, 1, k)); ctx.translate(-960, -540);
  SCENES[grp](ctx, t, id); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.55; txt(ctx, 'Sample brand · mock UI', 1890, 40, { align: 'right', s: 16, w: 600, c: SUB }); ctx.restore();
  captions(ctx, t);
} });

// scene.js: wordpress-refresh-sample (16:9, silent). Dark terminal-green look to match the flowchart.
// Authored illustration: a SAMPLE page (not the client's site), labelled on screen.
const { ease } = P;
const S = (id) => P.cue(id).start;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
P.wait(Promise.all(['500', '600', '700', '800'].map((w) => document.fonts.load(`${w} 40px Inter`))));

const BG = '#0B0F0E', CARD = '#141A18', EDGE = '#26302C', INK = '#E5E7EB', SUB = '#94A3B8';
const GREEN = '#22C55E', AMBER = '#F5B544', RED = '#EF4444';
const SANS = (w, s) => `${w} ${s}px Inter, "Segoe UI", Arial, sans-serif`;
const SERIF = (s, w = 400) => `${w} ${s}px Georgia, "Times New Roman", serif`;

let NOW = 0;
const since = (t0, d = 0.35) => clamp01((NOW - t0) / d);
const pop = (t0, d = 0.35) => { const k = since(t0, d); return k <= 0 ? 0 : ease.back(k); };
const sm = (t0, d = 0.5) => ease.inOut(since(t0, d));
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function txt(ctx, s, x, y, o = {}) { ctx.font = o.font || SANS(o.w || 600, o.s || 32); ctx.fillStyle = o.c || INK; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
function shadow(ctx, a = 0.4, b = 30, y = 10) { ctx.shadowColor = `rgba(0,0,0,${a})`; ctx.shadowBlur = b; ctx.shadowOffsetY = y; }
function noShadow(ctx) { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; }
function box(ctx, x, y, w, h, o = {}) {
  ctx.save(); if (o.shadow !== false) shadow(ctx); rr(ctx, x, y, w, h, o.r ?? 18); ctx.fillStyle = o.fill || CARD; ctx.fill(); noShadow(ctx);
  ctx.lineWidth = o.lw || 2; ctx.strokeStyle = o.edge || EDGE; ctx.stroke(); ctx.restore();
}
function chip(ctx, s, x, y, k, o = {}) {
  if (k <= 0) return; const size = o.s || 24; ctx.font = SANS(700, size);
  const w = ctx.measureText(s).width + 44, h = size + 24; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  rr(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = o.bg || CARD; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = o.edge || EDGE; ctx.stroke();
  txt(ctx, s, 0, 1, { w: 700, s: size, c: o.c || INK }); ctx.restore();
}
function headline(ctx, s, t0, o = {}) {
  const words = s.split(' '), size = o.s || 56, y = o.y || 90; ctx.font = SANS(800, size);
  const sp = ctx.measureText(' ').width, ws = words.map((w) => ctx.measureText(w).width);
  let cx = 960 - (ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1)) / 2;
  words.forEach((w, i) => { const k = ease.out(since(t0 + i * 0.07, 0.45)); if (k > 0) {
    ctx.save(); ctx.globalAlpha *= k; ctx.font = SANS(800, size); ctx.fillStyle = (o.hi && o.hi.includes(i)) ? GREEN : INK;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(w, cx, y + (1 - k) * 24); ctx.restore(); }
    cx += ws[i] + sp; });
}
function check(ctx, x, y, k, c = GREEN) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#06210F'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-2, 7); ctx.lineTo(9, -7); ctx.stroke(); ctx.restore(); }

// ── the sample page, before and after (drawn inside a browser window) ─────
const WIN = { x: 300, y: 160, w: 1320, h: 780 };
function browser(ctx, url) {
  box(ctx, WIN.x, WIN.y, WIN.w, WIN.h, { r: 18, fill: '#1B2220' });
  ['#EF4444', '#F5B544', '#22C55E'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(WIN.x + 28 + i * 24, WIN.y + 26, 7, 0, Math.PI * 2); ctx.fill(); });
  rr(ctx, WIN.x + 120, WIN.y + 12, 600, 28, 14); ctx.fillStyle = '#0F1513'; ctx.fill();
  txt(ctx, url, WIN.x + 140, WIN.y + 27, { s: 16, w: 500, c: SUB, align: 'left' });
}
const VIEW = { x: WIN.x + 2, y: WIN.y + 52, w: WIN.w - 4, h: WIN.h - 54 };
function pageBefore(ctx) {
  const { x, y, w, h } = VIEW; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#E8E3C8'; ctx.fillRect(x, y, w, 46);
  txt(ctx, 'HOME | ABOUT US | Our Services | contact | FAQ | blog | Gallery', x + 14, y + 23, { font: SERIF(17), c: '#1a1a8c', align: 'left' });
  txt(ctx, 'Welcome To Our Website!!', x + 30, y + 100, { font: SERIF(44, 700), c: '#B91C1C', align: 'left' });
  const para = ['We are a company that does many things for many clients and we have been in business for a long time and we',
    'would love to work with you on your next project so please contact us today for more information about our services',
    'and pricing. Click the link below to learn more about what we do and why our customers love us so much!!'];
  para.forEach((l, i) => txt(ctx, l, x + 30, y + 150 + i * 19, { font: SERIF(15), c: '#333', align: 'left' }));
  txt(ctx, 'click here', x + 30, y + 222, { font: SERIF(15), c: '#1d4ed8', align: 'left' }); ctx.fillStyle = '#1d4ed8'; ctx.fillRect(x + 30, y + 230, 64, 1.5);
  const cards = [[30, 270, 360, 210, '#F3F4F6'], [420, 300, 330, 260, '#FEF9C3'], [790, 262, 420, 190, '#E0F2FE']];
  cards.forEach(([cx, cy, cw, ch, c], i) => { ctx.fillStyle = c; ctx.fillRect(x + cx, y + cy, cw, ch); ctx.strokeStyle = '#999'; ctx.lineWidth = 1; ctx.strokeRect(x + cx, y + cy, cw, ch);
    txt(ctx, ['Service One', 'OUR SECOND SERVICE', 'service 3'][i], x + cx + 14, y + cy + 26, { font: i === 1 ? SANS(800, 20) : SERIF(22, 700), c: '#111', align: 'left' });
    for (let k = 0; k < 4; k++) { ctx.fillStyle = '#9CA3AF'; ctx.fillRect(x + cx + 14, y + cy + 56 + k * 18, cw * (0.85 - k * 0.12), 7); } });
  ctx.fillStyle = '#CBD5E1'; ctx.fillRect(x + 900, y + 520, 300, 170); txt(ctx, 'image', x + 1050, y + 605, { font: SERIF(18), c: '#64748B' });
  txt(ctx, 'Copyright 2014 - all rights reserved - Powered by WordPress', x + 30, y + h - 20, { font: SERIF(13), c: '#666', align: 'left' });
}
function pageAfter(ctx) {
  const { x, y, w, h } = VIEW; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#F8FAFC'; ctx.fillRect(x, y, w, 72); ctx.fillStyle = '#E5E7EB'; ctx.fillRect(x, y + 72, w, 1);
  ctx.fillStyle = '#0F766E'; rr(ctx, x + 40, y + 22, 28, 28, 8); ctx.fill(); txt(ctx, 'Sample Co.', x + 80, y + 37, { s: 20, w: 800, c: '#111827', align: 'left' });
  ctx.font = SANS(600, 17); let nx = x + w - 230;
  ['Contact', 'Blog', 'About', 'Services'].forEach((s) => { txt(ctx, s, nx, y + 37, { s: 17, w: 600, c: '#374151', align: 'right' }); ctx.font = SANS(600, 17); nx -= ctx.measureText(s).width + 44; });
  rr(ctx, x + w - 190, y + 18, 150, 38, 19); ctx.fillStyle = '#0F766E'; ctx.fill(); txt(ctx, 'Get a quote', x + w - 115, y + 37, { s: 16, w: 700, c: '#fff' });
  txt(ctx, 'Work with a team you can trust', x + 60, y + 150, { s: 46, w: 800, c: '#111827', align: 'left' });
  txt(ctx, 'Clear services, fair pricing and a quick reply. Here is what we do.', x + 60, y + 205, { s: 20, w: 500, c: '#4B5563', align: 'left' });
  rr(ctx, x + 60, y + 240, 190, 50, 12); ctx.fillStyle = '#0F766E'; ctx.fill(); txt(ctx, 'Contact us', x + 155, y + 265, { s: 18, w: 700, c: '#fff' });
  rr(ctx, x + 266, y + 240, 190, 50, 12); ctx.strokeStyle = '#D1D5DB'; ctx.lineWidth = 2; ctx.stroke(); txt(ctx, 'Our services', x + 361, y + 265, { s: 18, w: 600, c: '#111827' });
  const cw = (w - 120 - 60) / 3;
  ['Service one', 'Service two', 'Service three'].forEach((s, i) => { const cx = x + 60 + i * (cw + 30), cy = y + 340;
    rr(ctx, cx, cy, cw, 230, 16); ctx.fillStyle = '#F9FAFB'; ctx.fill(); ctx.strokeStyle = '#E5E7EB'; ctx.lineWidth = 2; ctx.stroke();
    rr(ctx, cx + 24, cy + 24, 44, 44, 12); ctx.fillStyle = '#CCFBF1'; ctx.fill();
    txt(ctx, s, cx + 24, cy + 100, { s: 22, w: 700, c: '#111827', align: 'left' });
    for (let k = 0; k < 3; k++) { ctx.fillStyle = '#D1D5DB'; rr(ctx, cx + 24, cy + 132 + k * 22, (cw - 48) * (1 - k * 0.15), 9, 4); ctx.fill(); }
    txt(ctx, 'Learn more →', cx + 24, cy + 205, { s: 16, w: 700, c: '#0F766E', align: 'left' }); });
  txt(ctx, '© Sample Co. · Privacy · Contact', x + 60, y + h - 26, { s: 14, w: 500, c: '#6B7280', align: 'left' });
}

// ── scenes ────────────────────────────────────────────────────────────────
const SCENES = {
  before(ctx, t) { const a = S('before');
    headline(ctx, 'Same content, just formatted', a + 0.2, { hi: [3] });
    browser(ctx, 'yourbusiness.com'); pageBefore(ctx);
    [['Mixed fonts', 640, 255], ['Cramped text', 1250, 330], ['Cards out of line', 1050, 760]].forEach(([s, x, y], i) =>
      chip(ctx, s, x, y, pop(a + 1.6 + i * 0.8, 0.4), { s: 22, c: '#7F1D1D', bg: '#FEE2E2', edge: '#FCA5A5' }));
  },
  after(ctx, t) { const a = S('after');
    headline(ctx, 'Same content, just formatted', a - 10, { hi: [3] });
    browser(ctx, 'yourbusiness.com');
    const p = sm(a + 0.3, 3.2), split = lerp(VIEW.x, VIEW.x + VIEW.w, p);
    pageBefore(ctx);
    ctx.save(); ctx.beginPath(); ctx.rect(VIEW.x, VIEW.y, split - VIEW.x, VIEW.h); ctx.clip(); pageAfter(ctx); ctx.restore();
    if (p > 0 && p < 1) { ctx.fillStyle = GREEN; ctx.fillRect(split - 2, VIEW.y, 4, VIEW.h);
      ctx.beginPath(); ctx.arc(split, VIEW.y + VIEW.h / 2, 22, 0, Math.PI * 2); ctx.fill(); txt(ctx, '‹ ›', split, VIEW.y + VIEW.h / 2 - 2, { s: 22, w: 800, c: '#06210F' }); }
    [['One font pair', 520, 1000], ['Even spacing', 960, 1000], ['Clear buttons', 1400, 1000]].forEach(([s, x, y], i) =>
      chip(ctx, s, x, y, pop(a + 3.6 + i * 0.6, 0.4), { s: 24, c: GREEN, edge: '#166534' }));
  },
  mobile(ctx, t) { const a = S('mobile');
    headline(ctx, 'Checked on every phone size', a + 0.1, { hi: [3] });
    const k = sm(a, 0.6), px = 760, py = lerp(1100, 170, k), pw = 400, ph = 820;
    ctx.save(); shadow(ctx, 0.5, 40, 14); rr(ctx, px, py, pw, ph, 52); ctx.fillStyle = '#1F2937'; ctx.fill(); noShadow(ctx);
    rr(ctx, px + 16, py + 16, pw - 32, ph - 32, 40); ctx.fillStyle = '#fff'; ctx.fill(); ctx.clip();
    const x = px + 16, y = py + 16, w = pw - 32;
    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(x, y, w, 70); ctx.fillStyle = '#0F766E'; rr(ctx, x + 22, y + 24, 24, 24, 7); ctx.fill();
    txt(ctx, 'Sample Co.', x + 56, y + 37, { s: 17, w: 800, c: '#111827', align: 'left' });
    for (let i = 0; i < 3; i++) { ctx.fillStyle = '#111827'; ctx.fillRect(x + w - 50, y + 26 + i * 9, 26, 3); }
    txt(ctx, 'Work with a team', x + 22, y + 120, { s: 28, w: 800, c: '#111827', align: 'left' }); txt(ctx, 'you can trust', x + 22, y + 155, { s: 28, w: 800, c: '#111827', align: 'left' });
    rr(ctx, x + 22, y + 190, w - 44, 50, 12); ctx.fillStyle = '#0F766E'; ctx.fill(); txt(ctx, 'Contact us', x + w / 2, y + 215, { s: 18, w: 700, c: '#fff' });
    for (let i = 0; i < 2; i++) { const cy = y + 270 + i * 200; rr(ctx, x + 22, cy, w - 44, 180, 14); ctx.fillStyle = '#F9FAFB'; ctx.fill(); ctx.strokeStyle = '#E5E7EB'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, ['Service one', 'Service two'][i], x + 42, cy + 40, { s: 20, w: 700, c: '#111827', align: 'left' });
      for (let j = 0; j < 3; j++) { ctx.fillStyle = '#D1D5DB'; rr(ctx, x + 42, cy + 70 + j * 22, (w - 84) * (1 - j * 0.15), 9, 4); ctx.fill(); } }
    ctx.restore();
    [['Menu works', 400], ['Forms work', 560], ['Images fit', 720]].forEach(([s, y], i) => { const kk = pop(a + 1.2 + i * 0.7, 0.4); if (kk <= 0) return;
      check(ctx, 1300, y, kk); txt(ctx, s, 1336, y, { s: 32, w: 700, align: 'left' }); });
  },
  move(ctx, t) { const a = S('move');
    headline(ctx, 'Moved to the new host, no downtime', a + 0.1, { hi: [5, 6] });
    const nodes = [['Old host', 'current site', 330], ['Full backup', 'files + database', 760], ['New host', 'staging copy, tested', 1190], ['Live', 'DNS switched', 1600]];
    nodes.forEach(([h, s, x], i) => { const k = pop(a + 0.4 + i * 1.3, 0.45); if (k <= 0) return; ctx.save(); ctx.translate(x, 430); ctx.scale(k, k);
      box(ctx, -170, -110, 340, 220, { r: 22, edge: i === 3 ? '#166534' : EDGE, lw: i === 3 ? 3 : 2 });
      ctx.fillStyle = i === 3 ? GREEN : '#334155'; rr(ctx, -40, -80, 80, 56, 10); ctx.fill();
      for (let j = 0; j < 3; j++) { ctx.fillStyle = i === 3 ? '#06210F' : '#94A3B8'; ctx.fillRect(-28, -70 + j * 15, 56, 6); }
      txt(ctx, h, 0, 20, { s: 32, w: 800 }); txt(ctx, s, 0, 62, { s: 21, w: 500, c: SUB }); ctx.restore();
      if (i > 0 && k >= 1) { const px = nodes[i - 1][2] + 180, qx = x - 180, pp = sm(a + 0.4 + i * 1.3 - 0.6, 0.6);
        ctx.strokeStyle = GREEN; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px, 430); ctx.lineTo(lerp(px, qx, pp), 430); ctx.stroke(); } });
    // uptime bar stays green
    const kb = pop(a + 1.2, 0.4); if (kb > 0) { box(ctx, 360, 700, 1200, 190, { r: 22 });
      txt(ctx, 'SITE UPTIME DURING THE MOVE', 410, 745, { s: 20, w: 700, c: SUB, align: 'left' });
      const p = clamp01((t - a - 1.4) / 6); rr(ctx, 410, 785, 1000, 36, 18); ctx.fillStyle = '#0F1513'; ctx.fill();
      rr(ctx, 410, 785, Math.max(36, 1000 * p), 36, 18); ctx.fillStyle = GREEN; ctx.fill();
      txt(ctx, '100%', 1500, 803, { s: 34, w: 800, c: GREEN }); txt(ctx, 'Visitors never see a broken page', 410, 855, { s: 22, w: 500, c: SUB, align: 'left' }); }
  },
  done(ctx, t) { const a = S('done');
    headline(ctx, 'A couple of hours, done properly', a + 0.1, { hi: [5] });
    box(ctx, 460, 190, 1000, 700, { r: 26 });
    ['Backup taken first', 'Layout and fonts formatted', 'Checked on phone and tablet', 'Copied to the new host and tested', 'DNS switched, email still working'].forEach((s, i) => {
      const y = 290 + i * 120, t0 = a + 0.4 + i * 0.7; if (since(t0) <= 0) return;
      check(ctx, 540, y, pop(t0 + 0.3, 0.35)); const n = Math.floor(s.length * clamp01((t - t0) / 0.5));
      txt(ctx, s.slice(0, n), 590, y, { s: 34, w: 600, align: 'left' }); });
  },
};

const ORDER = ['before', 'after', 'mobile', 'move', 'done'];
Eduba.frame({ overlay: true, step: 30, draw(g, t) {
  NOW = t; const ctx = g.photo.ctx;
  ctx.fillStyle = BG; ctx.fillRect(0, 0, 1920, 1080);
  let id = ORDER[0]; for (const k of ORDER) if (t >= S(k)) id = k;
  const k = id === 'before' || id === 'after' ? 1 : ease.out(clamp01((t - S(id)) / 0.4));
  ctx.save(); ctx.globalAlpha = k; ctx.translate(960, 540); ctx.scale(lerp(1.04, 1, k), lerp(1.04, 1, k)); ctx.translate(-960, -540);
  SCENES[id](ctx, t); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.6; txt(ctx, 'Sample page, not your site', 1890, 1052, { align: 'right', s: 16, w: 600, c: SUB }); ctx.restore();
} });

// scene.js: football-cv-sample (16:9, silent). Analytics look: deep navy, pitch green, one amber highlight.
// Authored illustration. Numbers are SAMPLE values, labelled on screen; the steps come from the client's own report.
const { ease } = P;
const S = (id) => P.cue(id).start;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
P.wait(Promise.all(['500', '600', '700', '800'].map((w) => document.fonts.load(`${w} 40px Inter`))));

const BG = '#0E1726', CARD = '#16233A', EDGE = '#263A5A', INK = '#EEF3FA', SUB = '#93A4BF';
const GRASS = '#2F7A47', GRASS2 = '#2A6E40', LINE = 'rgba(255,255,255,0.75)';
const RED = '#E5534B', BLUE = '#4D8DF7', AMBER = '#F5B544', GREEN = '#3FCB7E';
const SANS = (w, s) => `${w} ${s}px Inter, "Segoe UI", Arial, sans-serif`;

let NOW = 0;
const since = (t0, d = 0.35) => clamp01((NOW - t0) / d);
const pop = (t0, d = 0.35) => { const k = since(t0, d); return k <= 0 ? 0 : ease.back(k); };
const sm = (t0, d = 0.5) => ease.inOut(since(t0, d));
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function txt(ctx, s, x, y, o = {}) { ctx.font = SANS(o.w || 600, o.s || 32); ctx.fillStyle = o.c || INK; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
function shadow(ctx, a = 0.35, b = 30, y = 10) { ctx.shadowColor = `rgba(0,0,0,${a})`; ctx.shadowBlur = b; ctx.shadowOffsetY = y; }
function noShadow(ctx) { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; }
function box(ctx, x, y, w, h, o = {}) {
  ctx.save(); if (o.shadow !== false) shadow(ctx); rr(ctx, x, y, w, h, o.r ?? 18); ctx.fillStyle = o.fill || CARD; ctx.fill(); noShadow(ctx);
  ctx.lineWidth = o.lw || 2; ctx.strokeStyle = o.edge || EDGE; ctx.stroke(); ctx.restore();
}
function chip(ctx, s, x, y, k, o = {}) {
  if (k <= 0) return; const size = o.s || 26; ctx.font = SANS(700, size);
  const w = ctx.measureText(s).width + 44, h = size + 24; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  rr(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = o.bg || CARD; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = o.edge || EDGE; ctx.stroke();
  txt(ctx, s, 0, 1, { w: 700, s: size, c: o.c || INK }); ctx.restore();
}
function headline(ctx, s, t0, o = {}) {
  const words = s.split(' '), size = o.s || 60, y = o.y || 115; ctx.font = SANS(800, size);
  const sp = ctx.measureText(' ').width, ws = words.map((w) => ctx.measureText(w).width);
  let cx = 960 - (ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1)) / 2;
  words.forEach((w, i) => { const k = ease.out(since(t0 + i * 0.07, 0.45)); if (k > 0) {
    ctx.save(); ctx.globalAlpha *= k; ctx.font = SANS(800, size); ctx.fillStyle = (o.hi && o.hi.includes(i)) ? AMBER : INK;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(w, cx, y + (1 - k) * 24); ctx.restore(); }
    cx += ws[i] + sp; });
}
function step(ctx, n, t0) { chip(ctx, `STEP ${n}`, 960, 46, pop(t0, 0.4), { s: 20, c: AMBER, edge: '#5B4517' }); }

// ── the match: 12 players and a ball moving on the pitch (u, v in 0..1) ─────
const PL = Array.from({ length: 12 }, (_, i) => ({ team: i < 6 ? RED : BLUE, n: [7, 10, 4, 9, 2, 11, 8, 5, 14, 3, 6, 19][i],
  u: [0.22, 0.38, 0.30, 0.52, 0.15, 0.44, 0.62, 0.70, 0.56, 0.80, 0.48, 0.66][i], v: [0.30, 0.55, 0.78, 0.40, 0.62, 0.20, 0.35, 0.60, 0.72, 0.45, 0.88, 0.15][i] }));
function ppos(p, i, t) { return [p.u + 0.05 * Math.sin(t * 0.55 + i * 1.7), p.v + 0.04 * Math.cos(t * 0.45 + i * 2.3)]; }
const VIEW = { x: 260, y: 200, w: 1400, h: 720 };
function cam(u, v) { const top = VIEW.y + 70, bot = VIEW.y + VIEW.h - 30, y = lerp(top, bot, v), half = lerp(430, 760, v); return [960 + (u - 0.5) * 2 * half, y, lerp(0.7, 1.25, v)]; }
function pitchCam(ctx) {
  ctx.fillStyle = '#1B3A2A'; ctx.fillRect(VIEW.x, VIEW.y, VIEW.w, VIEW.h);
  for (let s = 0; s < 8; s++) { const a = cam(s / 8, 0), b = cam((s + 1) / 8, 0), d = cam((s + 1) / 8, 1), e = cam(s / 8, 1);
    ctx.fillStyle = s % 2 ? GRASS : GRASS2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(d[0], d[1]); ctx.lineTo(e[0], e[1]); ctx.fill(); }
  const c = [cam(0, 0), cam(1, 0), cam(1, 1), cam(0, 1)];
  ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); c.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke();
  const m0 = cam(0.5, 0), m1 = cam(0.5, 1); ctx.beginPath(); ctx.moveTo(m0[0], m0[1]); ctx.lineTo(m1[0], m1[1]); ctx.stroke();
  const cc = cam(0.5, 0.5); ctx.beginPath(); ctx.ellipse(cc[0], cc[1], 150, 62, 0, 0, Math.PI * 2); ctx.stroke();
}
function playerCam(ctx, p, i, t) { const [u, v] = ppos(p, i, t), [x, y, k] = cam(u, v);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(x, y + 2, 14 * k, 5 * k, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = p.team; rr(ctx, x - 10 * k, y - 40 * k, 20 * k, 26 * k, 6 * k); ctx.fill();
  ctx.fillStyle = '#1D2533'; ctx.fillRect(x - 8 * k, y - 15 * k, 6 * k, 15 * k); ctx.fillRect(x + 2 * k, y - 15 * k, 6 * k, 15 * k);
  ctx.fillStyle = '#E8C4A0'; ctx.beginPath(); ctx.arc(x, y - 47 * k, 8 * k, 0, Math.PI * 2); ctx.fill();
  return [x, y, k];
}
function ballCam(t) { return cam(0.5 + 0.2 * Math.sin(t * 0.7), 0.5 + 0.18 * Math.sin(t * 1.1)); }
function grain(ctx, amt) { const f = Math.floor(NOW * 12); for (let i = 0; i < 900 * amt; i++) {
  const r = Math.abs(Math.sin(f * 91.7 + i * 12.9898) * 43758.5453) % 1, q = Math.abs(Math.sin(f * 37.1 + i * 78.233) * 12543.31) % 1;
  ctx.fillStyle = `rgba(255,255,255,${0.05 + 0.1 * ((r * 7) % 1)})`; ctx.fillRect(VIEW.x + r * VIEW.w, VIEW.y + q * VIEW.h, 3, 3); } }
function match(ctx, t, o = {}) {
  ctx.save(); shadow(ctx, 0.5, 40, 14); rr(ctx, VIEW.x, VIEW.y, VIEW.w, VIEW.h, 22); ctx.fillStyle = '#000'; ctx.fill(); noShadow(ctx); ctx.clip();
  ctx.filter = `blur(${o.blur ?? 0}px)`; pitchCam(ctx);
  const pts = PL.map((p, i) => playerCam(ctx, p, i, t)); const b = ballCam(t);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(b[0], b[1] - 6, 7 * b[2], 0, Math.PI * 2); ctx.fill(); ctx.filter = 'none';
  if (o.grain) grain(ctx, o.grain);
  ctx.restore();
  ctx.lineWidth = 2; ctx.strokeStyle = EDGE; rr(ctx, VIEW.x, VIEW.y, VIEW.w, VIEW.h, 22); ctx.stroke();
  return pts;
}
function hud(ctx, s) { ctx.font = SANS(700, 20); const w = ctx.measureText(s).width + 44; chip(ctx, s, VIEW.x + 24 + w / 2, VIEW.y + 36, 1, { s: 20, bg: 'rgba(14,23,38,0.85)', c: SUB }); }

// ── scenes ────────────────────────────────────────────────────────────────
const SCENES = {
  video(ctx, t) { const a = S('video');
    headline(ctx, 'Poor-quality match video', a + 0.2, { hi: [0] });
    match(ctx, t, { blur: 7, grain: 1.4 });
    hud(ctx, 'LOW-RES · COMPRESSED · WIDE ANGLE');
    chip(ctx, 'Hard to see the ball, the numbers, the lines', 960, 985, pop(a + 2.2, 0.45), { s: 26, c: SUB });
  },
  machine(ctx, t) { const a = S('machine');
    headline(ctx, 'The machine side is already built', a + 0.1, { hi: [1] });
    const blur = lerp(7, 0.6, sm(a, 0.8)); const pts = match(ctx, t, { blur, grain: 1.4 * (1 - sm(a, 0.8)) });
    const kBox = since(a + 0.9, 0.4), kId = since(a + 2.2, 0.4), kTr = since(a + 3.4, 0.4);
    ctx.save(); rr(ctx, VIEW.x, VIEW.y, VIEW.w, VIEW.h, 22); ctx.clip();
    PL.forEach((p, i) => { const [x, y, k] = pts[i];
      if (kTr > 0) { ctx.strokeStyle = p.team; ctx.globalAlpha = 0.55 * kTr; ctx.lineWidth = 3; ctx.beginPath();
        for (let j = 0; j <= 12; j++) { const [u, v] = ppos(p, i, t - j * 0.12), [cx, cy] = cam(u, v); j ? ctx.lineTo(cx, cy) : ctx.moveTo(cx, cy); } ctx.stroke(); ctx.globalAlpha = 1; }
      if (kBox > 0) { ctx.globalAlpha = kBox; ctx.strokeStyle = p.team; ctx.lineWidth = 2.5; ctx.strokeRect(x - 16 * k, y - 60 * k, 32 * k, 62 * k); ctx.globalAlpha = 1; }
      if (kId > 0) { ctx.globalAlpha = kId; const s = `#${p.n}`; ctx.font = SANS(700, 15); const w = ctx.measureText(s).width + 12;
        ctx.fillStyle = p.team; rr(ctx, x - w / 2, y - 60 * k - 24, w, 20, 5); ctx.fill(); txt(ctx, s, x, y - 60 * k - 14, { s: 15, w: 700, c: '#fff' }); ctx.globalAlpha = 1; } });
    ctx.restore();
    const kH = sm(a + 4.6, 0.7);
    if (kH > 0) { const M = { x: 1300, y: 650, w: 330, h: 240 };
      ctx.save(); ctx.globalAlpha = kH; box(ctx, M.x - 14, M.y - 46, M.w + 28, M.h + 60, { r: 16 });
      txt(ctx, 'TOP-DOWN · HOMOGRAPHY', M.x + M.w / 2, M.y - 23, { s: 15, w: 700, c: SUB });
      ctx.fillStyle = GRASS; ctx.fillRect(M.x, M.y, M.w, M.h); ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.strokeRect(M.x, M.y, M.w, M.h);
      ctx.beginPath(); ctx.moveTo(M.x + M.w / 2, M.y); ctx.lineTo(M.x + M.w / 2, M.y + M.h); ctx.stroke(); ctx.beginPath(); ctx.arc(M.x + M.w / 2, M.y + M.h / 2, 30, 0, Math.PI * 2); ctx.stroke();
      PL.forEach((p, i) => { const [u, v] = ppos(p, i, t); ctx.fillStyle = p.team; ctx.beginPath(); ctx.arc(M.x + u * M.w, M.y + v * M.h, 7, 0, Math.PI * 2); ctx.fill(); });
      ctx.restore(); }
    ['Detection', 'Tracking', 'Jersey + team ID', 'Action attribution', 'Homography'].forEach((s, i) =>
      chip(ctx, s, 400 + i * 280, 985, pop(a + 0.9 + i * 0.95, 0.4), { s: 22 }));
  },
  gap(ctx, t) { const a = S('gap');
    headline(ctx, 'But none of it can prove itself yet', a + 0.1, { hi: [5] });
    const pts = match(ctx, t, { blur: 0.6 });
    ctx.save(); rr(ctx, VIEW.x, VIEW.y, VIEW.w, VIEW.h, 22); ctx.clip(); ctx.fillStyle = 'rgba(14,23,38,0.35)'; ctx.fillRect(VIEW.x, VIEW.y, VIEW.w, VIEW.h);
    PL.forEach((p, i) => { const [x, y, k] = pts[i]; ctx.strokeStyle = p.team; ctx.lineWidth = 2.5; ctx.strokeRect(x - 16 * k, y - 60 * k, 32 * k, 62 * k);
      const q = pop(a + 0.5 + i * 0.08, 0.35); if (q > 0) { ctx.save(); ctx.translate(x + 16 * k, y - 60 * k); ctx.scale(q, q); ctx.fillStyle = AMBER; ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill(); txt(ctx, '?', 0, 1, { s: 17, w: 800, c: '#1a1205' }); ctx.restore(); } });
    ctx.restore();
    const k = pop(a + 1.6, 0.5); if (k > 0) { ctx.save(); ctx.translate(960, 560); ctx.scale(k, k);
      box(ctx, -360, -110, 720, 220, { r: 22, edge: '#5B4517', lw: 3 });
      txt(ctx, 'Accuracy: unproven', 0, -38, { s: 48, w: 800, c: AMBER });
      txt(ctx, 'No verified ground truth to test against', 0, 34, { s: 28, w: 600, c: SUB }); ctx.restore(); }
  },
  truth(ctx, t) { const a = S('truth'); step(ctx, 1, a);
    headline(ctx, 'Build verified ground truth first', a + 0.1, { hi: [1, 2] });
    const cols = [['Reviewer A', 'labels every event'], ['Reviewer B', 'checks the labels'], ['Arbiter', 'settles disagreements'], ['Verified match', 'ready to test models']];
    const X = (i) => 290 + i * 447;
    cols.forEach(([h, s], i) => { const k = pop(a + 0.5 + i * 0.35, 0.45); if (k <= 0) return; ctx.save(); ctx.translate(X(i), 420); ctx.scale(k, k);
      box(ctx, -185, -150, 370, 300, { r: 22, edge: i === 3 ? '#1F6B45' : EDGE, lw: i === 3 ? 3 : 2 });
      ctx.fillStyle = i === 3 ? GREEN : i === 2 ? AMBER : BLUE; ctx.beginPath(); ctx.arc(0, -70, 34, 0, Math.PI * 2); ctx.fill();
      if (i < 3) { ctx.fillStyle = '#0E1726'; ctx.beginPath(); ctx.arc(0, -80, 12, 0, Math.PI * 2); ctx.fill(); rr(ctx, -20, -64, 40, 22, 10); ctx.fill(); }
      else { ctx.strokeStyle = '#0E1726'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-14, -70); ctx.lineTo(-3, -58); ctx.lineTo(16, -82); ctx.stroke(); }
      txt(ctx, h, 0, 10, { s: 32, w: 800 }); txt(ctx, s, 0, 54, { s: 22, w: 500, c: SUB }); ctx.restore();
      if (i < 3 && k >= 1) { ctx.strokeStyle = EDGE; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X(i) + 190, 420); ctx.lineTo(X(i + 1) - 190, 420); ctx.stroke(); } });
    for (let c = 0; c < 9; c++) { const t0 = a + 2.4 + c * 0.7, p = (t - t0) / 2.4; if (p <= 0 || p >= 1) continue;
      const x = lerp(X(0), X(3), ease.inOut(p)), y = 640 + Math.sin(p * Math.PI) * 24;
      ctx.save(); shadow(ctx, 0.4, 14, 5); rr(ctx, x - 46, y - 28, 92, 56, 10); ctx.fillStyle = GRASS; ctx.fill(); noShadow(ctx);
      ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.strokeRect(x - 38, y - 20, 76, 40); ctx.beginPath(); ctx.moveTo(x, y - 20); ctx.lineTo(x, y + 20); ctx.stroke();
      txt(ctx, `Match ${c + 1}`, x, y + 46, { s: 17, w: 700, c: SUB }); ctx.restore(); }
    const n = Math.max(0, Math.min(9, Math.floor((t - a - 4.8) / 0.7) + 1));
    const kc = pop(a + 2.4, 0.4); if (kc > 0) { box(ctx, 620, 790, 680, 140, { r: 20 });
      txt(ctx, `${n}`, 720, 860, { s: 72, w: 800, c: GREEN }); txt(ctx, 'matches verified by two reviewers', 800, 838, { s: 26, w: 600, align: 'left' });
      txt(ctx, 'and an arbiter (sample)', 800, 880, { s: 22, w: 500, c: SUB, align: 'left' }); }
  },
  score(ctx, t) { const a = S('score'); step(ctx, 2, a);
    headline(ctx, 'Score every model against it', a + 0.1, { hi: [2] });
    const rows = [['Player detection', 0.91], ['Tracking across the match', 0.78], ['Jersey + team ID', 0.64], ['Action to the right player', 0.58], ['Event recognition', 0.71]];
    box(ctx, 300, 200, 1320, 700, { r: 24 });
    txt(ctx, 'MODEL VS VERIFIED GROUND TRUTH', 360, 252, { s: 20, w: 700, c: SUB, align: 'left' });
    txt(ctx, 'sample numbers', 1560, 252, { s: 20, w: 600, c: SUB, align: 'right' });
    rows.forEach(([s, v], i) => { const y = 340 + i * 112, k = sm(a + 0.6 + i * 0.35, 0.9); if (since(a + 0.4 + i * 0.35) <= 0) return;
      txt(ctx, s, 360, y, { s: 28, w: 600, align: 'left' });
      rr(ctx, 860, y - 18, 560, 36, 18); ctx.fillStyle = '#0E1726'; ctx.fill();
      const c = v >= 0.75 ? GREEN : v >= 0.65 ? BLUE : AMBER; rr(ctx, 860, y - 18, Math.max(36, 560 * v * k), 36, 18); ctx.fillStyle = c; ctx.fill();
      txt(ctx, `${Math.round(v * 100 * k)}%`, 1500, y, { s: 30, w: 800, c }); });
    chip(ctx, 'Now you know which module to fix first', 960, 975, pop(a + 3.2, 0.45), { s: 24, c: AMBER, edge: '#5B4517' });
  },
  cost(ctx, t) { const a = S('cost'); step(ctx, 3, a);
    headline(ctx, 'Time the review, then fix the cost model', a + 0.1, { hi: [2] });
    const k = pop(a + 0.4, 0.5); if (k > 0) { ctx.save(); ctx.translate(560, 560); ctx.scale(k, k);
      box(ctx, -250, -290, 500, 580, { r: 26 });
      ctx.lineWidth = 14; ctx.strokeStyle = EDGE; ctx.beginPath(); ctx.arc(0, -50, 150, 0, Math.PI * 2); ctx.stroke();
      const p = clamp01((t - a - 0.8) / 4); ctx.strokeStyle = AMBER; ctx.beginPath(); ctx.arc(0, -50, 150, -Math.PI / 2, -Math.PI / 2 + Math.max(0.001, p) * Math.PI * 2); ctx.stroke();
      txt(ctx, `${Math.round(lerp(0, 46, p))} min`, 0, -58, { s: 56, w: 800 }); txt(ctx, 'per match', 0, -2, { s: 24, w: 600, c: SUB });
      txt(ctx, 'Timed review session', 0, 175, { s: 30, w: 800 }); txt(ctx, 'plus arbitration time (sample)', 0, 220, { s: 22, w: 500, c: SUB }); ctx.restore(); }
    const k2 = pop(a + 1.6, 0.5); if (k2 > 0) { ctx.save(); ctx.translate(1300, 560); ctx.scale(k2, k2);
      box(ctx, -380, -290, 760, 580, { r: 26 });
      txt(ctx, 'COST PER MATCH', -320, -230, { s: 20, w: 700, c: SUB, align: 'left' });
      [['In-house pipeline + review', 0.55, GREEN], ['Vendor', 0.9, BLUE]].forEach(([s, v, c], i) => { const y = -110 + i * 150, kk = sm(a + 2.4 + i * 0.5, 0.9);
        txt(ctx, s, -320, y - 40, { s: 26, w: 600, align: 'left' }); rr(ctx, -320, y - 10, 640, 44, 22); ctx.fillStyle = '#0E1726'; ctx.fill();
        rr(ctx, -320, y - 10, Math.max(44, 640 * v * kk), 44, 22); ctx.fillStyle = c; ctx.fill(); });
      txt(ctx, 'Measured, not guessed', 0, 200, { s: 30, w: 800, c: AMBER }); ctx.restore(); }
  },
  plan(ctx, t) { const a = S('plan');
    headline(ctx, 'Then put it into practice', a + 0.1, { hi: [4] });
    const items = ['Timed review session to measure speed', 'Arbitration time measured', 'A soccer annotator on the team', 'Sign-off on how events map to your metrics', 'Matches cleared for use'];
    box(ctx, 420, 200, 1080, 720, { r: 26 });
    items.forEach((s, i) => { const y = 300 + i * 120, t0 = a + 0.5 + i * 0.9; if (since(t0) <= 0) return;
      const k = pop(t0 + 0.35, 0.35);
      ctx.lineWidth = 3; ctx.strokeStyle = k > 0 ? GREEN : EDGE; rr(ctx, 490, y - 26, 52, 52, 12); ctx.stroke();
      if (k > 0) { ctx.save(); ctx.translate(516, y); ctx.scale(k, k); ctx.strokeStyle = GREEN; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-4, 11); ctx.lineTo(15, -12); ctx.stroke(); ctx.restore(); }
      const n = Math.floor(s.length * clamp01((t - t0) / 0.5)); txt(ctx, s.slice(0, n), 580, y, { s: 34, w: 600, align: 'left' }); });
    chip(ctx, 'The next steps from your status report', 960, 980, pop(a + 5.2, 0.45), { s: 24, c: SUB });
  },
};

const ORDER = ['video', 'machine', 'gap', 'truth', 'score', 'cost', 'plan'];
Eduba.frame({ overlay: true, step: 30, draw(g, t) {
  NOW = t; const ctx = g.photo.ctx;
  ctx.fillStyle = BG; ctx.fillRect(0, 0, 1920, 1080);
  let id = ORDER[0]; for (const k of ORDER) if (t >= S(k)) id = k;
  const keep = id === 'video' || id === 'machine' || id === 'gap';
  const k = keep ? 1 : ease.out(clamp01((t - S(id)) / 0.4));
  ctx.save(); ctx.globalAlpha = k; ctx.translate(960, 540); ctx.scale(lerp(1.04, 1, k), lerp(1.04, 1, k)); ctx.translate(-960, -540);
  SCENES[id](ctx, t); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.6; txt(ctx, 'Illustration · sample numbers', 1890, 1052, { align: 'right', s: 16, w: 600, c: SUB }); ctx.restore();
} });

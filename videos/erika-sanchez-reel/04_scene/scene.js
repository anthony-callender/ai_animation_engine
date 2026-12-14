// scene.js: erika-sanchez-reel, 9:16, 1080x1920, silent, 29 s. Smooth vector look drawn on g.photo.ctx (no pixel art).
// Authored illustration: family members are abstract circles, not real people. TIMING: 03_cues/cues.md (@ times).
// SAFE AREA: text stays in y 300..1560 and x 100..920 (Instagram's top bar, bottom caption and right-hand buttons).
const { ease } = P;
const S = (id) => P.cue(id).start;
const lerp = (a, b, p) => a + (b - a) * p;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const since = (t0, d = 0.5) => clamp01((P.t - t0) / d);
const fadeIn = (t0, d = 0.5) => ease.out(since(t0, d));
P.wait(Promise.all(['400', '500', '600', '700', '800'].map((w) => document.fonts.load(`${w} 40px Inter`)).concat([document.fonts.load('600 40px Caveat')])));

// ── look ───────────────────────────────────────────────────────────────────
const CREAM = '#f7efe6', CREAM2 = '#efe1d2', INK = '#4a3a31', SOFT = '#8a7567';
const TERRA = '#c8795a', TERRA_D = '#a85f43', SAGE = '#8fa98b', SAGE_D = '#6f8b70', SAND = '#e3c9a8', ROSE = '#e3a99a';
const FONT = (w, s) => `${w} ${s}px Inter, "Segoe UI", Arial, sans-serif`;
const HAND = (s) => `600 ${s}px Caveat, "Segoe Print", cursive`;
const CX = 510;                      // caption centre, nudged left of Instagram's right-hand buttons
const CAP_W = 820;                   // caption max width

// ── helpers ────────────────────────────────────────────────────────────────
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
// one line of text with *highlight* segments, centred on x
function richLine(ctx, s, x, y, size, o = {}) {
  const parts = s.split('*'); ctx.font = FONT(o.w || 700, size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const total = parts.reduce((a, p) => a + ctx.measureText(p).width, 0);
  let cx = x - total / 2;
  parts.forEach((p, i) => { ctx.fillStyle = i % 2 ? (o.hi || TERRA_D) : (o.c || INK); ctx.fillText(p, cx, y); cx += ctx.measureText(p).width; });
  return total;
}
function fitSize(ctx, lines, size, w) {
  let s = size; ctx.font = FONT(700, s);
  while (s > 36 && Math.max(...lines.map((l) => ctx.measureText(l.replace(/\*/g, '')).width)) > w) { s -= 2; ctx.font = FONT(700, s); }
  return s;
}
// a caption block: lines appear one by one (rise and fade) from their times; alpha a fades the block out
function caption(ctx, lines, times, y, o = {}) {
  const size = fitSize(ctx, lines, o.size || 66, CAP_W), lh = size * 1.28, a = o.alpha ?? 1;
  const y0 = y - ((lines.length - 1) * lh) / 2;
  lines.forEach((l, i) => {
    const k = fadeIn(times[i] ?? times[0], 0.55); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha = k * a; richLine(ctx, l, CX, y0 + i * lh + (1 - k) * 26, size, o); ctx.restore();
  });
}
function pill(ctx, s, x, y, o = {}) {
  ctx.font = o.hand ? HAND(o.s || 40) : FONT(o.w || 600, o.s || 30); const w = ctx.measureText(s).width + (o.pad || 56), h = o.h || (o.s || 30) * 1.9;
  rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || 'rgba(255,255,255,0.75)'; ctx.fill();
  if (o.edge) { ctx.lineWidth = 3; ctx.strokeStyle = o.edge; ctx.stroke(); }
  ctx.fillStyle = o.c || INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 2);
}
// a family member: soft circle with a highlight and a hand-written name under it
function person(ctx, x, y, r, color, name, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  if (o.glow) { ctx.shadowColor = o.glowColor || '#ffd9a8'; ctx.shadowBlur = 40 * o.glow; }
  const gr = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  gr.addColorStop(0, lighten(color, 0.35)); gr.addColorStop(1, color);
  ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
  if (o.dashed) { ctx.setLineDash([10, 10]); ctx.lineWidth = 4; ctx.strokeStyle = color; ctx.beginPath(); ctx.arc(x, y, r + 10, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
  if (name) { ctx.font = HAND(o.nameSize || 46); ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, x + (o.nameDx || 0), y + r + 38 + (o.nameDy || 0)); }
  ctx.restore();
}
function lighten(hex, k) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, f = (c) => Math.round(c + (255 - c) * k);
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
// a speech bubble with soft squiggle lines inside (no words: the moment, not a quote)
function bubble(ctx, x, y, w, h, tailX, tailY, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); const k = o.scale ?? 1; ctx.scale(k, k);
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 36);
  ctx.moveTo(tailX - x - 20, -h / 2 + h - 2); ctx.lineTo((tailX - x), tailY - y); ctx.lineTo(tailX - x + 26, h / 2 - 2);
  ctx.fillStyle = o.fill || '#ffffff'; ctx.fill();
  if (o.dashed) { ctx.setLineDash([12, 10]); ctx.lineWidth = 4; ctx.strokeStyle = o.edge || SAGE_D; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 36); ctx.stroke(); ctx.setLineDash([]); }
  ctx.strokeStyle = o.ink || TERRA; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) {
    const yy = -16 + i * 32, len = (w - 90) * (i ? 0.62 : 1) * clamp01((o.p ?? 1) * 2 - i);
    if (len <= 0) continue;
    ctx.beginPath(); for (let s = 0; s <= len; s += 6) { const xx = -w / 2 + 45 + s; const yy2 = yy + Math.sin(s / 14 + P.t * 4) * 5; s ? ctx.lineTo(xx, yy2) : ctx.moveTo(xx, yy2); } ctx.stroke();
  }
  ctx.restore();
}
// a smooth thread through points (Catmull-Rom), drawn up to progress p; returns a point-at function
function threadPath(pts) {
  const seg = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    for (let s = 0; s < 24; s++) { const u = s / 24, u2 = u * u, u3 = u2 * u;
      seg.push([0, 1].map((d) => 0.5 * (2 * p1[d] + (-p0[d] + p2[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * u3))); }
  }
  seg.push(pts[pts.length - 1]);
  return { pts: seg, at: (p) => { const f = clamp01(p) * (seg.length - 1), i = Math.floor(f), r = f - i, a = seg[i], b = seg[Math.min(i + 1, seg.length - 1)]; return [lerp(a[0], b[0], r), lerp(a[1], b[1], r)]; } };
}
function drawThread(ctx, th, p0, p1, color, wdt = 6, alpha = 1) {
  if (p1 <= p0 || alpha <= 0) return; const n = th.pts.length - 1, i0 = Math.floor(p0 * n), i1 = Math.ceil(p1 * n);
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = wdt; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); for (let i = i0; i <= i1; i++) { const q = th.pts[i]; i === i0 ? ctx.moveTo(q[0], q[1]) : ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
}
function heart(ctx, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -30); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30); ctx.fill(); ctx.restore();
}
function bookmark(ctx, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-22, -32); ctx.lineTo(22, -32); ctx.lineTo(22, 34); ctx.lineTo(0, 16); ctx.lineTo(-22, 34); ctx.closePath(); ctx.stroke(); ctx.restore();
}

// ── background: warm paper with slow drifting light ─────────────────────────
function background(ctx, t) {
  const gr = ctx.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, CREAM); gr.addColorStop(1, CREAM2);
  ctx.fillStyle = gr; ctx.fillRect(0, 0, 1080, 1920);
  const blobs = [[200, 420, 380, SAND, 0.0], [900, 900, 420, ROSE, 1.7], [260, 1450, 400, SAGE, 3.1], [820, 1700, 300, SAND, 4.2]];
  blobs.forEach(([x, y, r, c, ph]) => {
    const bx = x + Math.sin(t * 0.35 + ph) * 40, by = y + Math.cos(t * 0.3 + ph) * 30;
    const rg = ctx.createRadialGradient(bx, by, 0, bx, by, r); rg.addColorStop(0, hexA(c, 0.35)); rg.addColorStop(1, hexA(c, 0));
    ctx.fillStyle = rg; ctx.fillRect(bx - r, by - r, 2 * r, 2 * r);
  });
}
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }

// ── the family layout: hook positions -> the generations column ─────────────
const HOOK = { tu: [430, 760, 120], hijo: [720, 900, 78], mama: [250, 520, 100] };
const COL = { abuela: [400, 465, 82], mama: [660, 625, 88], tu: [410, 805, 96], hijo: [660, 970, 70] };
function family(t) {
  const k = ease.inOut(clamp01((t - S('generations')) / 1.2));
  const pos = {};
  for (const id of ['mama', 'tu', 'hijo']) pos[id] = HOOK[id].map((v, i) => lerp(v, COL[id][i], k));
  pos.abuela = COL.abuela;
  return { pos, k };
}

// ── scenes ─────────────────────────────────────────────────────────────────
function sceneFamily(ctx, t, alpha) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  const { pos, k } = family(t), gen = S('generations'), choose = S('choose');
  // the thread: mama -> tu during "learned"; through all four once in the column
  const pts = [pos.abuela, pos.mama, pos.tu, pos.hijo].map((p) => [p[0], p[1]]);
  const th = threadPath(pts);
  if (t >= gen) {
    const pa = fadeIn(gen + 0.6, 0.6);
    drawThread(ctx, th, 0, 1, hexA(TERRA, 0.55), 7, pa);
  } else if (t >= S('learned')) {
    const th2 = threadPath([[pos.mama[0], pos.mama[1]], [lerp(pos.mama[0], pos.tu[0], 0.5) + 60, lerp(pos.mama[1], pos.tu[1], 0.5)], [pos.tu[0], pos.tu[1]]]);
    drawThread(ctx, th2, 0, ease.inOut(since(S('learned') + 0.5, 1.2)), hexA(TERRA, 0.7), 7);
  }
  // people
  const abA = fadeIn(gen + 0.4, 0.7);
  person(ctx, ...pos.abuela, SAND, 'abuela', { alpha: abA * (abA > 0 ? 1 : 0) });
  const mamaSolid = t < S('learned') ? 0 : fadeIn(S('learned'), 0.7);
  const mamaA = t < S('hook') + 2.0 ? 0 : lerp(0.35, 1, mamaSolid) * fadeIn(S('hook') + 2.0, 0.6);
  person(ctx, ...pos.mama, SAGE, 'mamá', { alpha: mamaA, dashed: mamaSolid < 0.5 });
  const knot = t >= choose ? fadeIn(choose + 0.6, 0.8) * (0.75 + 0.25 * Math.sin(t * 3)) : 0;
  person(ctx, ...pos.tu, TERRA, 'tú', { glow: knot, nameSize: 52 });
  person(ctx, ...pos.hijo, '#a3bb9f', k > 0.5 ? 'hijo/a' : 'tu hijo/a', { nameSize: 40 });
  // hook bubbles: yours toward the child, then the echo from mamá behind you
  if (t < S('learned') + 0.6) {
    const out = 1 - since(S('learned'), 0.6), h0 = S('hook');
    bubble(ctx, 650, 560, 300, 130, 520, 660, { alpha: fadeIn(h0 + 0.4, 0.4) * out, p: since(h0 + 0.5, 1.2), scale: 0.6 + 0.4 * ease.back(since(h0 + 0.4, 0.45)) });
    bubble(ctx, 360, 330, 270, 118, 290, 420, { alpha: 0.85 * fadeIn(h0 + 2.2, 0.5) * out, p: since(h0 + 2.3, 1.2), dashed: true, fill: 'rgba(255,255,255,0.55)', ink: SAGE_D });
  }
  // what travels down the thread: each word slides from abuela toward "tú", then rests beside "tú";
  // in "choose", amar and cuidar move on to the child and reaccionar stays and fades
  if (t >= gen + 1.2) {
    const words = [['amar', SAGE_D, 0, [175, 715], [830, 940]], ['cuidar', SAGE_D, 0.6, [175, 805], [830, 1030]], ['reaccionar', TERRA_D, 1.2, [175, 895], null]];
    words.forEach(([w, c, d, rest, next]) => {
      const t0 = gen + 1.0 + d; if (t < t0) return;
      const u1 = ease.inOut(clamp01((t - t0) / 1.2)), u2 = ease.inOut(clamp01((t - t0 - 1.2) / 0.5));
      let [x, y] = th.at(0.03 + 0.55 * u1); x = lerp(x, rest[0], u2); y = lerp(y, rest[1], u2);
      let a = fadeIn(t0, 0.4);
      if (t >= choose && next) {
        const go = ease.inOut(clamp01((t - choose - 1.6 - d * 0.5) / 1.4));
        x = lerp(rest[0], next[0], go); y = lerp(rest[1], next[1], go) - Math.sin(go * Math.PI) * 120;
      }
      if (t >= choose && !next) a *= 1 - 0.85 * ease.inOut(clamp01((t - choose - 2.0) / 1.2));
      ctx.save(); ctx.globalAlpha *= a;
      pill(ctx, w, x, y, { hand: true, s: 44, c, bg: 'rgba(255,255,255,0.9)', edge: hexA(c, 0.5) });
      ctx.restore();
    });
  }
  ctx.restore();
}

function scenePause(ctx, t, alpha) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  const p0 = S('pause'), cyc = ((t - p0) % 4) / 4, br = 0.5 - 0.5 * Math.cos(cyc * Math.PI * 2); // 4 s breath
  const ask = t >= S('pause.ask') ? ease.inOut(since(S('pause.ask'), 0.8)) : 0;
  const cx = 540, cy = lerp(700, 620, ask), r = lerp(150 + 90 * br, 110 + 50 * br, ask);
  for (let i = 3; i >= 1; i--) { ctx.fillStyle = hexA(SAGE, 0.12 * i); ctx.beginPath(); ctx.arc(cx, cy, r + i * 34 * (0.6 + br * 0.4), 0, 7); ctx.fill(); }
  const gr = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r); gr.addColorStop(0, lighten(SAGE, 0.45)); gr.addColorStop(1, SAGE);
  ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
  ctx.font = HAND(lerp(64, 50, ask)); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(cyc < 0.5 ? 'inhala' : 'exhala', cx, cy + 4);
  // the two steps under the circle
  const steps = [['1', 'Respira', p0 + 1.0], ['2', 'Pregúntate', p0 + 2.0]];
  steps.forEach(([n, s, t0], i) => {
    const k = fadeIn(t0, 0.5) * (1 - ask); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha *= k; const y = 1330 + i * 110 + (1 - k) * 20;
    ctx.fillStyle = TERRA; ctx.beginPath(); ctx.arc(CX - 190, y, 34, 0, 7); ctx.fill();
    ctx.font = FONT(800, 38); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, CX - 190, y + 2);
    ctx.font = FONT(700, 54); ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(s, CX - 135, y + 2); ctx.restore();
  });
  if (t < S('pause.ask')) caption(ctx, ['La próxima vez,', 'haz una *pausa*.'], [p0 + 0.2, p0 + 0.5], 1110);
  else {
    // the question card
    const k = ease.back(since(S('pause.ask') + 0.2, 0.55)); if (k > 0) {
      ctx.save(); ctx.translate(CX, 1130); ctx.scale(lerp(0.85, 1, k), lerp(0.85, 1, k)); ctx.globalAlpha *= clamp01(k);
      rr(ctx, -400, -230, 800, 460, 48); ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.shadowColor = 'rgba(120,80,50,0.18)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12; ctx.fill();
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.font = FONT(600, 34); ctx.fillStyle = SOFT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Pregúntate:', 0, -150);
      ctx.restore();
      ctx.save(); ctx.globalAlpha *= clamp01(k); ctx.translate(0, 0);
      const a = S('pause.ask');
      caption(ctx, ['¿Esto es *mío*…', 'o lo *aprendí*?'], [a + 0.5, a + 1.4], 1170, { size: 84 });
      ctx.restore();
    }
  }
  ctx.restore();
}

function sceneCta(ctx, t) {
  const c0 = S('cta'), k = ease.out(since(c0, 0.7)); if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = k;
  const hk = ease.back(since(c0 + 0.2, 0.6)), beat = 1 + 0.05 * Math.sin((t - c0) * 3);
  if (hk > 0) heart(ctx, 540, 600, 2.6 * hk * beat, TERRA);
  caption(ctx, ['Guarda este video', 'para tu *próxima pausa*'], [c0 + 0.4, c0 + 0.8], 900, { size: 70 });
  const b = fadeIn(c0 + 1.4, 0.5);
  if (b > 0) {
    ctx.save(); ctx.globalAlpha *= b;
    bookmark(ctx, CX - 330, 1110, 1.1, TERRA_D);
    ctx.font = FONT(600, 40); ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('y vuelve a ella cuando la necesites', CX - 280, 1110);
    ctx.restore();
  }
  const f = fadeIn(c0 + 2.0, 0.6);
  if (f > 0) {
    ctx.save(); ctx.globalAlpha *= f;
    ctx.font = FONT(500, 38); ctx.fillStyle = SOFT; ctx.textAlign = 'center'; ctx.fillText('Más sobre crianza y familia:', CX, 1270);
    pill(ctx, '@erikasanchez.psicologa', CX, 1350, { s: 42, w: 700, c: '#fff', bg: SAGE_D, pad: 70 });
    ctx.restore();
  }
  ctx.restore();
}

// small, always-legible notes
function notes(ctx, t) {
  const g0 = S('generations');
  const a = t >= g0 && t < S('cta') ? fadeIn(g0 + 0.8, 0.6) : 0;
  if (a > 0) { ctx.save(); ctx.globalAlpha = a; pill(ctx, 'Una mirada desde las constelaciones familiares', 540, 305, { s: 31, w: 600, c: SOFT, bg: 'rgba(255,255,255,0.7)' }); ctx.restore(); }
  if (t >= S('cta')) {
    const f = fadeIn(S('cta') + 2.4, 0.6);
    ctx.save(); ctx.globalAlpha = f; ctx.font = FONT(500, 30); ctx.fillStyle = SOFT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('Contenido educativo · No reemplaza un proceso terapéutico', CX, 1500); ctx.restore();
  }
}

// ── frame ──────────────────────────────────────────────────────────────────
Eduba.frame({ overlay: true, step: 30, draw(g, t) {
  const ctx = g.photo.ctx;
  background(ctx, t);
  const pause = S('pause'), choose = S('choose'), cta = S('cta');
  // which scene is up, with soft crossfades
  const famA = t < pause ? 1 : t < choose ? 1 - since(pause, 0.6) : 1 - since(cta, 0.6);
  const famIn = t >= choose && t < cta ? fadeIn(choose, 0.7) : t < pause ? 1 : 0;
  sceneFamily(ctx, t, t < pause ? 1 : t < choose ? famA : Math.min(famIn, t < cta ? 1 : famA));
  if (t >= cta && t < cta + 0.6) sceneFamily(ctx, t, 1 - since(cta, 0.6));
  if (t >= pause && t < choose + 0.6) scenePause(ctx, t, t < choose ? fadeIn(pause, 0.6) : 1 - since(choose, 0.6));
  // captions per scene
  const h = S('hook'), l = S('learned'), gn = S('generations');
  const out = (t1) => 1 - since(t1 - 0.35, 0.35);
  if (t < l) caption(ctx, ['A veces le hablas a tu hijo…', 'y escuchas *la voz de tu mamá*.'], [h - 0.6, h + 2.0], 1290, { alpha: out(l) });
  else if (t < gn) caption(ctx, ['No es un error.', 'Es algo que *aprendiste en casa*.'], [l + 0.2, l + 1.3], 1290, { alpha: out(gn) });
  else if (t < pause) caption(ctx, ['De generación en generación', 'pasan formas de *amar*,', 'de *cuidar*… y de *reaccionar*.'], [gn + 0.3, gn + 1.3, gn + 2.4], 1330, { alpha: out(pause), size: 60 });
  else if (t >= choose && t < cta) caption(ctx, ['*Agradece* lo que recibiste…', 'y *elige* qué quieres', 'seguir dando.'], [choose + 0.3, choose + 1.6, choose + 1.9], 1330, { alpha: out(cta), size: 60 });
  sceneCta(ctx, t);
  notes(ctx, t);
} });

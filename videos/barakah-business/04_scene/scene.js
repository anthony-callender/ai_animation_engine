// scene.js: barakah-business, VISUAL-DIRECTION PREVIEW (first ~20 s, no voiceover yet).
// Barakah theme from joinbarakah.com: Plus Jakarta Sans headlines, Geist body, navy #071A3B, cream #F4F2EE, logo green #4CB648.
// Opening scene is ANIMATED (client request Nov 29). Real captures of joinbarakah.com: homepage, Offers & Locations directory, map zoom levels.
const { ease } = P;
const S = (id) => P.cue(id).start;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
P.wait(Promise.all(['500', '700', '800'].map((w) => document.fonts.load(`${w} 40px "Plus Jakarta Sans"`)).concat([document.fonts.load('500 40px Geist')])));

const DIR = Desk.clip('dir');
const LOGO = Eduba.image('assets/logo.svg'), HOME = Eduba.image('assets/home_full.png');
// real joinbarakah.com map, captured at 2x: the original view, then zoom levels 0-2 centred on the West Island cluster (Nov 30)
// real joinbarakah.com captures (Nov 30): search "grill", Al Quds Grill profile, Join menu, For Businesses, the business form (sample, never submitted), partner sign-in, CYD art
const SITE = { q: [0, 1, 2, 3, 4, 5].map((i) => Eduba.image(`assets/site/search_q${i}.jpg`)), q_done: Eduba.image('assets/site/search_q_done.jpg'),
  alquds: Eduba.image('assets/site/alquds_full.jpg'), menu: Eduba.image('assets/site/join_menu.jpg'), forbiz: Eduba.image('assets/site/forbiz.jpg'), home0: HOME,
  form: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => Eduba.image(`assets/site/form${i}.jpg`)), formDone: Eduba.image('assets/site/form_done.jpg'), approvedEmail: Eduba.image('assets/site/approved_gmail.jpg'),
  login: Eduba.image('assets/site/login.jpg'), cyd: Eduba.image('assets/site/cyd_center.jpg') };
const MOB = { list: Eduba.image('assets/mobile/offers_b12.jpg'), b12: Eduba.image('assets/mobile/b12_full.jpg') };   // 390x844 @3x
// PLACEHOLDER: dashboard frames cropped from Suhail's walkthrough (03:59 offers, 04:03 home, 04:06 listing/photos)
const DASH = { offers: Eduba.image('assets/dash/dash_239.jpg'), home: Eduba.image('assets/dash/dash_243.jpg'), photos: Eduba.image('assets/dash/dash_246.5.jpg') };
// PLACEHOLDER: partner logos taken from the site's directory, until Suhail sends his logo set
const LOGOS = Array.from({ length: 117 }, (_, i) => Eduba.image(`assets/logos/l${String(i).padStart(3, '0')}.png`));
const GOLD = '#E9A93A', GOLD2 = '#FDF3DC';
const MAP = { orig: Eduba.image('assets/map/map_orig.jpg'), lv: [0, 1, 2].map((i) => Eduba.image(`assets/map/map${i}.jpg`)) };

const CREAM = '#F4F2EE', INK = '#071A3B', EDGE = '#D9D3CA', GREEN = '#4CB648', PURPLE = '#312C5F', SUB = '#5C6577';
const HEAD = (w, s) => `${w} ${s}px "Plus Jakarta Sans", Inter, sans-serif`;
const BODY = (w, s) => `${w} ${s}px Geist, Inter, sans-serif`;


// ── language layer (Dec 3): window.LANG = 'fr' turns every on-screen string, headline highlight and voice anchor French ──
const LANG = window.LANG || 'en';
const FR_TXT = {
  '0 customers today': '0 client aujourd’hui', '0 bookings today': '0 réservation aujourd’hui', 'Fresh from the oven': 'Tout chaud sorti du four', 'OPEN': 'OUVERT',
  'My Barakah card': 'Ma carte Barakah', 'MEMBER': 'MEMBRE', 'Member since 2026': 'Membre depuis 2026', '15% off your order': '15 % de rabais sur votre commande',
  'Pepperoni (beef)': 'Pepperoni (bœuf)', 'Veggie Supreme': 'Végé suprême', 'Chicken BBQ': 'Poulet BBQ', '15% off applied': 'Rabais de 15 % appliqué',
  'Restaurants': 'Restaurants', 'Retail stores': 'Commerces de détail', 'Professional services': 'Services professionnels', '150+ businesses': '150+ entreprises',
  'Exclusive discount': 'Rabais exclusif', 'Visit': 'Visite', 'Redeem the offer': 'Profitez de l’offre', 'On their phone too': 'Aussi sur leur téléphone',
  'Click Join → Business': 'Cliquez Join → Business', 'Fill in your details': 'Remplissez vos infos', 'Approval email': 'Courriel d’approbation',
  'Manage your profile': 'Gérer votre profil', 'Update your offers': 'Mettre à jour vos offres', 'Add multiple discounts': 'Ajouter plusieurs rabais',
  'Upload photos': 'Téléverser des photos', 'Your dashboard': 'Votre tableau de bord', 'Youth programs': 'Programmes jeunesse',
  'Community initiatives': 'Initiatives communautaires', 'Bookings': 'Réservations', '$16.00': '16,00 $', 'Sign Up as a Business  →': 'Inscrire mon entreprise  →',
};
const FR_WORDS = {   // headline: [French, highlighted word indexes]
  'Looking to attract new customers,': ['Vous cherchez à attirer de nouveaux clients,', [5, 6]],
  'increase your brand visibility': ['à accroître la visibilité de votre marque', [3]],
  'and make a meaningful impact in your community?': ['et à avoir un réel impact dans votre communauté?', [4, 5]],
  'Welcome to Barakah': ['Bienvenue chez Barakah', [2]],
  'Quebec’s largest Muslim loyalty program': ['Le plus grand programme de fidélité musulman au Québec', null],
  'Local businesses already on Barakah': ['Des commerces locaux déjà sur Barakah', [1, 2]],
  'Offer a discount.': ['Offrez un rabais.', [2]],
  'Members find you, visit and redeem.': ['Les membres vous trouvent, visitent et profitent.', [1]],
  'Join for FREE in just one minute': ['Inscription GRATUITE en une minute', [1, 3, 4]],
  'Manage everything from your dashboard': ['Gérez tout depuis votre tableau de bord', [3, 4, 5, 6]],
  'And the best part?': ['Et le plus beau dans tout ça?', null],
  "You're making a difference.": ['Vous faites une différence.', [2, 3]],
  'Created by the': ['Créé par le', null], 'CYD Center': ['Centre CYD', [1]],
  'Grow your business.': ['Faites croître votre entreprise.', [1]],
  'Invest in your local community.': ['Investissez dans votre communauté locale.', [3, 4]],
  'Join Barakah.': ['Joignez-vous à Barakah.', [2]],
  'Strengthen our community.': ['Renforcez notre communauté.', null], 'Together.': ['Ensemble.', null],
};
const FR_ANCHOR = { increase: 'accroître', make: 'avoir', "Quebec's": 'plus', restaurants: 'restaurants', retail: 'détail', professional: 'professionnels', 150: '150',
  discount: 'rabais', members: 'membres', discover: 'découvrir', location: 'établissement', redeem: 'profiter', website: 'Web', click: 'inscrivez',
  'approved,': 'approuvé', manage: 'gérer', update: 'mettre', add: 'ajouter', upload: 'téléverser', "You're": 'Vous', CYD: 'CYD', youth: 'jeunesse',
  community: 'communautaires', investing: 'investissez', Grow: 'Faites', Strengthen: 'Renforcez', 'Together.': 'Ensemble' };
const tr = (s) => (LANG === 'fr' && FR_TXT[s]) || s;

let NOW = 0;
const since = (t0, d = 0.4) => clamp01((NOW - t0) / d);
const pop = (t0, d = 0.4) => { const k = since(t0, d); return k <= 0 ? 0 : ease.back(k); };
const ready = (img) => img && img.complete && img.naturalWidth > 0;
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function shadow(ctx, a = 0.14, b = 40, y = 14) { ctx.shadowColor = `rgba(7,26,59,${a})`; ctx.shadowBlur = b; ctx.shadowOffsetY = y; }
function noShadow(ctx) { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; }
function txt(ctx, s, x, y, o = {}) { s = tr(s); ctx.font = (o.body ? BODY : HEAD)(o.w || 700, o.s || 40);
  if (o.max) { const m = ctx.measureText(s).width; if (m > o.max) ctx.font = (o.body ? BODY : HEAD)(o.w || 700, (o.s || 40) * o.max / m); } ctx.fillStyle = o.c || INK; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
function cover(ctx, img, x, y, w, h, zoom = 1) { if (!ready(img)) return; const k = Math.max(w / img.naturalWidth, h / img.naturalHeight) * zoom;
  const iw = img.naturalWidth * k, ih = img.naturalHeight * k; ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih); }
// headline revealed word by word
function words(ctx, s, x, y, t0, o = {}) {
  if (HEADQ && ctx === OFFCTX && y < 250 && !o.tall) { HEADQ.push({ s, y, t0, o, a: ctx.globalAlpha }); return; }
  if (LANG === 'fr' && FR_WORDS[s]) { const v = FR_WORDS[s]; s = v[0]; o = Object.assign({}, o, { hi: v[1] || undefined }); }
  const ws = s.split(' '); let size = o.s || 72; ctx.font = HEAD(o.w || 800, size);
  let sp = ctx.measureText(' ').width, wd = ws.map((w) => ctx.measureText(w).width), total = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  const maxW = o.max || (o.align === 'left' ? 1880 - x : 2 * Math.min(x, 1920 - x) - 60);
  if (total > maxW) { const f = maxW / total; size *= f; sp *= f; wd = wd.map((v) => v * f); total = maxW; }
  let cx = o.align === 'left' ? x : x - total / 2;
  ws.forEach((w, i) => { const k = ease.out(since(t0 + i * (o.gap ?? 0.08), 0.5)); if (k > 0) { ctx.save(); ctx.globalAlpha *= k;
    ctx.font = HEAD(o.w || 800, size); ctx.fillStyle = (o.hi && o.hi.includes(i)) ? (o.hc || GREEN) : (o.c || INK); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(w, cx, y + (1 - k) * 30); ctx.restore(); } cx += wd[i] + sp; });
}
function chip(ctx, s, x, y, k, o = {}) { if (k <= 0) return; s = tr(s); ctx.font = BODY(600, o.s || 28); const w = ctx.measureText(s).width + 52, h = (o.s || 28) + 30;
  if (o.right) x -= w / 2; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); shadow(ctx, 0.12, 20, 6); rr(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = o.bg || '#fff'; ctx.fill(); noShadow(ctx);
  ctx.lineWidth = 2; ctx.strokeStyle = o.edge || EDGE; ctx.stroke(); txt(ctx, s, 0, 1, { body: true, w: 600, s: o.s || 28, c: o.c || INK }); ctx.restore(); }
function logo(ctx, x, y, w, k) { if (k <= 0 || !ready(LOGO)) return; const h = w * 170 / 399.81, s = lerp(0.85, 1, ease.out(clamp01(k))); ctx.save(); ctx.globalAlpha *= clamp01(k * 1.4);
  ctx.translate(x, y); ctx.scale(s, s); ctx.drawImage(LOGO, -w / 2, -h / 2, w, h); ctx.restore(); }
// a browser window (cream chrome like the site) with content drawn by fn(ctx, w, h)
function browser(ctx, x, y, w, h, fn) {
  ctx.save(); shadow(ctx, 0.2, 60, 24); rr(ctx, x, y, w, h, 22); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx);
  ctx.save(); rr(ctx, x, y, w, h, 22); ctx.clip();
  ctx.fillStyle = '#ECE8E1'; ctx.fillRect(x, y, w, 52);
  ['#E86A5A', '#F2B544', '#5DBB63'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 30 + i * 24, y + 26, 7.5, 0, Math.PI * 2); ctx.fill(); });
  rr(ctx, x + w / 2 - 260, y + 11, 520, 30, 15); ctx.fillStyle = '#fff'; ctx.fill(); txt(ctx, '🔒  joinbarakah.com', x + w / 2, y + 27, { body: true, w: 500, s: 18, c: SUB });
  ctx.translate(x, y + 52); ctx.beginPath(); ctx.rect(0, 0, w, h - 52); ctx.clip(); fn(ctx, w, h - 52);
  ctx.restore(); ctx.lineWidth = 2; ctx.strokeStyle = EDGE; rr(ctx, x, y, w, h, 22); ctx.stroke(); ctx.restore();
}

// ── animated businesses (Barakah palette; nothing haram on the tables) ──────
const SKIN = ['#C98E63', '#8D5A3B', '#E8B990', '#A86F48'];
function person(ctx, x, y, s, shirt, skin, sway = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(sway); ctx.scale(s, s);
  ctx.fillStyle = shirt; rr(ctx, -22, -10, 44, 58, 18); ctx.fill(); ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, -30, 17, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
function clock(ctx, x, y, r, t) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineCap = 'round';
  [[t * 1.6, r * 0.78, 3], [t * 0.13 + 1.2, r * 0.5, 5]].forEach(([ang, len, lw]) => { ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ang) * len, -Math.cos(ang) * len); ctx.stroke(); });
  ctx.restore(); }
function panel(ctx, x, y, w, h, fn) { ctx.save(); shadow(ctx, 0.12, 40, 14); rr(ctx, x, y, w, h, 28); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx);
  ctx.save(); rr(ctx, x, y, w, h, 28); ctx.clip(); fn(); ctx.restore(); ctx.lineWidth = 2; ctx.strokeStyle = EDGE; rr(ctx, x, y, w, h, 28); ctx.stroke(); ctx.restore(); }
function sign(ctx, s, x, y, bg, t, swing = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2.2) * swing); ctx.font = HEAD(800, 22); const w = ctx.measureText(s).width + 56;
  ctx.fillStyle = bg; rr(ctx, -w / 2, 0, w, 40, 20); ctx.fill(); txt(ctx, s, 0, 21, { s: 22, w: 800, c: '#fff' }); ctx.restore(); }
function restaurant(ctx, x, y, w, h, t) {
  panel(ctx, x, y, w, h, () => {
    ctx.fillStyle = '#EFE6D8'; ctx.fillRect(x, y, w, h * 0.45); ctx.fillStyle = '#E3D3BC'; ctx.fillRect(x, y + h * 0.45, w, h * 0.55);
    for (let i = 0; i < 3; i++) { const wx = x + 60 + i * (w - 120) / 3 + 18, ww = (w - 120) / 3 - 36; ctx.fillStyle = '#CFE0EA'; rr(ctx, wx, y + 78, ww, 130, 12); ctx.fill();
      ctx.lineWidth = 8; ctx.strokeStyle = '#B79C7A'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(wx + ww / 2, y + 78); ctx.lineTo(wx + ww / 2, y + 208); ctx.lineWidth = 5; ctx.stroke(); }
    sign(ctx, 'GRILL HOUSE', x + w / 2, y + 22, PURPLE, t);
    clock(ctx, x + w - 70, y + 250, 30, t);
    [[0.2, 0.62], [0.48, 0.62], [0.2, 0.86], [0.48, 0.86]].forEach(([fx, fy]) => { const tx = x + w * fx, ty = y + h * fy;
      ctx.fillStyle = '#C9B394'; [-62, 62].forEach((dx) => { rr(ctx, tx + dx - 18, ty - 34, 36, 50, 8); ctx.fill(); });
      ctx.fillStyle = '#8A5738'; ctx.beginPath(); ctx.ellipse(tx, ty + 8, 56, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(tx, ty + 4, 49, 15, 0, 0, Math.PI * 2); ctx.fill(); });
    // counter + a waiter waiting, tapping and glancing at the clock
    ctx.fillStyle = '#B79C7A'; rr(ctx, x + w * 0.7, y + h * 0.56, w * 0.26, 70, 10); ctx.fill();
    person(ctx, x + w * 0.83, y + h * 0.5, 1.15, GREEN, SKIN[0], Math.sin(t * 3) * 0.04);
  });
}
function garage(ctx, x, y, w, h, t) {
  panel(ctx, x, y, w, h, () => {
    ctx.fillStyle = '#DDE3EA'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#B7C0CA'; ctx.fillRect(x, y + h * 0.84, w, h * 0.16);
    sign(ctx, 'AUTO CARE', x + w / 2, y + 22, INK, t);
    clock(ctx, x + 70, y + 110, 30, t + 2);
    for (let i = 0; i < 3; i++) { const bx = x + 150 + i * (w - 190) / 3, bw = (w - 190) / 3 - 24, by = y + 90, bh = h * 0.84 - 90;
      ctx.fillStyle = '#C9D1D9'; ctx.fillRect(bx, by, bw, bh); ctx.strokeStyle = '#AEB8C2'; ctx.lineWidth = 3;
      for (let ly = by + 20; ly < by + bh; ly += 24) { ctx.beginPath(); ctx.moveTo(bx, ly); ctx.lineTo(bx + bw, ly); ctx.stroke(); } }
    // a mechanic leaning, wrench tapping
    const tap = Math.sin(t * 5) * 0.25;
    person(ctx, x + 85, y + h * 0.84 - 58, 1.15, '#2F4E7A', SKIN[1], -0.06);
    ctx.save(); ctx.translate(x + 108, y + h * 0.84 - 60); ctx.rotate(0.4 + tap); ctx.fillStyle = '#7B8794'; rr(ctx, -4, 0, 8, 46, 4); ctx.fill(); ctx.restore();
  });
}

// ── the real map: crossfade from the directory's map into a zoom on the West Island ──
// MAPR = the map's rect inside the browser content (from the directory capture); captures are 953x869 css px at 2x.
const MAPR = { x: 658.5, y: 91.8, w: 690.6, h: 654.1 }, MK = 0.7247, MC = { x: 476.5, y: 434.5 };
const MAP_D = { x: -278.4, y: -17 };   // the drag that centred the cluster: orig view → centred view
function mapZoom(c, k, lt) {
  // end on the centre of the sharpest capture, zoomed just enough (s ≥ 4.15) that it fills the whole frame
  const cx = lerp(MC.x + MAP_D.x, MC.x, ease.inOut(clamp01(k * 1.25))), cy = lerp(MC.y + MAP_D.y, MC.y, ease.inOut(clamp01(k * 1.25)));
  const lz = 2.12 * ease.inOut(k), s = Math.pow(2, lz);
  c.save(); c.beginPath(); c.roundRect(MAPR.x, MAPR.y, MAPR.w, MAPR.h, 14); c.clip();
  c.translate(MAPR.x + MAPR.w / 2, MAPR.y + MAPR.h / 2); c.scale(s * MK, s * MK); c.translate(-cx, -cy);
  const draw = (img, L, alpha, off) => { if (alpha <= 0 || !ready(img)) return; c.save(); c.globalAlpha *= alpha;
    if (off) c.translate(off.x, off.y); else { c.translate(MC.x, MC.y); c.scale(1 / 2 ** L, 1 / 2 ** L); c.translate(-MC.x, -MC.y); }
    c.drawImage(img, 0, 0, 953, 869); c.restore(); };
  draw(MAP.orig, 0, 1, MAP_D);
  draw(MAP.lv[0], 0, 1);
  draw(MAP.lv[1], 1, clamp01((lz - 0.55) / 0.4));
  draw(MAP.lv[2], 2, clamp01((lz - 1.55) / 0.4));
  c.restore();
  // pulse rings on the cluster once the zoom lands
  if (k > 0.85) { const px = MAPR.x + MAPR.w / 2 + 16 * s * MK, py = MAPR.y + MAPR.h / 2 + 9 * s * MK;   // the Dollard/Pointe-Claire cluster
    for (let i = 0; i < 3; i++) { const p = ((lt - 7) * 0.8 + i / 3) % 1; if (p < 0) continue; c.save(); c.globalAlpha = (1 - p) * 0.6 * clamp01((k - 0.85) / 0.15);
      c.strokeStyle = GREEN; c.lineWidth = 3; c.beginPath(); c.arc(px, py, 14 + p * 70, 0, Math.PI * 2); c.stroke(); c.restore(); } }
}

// ── OPENING (0–4.3 s): a polished flat-vector street, in the template's modern look (smooth shading, soft shadows, no pixels) ──
// A quiet grill house and a quiet auto shop side by side: the owner checks his watch, the mechanic taps a wrench,
// the OPEN sign swings, the clocks race, leaves drift past an empty sidewalk.
function grad(ctx, x0, y0, x1, y1, a, b) { const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
function softShadow(ctx, x, y, rx, ry, a = 0.22) { ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, 'rgba(50,35,20,' + a + ')'); g.addColorStop(1, 'rgba(50,35,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore(); }
// A flat, friendly character in the template's modern style. (x, foot) = feet on the ground.
// o: s, skin, skinL, skinD, shirt, shirtD, pants, hair ('short' | 'cap'), hairC, cap, beard, apron, straps, pose ('watch' | 'wrench'), T, ph
function character(ctx, x, foot, o) {
  const T = o.T, s = o.s || 0.6, b = Math.sin(T * 2.1) * 2, blink = (T + (o.ph || 0)) % 3.3 < 0.12;
  const skin = o.skin, skinD = o.skinD, dark = '#1C1917';
  ctx.save(); ctx.translate(x, foot); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  softShadow(ctx, 0, 0, 100, 18, 0.25);
  ctx.fillStyle = o.pants; ctx.beginPath(); ctx.roundRect(-40, -156, 36, 150, 16); ctx.roundRect(4, -156, 36, 150, 16); ctx.fill();
  ctx.fillStyle = dark; ctx.beginPath(); ctx.roundRect(-48, -16, 46, 17, 8); ctx.roundRect(2, -16, 46, 17, 8); ctx.fill();
  ctx.translate(0, b);
  const watch = o.pose === 'watch', wr = o.pose === 'wrench';
  // the watch check: raise the wrist (0.6–1.3 s), look, lower it again (2.6–3.2 s)
  const lift = watch ? ease.inOut(clamp01((T - 0.6) / 0.7)) * (1 - ease.inOut(clamp01((T - 2.6) / 0.6))) : 0;
  const backArm = () => {
  ctx.strokeStyle = watch ? o.shirt : o.shirtD; ctx.lineWidth = 32; ctx.beginPath(); ctx.moveTo(-56, -266);
  const bhx = watch ? lerp(-72, -26, lift) : -72, bhy = watch ? lerp(-154, -232, lift) : -154;
  ctx.quadraticCurveTo(watch ? lerp(-80, -92, lift) : -80, watch ? lerp(-212, -232, lift) : -212, bhx, bhy + (watch ? -10 * lift : -12)); ctx.stroke();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(bhx, bhy, 15, 0, 7); ctx.fill();
  if (watch) { ctx.fillStyle = '#2E2A26'; ctx.beginPath(); ctx.roundRect(bhx - 11, bhy - 26 + 4 * (1 - lift), 22, 13, 4); ctx.fill();
    ctx.fillStyle = '#F2D27A'; ctx.beginPath(); ctx.roundRect(bhx - 7, bhy - 23 + 4 * (1 - lift), 14, 7, 2); ctx.fill(); }
  };
  if (!watch) backArm();
  // torso
  ctx.fillStyle = grad(ctx, -72, 0, 72, 0, o.shirt, o.shirtD); ctx.beginPath(); ctx.moveTo(-72, -262); ctx.quadraticCurveTo(-74, -294, -40, -298); ctx.lineTo(40, -298);
  ctx.quadraticCurveTo(74, -294, 72, -262); ctx.lineTo(62, -156); ctx.quadraticCurveTo(0, -148, -62, -156); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(28,25,23,0.08)'; ctx.lineWidth = 2; ctx.stroke();
  if (o.apron) { ctx.fillStyle = grad(ctx, -50, 0, 50, 0, o.apron, '#E9E2D6'); ctx.beginPath(); ctx.moveTo(-34, -262); ctx.lineTo(34, -262); ctx.lineTo(50, -120); ctx.quadraticCurveTo(0, -108, -50, -120); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(28,25,23,0.10)'; ctx.stroke(); ctx.fillStyle = '#8A5738'; ctx.fillRect(-62, -200, 124, 7); }
  if (o.straps) { ctx.strokeStyle = o.pants; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-32, -296); ctx.lineTo(-26, -186); ctx.moveTo(32, -296); ctx.lineTo(26, -186); ctx.stroke();
    ctx.fillStyle = o.pants; ctx.beginPath(); ctx.roundRect(-46, -204, 92, 54, 8); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.roundRect(-18, -194, 36, 22, 4); ctx.fill(); }
  ctx.fillStyle = dark; ctx.beginPath(); ctx.roundRect(-62, -166, 124, 10, 4); ctx.fill();
  if (watch) backArm();
  // front arm (the mechanic taps a wrench against his palm)
  const php = o.pose === 'phone', pl = o.lift || 0;
  const tap = wr ? Math.sin(T * 6.5) * 0.5 + 0.5 : 0, hx = wr ? lerp(44, 30, tap) : php ? lerp(72, -122, pl) : 72, hy0 = wr ? lerp(-184, -200, tap) : php ? lerp(-154, -236, pl) : -154;
  ctx.strokeStyle = o.shirt; ctx.lineWidth = 32; ctx.beginPath(); ctx.moveTo(56, -268);
  ctx.quadraticCurveTo(wr ? 98 : php ? lerp(82, 40, pl) : 82, php ? lerp(-214, -170, pl) : -214, hx, hy0 - 10); ctx.stroke();
  if (wr) { ctx.save(); ctx.translate(hx, hy0); ctx.rotate(-0.95 + tap * 0.35); ctx.fillStyle = grad(ctx, -8, 0, 8, 0, '#D5DCE4', '#8C97A4');
    ctx.beginPath(); ctx.roundRect(-6, -82, 12, 90, 6); ctx.fill(); ctx.beginPath(); ctx.arc(0, -88, 17, 0, 7); ctx.fill();
    ctx.fillStyle = o.shirt; ctx.beginPath(); ctx.roundRect(-6, -108, 12, 24, 3); ctx.fill(); ctx.restore(); }
  if (php && pl > 0.05) { ctx.save(); ctx.translate(hx, hy0 - 34); ctx.rotate(-0.12); ctx.fillStyle = '#10151F'; ctx.beginPath(); ctx.roundRect(-24, -44, 48, 88, 9); ctx.fill();
    ctx.fillStyle = grad(ctx, 0, -38, 0, 38, '#5CC458', '#2F7F3A'); ctx.beginPath(); ctx.roundRect(-20, -38, 40, 76, 6); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-12, -6, 24, 24); ctx.restore(); }
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(hx, hy0, 16, 0, 7); ctx.fill();
  // head
  ctx.fillStyle = skinD; ctx.fillRect(-14, -316, 28, 22);
  const hy = -370, hg = ctx.createRadialGradient(-18, hy - 22, 8, 0, hy, 66); hg.addColorStop(0, o.skinL); hg.addColorStop(1, skin);
  const hij = o.hair === 'hijab';
  if (hij) { ctx.fillStyle = grad(ctx, -80, 0, 80, 0, o.hijab, o.hijabD); ctx.beginPath(); ctx.moveTo(-84, -286); ctx.quadraticCurveTo(-92, hy - 70, 0, hy - 80); ctx.quadraticCurveTo(92, hy - 70, 84, -286);
    ctx.quadraticCurveTo(0, -262, -84, -286); ctx.fill(); ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(0, hy + 10, 48, 56, 0, 0, 7); ctx.fill();
    ctx.lineWidth = 10; ctx.strokeStyle = o.hijabD; ctx.beginPath(); ctx.ellipse(0, hy + 10, 52, 60, 0, Math.PI * 0.9, Math.PI * 2.1); ctx.stroke(); }
  else { ctx.fillStyle = skinD; ctx.beginPath(); ctx.arc(-60, hy + 6, 12, 0, 7); ctx.arc(60, hy + 6, 12, 0, 7); ctx.fill();
  ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(0, hy, 60, 0, 7); ctx.fill(); }
  if (o.beard) { ctx.fillStyle = o.hairC; ctx.beginPath(); ctx.moveTo(-58, hy + 4); ctx.quadraticCurveTo(-56, hy + 64, 0, hy + 70); ctx.quadraticCurveTo(56, hy + 64, 58, hy + 4);
    ctx.quadraticCurveTo(44, hy + 40, 0, hy + 36); ctx.quadraticCurveTo(-44, hy + 40, -58, hy + 4); ctx.fill(); }
  if (hij) {} else if (o.hair === 'cap') { ctx.fillStyle = o.cap; ctx.beginPath(); ctx.arc(0, hy - 6, 62, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(44, hy - 10, 46, 9, 0.05, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, hy - 42, 9, 0, 7); ctx.fill(); }
  else { ctx.fillStyle = o.hairC; ctx.beginPath(); ctx.moveTo(-62, hy + 4); ctx.bezierCurveTo(-66, hy - 60, -20, hy - 80, 18, hy - 72); ctx.bezierCurveTo(54, hy - 64, 68, hy - 30, 62, hy - 2);
    ctx.bezierCurveTo(46, hy - 34, 10, hy - 46, -22, hy - 42); ctx.bezierCurveTo(-40, hy - 32, -52, hy - 16, -62, hy + 4); ctx.closePath(); ctx.fill(); }
  // face: a little bored (level brows, small flat mouth); the watch-checker glances down at his wrist
  const look = lift; ctx.fillStyle = dark;
  if (blink) { ctx.fillRect(-26, hy + 2, 14, 3); ctx.fillRect(12, hy + 2, 14, 3); }
  else { ctx.beginPath(); ctx.ellipse(-19 - look * 7, hy + 2 + look * 4, 5.5, 7.5, 0, 0, 7); ctx.ellipse(19 - look * 7, hy + 2 + look * 4, 5.5, 7.5, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = dark; ctx.lineWidth = 3.5; ctx.beginPath();
  if (o.happy) { ctx.moveTo(-29, hy - 14); ctx.quadraticCurveTo(-19, hy - 22, -10, hy - 16); ctx.moveTo(10, hy - 16); ctx.quadraticCurveTo(19, hy - 22, 29, hy - 14); }
  else { ctx.moveTo(-29, hy - 14); ctx.lineTo(-10, hy - 16); ctx.moveTo(10, hy - 16); ctx.lineTo(29, hy - 14); } ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); if (o.happy) { ctx.strokeStyle = o.beard ? '#F2E6DA' : dark; ctx.arc(0, hy + 14, 13, 0.15 * Math.PI, 0.85 * Math.PI); } else if (o.beard) { ctx.moveTo(-9, hy + 25); ctx.lineTo(9, hy + 25); } else { ctx.moveTo(-10, hy + 22); ctx.quadraticCurveTo(0, hy + 20, 10, hy + 22); } ctx.stroke();
  ctx.fillStyle = 'rgba(231,120,100,0.18)'; ctx.beginPath(); ctx.arc(-34, hy + 18, 10, 0, 7); ctx.arc(34, hy + 18, 10, 0, 7); ctx.fill();
  ctx.restore();
}
function wallClock(ctx, x, y, r, t, speed) { ctx.save(); ctx.translate(x, y); shadow(ctx, 0.18, 14, 5); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); noShadow(ctx);
  ctx.lineWidth = r * 0.13; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.lineWidth = 2; ctx.strokeStyle = '#9AA3B2'; ctx.beginPath(); ctx.moveTo(Math.sin(a) * r * 0.7, -Math.cos(a) * r * 0.7); ctx.lineTo(Math.sin(a) * r * 0.82, -Math.cos(a) * r * 0.82); ctx.stroke(); }
  [[t * speed, r * 0.7, 3, GREEN], [t * speed / 12 + 1.3, r * 0.46, 5, INK]].forEach(([a, len, lw, c]) => { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * len, -Math.cos(a) * len); ctx.stroke(); });
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 4, 0, 7); ctx.fill(); ctx.restore(); }
function awning(ctx, x, y, w, h, c1, c2) { const n = Math.round(w / 56), sw = w / n;
  ctx.save(); shadow(ctx, 0.18, 18, 8);
  for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? c2 : c1; ctx.beginPath(); ctx.moveTo(x + i * sw, y); ctx.lineTo(x + (i + 1) * sw, y); ctx.lineTo(x + (i + 1) * sw, y + h);
    ctx.arc(x + i * sw + sw / 2, y + h, sw / 2, 0, Math.PI); ctx.closePath(); ctx.fill(); }
  noShadow(ctx); ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(x, y, w, 8); ctx.restore(); }
function plant(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); softShadow(ctx, 0, 0, 48, 9, 0.2);
  ['#3E9B45', '#4CB648', '#2F7F3A', '#5CC458', '#3E9B45'].forEach((c, i) => { const a = -1.1 + i * 0.55 + Math.sin(t * 1.4 + i) * 0.04;
    ctx.save(); ctx.translate(0, -62); ctx.rotate(a); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, -46, 15, 46, 0, 0, 7); ctx.fill(); ctx.restore(); });
  ctx.fillStyle = grad(ctx, -34, 0, 34, 0, '#C9774A', '#A85A33'); ctx.beginPath(); ctx.moveTo(-36, -70); ctx.lineTo(36, -70); ctx.lineTo(28, 0); ctx.lineTo(-28, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#B5653C'; ctx.fillRect(-40, -76, 80, 14); ctx.restore(); }
function table(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(70,45,25,0.5)';
  [-96, 96].forEach((dx) => { ctx.beginPath(); ctx.roundRect(dx - 20, -44, 40, 60, 10); ctx.fill(); ctx.fillRect(dx - 3, 14, 6, 46); });
  ctx.fillStyle = 'rgba(70,45,25,0.6)'; ctx.beginPath(); ctx.roundRect(-70, -6, 140, 12, 6); ctx.fill(); ctx.fillRect(-6, 0, 12, 60); ctx.fillRect(-36, 56, 72, 7);
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.ellipse(-28, -10, 18, 5, 0, 0, 7); ctx.ellipse(28, -10, 18, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#E9A24A'; ctx.beginPath(); ctx.ellipse(0, -14, 30, 8, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#FFD45E'; ctx.beginPath(); ctx.ellipse(0, -15, 25, 6, 0, 0, 7); ctx.fill(); ctx.restore(); }
function grillHouse(ctx, x, y, w, ground, t) {
  const h = ground - y;
  ctx.save(); shadow(ctx, 0.16, 50, 20); ctx.fillStyle = grad(ctx, x, y, x + w, ground, '#F6E7D3', '#E8D2B5'); ctx.beginPath(); ctx.roundRect(x, y, w, h, [26, 26, 0, 0]); ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgba(138,87,56,0.07)'; for (let r = 0; r < 15; r++) for (let c = 0; c < 9; c++) if ((r * 7 + c * 3) % 5 === 0) { ctx.beginPath(); ctx.roundRect(x + 24 + c * 82 + (r % 2) * 40, y + 50 + r * 36, 52, 16, 4); ctx.fill(); }
  ctx.fillStyle = grad(ctx, x, y, x, y + 40, '#9B6542', '#7E4D30'); ctx.beginPath(); ctx.roundRect(x - 14, y - 6, w + 28, 40, 14); ctx.fill();
  // sign board with a flickering flame
  const sw = 380; ctx.save(); shadow(ctx, 0.22, 20, 8); ctx.fillStyle = grad(ctx, 0, y + 50, 0, y + 132, PD_RED, PD_RED2); ctx.beginPath(); ctx.roundRect(x + w / 2 - 210, y + 50, 420, 82, 18); ctx.fill(); ctx.restore();
  pdLogo(ctx, x + w / 2, y + 91, 62);
  // (the Pizza Deluxe badge replaces the old flame icon)
  awning(ctx, x + 26, y + 160, w - 52, 58, GREEN, '#F7F4EE');
  // big window: an empty dining room, warm pendant lights
  const wx = x + 40, wy = y + 252, ww = w * 0.56, wh = ground - wy - 64;
  ctx.save(); ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, 14); ctx.clip();
  ctx.fillStyle = grad(ctx, wx, wy, wx, wy + wh, '#FBEBD3', '#EBCDA6'); ctx.fillRect(wx, wy, ww, wh);
  ctx.fillStyle = 'rgba(138,87,56,0.22)'; ctx.fillRect(wx, wy + wh * 0.74, ww, wh * 0.26);
  [0.27, 0.73].forEach((f) => { const lx = wx + ww * f; ctx.strokeStyle = 'rgba(60,40,25,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, wy); ctx.lineTo(lx, wy + 40); ctx.stroke();
    const gl = ctx.createRadialGradient(lx, wy + 64, 2, lx, wy + 64, 110); gl.addColorStop(0, 'rgba(255,214,140,0.7)'); gl.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = gl; ctx.fillRect(lx - 110, wy + 20, 220, 180);
    ctx.fillStyle = '#3E3878'; ctx.beginPath(); ctx.moveTo(lx - 24, wy + 60); ctx.lineTo(lx + 24, wy + 60); ctx.lineTo(lx + 12, wy + 40); ctx.lineTo(lx - 12, wy + 40); ctx.closePath(); ctx.fill();
    table(ctx, lx, wy + wh * 0.76, 0.6); });
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.moveTo(wx + 40, wy); ctx.lineTo(wx + 110, wy); ctx.lineTo(wx + 10, wy + wh); ctx.lineTo(wx - 60, wy + wh); ctx.fill();
  ctx.beginPath(); ctx.moveTo(wx + 150, wy); ctx.lineTo(wx + 172, wy); ctx.lineTo(wx + 72, wy + wh); ctx.lineTo(wx + 50, wy + wh); ctx.fill(); ctx.restore();
  ctx.lineWidth = 10; ctx.strokeStyle = '#7E4D30'; ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, 14); ctx.stroke();
  ctx.fillStyle = '#7E4D30'; ctx.fillRect(wx - 10, wy + wh, ww + 20, 14);
  txt(ctx, 'Fresh from the oven', wx + ww / 2, wy + wh * 0.4, { s: 30, w: 700, c: 'rgba(126,77,48,0.5)' });
  // door with a swinging OPEN sign
  const dx = wx + ww + 40, dw = x + w - 40 - dx, dy = wy - 6;
  ctx.fillStyle = grad(ctx, dx, 0, dx + dw, 0, '#8A5738', '#6E4129'); ctx.beginPath(); ctx.roundRect(dx, dy, dw, ground - dy, [16, 16, 0, 0]); ctx.fill();
  ctx.fillStyle = grad(ctx, 0, dy + 20, 0, dy + 260, '#D4E6F0', '#A9C7D8'); ctx.beginPath(); ctx.roundRect(dx + 20, dy + 20, dw - 40, 240, 10); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.moveTo(dx + 40, dy + 20); ctx.lineTo(dx + 70, dy + 20); ctx.lineTo(dx + 30, dy + 260); ctx.lineTo(dx + 20, dy + 260); ctx.lineTo(dx + 20, dy + 120); ctx.fill();
  ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(dx + dw - 24, dy + 310, 8, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(dx + dw / 2, dy + 56); ctx.rotate(Math.sin(t * 2.4) * 0.09); ctx.strokeStyle = '#4A3A2E'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-40, 34); ctx.moveTo(0, 0); ctx.lineTo(40, 34); ctx.stroke(); ctx.fillStyle = '#4A3A2E'; ctx.beginPath(); ctx.arc(0, 0, 4, 0, 7); ctx.fill();
  shadow(ctx, 0.25, 10, 4); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-60, 32, 120, 48, 10); ctx.fill(); noShadow(ctx);
  txt(ctx, 'OPEN', 0, 57, { s: 28, w: 800, c: GREEN }); ctx.restore();
}
function car(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = grad(ctx, 0, -134, 0, 0, '#6B8FC0', '#34507A'); ctx.beginPath(); ctx.moveTo(-190, -28); ctx.quadraticCurveTo(-196, -70, -150, -76); ctx.lineTo(-96, -82);
  ctx.quadraticCurveTo(-60, -132, 10, -134); ctx.quadraticCurveTo(80, -134, 110, -86); ctx.lineTo(168, -76); ctx.quadraticCurveTo(200, -70, 196, -28); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(214,232,245,0.95)'; ctx.beginPath(); ctx.moveTo(-80, -84); ctx.quadraticCurveTo(-50, -122, 2, -122); ctx.lineTo(2, -84); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(14, -84); ctx.lineTo(14, -122); ctx.quadraticCurveTo(70, -120, 94, -84); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FFD36B'; ctx.beginPath(); ctx.roundRect(178, -62, 16, 12, 4); ctx.fill(); ctx.fillStyle = '#E86A5A'; ctx.beginPath(); ctx.roundRect(-194, -62, 12, 12, 4); ctx.fill();
  [-110, 112].forEach((wx) => { ctx.fillStyle = '#1F2430'; ctx.beginPath(); ctx.arc(wx, -22, 36, 0, 7); ctx.fill(); ctx.fillStyle = '#AEB8C4'; ctx.beginPath(); ctx.arc(wx, -22, 16, 0, 7); ctx.fill(); });
  ctx.restore(); }
function autoShop(ctx, x, y, w, ground, t) {
  const h = ground - y;
  ctx.save(); shadow(ctx, 0.16, 50, 20); ctx.fillStyle = grad(ctx, x, y, x + w, ground, '#E8EDF3', '#CDD6E0'); ctx.beginPath(); ctx.roundRect(x, y, w, h, [26, 26, 0, 0]); ctx.fill(); ctx.restore();
  ctx.fillStyle = grad(ctx, x, y, x, y + 40, '#1A3360', INK); ctx.beginPath(); ctx.roundRect(x - 14, y - 6, w + 28, 40, 14); ctx.fill();
  const sw = 360; ctx.save(); shadow(ctx, 0.22, 20, 8); ctx.fillStyle = grad(ctx, 0, y + 54, 0, y + 128, '#16305C', INK); ctx.beginPath(); ctx.roundRect(x + w / 2 - sw / 2, y + 54, sw, 74, 18); ctx.fill(); ctx.restore();
  txt(ctx, 'AUTO CARE', x + w / 2 + 24, y + 92, { s: 38, w: 800, c: '#fff' });
  ctx.save(); ctx.translate(x + w / 2 - sw / 2 + 50, y + 92); ctx.rotate(-0.8); ctx.fillStyle = GREEN; ctx.beginPath(); ctx.roundRect(-5, -4, 10, 30, 5); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -10, 13, 0, 7); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-4, -26, 8, 14, 2); ctx.fill(); ctx.restore();
  // service bay: half-open roll-up door, a car on the lift, nobody waiting
  const bx = x + 40, by = y + 170, bw = w * 0.6, bh = ground - by;
  ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
  ctx.fillStyle = grad(ctx, bx, by, bx, ground, '#3B4A60', '#25303F'); ctx.fillRect(bx, by, bw, bh);
  const lg = ctx.createRadialGradient(bx + bw / 2, by + 120, 10, bx + bw / 2, by + 120, 320); lg.addColorStop(0, 'rgba(255,240,200,0.35)'); lg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = lg; ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = '#9AA6B5'; ctx.fillRect(bx + bw / 2 - 8, ground - 120, 16, 120); ctx.fillStyle = GOLD; ctx.fillRect(bx + bw / 2 - 160, ground - 132, 320, 14);
  car(ctx, bx + bw / 2, ground - 134, 0.92);
  const dh = 140; ctx.fillStyle = grad(ctx, 0, by, 0, by + dh, '#C3CDD8', '#A3AFBD'); ctx.fillRect(bx, by, bw, dh);
  ctx.strokeStyle = 'rgba(7,26,59,0.15)'; ctx.lineWidth = 2; for (let ly = by + 18; ly < by + dh; ly += 18) { ctx.beginPath(); ctx.moveTo(bx, ly); ctx.lineTo(bx + bw, ly); ctx.stroke(); }
  ctx.fillStyle = '#7B8794'; ctx.fillRect(bx, by + dh - 8, bw, 8); ctx.restore();
  ctx.lineWidth = 10; ctx.strokeStyle = '#8F9BAA'; ctx.beginPath(); ctx.moveTo(bx, ground); ctx.lineTo(bx, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, ground); ctx.stroke();
  // tyres + oil can by the wall
  const tx = x + w - 62; [0, 1, 2].forEach((i) => { const ty = ground - 24 - i * 38; ctx.fillStyle = '#262B35'; ctx.beginPath(); ctx.ellipse(tx, ty, 50, 21, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#3B4250'; ctx.beginPath(); ctx.ellipse(tx, ty - 4, 24, 8, 0, 0, 7); ctx.fill(); });
  // an empty "Bookings" board
  const kx = x + w - 176, ky = y + 290; ctx.save(); shadow(ctx, 0.15, 14, 5); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(kx, ky, 160, 178, 14); ctx.fill(); noShadow(ctx);
  txt(ctx, 'Bookings', kx + 80, ky + 28, { body: true, s: 21, w: 700 }); ctx.strokeStyle = EDGE; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(kx + 18, ky + 66 + i * 28); ctx.lineTo(kx + 142, ky + 66 + i * 28); ctx.stroke(); }
  ctx.restore();
  wallClock(ctx, kx + 80, y + 222, 38, t + 2, 7);
}
function streetBg(ctx, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 1920, 1080, '#FBF8F3', '#F0E9DF'); ctx.fillRect(0, 0, 1920, 1080);
  [[0.86, 0.16, 0.30, '76,182,72', 0.16, 0.05], [0.1, 0.1, 0.26, '49,44,95', 0.09, 0.04], [0.5, 0.0, 0.25, '255,200,120', 0.22, 0.06]].forEach(([fx, fy, r, rgb, a, sp], i) => {
    const cx = (fx + Math.sin(t * sp * 6.283 + i * 1.7) * 0.04) * 1920, cy = (fy + Math.cos(t * sp * 6.283 + i) * 0.05) * 1080, R = r * 1920;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R); g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R); });
  // a soft city skyline behind the shops (with a dome and minaret)
  ctx.fillStyle = 'rgba(7,26,59,0.055)'; [[20, 150, 440], [190, 120, 520], [300, 170, 400], [1600, 140, 470], [1740, 170, 380], [1860, 120, 520]].forEach(([bx, bw, by]) => { ctx.beginPath(); ctx.roundRect(bx, by, bw, 1000, 10); ctx.fill(); });
  ctx.beginPath(); ctx.arc(960, 400, 62, Math.PI, 0); ctx.fill(); ctx.fillRect(898, 400, 124, 600); ctx.fillRect(1052, 250, 14, 750); ctx.beginPath(); ctx.moveTo(1048, 252); ctx.lineTo(1059, 222); ctx.lineTo(1070, 252); ctx.fill();
}
function sidewalk(ctx, ground) {
  ctx.fillStyle = grad(ctx, 0, ground, 0, ground + 64, '#E9E2D7', '#DDD4C6'); ctx.fillRect(0, ground, 1920, 64);
  ctx.strokeStyle = 'rgba(7,26,59,0.07)'; ctx.lineWidth = 3; for (let x = 60; x < 1960; x += 150) { ctx.beginPath(); ctx.moveTo(x, ground + 4); ctx.lineTo(x - 20, ground + 60); ctx.stroke(); }
  ctx.fillStyle = '#CDC3B3'; ctx.fillRect(0, ground + 60, 1920, 14);
  ctx.fillStyle = grad(ctx, 0, ground + 74, 0, 1080, '#BDB7AE', '#A9A299'); ctx.fillRect(0, ground + 74, 1920, 1080 - ground - 74);
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; for (let x = 40; x < 1920; x += 220) ctx.fillRect(x, ground + 120, 120, 8);
}
function leaves(ctx, t, ground) { for (let i = 0; i < 7; i++) { const sp = 110 + i * 28, x = 2000 - ((t * sp + i * 330) % 2300), y = ground - 30 + Math.sin(t * 2 + i) * 26 + (i % 3) * 20;
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * (1.5 + i * 0.3) + i); ctx.fillStyle = ['#C9874A', '#4CB648', '#E2A94F'][i % 3]; ctx.beginPath(); ctx.ellipse(0, 0, 11, 5, 0, 0, 7); ctx.fill(); ctx.restore(); } }
function coldStreet(ctx, t) {
  const G = 905, z = lerp(1.0, 1.045, ease.inOut(clamp01(t / 4.4)));
  streetBg(ctx, t);
  ctx.save(); ctx.translate(960, 760); ctx.scale(z, z); ctx.translate(-960, -760);
  const rise = (d) => ease.out(clamp01((t - d) / 0.7));
  ctx.save(); ctx.translate(0, (1 - rise(0)) * 60); ctx.globalAlpha *= rise(0); grillHouse(ctx, 120, 320, 800, G, t); ctx.restore();
  ctx.save(); ctx.translate(0, (1 - rise(0.15)) * 60); ctx.globalAlpha *= rise(0.15); autoShop(ctx, 1000, 320, 800, G, t); ctx.restore();
  sidewalk(ctx, G);
  plant(ctx, 102, G + 8, 0.9, t); plant(ctx, 940, G + 8, 0.8, t + 1);
  character(ctx, 628, G + 30, { T: t, s: 0.74, skin: '#C98E63', skinL: '#DCA780', skinD: '#B07A52', shirt: '#FFFFFF', shirtD: '#ECE4DB', pants: '#2B3957', hair: 'short', hairC: '#2A1D17', beard: true, apron: '#F7F1E6', pose: 'watch', ph: 0.4 });
  character(ctx, 1588, G + 30, { T: t, s: 0.74, skin: '#8D5A3B', skinL: '#A9714D', skinD: '#764a2f', shirt: '#E9EEF3', shirtD: '#CDD5DE', pants: '#2F4E7A', hair: 'cap', hairC: '#1C1917', cap: GREEN, straps: true, pose: 'wrench', ph: 1.7 });
  leaves(ctx, t, G + 30);
  ctx.restore();
}

// ── Pizza Deluxe brand + the "full circle" counter scene (Suhail, Nov 30: a member shows their Barakah card at the Pizza Deluxe counter) ──
const PD_RED = '#D2412F', PD_RED2 = '#A82A20', PD_CREAM = '#FFF4E2';
// round badge: red disc, cream ring, a pizza slice
function pdBadge(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = grad(ctx, 0, -r, 0, r, PD_RED, PD_RED2); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.lineWidth = r * 0.08; ctx.strokeStyle = PD_CREAM; ctx.beginPath(); ctx.arc(0, 0, r * 0.84, 0, 7); ctx.stroke();
  const s = r / 40; ctx.scale(s, s); ctx.rotate(-0.25);
  ctx.fillStyle = '#E9A24A'; ctx.beginPath(); ctx.moveTo(-20, -18); ctx.quadraticCurveTo(0, -26, 20, -18); ctx.lineTo(0, 24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FFD45E'; ctx.beginPath(); ctx.moveTo(-16, -13); ctx.quadraticCurveTo(0, -19, 16, -13); ctx.lineTo(0, 20); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PD_RED2; [[-6, -7], [6, -5], [0, 5]].forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 3.6, 0, 7); ctx.fill(); });
  ctx.restore();
}
// full logo: badge + wordmark. align 'center' puts the whole lockup centred on x
function pdLogo(ctx, x, y, h, o = {}) {
  ctx.save(); ctx.font = HEAD(800, h * 0.46); const w1 = ctx.measureText('PIZZA').width; ctx.font = HEAD(700, h * 0.3); const w2 = ctx.measureText('DELUXE').width;
  const tw = Math.max(w1, w2), total = h + h * 0.22 + tw, x0 = x - total / 2;
  pdBadge(ctx, x0 + h / 2, y, h / 2);
  txt(ctx, 'PIZZA', x0 + h * 1.22, y - h * 0.13, { align: 'left', s: h * 0.46, w: 800, c: o.c || PD_CREAM });
  ctx.letterSpacing = (h * 0.06) + 'px'; txt(ctx, 'DELUXE', x0 + h * 1.22, y + h * 0.24, { align: 'left', s: h * 0.3, w: 700, c: o.c2 || '#FFC857' }); ctx.letterSpacing = '0px';
  ctx.restore();
}
// the Barakah member card shown on a phone screen (w x h, origin top-left)
function memberCard(c, w, h, t0) {
  c.fillStyle = '#F6F4EF'; c.fillRect(0, 0, w, h);
  txt(c, 'My Barakah card', w / 2, 46, { body: true, s: 20, w: 700 });
  const cx = 22, cy = 80, cw = w - 44, ch = cw * 0.62;
  c.save(); shadow(c, 0.25, 24, 10); c.fillStyle = grad(c, cx, cy, cx + cw, cy + ch, '#2F7F3A', GREEN); c.beginPath(); c.roundRect(cx, cy, cw, ch, 18); c.fill(); noShadow(c);
  c.fillStyle = 'rgba(255,255,255,0.10)'; c.beginPath(); c.arc(cx + cw * 0.9, cy + ch * 0.1, ch * 0.6, 0, 7); c.fill();
  if (ready(LOGO)) { c.fillStyle = '#fff'; c.beginPath(); c.roundRect(cx + 16, cy + 14, 120, 52, 10); c.fill(); c.drawImage(LOGO, cx + 22, cy + 18, 108, 108 * 170 / 399.81); }
  txt(c, 'MEMBER', cx + cw - 20, cy + 38, { align: 'right', body: true, s: 15, w: 700, c: 'rgba(255,255,255,0.85)' });
  txt(c, 'Sarah A.', cx + 20, cy + ch - 52, { align: 'left', s: 26, w: 800, c: '#fff' });
  txt(c, 'Member since 2026', cx + 20, cy + ch - 24, { align: 'left', body: true, s: 14, w: 500, c: 'rgba(255,255,255,0.85)' });
  c.restore();
  // QR-style code
  const qx = w / 2 - 70, qy = cy + ch + 30, q = 140, n = 12; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(qx - 10, qy - 10, q + 20, q + 20, 12); c.fill();
  c.fillStyle = INK; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; if ((v - Math.floor(v)) > 0.52) c.fillRect(qx + i * q / n, qy + j * q / n, q / n - 1, q / n - 1); }
  [[0, 0], [q - 36, 0], [0, q - 36]].forEach(([a, b]) => { c.fillStyle = INK; c.fillRect(qx + a, qy + b, 36, 36); c.fillStyle = '#fff'; c.fillRect(qx + a + 6, qy + b + 6, 24, 24); c.fillStyle = INK; c.fillRect(qx + a + 12, qy + b + 12, 12, 12); });
  // the offer at this business
  const k = ease.out(since(t0, 0.4)); c.save(); c.globalAlpha *= k; c.fillStyle = '#fff'; shadow(c, 0.12, 14, 4); c.beginPath(); c.roundRect(22, qy + q + 34, w - 44, 70, 14); c.fill(); noShadow(c);
  pdBadge(c, 62, qy + q + 69, 22); txt(c, 'Pizza Deluxe', 96, qy + q + 58, { align: 'left', body: true, s: 17, w: 700 });
  txt(c, '15% off your order', 96, qy + q + 82, { align: 'left', body: true, s: 15, w: 600, c: GREEN }); c.restore();
}
function counterScene(ctx, t, a) {
  const lt = t - a;
  // the shop interior
  ctx.fillStyle = grad(ctx, 0, 0, 0, 1080, '#FBEEDC', '#F1DDBF'); ctx.fillRect(0, 0, 1920, 1080);
  ctx.fillStyle = 'rgba(210,65,47,0.06)'; for (let i = 0; i < 40; i++) ctx.fillRect(i * 50, 0, 25, 640);   // soft striped wallpaper
  // menu board
  ctx.save(); shadow(ctx, 0.2, 30, 10); ctx.fillStyle = '#2A2522'; ctx.beginPath(); ctx.roundRect(110, 120, 520, 360, 20); ctx.fill(); noShadow(ctx);
  ctx.lineWidth = 8; ctx.strokeStyle = '#8A5738'; ctx.stroke(); ctx.restore();
  txt(ctx, 'MENU', 370, 172, { s: 40, w: 800, c: '#FFC857' });
  [['Margherita', '14'], ['Pepperoni (beef)', '16'], ['Veggie Supreme', '15'], ['Chicken BBQ', '17']].forEach(([n, p], i) => {
    txt(ctx, n, 150, 240 + i * 56, { align: 'left', body: true, s: 26, w: 600, c: '#F4EDE4' }); txt(ctx, LANG === 'fr' ? p + ' $' : '$' + p, 590, 240 + i * 56, { align: 'right', body: true, s: 26, w: 700, c: '#FFC857' }); });
  // big logo on the wall
  ctx.save(); shadow(ctx, 0.2, 30, 10); ctx.fillStyle = grad(ctx, 0, 150, 0, 330, '#3A3330', '#241F1C'); ctx.beginPath(); ctx.roundRect(760, 150, 560, 190, 26); ctx.fill(); ctx.restore();
  pdLogo(ctx, 1040, 245, 120);
  // pendant lights
  [930, 1380].forEach((lx) => {
    const gl = ctx.createRadialGradient(lx, 100, 4, lx, 100, 220); gl.addColorStop(0, 'rgba(255,214,140,0.55)'); gl.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = gl; ctx.fillRect(lx - 220, 60, 440, 300);
  });
  // the cashier (behind the counter) and the member (in front of it, holding up her phone)
  const lift = ease.out(clamp01((lt - 0.2) / 0.6));
  character(ctx, 560, 860, { T: t, s: 0.95, skin: '#C98E63', skinL: '#DCA780', skinD: '#B07A52', shirt: PD_RED, shirtD: PD_RED2, pants: '#2B3957', hair: 'cap', cap: PD_RED2, hairC: '#2A1D17', beard: true, apron: '#F7F1E6', happy: lt > 0.9, ph: 0.3 });
  // counter
  ctx.save(); shadow(ctx, 0.2, 30, -6); ctx.fillStyle = grad(ctx, 0, 690, 0, 1080, '#9B6542', '#6E4129'); ctx.fillRect(0, 700, 1920, 380); ctx.restore();
  ctx.fillStyle = grad(ctx, 0, 680, 0, 712, '#D9C4A4', '#BFA680'); ctx.fillRect(0, 680, 1920, 30);
  ctx.fillStyle = 'rgba(255,255,255,0.06)'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 170 + 40, 730, 8, 340);
  // register + card terminal + pizza boxes
  ctx.save(); shadow(ctx, 0.25, 16, 6); ctx.fillStyle = '#3A3F4A'; ctx.beginPath(); ctx.roundRect(760, 560, 220, 130, 14); ctx.fill(); ctx.fillStyle = '#1E2229'; ctx.beginPath(); ctx.roundRect(790, 500, 160, 80, 10); ctx.fill(); noShadow(ctx);
  ctx.fillStyle = '#9FE3A1'; ctx.beginPath(); ctx.roundRect(800, 510, 140, 58, 6); ctx.fill(); ctx.restore();
  const paid = since(a + 1.5, 0.35); txt(ctx, paid > 0 ? '-15%' : '$16.00', 870, 540, { s: 28, w: 800, c: '#1E2229' });
  [0, 1, 2].forEach((i) => { ctx.save(); shadow(ctx, 0.15, 10, 4); ctx.fillStyle = i % 2 ? '#F7F1E6' : '#EFE5D4'; ctx.beginPath(); ctx.roundRect(150, 640 - i * 34, 300, 36, 6); ctx.fill(); ctx.restore();
    pdBadge(ctx, 300, 658 - i * 34, 13); });
  character(ctx, 1300, 1070, { T: t, s: 1.05, skin: '#E8B990', skinL: '#F4CDAA', skinD: '#CF9C72', shirt: '#312C5F', shirtD: '#262150', pants: '#2B3957', hair: 'hijab', hijab: '#4CB648', hijabD: '#3A9A3A', pose: 'phone', lift, happy: true, ph: 1.1 });
  // call-out: the phone screen, big
  const pk = ease.back(clamp01((lt - 0.55) / 0.5));
  if (pk > 0) { ctx.save(); ctx.globalAlpha *= clamp01(pk * 1.5); ctx.translate(1660, 470); ctx.scale(pk, pk); ctx.translate(-1660, -470);
    phone(ctx, 1520, 120, 300, (c, w, h) => memberCard(c, w, h, a + 1.2)); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.35 * clamp01(pk); ctx.setLineDash([6, 8]); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.stroke(); ctx.restore(); }
  // the discount lands
  chip(ctx, '15% off applied', 870, 450, pop(a + 1.5), { s: 28, bg: GREEN, edge: GREEN, c: '#fff' });
}

// ── PLACEHOLDER dashboard for Pizza Deluxe, in the style of the real Barakah business dashboard (until Suhail approves the real
// application and we record it). Views: home → offers (10% → 15%, a second offer) → listing (photos upload). w x h = browser content.
const DR = {}; [0, 1, 2, 3, 6, 8, 10, 11, 12, 13, 16, 17, 18].forEach((i) => { DR[i] = Eduba.image(`assets/dashreal/d${i}.jpg`); });
// the recorded steps: [start time key, frame, highlight rects in capture px]
function dashReal(c, w, h, T) {
  const { toDash, mg, up, ad, ph } = T, t = NOW, k = w / 1568;
  const seq = [[toDash, 0], [up - 0.2, 1], [up + 0.15, 2], [up + 0.5, 6], [ad - 0.15, 8], [ph - 0.25, 10], [ph + 0.2, 11], [ph + 0.55, 12], [ph + 0.9, 13], [ph + 1.3, 18]];
  let i = 0; for (let j = 0; j < seq.length; j++) if (t >= seq[j][0]) i = j;
  const draw = (n, a) => { const img = DR[n]; if (a > 0 && ready(img)) { c.save(); c.globalAlpha *= a; c.drawImage(img, 0, 0, w, img.naturalHeight * k); c.restore(); } };
  const f = clamp01((t - seq[i][0]) / 0.18); if (i > 0 && f < 1) draw(seq[i - 1][1], 1); draw(seq[i][1], i > 0 ? f : 1);
  const H = { 0: [[932, 279, 156, 40, mg + 0.45]], 6: [[594, 259, 350, 40, up + 0.55]], 8: [[464, 286, 120, 24, ad - 0.1], [1347, 117, 113, 40, ad + 0.3]], 13: [[593, 400, 352, 113, ph + 0.95]], 18: [[321, 201, 428, 236, ph + 1.4], [321, 512, 386, 100, ph + 1.6]] };
  (H[seq[i][1]] || []).forEach(([x, y, hw, hh, t0]) => highlight(c, x * k - 4, y * k - 4, hw * k + 8, hh * k + 8, since(t0, 0.3)));
}
const PZ = [1, 2, 3, 4].map((i) => Eduba.image(`assets/pizza/pz${i}.jpg`));
function dashMock(c, w, h, T) {
  const { mg, up, ad, ph } = T, t = NOW;
  const view = t < up - 0.15 ? 'home' : t < ph - 0.15 ? 'offers' : 'listing';
  const tb = (s, x, y, o = {}) => txt(c, s, x, y, { body: true, align: 'left', s: 15, w: 500, c: SUB, ...o });
  const card = (x, y, cw, ch, fill = '#fff') => { c.save(); c.fillStyle = fill; c.shadowColor = 'rgba(7,26,59,0.06)'; c.shadowBlur = 10; c.shadowOffsetY = 2; c.beginPath(); c.roundRect(x, y, cw, ch, 14); c.fill(); c.restore();
    c.lineWidth = 1; c.strokeStyle = '#E7E2DA'; c.beginPath(); c.roundRect(x, y, cw, ch, 14); c.stroke(); };
  const btn = (s, x, y, bw, dark) => { c.fillStyle = dark ? '#1F1C19' : '#fff'; c.beginPath(); c.roundRect(x, y, bw, 38, 9); c.fill(); if (!dark) { c.strokeStyle = '#DDD6CC'; c.stroke(); }
    txt(c, s, x + bw / 2, y + 20, { body: true, s: 14, w: 600, c: dark ? '#fff' : INK }); };
  const photo = (img, x, y, pw, phh, k = 1) => { c.save(); c.beginPath(); c.roundRect(x, y, pw, phh, 10); c.clip(); c.fillStyle = '#EEE8DF'; c.fillRect(x, y, pw, phh);
    if (ready(img) && k > 0) { c.globalAlpha *= k; const s = Math.max(pw / img.naturalWidth, phh / img.naturalHeight); c.drawImage(img, x + (pw - img.naturalWidth * s) / 2, y + (phh - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s); }
    c.restore(); };
  c.fillStyle = '#FAFAF8'; c.fillRect(0, 0, w, h);
  // sidebar
  c.fillStyle = '#fff'; c.fillRect(0, 0, 210, h); c.fillStyle = '#ECE7DF'; c.fillRect(209, 0, 1, h);
  if (ready(LOGO)) c.drawImage(LOGO, 22, 20, 100, 100 * 170 / 399.81);
  const offersN = t > ad + 0.6 ? 2 : 1;
  [['Home', 'home'], ['Offers', 'offers'], ['Listing', 'listing'], ['Requests'], ['Team'], ['Account']].forEach(([s, v], i) => { const y = 92 + i * 38;
    if (v === view) { c.fillStyle = '#EFEBE4'; c.beginPath(); c.roundRect(12, y - 15, 186, 32, 8); c.fill(); }
    c.strokeStyle = SUB; c.lineWidth = 1.6; c.beginPath(); c.roundRect(26, y - 6, 12, 12, 3); c.stroke();
    tb(s, 48, y + 1, { s: 15, w: v === view ? 700 : 500, c: INK });
    if (s === 'Offers') { c.fillStyle = '#1F1C19'; c.beginPath(); c.roundRect(172, y - 9, 20, 18, 5); c.fill(); txt(c, String(offersN), 182, y + 1, { body: true, s: 12, w: 700, c: '#fff' }); } });
  tb('Barakah website', 26, h - 70, { s: 14, c: INK });
  c.fillStyle = '#F1EEE9'; c.beginPath(); c.roundRect(14, h - 46, 182, 32, 8); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(17, h - 43, 88, 26, 6); c.fill();
  txt(c, 'English', 61, h - 29, { body: true, s: 13, w: 600 }); txt(c, 'Français', 150, h - 29, { body: true, s: 13, w: 500, c: SUB });
  // top strip
  const X = 250, R = w - 40;
  c.fillStyle = GREEN; c.beginPath(); c.arc(X + 5, 32, 4, 0, 7); c.fill(); tb('Listing public', X + 16, 33, { s: 13, w: 700, c: INK }); tb('Members can find your listing.', X + 108, 33, { s: 13 });
  txt(c, 'Manage visibility', R, 33, { body: true, align: 'right', s: 13, w: 600, c: INK });
  if (view === 'home') {
    txt(c, 'Pizza Deluxe', X, 82, { align: 'left', s: 30, w: 800 }); tb('Your listing is live.', X, 112);
    btn('View as members', R - 150, 64, 150, false);
    card(X, 140, 650, 220); photo(PZ[3], X + 10, 150, 320, 200); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(X + 22, 162, 56, 24, 12); c.fill();
    c.fillStyle = GREEN; c.beginPath(); c.arc(X + 34, 174, 4, 0, 7); c.fill(); tb('Live', X + 42, 175, { s: 12, w: 700, c: INK });
    pdBadge(c, X + 372, 186, 22); txt(c, 'Pizza Deluxe', X + 404, 180, { align: 'left', body: true, s: 19, w: 700 }); tb('1 location · Québec, QC', X + 404, 202, { s: 13 });
    btn('Requests', X + 350, 290, 130, false); btn('Edit listing', X + 494, 290, 140, true);
    txt(c, 'Requests', X + 680, 160, { align: 'left', body: true, s: 18, w: 700 }); tb('See all →', R, 160, { align: 'right', s: 13, c: INK });
    [['Listing details', 'Dec 1'], ['Everyday member offer', 'Dec 1'], ['Logo', 'Dec 1']].forEach(([s, d], i) => { const y = 182 + i * 60; card(X + 680, y, R - X - 680, 50);
      tb(s, X + 696, y + 18, { s: 14, w: 600, c: INK }); tb(d, X + 696, y + 36, { s: 12 }); c.fillStyle = '#E9F6E8'; c.beginPath(); c.roundRect(R - 96, y + 14, 82, 22, 11); c.fill(); txt(c, 'Approved', R - 55, y + 25, { body: true, s: 12, w: 600, c: '#2F7F3A' }); });
    txt(c, 'Your Offers', X, 400, { align: 'left', body: true, s: 18, w: 700 }); tb('All offers →', X + 650, 400, { align: 'right', s: 13, c: INK });
    card(X, 420, 320, 170); tb('Everyday offer', X + 16, 446, { s: 13 }); txt(c, '10% off', X + 16, 480, { align: 'left', s: 30, w: 800 }); tb('On your entire order', X + 16, 512, { s: 14, c: INK });
    tb('Availability: All the time', X + 16, 550, { s: 13 });
    card(X + 336, 420, 314, 170, '#FBFAF7'); txt(c, '+', X + 493, 470, { body: true, s: 30, w: 400, c: SUB }); txt(c, 'Add a limited-time offer', X + 493, 512, { body: true, s: 15, w: 600 });
    highlight(c, X + 488, 284, 152, 50, since(mg + 0.1, 0.3));
  } else if (view === 'offers') {
    txt(c, 'Offers', X, 82, { align: 'left', s: 30, w: 800 }); tb('What members get at Pizza Deluxe', X, 112);
    btn('Add code offer', R - 290, 64, 140, false); btn('+  New offer', R - 138, 64, 138, true);
    // the everyday offer: 10% → 15%
    const ch = ease.inOut(clamp01((t - (up + 0.45)) / 0.45)), pct = Math.round(lerp(10, 15, ch));
    c.save(); c.fillStyle = '#1F1C19'; c.beginPath(); c.roundRect(X, 140, R - X, 200, 16); c.fill(); c.restore();
    tb('Your Everyday Offer', X + 24, 170, { s: 14, c: '#C9C2B8' }); c.fillStyle = '#2F3A2F'; c.beginPath(); c.roundRect(X + 168, 159, 56, 22, 11); c.fill(); txt(c, 'Live', X + 196, 170, { body: true, s: 12, w: 600, c: '#9FE3A1' });
    const flash = since(up + 0.9, 0.6), fk = flash > 0 && flash < 1 ? 1 - flash : 0;
    txt(c, pct + '% off', X + 24, 214, { align: 'left', s: 44, w: 800, c: fk > 0 ? '#9FE3A1' : '#fff' });
    tb('On your entire order', X + 24, 254, { s: 16, c: '#E8E2D9' });
    tb('Ends', X + 24, 300, { s: 12, c: '#9A9389' }); tb('No end date', X + 24, 318, { s: 14, w: 600, c: '#fff' });
    tb('Availability', X + 200, 300, { s: 12, c: '#9A9389' }); tb('All the time', X + 200, 318, { s: 14, w: 600, c: '#fff' });
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(R - 190, 278, 166, 38, 9); c.fill(); txt(c, 'Change this offer', R - 107, 298, { body: true, s: 14, w: 600 });
    const upd = pop(up + 1.0); if (upd > 0) chip(c, 'Updated to 15%', X + 400, 214, upd, { s: 18, bg: GREEN, edge: GREEN, c: '#fff' });
    // a second offer slides in on "add multiple discounts"
    ['All', 'Live ' + offersN, 'Scheduled', 'In review', 'Ended'].forEach((s, i) => { const bx = X + [0, 56, 132, 236, 334][i]; c.fillStyle = i === 0 ? '#1F1C19' : '#fff'; c.beginPath(); c.roundRect(bx, 362, [46, 66, 94, 88, 66][i], 30, 15); c.fill();
      if (i) { c.strokeStyle = '#DDD6CC'; c.stroke(); } txt(c, s, bx + [46, 66, 94, 88, 66][i] / 2, 377, { body: true, s: 13, w: 600, c: i === 0 ? '#fff' : INK }); });
    txt(c, 'Business Extra Offers', X, 422, { align: 'left', body: true, s: 18, w: 700 });
    const k2 = ease.out(since(ad + 0.6, 0.5));
    if (k2 > 0) { c.save(); c.globalAlpha *= k2; c.translate(0, (1 - k2) * 30); card(X, 442, 420, 150); tb('Limited-time offer', X + 16, 468, { s: 13 });
      c.fillStyle = '#E9F6E8'; c.beginPath(); c.roundRect(X + 300, 456, 100, 24, 12); c.fill(); txt(c, 'Live', X + 350, 468, { body: true, s: 12, w: 600, c: '#2F7F3A' });
      txt(c, 'Free drink', X + 16, 504, { align: 'left', s: 28, w: 800 }); tb('With any order on Fridays', X + 16, 536, { s: 14, c: INK }); tb('Availability: Fridays', X + 16, 568, { s: 13 }); c.restore(); }
    card(X + 440, 442, 300, 150, '#FBFAF7'); txt(c, '+', X + 590, 490, { body: true, s: 30, w: 400, c: SUB }); txt(c, 'Run a limited-time offer', X + 590, 530, { body: true, s: 15, w: 600 });
    highlight(c, X - 6, 134, R - X + 12, 212, since(up, 0.3) * (1 - since(ad - 0.1, 0.25)));
    highlight(c, R - 144, 58, 150, 50, since(ad, 0.3) * (1 - since(ad + 0.6, 0.25)));
    highlight(c, X - 6, 436, 432, 162, since(ad + 0.7, 0.3));
  } else {
    txt(c, 'Listing', X, 82, { align: 'left', s: 30, w: 800 }); tb('What members see on your page', X, 112);
    txt(c, 'Photos', X, 160, { align: 'left', body: true, s: 18, w: 700 }); tb('Members see the first one first', X + 70, 161, { s: 13 });
    const pw = 200, phh = 150;
    PZ.forEach((img, i) => { const x = X + i * (pw + 14), y = 182, t0 = ph + 0.15 + i * 0.32, k = ease.out(since(t0 + 0.25, 0.3));
      photo(img, x, y, pw, phh, k);
      if (t > t0 && k < 1) { c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(x + 20, y + phh / 2 - 4, pw - 40, 8); c.fillStyle = GREEN; c.fillRect(x + 20, y + phh / 2 - 4, (pw - 40) * clamp01((t - t0) / 0.25), 8); }
      if (t <= t0) { c.strokeStyle = '#DDD6CC'; c.setLineDash([6, 6]); c.beginPath(); c.roundRect(x, y, pw, phh, 10); c.stroke(); c.setLineDash([]); } });
    const ax = X + 4 * (pw + 14); card(ax, 182, 150, phh, '#FBFAF7'); txt(c, '+', ax + 75, 240, { body: true, s: 28, w: 400, c: SUB }); txt(c, 'Add photos', ax + 75, 276, { body: true, s: 14, w: 600 });
    txt(c, 'Details', X, 380, { align: 'left', body: true, s: 18, w: 700 });
    [['Name and description', 'Halal pizzeria serving fresh, hand-stretched pizzas…'], ['Contact and links', '(514) 555-0100'], ['What your page shows', 'Hours, offers, photos']].forEach(([s, d], i) => {
      const x = X + i * 360; card(x, 400, 344, 150); c.fillStyle = '#F1EEE9'; c.beginPath(); c.roundRect(x + 16, 416, 32, 32, 8); c.fill(); c.strokeStyle = SUB; c.lineWidth = 1.6; c.beginPath(); c.roundRect(x + 25, 425, 14, 14, 3); c.stroke(); tb(s, x + 16, 470, { s: 15, w: 700, c: INK }); tb(d, x + 16, 496, { s: 13 }); tb('Edit →', x + 16, 530, { s: 13, w: 600, c: INK }); });
    highlight(c, X - 6, 176, 4 * (pw + 14) + 162, phh + 12, since(ph + 0.1, 0.3));
  }
}

const SCENES = {
  // 0–5 s: ANIMATED quiet restaurant + quiet garage (Suhail, Nov 29: animation, not footage), the hook
  cold(ctx, t) {
    coldStreet(ctx, t);
    // headline on a soft cream band so it reads over the skyline
    const hb = ctx.createLinearGradient(0, 40, 0, 300); hb.addColorStop(0, 'rgba(251,248,243,0.92)'); hb.addColorStop(1, 'rgba(251,248,243,0)'); ctx.fillStyle = hb; ctx.fillRect(0, 0, 1920, 300);
    words(ctx, 'Looking to attract new customers,', 960, 120, 0.25, { s: 76, hi: [3, 4] });
    const mk1 = W('make', 'cold', 3.6) - 0.1;
    if (t < mk1) words(ctx, 'increase your brand visibility', 960, 208, W('increase', 'cold', 1.9) - 0.05, { s: 56, w: 700, c: SUB, hi: [2, 3] });
    else words(ctx, 'and make a meaningful impact in your community?', 960, 208, mk1, { s: 56, w: 700, c: SUB, hi: [3, 4], gap: 0.05 });
    chip(ctx, '0 customers today', 520, 962, pop(1.1), { s: 26 });
    chip(ctx, '0 bookings today', 1400, 962, pop(1.6), { s: 26 });
  },
  // 5–12 s: logo reveal, then the real homepage scrolls in a browser
  intro(ctx, t) {
    const a = S('intro'), up = ease.inOut(since(a + 3.4, 0.9));
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, 1920, 1080);
    const ring = ease.out(since(a + 0.1, 1.0)); ctx.save(); ctx.globalAlpha = 0.18 * (1 - up); ctx.strokeStyle = GREEN; ctx.lineWidth = 18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(960, 470, 300, -Math.PI / 2, -Math.PI / 2 + ring * Math.PI * 2); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(0, -up * 330);
    logo(ctx, 960, 450, lerp(560, 380, up), since(a + 0.2, 0.7));
    words(ctx, 'Welcome to Barakah', 960, 690, a + 0.05, { s: 64, hi: [2], hc: PURPLE });
    if (up < 1) { ctx.save(); ctx.globalAlpha *= 1 - up; words(ctx, 'Quebec’s largest Muslim loyalty program', 960, 775, W('Quebec\'s', 'intro', a + 1.0), { s: 42, w: 600, c: SUB, gap: 0.12 }); ctx.restore(); }
    ctx.restore();
    if (up > 0) { const by = lerp(1100, 270, up); browser(ctx, 260, by, 1400, 780, (c, w) => {
      const sc = w / 1920, scroll = ease.inOut(clamp01((t - a - 4.4) / 2.6)) * 1350;
      if (ready(HOME)) c.drawImage(HOME, 0, -scroll * sc, w, HOME.naturalHeight * sc); }); }
  },
  // 12–20 s: the real directory scrolling, then the real map zooms into the West Island cluster (Suhail, Nov 29)
  biz(ctx, t) {
    const a = S('biz'), lt = t - a;
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, 1920, 1080);
    const push = ease.inOut(clamp01((lt - 5.2) / 2.2));
    ctx.save(); ctx.globalAlpha *= 1 - push; words(ctx, 'Local businesses already on Barakah', 960, 92, a + 0.2, { s: 54, hi: [0, 1] }); ctx.restore();
    // whole browser pushes in on the map and brings it to the middle of the frame
    const dz = ease.inOut(clamp01((lt - 1.2) / 0.9)) * (1 - ease.inOut(clamp01((lt - 4.1) / 0.7))), ds = lerp(1, 1.9, dz);
    ctx.save(); ctx.translate(lerp(640, 960, dz), lerp(520, 560, dz)); ctx.scale(ds, ds); ctx.translate(-640, -520);
    const MX = 260 + MAPR.x + MAPR.w / 2, MY = 160 + 52 + MAPR.y + MAPR.h / 2, ps = lerp(1, 1.45, push);
    ctx.save(); ctx.translate(lerp(MX, 960, push), lerp(MY, 556, push)); ctx.scale(ps, ps); ctx.translate(-MX, -MY);
    browser(ctx, 260, 160, 1400, 800, (c, w, h) => { cover(c, DIR.at(Math.max(0, lt - 0.4)), 0, 0, w, h);
      const fade = ease.inOut(clamp01((lt - 4.9) / 0.4)); if (fade > 0) { c.save(); c.globalAlpha *= fade; mapZoom(c, push, lt); c.restore(); } });
    ctx.restore(); ctx.restore();
    const out = 1 - ease.inOut(clamp01((lt - 5.0) / 0.5));
    const CXS = (() => { ctx.font = BODY(600, 30); const ws = ['Restaurants', 'Retail stores', 'Professional services'].map((l) => ctx.measureText(tr(l)).width + 52);
      let x = 960 - (ws.reduce((u, v) => u + v, 0) + 40) / 2; return ws.map((v) => { const c = x + v / 2; x += v + 20; return c; }); })();
    [['Restaurants', W('restaurants', 'biz', a + 0.3)], ['Retail stores', W('retail', 'biz', a + 1.0)], ['Professional services', W('professional', 'biz', a + 1.8)]].forEach(([s, d], i) =>
      TALL ? chip(ctx, s, CXS[i], 1000, pop(d - 0.05) * out, { s: 30, bg: i === 0 ? GREEN : '#fff', edge: i === 0 ? GREEN : EDGE, c: i === 0 ? '#fff' : INK })
           : chip(ctx, s, 1880, 330 + i * 95, pop(d - 0.05) * out, { s: 26, right: true, bg: i === 0 ? GREEN : '#fff', edge: i === 0 ? GREEN : EDGE, c: i === 0 ? '#fff' : INK }));
    if (TALL) chip(ctx, '150+ businesses', 960, 110, pop(W('150', 'biz', a + 3.8) - 0.05) * out, { s: 40, bg: INK, edge: INK, c: '#fff' }); else chip(ctx, '150+ businesses', 1880, 640, pop(W('150', 'biz', a + 3.8) - 0.05) * out, { s: 30, right: true, bg: INK, edge: INK, c: '#fff' });
  },
  // 19.5–26.3 s: a member searches, opens Al Quds Grill (location, discount, food photos); on the phone, B12 Burgers – Kirkland
  member(ctx, t) {
    const a = S('member'), lt = t - a;
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, 1920, 1080);
    const ty = W('members', 'member', a + 2.6), dv = W('discover', 'member', a + 3.1), loc = W('location', 'member', a + 4.7), rd = W('redeem', 'member', a + 5.5);
    // headline: "Offer a discount." → on "members": "Members find you, visit and redeem."
    if (t < ty - 0.1) words(ctx, 'Offer a discount.', 680, 88, a + 0.1, { s: 54, hi: [2] });
    else words(ctx, 'Members find you, visit and redeem.', 680, 88, ty - 0.1, { s: 54, hi: [1, 2] });
    chip(ctx, 'Exclusive discount', 1110, 88, pop(W('discount', 'member', a + 1.5)) * (t < ty - 0.15 ? 1 : 0), { s: 26, bg: GREEN, edge: GREEN, c: '#fff' });
    // desktop
    const BXd = 70, BYd = 150, BWd = 1220, BHd = 760, sc = BWd / 1920;
    const openT = dv + 0.75;   // click on Al Quds Grill
    browser(ctx, BXd, BYd, BWd, BHd, (c, w, h) => {
      if (t < openT + 0.05) {
        const n = Math.max(0, Math.min(6, Math.floor((t - (ty - 0.35)) / 0.12) + 1));
        const img = t > ty + 0.45 ? SITE.q_done : SITE.q[Math.min(n, 5)];
        if (ready(img)) c.drawImage(img, 0, 0, w, img.naturalHeight * sc);
        const k = ease.out(since(a + 0.2, 0.5)); if (t < ty) highlight(c, 66 * sc, 140 * sc, 1062 * sc, 54 * sc, k * (1 - since(ty - 0.2, 0.2)));
      } else {
        const sk = ease.inOut(clamp01((t - (rd + 0.35)) / 1.1)), scroll = sk * 1230;
        const kk = ease.out(since(openT, 0.35)); c.save(); c.globalAlpha *= kk; c.translate(0, (1 - kk) * 30);
        if (ready(SITE.alquds)) c.drawImage(SITE.alquds, 0, -scroll * sc, w, SITE.alquds.naturalHeight * sc);
        c.restore();
        highlight(c, 1267 * sc - 134, (826 - scroll) * sc - 14, 282, 186, since(loc - 0.1, 0.3) * (1 - since(rd - 0.1, 0.3)));
        highlight(c, 252, (700 - scroll) * sc - 52, 404, 112, since(rd - 0.1, 0.3) * (1 - sk));
      }
    });
    // cursor: to the search box, then to the Al Quds Grill result, click
    const cx0 = BXd + 520 * sc, cy0 = BYd + 52 + 167 * sc, cx1 = BXd + 200 * sc, cy1 = BYd + 52 + 299 * sc;
    const mv = ease.inOut(clamp01((t - (dv - 0.1)) / 0.7));
    if (t > a + 0.5 && t < openT + 0.4) cursor(ctx, lerp(cx0, cx1, mv) + (1 - since(a + 0.5, 0.6)) * 120, lerp(cy0, cy1, mv) + (1 - since(a + 0.5, 0.6)) * 80, openT, t);
    chip(ctx, 'Visit', BXd + 300, BYd + BHd + 34, pop(loc), { s: 24 });
    chip(ctx, 'Redeem the offer', BXd + 600, BYd + BHd + 34, pop(rd), { s: 24, bg: GREEN, edge: GREEN, c: '#fff' });
    // phone: list → tap B12 Burgers – Kirkland → its profile
    const pin = ease.out(since(a + 0.4, 0.7)), tap = ty + 0.55, pk = ease.out(since(tap + 0.25, 0.45));
    phone(ctx, lerp(1990, 1440, pin), 150, 380, (c, w, h) => {
      const s = w / 1170;
      if (ready(MOB.list)) c.drawImage(MOB.list, -pk * w * 0.3, 0, w, MOB.list.naturalHeight * s);
      if (pk > 0 && ready(MOB.b12)) { const sk = ease.inOut(clamp01((t - (tap + 1.6)) / 1.8)) * 330; c.save(); c.globalAlpha *= pk; c.translate((1 - pk) * w, 0);
        c.drawImage(MOB.b12, 0, -sk * 3 * s, w, MOB.b12.naturalHeight * s); c.restore(); }
      if (t > tap - 0.4 && t < tap + 0.5) { const k = since(tap, 0.35); c.save(); c.globalAlpha = 0.5 * (1 - k); c.fillStyle = INK; c.beginPath(); c.arc(150 * w / 390, 796 * w / 390, 18 + k * 30, 0, Math.PI * 2); c.fill(); c.restore(); }
    });
    chip(ctx, 'On their phone too', 1630, BYd + BHd + 34, pop(a + 1.0) * pin, { s: 24 });
  },
  // 26.3–33.6 s: FREE, 1 minute; Join → Business → Apply As A Business → the form (sample data, never submitted)
  join(ctx, t) {
    const a = S('join'), vis = W('website', 'join', a + 3.7), clk = W('click', 'join', a + 5.2);
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, 1920, 1080);
    words(ctx, 'Join for FREE in just one minute', 820, 90, a + 0.1, { s: 58, hi: [2, 5, 6] });
    stopwatch(ctx, 1500, 90, 44, a + 0.6, W('minute!', 'join', a + 2.6));
    const BXj = 170, BYj = 165, BWj = 1400, BHj = 800, sc = BWj / 1920;
    const menuT = a + 1.6, bizClick = vis - 0.2, applyClick = clk + 0.15, formT = applyClick + 0.35;
    browser(ctx, BXj, BYj, BWj, BHj, (c, w) => {
      let img = SITE.home0;
      if (t > menuT) img = SITE.menu;
      if (t > bizClick + 0.25) img = SITE.forbiz;
      if (t > formT) { const n = Math.floor((t - formT - 0.15) / 0.11); img = n < 0 ? SITE.form[0] : n >= SITE.form.length - 1 ? SITE.formDone : SITE.form[n + 1]; }
      if (ready(img)) c.drawImage(img, 0, 0, w, img.naturalHeight * sc);
    });
    // URL bar pulse on "JoinBarakah.com"
    const u = since(vis - 0.05, 0.5); if (u > 0 && u < 1) { ctx.save(); ctx.globalAlpha = 1 - u; ctx.strokeStyle = GREEN; ctx.lineWidth = 4; rr(ctx, BXj + BWj / 2 - 270 - u * 20, BYj + 6 - u * 6, 540 + u * 40, 40 + u * 12, 20); ctx.stroke(); ctx.restore(); }
    chip(ctx, 'JoinBarakah.com', TALL ? 870 : 960, TALL ? 115 : BYj + BHj + 50, pop(vis), { s: 30, bg: INK, edge: INK, c: '#fff' });
    // cursor path: Join button → Business → Apply As A Business
    const P0 = [BXj + 1578 * sc, BYj + 52 + 32 * sc], P1 = [BXj + 1680 * sc, BYj + 52 + 172 * sc], P2 = [BXj + 352 * sc, BYj + 52 + 684 * sc];
    let cxp, cyp, press;
    if (t < bizClick + 0.3) { const m = ease.inOut(clamp01((t - (menuT - 0.6)) / 0.6)), m2 = ease.inOut(clamp01((t - (bizClick - 0.8)) / 0.7));
      cxp = lerp(lerp(P0[0] - 200, P0[0], m), P1[0], m2); cyp = lerp(lerp(P0[1] + 160, P0[1], m), P1[1], m2); press = t < menuT + 0.3 ? menuT : bizClick; }
    else { const m = ease.inOut(clamp01((t - (applyClick - 0.9)) / 0.8)); cxp = lerp(P1[0], P2[0], m); cyp = lerp(P1[1], P2[1], m); press = applyClick; }
    if (t > a + 0.8 && t < formT + 0.3) cursor(ctx, cxp, cyp, press, t);
    [['1', 'Click Join → Business', menuT], ['2', 'Apply As A Business', applyClick], ['3', 'Fill in your details', formT + 0.2]].forEach(([n, s, d], i) =>
      TALL ? step(ctx, n, s, 400 + i * 470, 1020, pop(d)) : step(ctx, n, s, 1760, 330 + i * 120, pop(d)));
  },
  // 33.6–41.7 s: approved → the business dashboard (PLACEHOLDER footage: Suhail's walkthrough until our test account is approved)
  dash(ctx, t) {
    const a = S('dash'), ap = W('approved,', 'dash', a + 0.3), mg = W('manage', 'dash', a + 1.7), up = W('update', 'dash', a + 3.2), ad = W('add', 'dash', a + 4.4), ph = W('upload', 'dash', a + 5.8);
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, 1920, 1080);
    words(ctx, 'Manage everything from your dashboard', 790, 88, a + 0.15, { s: 54, hi: [3, 4] });
    const BXd = 90, BYd = 160, BWd = 1360, BHd = 52 + Math.round(1360 * 687 / 1568);
    const toDash = mg + 0.1;
    browser(ctx, BXd, BYd, BWd, BHd, (c, w, h) => {
      c.fillStyle = '#FAFAF8'; c.fillRect(0, 0, w, h);
      if (t < toDash + 0.3) { if (ready(SITE.login)) c.drawImage(SITE.login, 0, 0, w, SITE.login.naturalHeight * w / 1920); }
      const k = ease.out(since(toDash, 0.4));
      if (k > 0) { c.save(); c.globalAlpha *= k; dashReal(c, w, h, { toDash, mg, up, ad, ph }); c.restore(); }
    });
    // the real approval email pops up on "approved", then hands off to the dashboard
    { const ei = SITE.approvedEmail, ein = ease.out(since(a + 0.05, 0.45)), eout = 1 - ease.inOut(since(toDash - 0.05, 0.35)), ek = ein * eout;
      if (ek > 0 && ready(ei)) { const ew = 1300, es = ew / ei.naturalWidth, eh = ei.naturalHeight * es, ex = BXd + BWd / 2 - ew / 2, ey = BYd + 40, sc = lerp(0.9, 1, ein);
        ctx.save(); ctx.globalAlpha *= 0.35 * ek; ctx.fillStyle = '#1E2230'; rr(ctx, BXd, BYd, BWd, BHd, 22); ctx.fill(); ctx.restore();
        ctx.save(); ctx.globalAlpha *= ek; ctx.translate(ex + ew / 2, ey + eh / 2); ctx.scale(sc, sc); ctx.translate(-ew / 2, -eh / 2 + (1 - ein) * 40);
        shadow(ctx, 0.28, 50, 18); rr(ctx, 0, 0, ew, eh, 18); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx);
        ctx.save(); rr(ctx, 0, 0, ew, eh, 18); ctx.clip(); ctx.drawImage(ei, 0, 0, ew, eh); ctx.restore();
        highlight(ctx, 52 * es, 8 * es, 400 * es, 36 * es, since(ap - 0.2, 0.3)); highlight(ctx, 628 * es, 292 * es, 360 * es, 72 * es, since(ap + 0.25, 0.3)); ctx.restore();
        chip(ctx, 'Approval email', ex + ew - 120, ey + eh + 30, ein); } }
    // checklist card
    const items = [['Manage your profile', mg], ['Update your offers', up], ['Add multiple discounts', ad], ['Upload photos', ph]];
    const ck = ease.out(since(mg - 0.3, 0.5)); if (ck > 0) { ctx.save(); ctx.globalAlpha *= ck; ctx.translate((1 - ck) * 60, 0);
      if (TALL) { ctx.translate(-(1 - ck) * 60, (1 - ck) * 30); shadow(ctx, 0.12, 40, 14); rr(ctx, 90, 836, 1360, 200, 24); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx); ctx.lineWidth = 2; ctx.strokeStyle = EDGE; ctx.stroke(); }
      else { shadow(ctx, 0.12, 40, 14); rr(ctx, 1490, 300, 360, 380, 24); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx); ctx.lineWidth = 2; ctx.strokeStyle = EDGE; ctx.stroke();
      txt(ctx, 'Your dashboard', 1520, 345, { align: 'left', s: 28, w: 800 }); }
      items.forEach(([s, d], i) => { const on = since(d, 0.3); let y = 410 + i * 70;
        if (TALL) { ctx.save(); ctx.translate(-1490 + 140 + (i % 2) * 660, 0); y = 890 + Math.floor(i / 2) * 92; ctx.scale(1, 1); }
        ctx.fillStyle = on > 0 ? GREEN : '#E4DED3'; ctx.beginPath(); ctx.arc(1538, y, 16, 0, Math.PI * 2); ctx.fill();
        if (on > 0) { ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1530, y); ctx.lineTo(1536, y + 6); ctx.lineTo(1547, y - 6); ctx.stroke(); ctx.restore(); }
        if (TALL) { txt(ctx, s, 1574, y + 1, { body: true, align: 'left', s: 34, w: on > 0 ? 700 : 500, c: on > 0 ? INK : SUB, max: 560 }); ctx.restore(); }
        else txt(ctx, s, 1566, y + 1, { body: true, align: 'left', s: 24, w: on > 0 ? 700 : 500, c: on > 0 ? INK : SUB }); });
      ctx.restore(); }
  },
  // 41.7–50.6 s: you're making a difference — Barakah was created by the CYD Center (PLACEHOLDER art until real CYD photos)
  cyd(ctx, t) {
    const a = S('cyd'), mk = W("You're", 'cyd', a + 1.1), th = W('CYD', 'cyd', a + 4.4) - 1.0, cy = W('CYD', 'cyd', a + 4.4), yo = W('youth', 'cyd', a + 6.3), cm = W('community', 'cyd', a + 7.3);
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, 1920, 1080);
    const out = ease.inOut(since(th - 0.3, 0.6));
    if (out < 1) { ctx.save(); ctx.globalAlpha *= 1 - out; ctx.translate(0, -out * 60);
      counterScene(ctx, t, a);
      const hb = ctx.createLinearGradient(0, 0, 0, 130); hb.addColorStop(0, 'rgba(251,248,243,0.95)'); hb.addColorStop(1, 'rgba(251,248,243,0)'); ctx.fillStyle = hb; ctx.fillRect(0, 0, 1920, 130);
      if (t < mk - 0.1) words(ctx, 'And the best part?', 960, 64, a, { s: 54, c: SUB, w: 700 }); else words(ctx, "You're making a difference.", 960, 64, mk - 0.1, { s: 60, hi: [2, 3] });
      ctx.restore(); }
    if (out > 0) {
      const k = ease.out(since(th - 0.1, 0.7)), kb = lerp(1.0, 1.08, ease.inOut(clamp01((t - th) / 7)));
      ctx.save(); ctx.globalAlpha *= k; ctx.translate((1 - k) * -80, 0); if (TALL) ctx.translate(350, -110);
      shadow(ctx, 0.18, 50, 18); rr(ctx, 110, 200, 1000, 500, 28); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx);
      ctx.save(); rr(ctx, 110, 200, 1000, 500, 28); ctx.clip(); ctx.translate(610, 450); ctx.scale(kb, kb); ctx.translate(-610, -450);
      if (ready(SITE.cyd)) ctx.drawImage(SITE.cyd, 110, 200, 1000, 500); ctx.restore();
      ctx.restore();
      if (TALL) {
        words(ctx, 'Created by the', 960, 680, th + 0.3, { s: 52, c: SUB, w: 700, tall: true });
        words(ctx, 'CYD Center', 960, 770, cy - 0.05, { s: 96, hi: [0], hc: GREEN, tall: true });
        chip(ctx, 'Youth programs', 960, 890, pop(yo), { s: 36, bg: GREEN, edge: GREEN, c: '#fff' });
        chip(ctx, 'Community initiatives', 960, 985, pop(cm), { s: 36, bg: INK, edge: INK, c: '#fff' });
      } else {
      words(ctx, 'Created by the', 1190, 330, th + 0.3, { s: 48, c: SUB, w: 700, align: 'left' });
      words(ctx, 'CYD Center', 1190, 410, cy - 0.05, { s: 84, align: 'left', hi: [0], hc: GREEN });
      chip(ctx, 'Youth programs', 1330, 540, pop(yo), { s: 30, bg: GREEN, edge: GREEN, c: '#fff' });
      chip(ctx, 'Community initiatives', 1390, 630, pop(cm), { s: 30, bg: INK, edge: INK, c: '#fff' }); }
    }
  },
  // 50.6–55.2 s: growing your business = investing in your local community; scrolling partner logos (PLACEHOLDER set)
  logos(ctx, t) {
    const a = S('logos'), lt = t - a, ig = W('investing', 'logos', a + 2.6);
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, 1920, 1080);
    for (let r = 0; r < 3; r++) { const y = 345 + r * 205, dir = r % 2 ? 1 : -1, speed = 150 + r * 25, off = (lt + 3) * speed * dir;
      const cw = 330, gap = 30, n = 7, start = ((off % ((cw + gap) * n)) + (cw + gap) * n) % ((cw + gap) * n) - (cw + gap) * n;
      for (let i = 0; i < n * 2 + 2; i++) { const img = LOGOS[(r * 11 + i) % LOGOS.length], x = start + i * (cw + gap);
        if (x > 1940 || x < -cw - 20) continue; const k = ease.out(since(a + 0.05 * (i % 7) + r * 0.08, 0.5));
        ctx.save(); ctx.globalAlpha *= k; shadow(ctx, 0.08, 20, 6); rr(ctx, x, y - 82, cw, 164, 20); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx);
        ctx.lineWidth = 1.5; ctx.strokeStyle = EDGE; ctx.stroke();
        if (ready(img)) { const s = Math.min((cw - 48) / img.naturalWidth, 128 / img.naturalHeight); ctx.drawImage(img, x + cw / 2 - img.naturalWidth * s / 2, y - img.naturalHeight * s / 2, img.naturalWidth * s, img.naturalHeight * s); }
        ctx.restore(); } }
    const g = ctx.createLinearGradient(0, 0, 1920, 0); g.addColorStop(0, CREAM); g.addColorStop(0.08, 'rgba(244,242,238,0)'); g.addColorStop(0.92, 'rgba(244,242,238,0)'); g.addColorStop(1, CREAM);
    ctx.fillStyle = g; ctx.fillRect(0, 200, 1920, 700);
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, 1920, 205);
    words(ctx, 'Grow your business.', 960, 95, a + 0.4, { s: 60, hi: [0] });
    words(ctx, 'Invest in your local community.', 960, 170, ig - 0.1, { s: 46, w: 700, c: SUB, hi: [3, 4], hc: PURPLE });
  },
  // 55.2–60 s: logo + three-beat tagline + web address
  outro(ctx, t) {
    const a = S('outro'), gr = W('Grow', 'outro', a + 1.2), st = W('Strengthen', 'outro', a + 2.2), tg = W('Together.', 'outro', a + 3.6);
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, 1920, 1080);
    const ring = ease.out(since(a, 1.2)); ctx.save(); ctx.globalAlpha = 0.14; ctx.strokeStyle = GREEN; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(960, 300, 230, -Math.PI / 2, -Math.PI / 2 + ring * Math.PI * 2); ctx.stroke(); ctx.restore();
    logo(ctx, 960, 300, 460, since(a + 0.05, 0.6));
    words(ctx, 'Join Barakah.', 960, TALL ? 530 : 520, a + 0.1, { s: 62, hi: [1], hc: PURPLE });
    [['Grow your business.', gr, 0], ['Strengthen our community.', st, 1], ['Together.', tg, 2]].forEach(([s, d, i]) =>
      TALL ? words(ctx, s, 960, 610 + i * 62, d - 0.05, { s: 46, w: 700, c: i === 2 ? GREEN : INK, max: 900 })
           : words(ctx, s, [520, 1040, 1520][i], 630, d - 0.05, { s: 40, w: 700, c: i === 2 ? GREEN : INK, max: 470 }));
    const bk = pop(a + 0.9, 0.45); if (bk > 0) { ctx.save(); ctx.translate(960, TALL ? 850 : 770); ctx.scale(bk, bk); shadow(ctx, 0.2, 30, 10); rr(ctx, -330, -46, 660, 92, 46); ctx.fillStyle = INK; ctx.fill(); noShadow(ctx);
      txt(ctx, 'Sign Up as a Business  →', 0, 2, { s: 34, w: 800, c: '#fff', max: 580 }); ctx.restore(); }
    const uk = ease.out(since(a + 1.2, 0.5)); if (uk > 0) { ctx.save(); ctx.globalAlpha = uk; txt(ctx, 'JoinBarakah.com', 960, TALL ? 950 : 880, { s: 44, w: 800, c: INK }); ctx.restore(); }
  },
};

// ── small UI pieces ─────────────────────────────────────────────────────────
function W(word, cue, fb) { if (LANG === 'fr' && FR_ANCHOR[word]) word = FR_ANCHOR[word]; const v = P.at(word, cue); return Number.isFinite(v) ? v : fb; }
function chipC(c, s, x, y, k, o) { chip(c, s, x, y, k, o); }
function highlight(c, x, y, w, h, k) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp01(k); const g = (1 - ease.out(clamp01(k))) * 14;
  c.strokeStyle = GREEN; c.lineWidth = 5; c.shadowColor = 'rgba(76,182,72,0.45)'; c.shadowBlur = 18; rr(c, x - g, y - g, w + 2 * g, h + 2 * g, 14); c.stroke(); c.restore(); }
function cursor(ctx, x, y, press, t) { const p = since(press - 0.08, 0.12) - since(press + 0.06, 0.18), s = 1 - 0.14 * Math.max(0, p);
  const ripple = since(press, 0.5); if (ripple > 0 && ripple < 1) { ctx.save(); ctx.globalAlpha = 0.45 * (1 - ripple); ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(x, y, 10 + ripple * 38, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(x, y); ctx.scale(s * 1.25, s * 1.25); shadow(ctx, 0.3, 8, 3);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 26); ctx.lineTo(7, 20); ctx.lineTo(12, 31); ctx.lineTo(17, 29); ctx.lineTo(12, 18); ctx.lineTo(21, 18); ctx.closePath();
  ctx.fillStyle = '#111'; ctx.fill(); noShadow(ctx); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); }
function phone(ctx, x, y, w, fn) { const sw = w - 28, sh = sw * 844 / 390, h = sh + 28;
  ctx.save(); shadow(ctx, 0.28, 60, 24); rr(ctx, x, y, w, h, 52); ctx.fillStyle = '#10151F'; ctx.fill(); noShadow(ctx);
  const sb = 50; ctx.save(); rr(ctx, x + 14, y + 14, sw, sh, 40); ctx.clip(); ctx.translate(x + 14, y + 14); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, sw, sh);
  ctx.save(); ctx.translate(0, sb); ctx.beginPath(); ctx.rect(0, 0, sw, sh - sb); ctx.clip(); fn(ctx, sw, sh - sb); ctx.restore();
  txt(ctx, '9:41', 44, 26, { body: true, w: 600, s: 17 }); ctx.fillStyle = INK; [0, 1, 2, 3].forEach((i) => { rr(ctx, sw - 98 + i * 6, 30 - i * 3, 4, 5 + i * 3, 1); ctx.fill(); });
  ctx.lineWidth = 1.5; ctx.strokeStyle = INK; rr(ctx, sw - 66, 19, 26, 13, 4); ctx.stroke(); rr(ctx, sw - 64, 21, 19, 9, 2); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#10151F'; rr(ctx, x + w / 2 - 50, y + 26, 100, 28, 14); ctx.fill(); ctx.restore(); }
function placeholder(c, s, x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha *= clamp01(k); c.font = BODY(600, 19); const w = c.measureText(s).width + 40;
  c.setLineDash([7, 6]); c.lineWidth = 2; c.strokeStyle = '#B7791F'; rr(c, x - w / 2, y - 17, w, 34, 17); c.fillStyle = 'rgba(253,243,220,0.96)'; c.fill(); c.stroke(); c.setLineDash([]);
  txt(c, s, x, y + 1, { body: true, s: 19, w: 600, c: '#7A5510' }); c.restore(); }
function step(ctx, n, s, x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k * (TALL ? 1.35 : 1), k * (TALL ? 1.35 : 1)); shadow(ctx, 0.1, 20, 6); rr(ctx, -150, -44, 300, 88, 20); ctx.fillStyle = '#fff'; ctx.fill(); noShadow(ctx);
  ctx.lineWidth = 2; ctx.strokeStyle = EDGE; ctx.stroke(); ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(-108, 0, 22, 0, Math.PI * 2); ctx.fill(); txt(ctx, n, -108, 1, { s: 24, w: 800, c: '#fff' });
  txt(ctx, s, -74, 1, { body: true, align: 'left', s: 21, w: 600, max: 210 }); ctx.restore(); }
function stopwatch(ctx, x, y, r, t0, t1) { const k = pop(t0); if (k <= 0) return; const p = clamp01((NOW - t0) / Math.max(0.5, t1 - t0 + 0.4));
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = EDGE; ctx.stroke(); ctx.strokeStyle = GREEN; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2); ctx.stroke();
  ctx.fillStyle = INK; rr(ctx, -8, -r - 14, 16, 10, 3); ctx.fill(); txt(ctx, '1:00', 0, 2, { s: 22, w: 800 }); ctx.restore(); }
function stamp(ctx, s, x, y, t0, t1) { const k = since(t0, 0.35), o = 1 - since(t1, 0.3); if (k <= 0 || o <= 0) return; const sc = lerp(1.8, 1, ease.out(k));
  ctx.save(); ctx.globalAlpha = clamp01(k * 2) * o; ctx.translate(x, y); ctx.rotate(-0.12); ctx.scale(sc, sc); ctx.strokeStyle = GREEN; ctx.lineWidth = 7;
  rr(ctx, -170, -50, 340, 100, 18); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill(); ctx.stroke(); txt(ctx, '✓ ' + s, 0, 3, { s: 46, w: 800, c: GREEN }); ctx.restore(); }
function heart(ctx, x, y, s, t0, t) { const k = pop(t0, 0.5); if (k <= 0) return; const b = 1 + 0.06 * Math.sin((t - t0) * 6) * clamp01(t - t0 - 0.5);
  ctx.save(); ctx.translate(x, y); ctx.scale(k * b * s / 50, k * b * s / 50); ctx.fillStyle = GREEN; ctx.beginPath(); ctx.moveTo(0, 18);
  ctx.bezierCurveTo(-60, -22, -24, -62, 0, -30); ctx.bezierCurveTo(24, -62, 60, -22, 0, 18); ctx.fill(); ctx.restore(); }

// ── captions: white on a navy pill, readable over any screen ────────────────
let CHUNKS = null;
let CAP_I = -1;
function captions(ctx, t, only) {
  if (!CHUNKS) { CHUNKS = []; let cur = [];
    P.words.forEach((w, i) => { cur.push(w); const n = P.words[i + 1];
      const long = cur.length >= 6 && !(LANG === 'fr' && n && /[.,!?;:]$/.test(n.text) && cur.length < 8);
      if (!n || long || /[.,!?;:]$/.test(w.text) || n.start - w.end > 0.3) { CHUNKS.push(cur); cur = []; } }); }
  const i = CHUNKS.findIndex((c, k) => t >= c[0].start && t < (CHUNKS[k + 1] ? CHUNKS[k + 1][0].start : c[c.length - 1].end + 0.6));
  CAP_I = i; if (i < 0 || only) return;
  const s = CHUNKS[i].map((w) => w.text).join(' ').replace(/[,;:]$/, '');
  ctx.font = BODY(600, 34); const Wd = ctx.measureText(s).width;
  ctx.save(); shadow(ctx, 0.2, 18, 6); rr(ctx, 960 - Wd / 2 - 26, 1027 - 29, Wd + 52, 58, 29); ctx.fillStyle = 'rgba(7,26,59,0.88)'; ctx.fill(); noShadow(ctx);
  txt(ctx, s, 960, 1028, { body: true, w: 600, s: 34, c: '#fff' }); ctx.restore();
}

const ORDER = ['cold', 'intro', 'biz', 'member', 'join', 'dash', 'cyd', 'logos', 'outro'];

// ── vertical 9:16 version (Dec 3): the 16:9 scene renders off-screen, then it is laid out for a phone:
//    logo on top, the scene's headline big in a top band, the scene zoomed to what matters, big captions underneath
const TALL = (document.getElementById('stage') || {}).dataset?.height === '1920';
let OFF = null, OFFCTX = null, HEADQ = null;
// per scene: [centre x, visible width] of the 16:9 frame
function VIEW(id, t) {
  const a = S(id), lt = t - a, pan = (t0, d) => ease.inOut(clamp01((t - t0) / d));
  const mix = (A, B, p) => [lerp(A[0], B[0], p), lerp(A[1], B[1], p), lerp(A[2], B[2], p)];
  switch (id) {
    case 'cold': return mix([495, 690, 900], [1400, 690, 900], pan(2.5, 1.3));                       // Pizza Deluxe → the garage
    case 'intro': { const up = pan(a + 3.4, 0.9); return mix([960, 520, 1100], [962, 600, 1450], up); }  // logo → homepage
    case 'biz': { const dz = ease.inOut(clamp01((lt - 1.2) / 0.9)) * (1 - ease.inOut(clamp01((lt - 4.1) / 0.7))), push = pan(a + 5.2, 2.2);
      return mix(mix([960, 560, 1460], [960, 560, 1240], dz), [960, 560, 1300], push); }
    case 'member': { const ty = W('members', 'member', a + 2.6), dv = W('discover', 'member', a + 3.1);
      const B = [690, 540, 1300], PH = [1460, 560, 1080];                                              // browser → phone tap → back to the profile
      return mix(mix(B, PH, pan(ty - 0.45, 0.6)), B, pan(dv + 0.45, 0.6)); }
    case 'join': return [870, 540, 1450];
    case 'dash': return [770, 540, 1400];
    case 'cyd': { const th = W('CYD', 'cyd', a + 4.4) - 1.0;
      const A = mix([640, 570, 1240], [1290, 570, 1260], pan(a + 1.2, 1.0));   // menu (names + prices) + cashier → slide to the member showing her card
      return mix(A, [960, 540, 1240], pan(th - 0.25, 0.7)); }
    case 'logos': return [960, 560, 1100];
    case 'outro': return [960, 515, 1150];
  }
  return [960, 540, 1500];
}

function drawWide(ctx, t) {
  let id = ORDER[0]; for (const k of ORDER) if (t >= S(k)) id = k;
  ctx.fillStyle = CREAM; ctx.fillRect(0, 0, 1920, 1080);
  SCENES[id](ctx, t);
  const i = ORDER.indexOf(id), k = since(S(id), 0.45);   // cross-dissolve from the previous scene
  if (i > 0 && k < 1) { ctx.save(); ctx.globalAlpha = 1 - ease.inOut(k); SCENES[ORDER[i - 1]](ctx, S(id) - 0.001); ctx.restore(); }
  return { id, prev: i > 0 ? ORDER[i - 1] : id, k: ease.inOut(k) };
}
function captionsTall(ctx, t) {
  captions(null, t, true); const i = CAP_I; if (i < 0) return;
  const ws = CHUNKS[i].map((w) => w.text); ws[ws.length - 1] = ws[ws.length - 1].replace(/[,;:]$/, '');
  ctx.font = BODY(700, 56); const lines = [[]]; ws.forEach((w) => { const L = lines[lines.length - 1]; if (L.length && ctx.measureText([...L, w].join(' ')).width > 940) lines.push([w]); else L.push(w); });
  const y0 = 1500 - (lines.length - 1) * 36;
  lines.forEach((L, j) => { const s = L.join(' '), wd = ctx.measureText(s).width, y = y0 + j * 72;
    ctx.save(); shadow(ctx, 0.18, 18, 6); rr(ctx, 540 - wd / 2 - 30, y - 38, wd + 60, 76, 22); ctx.fillStyle = 'rgba(7,26,59,0.92)'; ctx.fill(); noShadow(ctx);
    txt(ctx, s, 540, y + 2, { body: true, w: 700, s: 56, c: '#fff' }); ctx.restore(); });
}
function drawTall(ctx, t) {
  if (!OFF) { OFF = document.createElement('canvas'); OFF.width = 1920; OFF.height = 1080; OFFCTX = OFF.getContext('2d'); }
  HEADQ = []; OFFCTX.setTransform(1, 0, 0, 1, 0, 0); OFFCTX.globalAlpha = 1;
  const r = drawWide(OFFCTX, t); const q = HEADQ; HEADQ = null;
  const va = VIEW(r.prev, S(r.id) - 0.001), vb = VIEW(r.id, t), cx = lerp(va[0], vb[0], r.k), cy = lerp(va[1], vb[1], r.k), WV = lerp(va[2], vb[2], r.k);
  const SH = Math.min(1080, WV / 1.2), BOX = 1080 / 1.2, DY = 440, sx = Math.max(0, Math.min(1920 - WV, cx - WV / 2)), SY = Math.max(0, Math.min(1080 - SH, cy - SH / 2));
  ctx.fillStyle = CREAM; ctx.fillRect(0, 0, 1080, 1920);
  ctx.drawImage(OFF, sx, SY, WV, SH, 0, DY, 1080, BOX);
  // top: logo (not over the logo scenes) + the headline band
  const lk = (r.id === 'intro' || r.id === 'outro') ? 1 - r.k : (r.prev === 'intro' || r.prev === 'outro') && r.id !== r.prev ? r.k : 1;
  if (lk > 0) logo(ctx, 540, 120, 230, lk);
  q.forEach((h) => { ctx.save(); ctx.globalAlpha = h.a; const fs = h.o.s || 72;
    words(ctx, h.s, 540, 265 + (h.y - 64) * 0.9, h.t0, Object.assign({}, h.o, { tall: true, align: 'center', s: Math.min(84, fs * 1.15), max: 1000 })); ctx.restore(); });
  captionsTall(ctx, t);
  txt(ctx, 'JoinBarakah.com', 540, 1810, { s: 40, w: 800, c: GREEN });
}

Eduba.frame({ overlay: true, step: 30, draw(g, t) {
  NOW = t; const ctx = g.photo.ctx;
  if (TALL) { drawTall(ctx, t); return; }
  drawWide(ctx, t);
  captions(ctx, t);
} });

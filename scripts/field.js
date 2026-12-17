// Studio Daedalus homepage: canvases for the torus, wave, grid field and star window.
(() => {
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = getComputedStyle(document.documentElement);
const tok = n => css.getPropertyValue(n).trim();
const W8 = tok('--panel-text'), PANEL = tok('--panel'), GRID = tok('--grid'), GRIDF = tok('--grid-fill');
const SPARK = [tok('--spark-red'), tok('--spark-green')];
const $ = id => document.getElementById(id);
const stacked = matchMedia('(max-width: 900px)');

// ---------- swirl (op-art warped stripes) ----------
(() => { let s = ''; for (let i = -6; i < 20; i++) { let d = ''; for (let x = 0; x <= 200; x += 4) { const y = i * 9 + 22 * Math.sin((x / 200) * Math.PI * 1.2 + i * .18) * Math.exp(-((x - 120) ** 2) / 4000); d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1); } s += `<path d="${d}" fill="none" stroke="currentColor" stroke-width="4"/>`; } $('swirl').innerHTML = s; })();

// ---------- helpers ----------
function fit(c) { const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); c.width = Math.max(1, Math.round(r.width * d)); c.height = Math.max(1, Math.round(r.height * d)); const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { g, w: r.width, h: r.height, on: r.width > 0 && r.height > 0 }; }
const P = new Uint8Array(512); { const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const fade = t => t * t * (3 - 2 * t), hash = (x, y) => P[(P[x & 255] + y) & 511] / 255;
function vn(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); const u = fade(xf), v = fade(yf); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
const fbm = (x, y) => vn(x, y) * .55 + vn(x * 2.1, y * 2.1) * .3 + vn(x * 4.3, y * 4.3) * .15;

// ---------- wireframe torus ----------
let TR; function torus(t) { const { g, w, h, on } = TR; if (!on) return; g.clearRect(0, 0, w, h); g.strokeStyle = W8; g.lineWidth = .8;
  const R = Math.min(w, h * 1.6) * .26, r = R * .42, cx = w / 2, cy = h / 2, ay = t * .25, ax = 1.05 + Math.sin(t * .2) * .08;
  const pr = (u, v) => { const x = (R + r * Math.cos(v)) * Math.cos(u), z = (R + r * Math.cos(v)) * Math.sin(u), y = r * Math.sin(v) * (1 + .35 * Math.sin(u * 2 + t * .5));
    const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = -x * Math.sin(ay) + z * Math.cos(ay); const y2 = y * Math.cos(ax) - z1 * Math.sin(ax); return [cx + x1, cy + y2]; };
  for (let i = 0; i < 28; i++) { const u = i / 28 * 6.283; g.beginPath(); for (let j = 0; j <= 24; j++) { const [x, y] = pr(u, j / 24 * 6.283); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  for (let j = 0; j < 12; j++) { const v = j / 12 * 6.283; g.beginPath(); for (let i = 0; i <= 56; i++) { const [x, y] = pr(i / 56 * 6.283, v); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }

// ---------- wave terrain ----------
let WV; function wave(t) { const { g, w, h, on } = WV; if (!on) return; g.clearRect(0, 0, w, h); g.strokeStyle = W8; g.lineWidth = .8;
  const H = (i, j) => { const x = i / 22, z = j / 10; return Math.sin(x * 5 + t * .4) * Math.cos(z * 4 - t * .3) * .5 + Math.sin(x * 11 + z * 3) * .18 + Math.exp(-((x - .65) ** 2 + (z - .5) ** 2) * 9) * 1.1; };
  const P2 = (i, j) => { const x = i / 22, z = j / 10; return [w * (.04 + x * .92) + (z - .5) * 30, h * (.25 + z * .62) - H(i, j) * h * .2]; };
  for (let j = 0; j <= 10; j++) { g.beginPath(); for (let i = 0; i <= 22; i++) { const [x, y] = P2(i, j); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  for (let i = 0; i <= 22; i++) { g.beginPath(); for (let j = 0; j <= 10; j++) { const [x, y] = P2(i, j); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }

// ---------- square-grid cloud field ----------
let GF, outline; const CELL = 11;
function buildOutline() { const { w, h } = GF; const d = Math.min(devicePixelRatio || 1, 2); outline = document.createElement('canvas'); outline.width = Math.max(1, w * d); outline.height = Math.max(1, h * d); const g = outline.getContext('2d'); g.scale(d, d);
  g.strokeStyle = GRID; g.globalAlpha = .55; g.lineWidth = 1; g.beginPath();
  for (let x = .5; x <= w; x += CELL) { g.moveTo(x, 0); g.lineTo(x, h); } for (let y = .5; y <= h; y += CELL) { g.moveTo(0, y); g.lineTo(w, y); } g.stroke(); }
function field(t) { const { g, w, h } = GF; g.clearRect(0, 0, w, h); g.drawImage(outline, 0, 0, w, h);
  const cols = Math.ceil(w / CELL), rows = Math.ceil(h / CELL), dx = t * .018, dy = t * .006;
  g.fillStyle = GRIDF; const plus = new Path2D(), sq = new Path2D();
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const n = fbm(c * .045 + dx, r * .05 + dy), x = c * CELL, y = r * CELL;
    if (n > .66) sq.rect(x + 2.5, y + 2.5, CELL - 4, CELL - 4);
    else if (n > .56) { plus.rect(x + CELL / 2 - .5, y + 2.5, 1.6, CELL - 4); plus.rect(x + 2.5, y + CELL / 2 - .5, CELL - 4, 1.6); }
  }
  g.globalAlpha = .85; g.fill(plus); g.globalAlpha = .7; g.fill(sq); g.globalAlpha = 1; }

// ---------- star window ----------
let PTS = null; // point cloud arrives after first paint (scripts/column-data.js)
function loadColumn() { const s = document.createElement('script'); s.src = 'scripts/column-data.js'; s.async = true;
  s.onload = () => { const b = atob(window.DAEDALUS_COLUMN); const u = new Uint8Array(b.length); for (let j = 0; j < b.length; j++) u[j] = b.charCodeAt(j); PTS = new Int16Array(u.buffer); if (RM) drawAll(3); };
  document.body.appendChild(s); }
let ST, starPath;
function placeStar() { const sc = $('star'); let S;
  if (stacked.matches) { sc.style.left = sc.style.top = ''; S = sc.getBoundingClientRect().width; }
  else { const f = $('field').getBoundingClientRect(); S = Math.min(f.width * .46, f.height * .6, 520); sc.style.left = f.width * .02 + 'px'; sc.style.top = f.height * .36 + 'px'; sc.style.width = S + 'px'; sc.style.height = S + 'px'; }
  ST = fit(sc); const s = ST.w / 2, c = s, k = .1;
  starPath = new Path2D(`M${c} 0 C${c + s * k} ${c - s * .2} ${c + s * .2} ${c - s * k} ${2 * s} ${c} C${c + s * .2} ${c + s * k} ${c + s * k} ${c + s * .2} ${c} ${2 * s} C${c - s * k} ${c + s * .2} ${c - s * .2} ${c + s * k} 0 ${c} C${c - s * .2} ${c - s * k} ${c - s * k} ${c - s * .2} ${c} 0Z`); }
const sparks = Array.from({ length: 9 }, () => ({ x: Math.random(), y: Math.random(), c: SPARK[Math.random() < .5 ? 0 : 1], ph: Math.random() * 6 }));
const puffs = Array.from({ length: 7 }, () => ({ x: Math.random(), y: .45 + Math.random() * .5, r: .1 + Math.random() * .16, v: .004 + Math.random() * .006 }));
function star(t) { const { g, w, h, on } = ST; if (!on) return; g.clearRect(0, 0, w, h); g.save(); g.clip(starPath);
  g.fillStyle = PANEL; g.fillRect(0, 0, w, h);
  for (const p of puffs) { const x = ((p.x + t * p.v) % 1.3 - .15) * w, y = p.y * h, r = p.r * w; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(225,230,255,.55)'); gr.addColorStop(1, 'rgba(225,230,255,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
  g.strokeStyle = 'rgba(243,244,248,.85)'; g.lineWidth = 1; g.beginPath(); for (const f of [.3, .7]) { g.moveTo(w * f, 0); g.lineTo(w * f, h); g.moveTo(0, h * f); g.lineTo(w, h * f); } g.stroke();
  if (PTS) { // pixel column, z-buffered squares
    const cell = Math.max(5, Math.round(w / 64)), cols = Math.ceil(w / cell), rows = Math.ceil(h / cell); const zb = new Float32Array(cols * rows).fill(-9);
    const a = t * .3, ca = Math.cos(a), sa = Math.sin(a), tl = .32, ct = Math.cos(tl), stt = Math.sin(tl), s = w * .17, cx = w * .5, cy = h * .5;
    for (let j = 0; j < PTS.length; j += 3) { const x = PTS[j] / 16000, y = PTS[j + 1] / 16000, z = PTS[j + 2] / 16000;
      const x1 = x * ca + z * sa, z1 = -x * sa + z * ca, y1 = y * ct - z1 * stt, z2 = y * stt + z1 * ct;
      const c = ((cx + x1 * s) / cell) | 0, r = ((cy - y1 * s) / cell) | 0; if (c < 0 || r < 0 || c >= cols || r >= rows) continue; const k = r * cols + c; if (z2 > zb[k]) zb[k] = z2; }
    g.fillStyle = W8; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const z = zb[r * cols + c]; if (z < -8) continue; const sz = cell * (.55 + .3 * Math.max(0, Math.min(1, z + .5))); g.fillRect(c * cell + (cell - sz) / 2, r * cell + (cell - sz) / 2, sz, sz); } }
  for (const p of sparks) { if (Math.sin(t * 1.3 + p.ph) > .2) { g.fillStyle = p.c; g.fillRect(p.x * w, p.y * h, 4, 4); } }
  g.fillStyle = W8; const fs = Math.max(11, w * .03); g.font = `italic ${fs}px "Instrument Serif", serif`; const tw = g.measureText('tie it down, or it walks off').width; g.fillText('tie it down, or it walks off', Math.min(w * .6, w * .97 - tw), h * .515); g.restore(); }

// ---------- loop ----------
function layout() { TR = fit($('torus')); WV = fit($('wave')); GF = fit($('gridc')); buildOutline(); placeStar(); }
function drawAll(t) { field(t); torus(t); wave(t); star(t); }
let last = 0, raf = 0, running = false;
function loop(now) { if (now - last > 45) { drawAll(now / 1000); last = now; } raf = requestAnimationFrame(loop); }
function play() { if (RM || running || document.hidden) return; running = true; raf = requestAnimationFrame(loop); }
function pause() { running = false; cancelAnimationFrame(raf); }
document.addEventListener('visibilitychange', () => document.hidden ? pause() : play());
let rz = 0; addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { layout(); drawAll(RM ? 3 : performance.now() / 1000); }); });
const start = () => { layout(); drawAll(3); play(); (window.requestIdleCallback || setTimeout)(loadColumn); };
(document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
})();

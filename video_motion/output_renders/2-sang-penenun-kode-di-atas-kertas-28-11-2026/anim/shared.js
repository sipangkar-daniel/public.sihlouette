/* ============================================================================
 * SANG PENENUN KODE DI ATAS KERTAS — HANDCRAFTED KOLASE-DOKUMENTER ENGINE (shared.js)
 * Sesuai spesifikasi skills/references/styles/kolase-dokumenter.md:
 *   - Palet: Meja kraft #c9a77a, kertas gading #f6f0e2, koran/jurnal tua #e5dac4,
 *            blueprint mesin mekanis #132c4e, stabilo #ffe14d, spidol merah #d7263d,
 *            tinta hitam #171619, selotip arsip rgba(244,219,152,0.72), emas #e8a838.
 *   - Teknik: Potongan kertas bertepi sobek (polygon bertitik kasar dengan inti
 *            putih berserat), foto siluet ber-pattern halftone, kliping jurnal 1843
 *            dengan blok garis teks tiruan, label huruf guntingan (cutout),
 *            stabilo melebar di belakang teks, lingkaran & garis spidol merah
 *            lewat stroke-dashoffset, stempel karet, kartu berlubang (punch card),
 *            & roda gigi mesin hitung mekanis.
 *   - Gerak: Potongan kertas bergerak patah-patah 12 fps (Q(t)), sementara
 *            kamera mendekat halus (scale 1.0 -> 1.12) ke bukti di atas meja!
 *   - 0% Name Drop: Sama sekali tidak memuat kata Ada, Lovelace, Byron, Babbage,
 *                   Analytical Engine, Note G, maupun inisial A.A.L.
 * ============================================================================ */

const U = Math.min(CFG.W, CFG.H) / 1080;
const FONT = '"Trebuchet MS", "Segoe UI", Roboto, system-ui, sans-serif';
const SERIF = 'Georgia, "Times New Roman", serif';
const MONO = '"Courier New", Consolas, ui-monospace, monospace';

const PAL = {
  kraft: '#c9a77a',
  kraftDark: '#9e7c52',
  kraftDeep: '#5c4328',
  deskNight: '#241c15',
  ivory: '#f6f0e2',
  news: '#e5dac4',
  newsDark: '#c9bba0',
  blueprint: '#132c4e',
  blueprintGrid: '#284d7a',
  blueprintLine: '#8ecae6',
  stabilo: '#ffe14d',
  red: '#d7263d',
  redDark: '#9e192a',
  ink: '#171619',
  inkMuted: '#6e675f',
  tape: 'rgba(244, 219, 152, 0.72)',
  tapeBorder: 'rgba(186, 154, 84, 0.55)',
  gold: '#e8a838',
  white: '#ffffff',
  tarp: '#3a424d'
};

// Kuantisasi waktu 12 langkah per detik untuk potongan kertas (sesuai kolase-dokumenter.md)
const Q = t => Math.floor(t * 12) / 12;

function paperJitter(seed, tq, amp = 1.1, rotAmp = 0.35) {
  const step = Math.floor(tq * 12);
  const r = rng(seed * 157 + step);
  const dx = (r() * 2 - 1) * amp * U;
  const dy = (r() * 2 - 1) * amp * U;
  const rot = (r() * 2 - 1) * rotAmp;
  return `translate(${dx.toFixed(1)},${dy.toFixed(1)}) rotate(${rot.toFixed(2)})`;
}

function tornPolygonPoints(w, hgt, seed = 7, tearSides = 'all', roughness = 7.5) {
  const r = rng(seed);
  const hw = w / 2, hh = hgt / 2;
  const pts = [];
  const step = 22;
  const isTorn = side => tearSides === 'all' || tearSides.includes(side);

  const nTop = Math.max(3, Math.floor(w / step));
  for (let i = 0; i <= nTop; i++) {
    const x = -hw + (w * i) / nTop;
    const jit = (i > 0 && i < nTop && isTorn('top')) ? (r() * 2 - 1) * roughness : 0;
    pts.push(`${x.toFixed(1)},${(-hh + jit).toFixed(1)}`);
  }
  const nRight = Math.max(3, Math.floor(hgt / step));
  for (let i = 1; i <= nRight; i++) {
    const y = -hh + (hgt * i) / nRight;
    const jit = (i < nRight && isTorn('right')) ? (r() * 2 - 1) * roughness : 0;
    pts.push(`${(hw + jit).toFixed(1)},${y.toFixed(1)}`);
  }
  for (let i = 1; i <= nTop; i++) {
    const x = hw - (w * i) / nTop;
    const jit = (i < nTop && isTorn('bottom')) ? (r() * 2 - 1) * roughness : 0;
    pts.push(`${x.toFixed(1)},${(hh + jit).toFixed(1)}`);
  }
  for (let i = 1; i < nRight; i++) {
    const y = hh - (hgt * i) / nRight;
    const jit = isTorn('left') ? (r() * 2 - 1) * roughness : 0;
    pts.push(`${(-hw + jit).toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

let _docUid = 0;

/* ============================================================================
 * 1. PANGGUNG MEJA KRAFT DOKUMENTER (docStage)
 * ============================================================================ */
function docStage(root, opts = {}) {
  const {
    deskTop = '#d4b386',
    deskBot = '#ab875b',
    darkMode = false,
    grid = true
  } = opts;
  const W = CFG.W, H = CFG.H;
  const id = ++_docUid;
  const svg = h('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, style: 'position:absolute;inset:0' }, root);
  const defs = h('defs', {}, svg);

  const flt = h('filter', { id: `dSh_${id}`, x: '-18%', y: '-18%', width: '136%', height: '136%' }, defs);
  h('feDropShadow', {
    dx: 6, dy: 14, stdDeviation: 8,
    'flood-color': '#1a1108', 'flood-opacity': darkMode ? '0.62' : '0.36'
  }, flt);

  const dg = h('linearGradient', { id: `dsk_${id}`, x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, defs);
  h('stop', { offset: '0%', 'stop-color': darkMode ? '#2b2118' : deskTop }, dg);
  h('stop', { offset: '100%', 'stop-color': darkMode ? '#140f0a' : deskBot }, dg);

  const ht = h('pattern', {
    id: `ht_${id}`, width: '9', height: '9',
    patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)'
  }, defs);
  h('circle', { cx: '4.5', cy: '4.5', r: '2.1', fill: PAL.ink, opacity: '0.26' }, ht);

  const htw = h('pattern', {
    id: `htw_${id}`, width: '10', height: '10',
    patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)'
  }, defs);
  h('circle', { cx: '5', cy: '5', r: '1.8', fill: PAL.blueprintLine, opacity: '0.22' }, htw);

  const camG = h('g', {}, svg);
  h('rect', { x: -240, y: -240, width: W + 480, height: H + 480, fill: `url(#dsk_${id})` }, camG);

  const deskTex = h('g', { opacity: darkMode ? '0.14' : '0.20' }, camG);
  if (grid) {
    for (let x = 0; x <= W; x += 90) {
      h('line', { x1: x, y1: -100, x2: x, y2: H + 100, stroke: '#5c4328', 'stroke-width': x % 360 === 0 ? 2.5 : 1.2 }, deskTex);
    }
    for (let y = 0; y <= H; y += 90) {
      h('line', { x1: -100, y1: y, x2: W + 100, y2: y, stroke: '#5c4328', 'stroke-width': y % 360 === 0 ? 2.5 : 1.2 }, deskTex);
    }
  }
  const rf = rng(id * 97);
  for (let i = 0; i < 28; i++) {
    const fx = rf() * W, fy = rf() * H, fl = 25 + rf() * 65;
    h('path', {
      d: `M ${fx.toFixed(1)} ${fy.toFixed(1)} Q ${(fx + fl * 0.5).toFixed(1)} ${(fy - 6 + rf() * 12).toFixed(1)} ${(fx + fl).toFixed(1)} ${fy.toFixed(1)}`,
      fill: 'none', stroke: '#4a3520', 'stroke-width': 2, 'stroke-linecap': 'round'
    }, deskTex);
  }

  const bg = h('g', {}, camG);
  const desk = h('g', { filter: `url(#dSh_${id})` }, camG);
  const notes = h('g', {}, camG);
  const fg = h('g', {}, camG);

  const vig = h('radialGradient', { id: `vig_${id}`, cx: '50%', cy: '47%', r: '70%' }, defs);
  h('stop', { offset: '56%', 'stop-color': '#120b04', 'stop-opacity': '0' }, vig);
  h('stop', { offset: '100%', 'stop-color': '#120b04', 'stop-opacity': darkMode ? '0.68' : '0.44' }, vig);
  h('rect', { x: 0, y: 0, width: W, height: H, fill: `url(#vig_${id})`, style: 'pointer-events:none' }, svg);

  const ui = h('g', {}, svg);

  return {
    svg, defs, camG, bg, desk, notes, fg, ui, id,
    halftoneUrl: `url(#ht_${id})`,
    blueprintHalftoneUrl: `url(#htw_${id})`,
    setCam(t, { x = 0, y = 0, scale = 1, rot = 0, shakeAmp = 0, shakeT0 = -99, handheld = 0.8 } = {}) {
      const sh = shake(t, shakeT0, shakeAmp, 0.32);
      const hx = handheld * (Math.sin(t * 1.2) * 3.0 + Math.cos(t * 0.65) * 1.8);
      const hy = handheld * (Math.cos(t * 0.95) * 2.5 + Math.sin(t * 0.55) * 1.5);
      const hr = handheld * Math.sin(t * 0.8) * 0.22;
      const sx = x + hx + sh.dx;
      const sy = y + hy + sh.dy;
      const sr = rot + hr + sh.rot;
      const cx = W / 2, cy = H / 2;
      camG.setAttribute('transform',
        `translate(${(cx + sx).toFixed(1)}, ${(cy + sy).toFixed(1)}) rotate(${sr.toFixed(2)}) scale(${scale.toFixed(3)}) translate(${-cx}, ${-cy})`
      );
    }
  };
}

/* ============================================================================
 * 2. POTONGAN KERTAS SOBEK, SELOTP, & DROP ANIMATION 12FPS
 * ============================================================================ */
function makeTornSheet(parent, x, y, w, hgt, opts = {}) {
  const {
    bg = PAL.ivory,
    tearSides = 'bottom',
    roughness = 7.5,
    rot = 0,
    seed = 11,
    tape = true,
    lined = false
  } = opts;
  const g = h('g', { transform: `translate(${x},${y}) rotate(${rot})` }, parent);
  const inner = h('g', {}, g);

  const ptsCore = tornPolygonPoints(w + 7, hgt + 7, seed + 1, tearSides, roughness * 1.15);
  const ptsMain = tornPolygonPoints(w, hgt, seed, tearSides, roughness);

  h('polygon', { points: ptsCore, fill: '#ffffff', opacity: '0.88' }, inner);
  h('polygon', { points: ptsMain, fill: bg, stroke: '#bfb299', 'stroke-width': 1.5 }, inner);

  if (lined) {
    for (let ly = -hgt * 0.36; ly <= hgt * 0.38; ly += 36) {
      h('line', {
        x1: -w * 0.42, y1: ly, x2: w * 0.42, y2: ly,
        stroke: '#c5d1db', 'stroke-width': 2
      }, inner);
    }
  }

  if (tape) {
    makeTape(inner, -w * 0.34, -hgt * 0.48, 125, 36, -14, seed + 9);
    makeTape(inner, w * 0.34, -hgt * 0.48, 125, 36, 12, seed + 10);
  }

  return {
    g, inner,
    dropIn(t, tIn = 0.08) {
      const tq = Q(t);
      if (tq < tIn) {
        inner.setAttribute('opacity', '0');
        return;
      }
      const p = prog(tq, tIn, tIn + 0.38);
      const s = ease.back(p);
      const liftY = (1 - Math.min(1, p)) * -95;
      const jit = paperJitter(seed, tq, 0.9, 0.25);
      inner.setAttribute('transform', `translate(0, ${liftY.toFixed(1)}) ${jit} scale(${Math.max(0.01, s).toFixed(3)})`);
      inner.setAttribute('opacity', clamp(p * 3.2).toFixed(2));
    }
  };
}

function makeTape(parent, x, y, w = 120, hgt = 34, rot = -12, seed = 3) {
  const g = h('g', { transform: `translate(${x},${y}) rotate(${rot})` }, parent);
  const pts = tornPolygonPoints(w, hgt, seed, 'left-right', 4.5);
  h('polygon', { points: pts, fill: PAL.tape, stroke: PAL.tapeBorder, 'stroke-width': 1.5 }, g);
  return g;
}

/* ============================================================================
 * 3. KLIPING JURNAL / KORAN DOKUMENTER (makeNewspaperClip)
 * ============================================================================ */
function makeNewspaperClip(parent, x, y, w, hgt, headline1, headline2 = '', opts = {}) {
  const {
    subhead = 'ARSIP JURNAL SAINS • LONDON',
    dateStr = 'EDISI ARSIP • 1843',
    rot = -2,
    seed = 21,
    highlight = true
  } = opts;

  const sheet = makeTornSheet(parent, x, y, w, hgt, {
    bg: PAL.news, tearSides: 'all', roughness: 8, rot, seed, tape: true
  });
  const box = sheet.inner;

  h('line', { x1: -w * 0.43, y1: -hgt * 0.38, x2: w * 0.43, y2: -hgt * 0.38, stroke: PAL.ink, 'stroke-width': 4 }, box);
  h('text', {
    x: -w * 0.42, y: -hgt * 0.41,
    fill: PAL.inkMuted, 'font-family': MONO, 'font-size': 20 * U, 'font-weight': '700', text: subhead
  }, box);
  h('text', {
    x: w * 0.42, y: -hgt * 0.41, 'text-anchor': 'end',
    fill: PAL.inkMuted, 'font-family': MONO, 'font-size': 20 * U, 'font-weight': '700', text: dateStr
  }, box);
  h('line', { x1: -w * 0.43, y1: -hgt * 0.35, x2: w * 0.43, y2: -hgt * 0.35, stroke: PAL.ink, 'stroke-width': 1.5 }, box);

  let hiRect = null;
  const hiW = w * 0.84;
  if (highlight) {
    hiRect = h('rect', {
      x: -w * 0.42, y: -hgt * 0.27, width: 0, height: headline2 ? 96 : 54,
      rx: 6, fill: PAL.stabilo, opacity: '0.88'
    }, box);
  }

  h('text', {
    x: -w * 0.40, y: -hgt * 0.16,
    fill: PAL.ink, 'font-family': SERIF, 'font-size': 34 * U, 'font-weight': '900', text: headline1
  }, box);
  if (headline2) {
    h('text', {
      x: -w * 0.40, y: -hgt * 0.02,
      fill: PAL.ink, 'font-family': SERIF, 'font-size': 34 * U, 'font-weight': '900', text: headline2
    }, box);
  }

  const yStart = headline2 ? hgt * 0.08 : -hgt * 0.02;
  const r = rng(seed + 55);
  for (let col = 0; col < 2; col++) {
    const cx0 = col === 0 ? -w * 0.41 : w * 0.03;
    const colW = w * 0.37;
    for (let ly = yStart; ly <= hgt * 0.37; ly += 22) {
      const lw = colW * (0.68 + r() * 0.32);
      h('rect', { x: cx0, y: ly, width: lw, height: 9, rx: 3, fill: '#8c8273', opacity: '0.58' }, box);
    }
  }
  h('line', { x1: 0, y1: yStart, x2: 0, y2: hgt * 0.38, stroke: '#9e9383', 'stroke-width': 1.5 }, box);

  return {
    g: sheet.g,
    inner: box,
    animate(t, tIn = 0.1, tHi = 0.55) {
      sheet.dropIn(t, tIn);
      if (hiRect) {
        const hp = ease.out(prog(t, tHi, tHi + 0.45));
        hiRect.setAttribute('width', (hiW * hp).toFixed(1));
      }
    }
  };
}

/* ============================================================================
 * 4. FOTO ARSIP SILUET BER-PATTERN HALFTONE (makeHalftonePhoto)
 * ============================================================================ */
function makeHalftonePhoto(parent, x, y, w, hgt, caption, halftoneUrl, opts = {}) {
  const { rot = -3, seed = 31, darkPhoto = false, bgPhoto = '#d8ccb8' } = opts;
  const g = h('g', { transform: `translate(${x},${y}) rotate(${rot})` }, parent);
  const inner = h('g', {}, g);

  h('rect', { x: -w / 2, y: -hgt / 2, width: w, height: hgt, rx: 6, fill: PAL.ivory, stroke: '#bfb299', 'stroke-width': 2 }, inner);
  const pw = w - 36, ph = hgt - 78;
  const px = -pw / 2, py = -hgt / 2 + 18;
  h('rect', { x: px, y: py, width: pw, height: ph, fill: darkPhoto ? '#182232' : bgPhoto }, inner);
  if (halftoneUrl) {
    h('rect', { x: px, y: py, width: pw, height: ph, fill: halftoneUrl }, inner);
  }
  const artG = h('g', {}, inner);
  h('rect', { x: px, y: py, width: pw, height: ph, fill: 'none', stroke: PAL.ink, 'stroke-width': 2.5 }, inner);

  if (caption) {
    h('text', {
      x: 0, y: hgt / 2 - 22, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': MONO, 'font-size': 22 * U, 'font-weight': '700', text: caption
    }, inner);
  }

  makeTape(inner, 0, -hgt / 2 - 4, 135, 34, -3, seed + 4);

  return {
    g, inner, artG,
    dropIn(t, tIn = 0.12) {
      const tq = Q(t);
      if (tq < tIn) {
        inner.setAttribute('opacity', '0');
        return;
      }
      const p = prog(tq, tIn, tIn + 0.38);
      const s = ease.back(p);
      const jit = paperJitter(seed, tq, 0.9, 0.25);
      inner.setAttribute('transform', `${jit} scale(${Math.max(0.01, s).toFixed(3)})`);
      inner.setAttribute('opacity', clamp(p * 3).toFixed(2));
    }
  };
}

/* ============================================================================
 * 5. LEMBAR BLUEPRINT MESIN MEKANIS (makeBlueprintSheet)
 * ============================================================================ */
function makeBlueprintSheet(parent, x, y, w, hgt, titleStr, opts = {}) {
  const { rot = 1.5, seed = 41 } = opts;
  const g = h('g', { transform: `translate(${x},${y}) rotate(${rot})` }, parent);
  const inner = h('g', {}, g);

  h('rect', { x: -w / 2, y: -hgt / 2, width: w, height: hgt, rx: 4, fill: PAL.blueprint, stroke: PAL.ivory, 'stroke-width': 8 }, inner);
  const gridG = h('g', { opacity: '0.32' }, inner);
  for (let gx = -w / 2 + 40; gx < w / 2; gx += 45) {
    h('line', { x1: gx, y1: -hgt / 2, x2: gx, y2: hgt / 2, stroke: PAL.blueprintLine, 'stroke-width': 1 }, gridG);
  }
  for (let gy = -hgt / 2 + 40; gy < hgt / 2; gy += 45) {
    h('line', { x1: -w / 2, y1: gy, x2: w / 2, y2: gy, stroke: PAL.blueprintLine, 'stroke-width': 1 }, gridG);
  }
  h('rect', { x: -w / 2 + 16, y: -hgt / 2 + 16, width: w - 32, height: hgt - 32, fill: 'none', stroke: PAL.blueprintLine, 'stroke-width': 2 }, inner);
  if (titleStr) {
    h('text', {
      x: -w / 2 + 34, y: -hgt / 2 + 52,
      fill: PAL.blueprintLine, 'font-family': MONO, 'font-size': 21 * U, 'font-weight': '700', text: titleStr
    }, inner);
  }

  const artG = h('g', {}, inner);
  makeTape(inner, -w * 0.36, -hgt / 2 - 2, 125, 34, -15, seed + 1);
  makeTape(inner, w * 0.36, -hgt / 2 - 2, 125, 34, 14, seed + 2);

  return {
    g, inner, artG,
    dropIn(t, tIn = 0.08) {
      const tq = Q(t);
      if (tq < tIn) {
        inner.setAttribute('opacity', '0');
        return;
      }
      const p = prog(tq, tIn, tIn + 0.4);
      const s = ease.back(p);
      inner.setAttribute('transform', `${paperJitter(seed, tq, 0.8, 0.2)} scale(${Math.max(0.01, s).toFixed(3)})`);
      inner.setAttribute('opacity', clamp(p * 3).toFixed(2));
    }
  };
}

/* ============================================================================
 * 6. LABEL HURUF GUNTINGAN / CUTOUT RANSOM TITLE (makeCutoutTitle)
 * ============================================================================ */
function makeCutoutTitle(parent, words, opts = {}) {
  const { x = 540, y = 240, seed = 51 } = opts;
  const g = h('g', { transform: `translate(${x},${y})` }, parent);
  const inner = h('g', {}, g);
  const r = rng(seed);

  const palettes = [
    { bg: PAL.ink, fg: PAL.ivory },
    { bg: PAL.red, fg: PAL.white },
    { bg: PAL.stabilo, fg: PAL.ink },
    { bg: PAL.ivory, fg: PAL.ink }
  ];

  const items = words.map((wStr, i) => {
    const pal = palettes[i % palettes.length];
    const boxW = wStr.length * 26 + 38;
    return { wStr, pal, boxW, rot: (r() * 2 - 1) * 3.8 };
  });
  const gap = 12;
  const totalW = items.reduce((acc, it) => acc + it.boxW, 0) + gap * (items.length - 1);
  let curX = -totalW / 2;

  const chips = [];
  items.forEach((it, idx) => {
    const cx = curX + it.boxW / 2;
    curX += it.boxW + gap;
    const chip = h('g', { transform: `translate(${cx.toFixed(1)}, 0) rotate(${it.rot.toFixed(1)})` }, inner);
    const chipIn = h('g', {}, chip);
    h('rect', {
      x: -it.boxW / 2 + 4, y: -32 + 5, width: it.boxW, height: 64, rx: 4,
      fill: '#120d08', opacity: '0.35'
    }, chipIn);
    h('rect', {
      x: -it.boxW / 2, y: -32, width: it.boxW, height: 64, rx: 4,
      fill: it.pal.bg, stroke: PAL.ink, 'stroke-width': 3
    }, chipIn);
    h('text', {
      x: 0, y: 12, 'text-anchor': 'middle',
      fill: it.pal.fg, 'font-family': FONT, 'font-size': 33 * U, 'font-weight': '900',
      'letter-spacing': '1.2px', text: it.wStr
    }, chipIn);
    chips.push({ chipIn, idx });
  });

  return {
    g, inner,
    show(t, tIn = 0.05) {
      const tq = Q(t);
      chips.forEach(({ chipIn, idx }) => {
        const ti = tIn + idx * 0.09;
        if (tq < ti) {
          chipIn.setAttribute('opacity', '0');
          return;
        }
        const p = prog(tq, ti, ti + 0.32);
        const s = ease.back(p);
        chipIn.setAttribute('transform', `${paperJitter(seed + idx, tq, 0.9, 0.3)} scale(${Math.max(0.01, s).toFixed(3)})`);
        chipIn.setAttribute('opacity', clamp(p * 3).toFixed(2));
      });
    }
  };
}

/* ============================================================================
 * 7. STABILO KUNING, LINGKARAN SPIDOL MERAH & STEMPEL KARET
 * ============================================================================ */
function makeRedMarkerCircle(parent, x, y, rx = 140, ry = 58, rot = -4) {
  const g = h('g', { transform: `translate(${x},${y}) rotate(${rot})` }, parent);
  const len = Math.round(2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2) * 1.15);
  const pth = h('path', {
    d: `M ${-rx} -6 C ${-rx} ${-ry * 1.15}, ${rx} ${-ry * 1.15}, ${rx} 0 C ${rx} ${ry * 1.15}, ${-rx} ${ry * 1.15}, ${-rx * 0.92} -12`,
    fill: 'none', stroke: PAL.red, 'stroke-width': 9, 'stroke-linecap': 'round',
    'stroke-dasharray': len, 'stroke-dashoffset': len
  }, g);
  return {
    g, pth, len,
    draw(t, tIn = 0.6, dur = 0.45) {
      const p = ease.out(prog(t, tIn, tIn + dur));
      pth.setAttribute('stroke-dashoffset', (len * (1 - p)).toFixed(1));
    }
  };
}

function makeRubberStamp(parent, x, y, text, opts = {}) {
  const { color = PAL.red, rot = -12, size = 44, seed = 77 } = opts;
  const w = text.length * (size * 0.66) + 64;
  const hgt = size * 1.85;
  const g = h('g', { transform: `translate(${x},${y}) rotate(${rot})` }, parent);
  const inner = h('g', { opacity: '0' }, g);

  h('rect', {
    x: -w / 2, y: -hgt / 2, width: w, height: hgt, rx: 8,
    fill: 'rgba(255,255,255,0.06)', stroke: color, 'stroke-width': 8, 'stroke-dasharray': '42 6 18 5'
  }, inner);
  h('rect', {
    x: -w / 2 + 10, y: -hgt / 2 + 10, width: w - 20, height: hgt - 20, rx: 4,
    fill: 'none', stroke: color, 'stroke-width': 3
  }, inner);
  h('text', {
    x: 0, y: size * 0.36, 'text-anchor': 'middle',
    fill: color, 'font-family': FONT, 'font-size': size * U, 'font-weight': '900',
    'letter-spacing': '3px', text
  }, inner);

  return {
    g, inner,
    slam(t, tIn = 0.8) {
      const tq = Q(t);
      if (tq < tIn) {
        inner.setAttribute('opacity', '0');
        return;
      }
      const p = prog(tq, tIn, tIn + 0.25);
      const sc = p < 1 ? lerp(2.2, 1.0, ease.out(p)) : 1.0;
      inner.setAttribute('transform', `${paperJitter(seed, tq, 0.7, 0.2)} scale(${sc.toFixed(3)})`);
      inner.setAttribute('opacity', (0.88 * clamp(p * 4)).toFixed(2));
    }
  };
}

/* ============================================================================
 * 8. KOMPONEN VISUAL KHUSUS SANG PENENUN KODE (0% Name Drop!)
 *    - Siluet Wanita Bangsawan Era Victoria (Sanggul & Kerah Renda, 3-level shading)
 *    - Roda Gigi Mesin Hitung Mekanis (Analytical Gear Mechanism)
 *    - Kartu Tenun Berlubang (Jacquard Punch Card)
 * ============================================================================ */
function drawVictorianCountessSilhouette(parent, x, y, scale = 1, opts = {}) {
  const { fill = PAL.ink, rim = PAL.gold } = opts;
  const g = h('g', { transform: `translate(${x},${y}) scale(${scale})` }, parent);

  // Gaun Era Victoria berlapis dengan bahu mengembang & siluet korset
  h('path', {
    d: 'M -125 160 C -115 65, -75 20, -45 8 C -85 -4, -95 -38, -58 -44 L 0 5 L 58 -44 C 95 -38, 85 -4, 45 8 C 75 20, 115 65, 125 160 Z',
    fill
  }, g);
  // Kerah renda tinggi (Victorian lace collar)
  h('path', {
    d: 'M -34 -38 L -48 -58 L -18 -46 L 0 -62 L 18 -46 L 48 -58 L 34 -38 Z',
    fill: 'none', stroke: rim, 'stroke-width': 2.8, opacity: '0.82'
  }, g);
  // Leher & Kepala
  h('rect', { x: -16, y: -68, width: 32, height: 36, rx: 10, fill }, g);
  h('path', {
    d: 'M -46 -118 C -48 -78, -36 -48, 0 -46 C 36 -48, 48 -78, 46 -118 C 44 -160, -44 -160, -46 -118 Z',
    fill
  }, g);
  // Sanggul rambut klasik Victoria + ikal samping telinga khas
  h('circle', { cx: 0, cy: -162, r: 28, fill }, g);
  h('path', { d: 'M -46 -110 C -58 -92, -54 -65, -42 -58', fill: 'none', stroke: fill, 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  h('path', { d: 'M 46 -110 C 58 -92, 54 -65, 42 -58', fill: 'none', stroke: fill, 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  // Tiara / sirklet tipis & rim light
  h('path', { d: 'M -36 -140 Q 0 -158 36 -140', fill: 'none', stroke: rim, 'stroke-width': 3.5 }, g);
  h('path', { d: 'M 42 -136 C 50 -100, 42 -62, 18 -48', fill: 'none', stroke: rim, 'stroke-width': 3, opacity: '0.75' }, g);
  return g;
}

function drawMechanicalGear(parent, x, y, rOuter = 70, teeth = 12, color = PAL.blueprintLine) {
  const g = h('g', { transform: `translate(${x},${y})` }, parent);
  const rInner = rOuter * 0.78;
  const pts = [];
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.22) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.72) / teeth) * Math.PI * 2;
    pts.push(`${(Math.cos(a0) * rInner).toFixed(1)},${(Math.sin(a0) * rInner).toFixed(1)}`);
    pts.push(`${(Math.cos(a1) * rOuter).toFixed(1)},${(Math.sin(a1) * rOuter).toFixed(1)}`);
    pts.push(`${(Math.cos(a2) * rOuter).toFixed(1)},${(Math.sin(a2) * rOuter).toFixed(1)}`);
    pts.push(`${(Math.cos(a3) * rInner).toFixed(1)},${(Math.sin(a3) * rInner).toFixed(1)}`);
  }
  h('polygon', {
    points: pts.join(' '),
    fill: 'rgba(142,202,230,0.14)', stroke: color, 'stroke-width': 3.5, 'stroke-linejoin': 'round'
  }, g);
  h('circle', { cx: 0, cy: 0, r: rOuter * 0.48, fill: 'none', stroke: color, 'stroke-width': 2.5 }, g);
  h('circle', { cx: 0, cy: 0, r: rOuter * 0.18, fill: color }, g);
  for (let k = 0; k < 4; k++) {
    const ang = (k * Math.PI) / 2;
    h('line', {
      x1: 0, y1: 0,
      x2: (Math.cos(ang) * rOuter * 0.48).toFixed(1),
      y2: (Math.sin(ang) * rOuter * 0.48).toFixed(1),
      stroke: color, 'stroke-width': 2.5
    }, g);
  }
  return g;
}

function drawPunchCard(parent, x, y, w = 320, hgt = 175, opts = {}) {
  const { bg = '#ebdcb9', stroke = PAL.ink, holeColor = PAL.ink, rot = 0, seed = 19 } = opts;
  const g = h('g', { transform: `translate(${x},${y}) rotate(${rot})` }, parent);
  // Kartu dengan sudut terpotong khas punch card komputer/alat tenun
  const hw = w / 2, hh = hgt / 2, cut = 22;
  h('polygon', {
    points: `${-hw},${-hh} ${hw - cut},${-hh} ${hw},${-hh + cut} ${hw},${hh} ${-hw},${hh}`,
    fill: bg, stroke, 'stroke-width': 3
  }, g);
  h('line', { x1: -hw + 18, y1: -hh + 28, x2: hw - 24, y2: -hh + 28, stroke, 'stroke-width': 1.5, opacity: '0.45' }, g);

  const r = rng(seed);
  const cols = 10, rows = 4;
  for (let c = 0; c < cols; c++) {
    for (let rw = 0; rw < rows; rw++) {
      const cx = -hw + 34 + (c * (w - 68)) / (cols - 1);
      const cy = -hh + 52 + (rw * (hgt - 78)) / (rows - 1);
      const punched = r() > 0.42;
      if (punched) {
        h('circle', { cx, cy, r: 7.5, fill: holeColor }, g);
      } else {
        h('circle', { cx, cy, r: 5.5, fill: 'none', stroke, 'stroke-width': 1.2, opacity: '0.32' }, g);
      }
    }
  }
  return g;
}

/* ============================================================================
 * SANG PENENUN KODE DI ATAS KERTAS — ADEGAN 6..10 (scenes-2.js)
 * Style: Kolase-Dokumenter (Catatan 3x Lebih Panjang & Koreksi Rumus Mentor 1843,
 *        Kartu Tenun Jacquard -> Gelombang Musik & Simbol, Tragedi Rumus Pacuan Kuda
 *        & Berlian Digadaikan, Jam Saku Berhenti di Usia 36 Tahun, & Outro Blind Item)
 * 0% Name Drop: Tanpa nama Ada, Lovelace, Byron, Babbage, Analytical Engine, A.A.L.
 * ============================================================================ */

// ADEGAN 6 (The Climax / Part 1 — Catatan 3x Lebih Panjang & Koreksi Kesalahan Fatal Rumus Mentor 1843):
// "Saat diminta menerjemahkan artikel tentang rancangan mesin hitung roda gigi yang bahkan belum selesai dibangun, dia menyelipkan catatan rahasia yang tiga kali lebih panjang dari naskah aslinya. Dia bahkan menemukan kesalahan fatal pada rumus mentornya sendiri, lalu menyusun algoritma cetak pertama di sejarah manusia."
S(6, {
  fadeIn: 0.2, fadeOut: 0.25,
  setup(r) {
    this.st = docStage(r);
    const { desk, notes, ui } = this.st;

    // 1. Lembar Surat Korespondensi 1843: Koreksi Tinta Merah pada Rumus Mentor (Atas)
    this.corrSheet = makeTornSheet(desk, 535, 530, 860, 350, {
      bg: PAL.ivory, tearSides: 'right-left', rot: -2.0, seed: 601, lined: true
    });
    const cs = this.corrSheet.inner;
    h('text', {
      x: -380, y: -120,
      fill: PAL.inkMuted, 'font-family': MONO, 'font-size': 22 * U, 'font-weight': '900',
      text: 'ARSIP KORESPONDENSI 1843 • CATATAN 3X LIPAT NASKAH ASLI'
    }, cs);

    // Rumus Awal Sang Mentor yang Salah -> Dicoret Spidol Merah & Dikoreksi
    h('text', {
      x: -360, y: -38,
      fill: PAL.inkMuted, 'font-family': SERIF, 'font-style': 'italic', 'font-size': 33 * U, 'font-weight': '700',
      text: 'Rumus Mentor:  B₁ = -1/2 · (2n / 2n+1)  [SALAH]'
    }, cs);
    this.errStrike = h('line', {
      x1: -365, y1: -48, x2: -365, y2: -48,
      stroke: PAL.red, 'stroke-width': 8, 'stroke-linecap': 'round'
    }, cs);

    this.hiFix = h('rect', { x: -370, y: 20, width: 0, height: 64, rx: 6, fill: PAL.stabilo }, cs);
    h('text', {
      x: 0, y: 62, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': FONT, 'font-size': 32 * U, 'font-weight': '900',
      text: 'KOREKSI FATAL + TABEL ALGORITMA PERTAMA'
    }, cs);

    // 2. Blueprint Tabel Algoritma Cetak Pertama di Sejarah Manusia (Bawah)
    this.bpAlgo = makeBlueprintSheet(desk, 540, 1105, 860, 500, 'FIRST PUBLISHED COMPUTER ALGORITHM • STEP-BY-STEP EXECUTION TABLE', {
      rot: 1.6, seed: 602
    });
    const ba = this.bpAlgo.artG;

    // Diagram Percabangan Loop Algoritma & Register Variabel V1..V13
    for (let col = 0; col < 4; col++) {
      const cx = -285 + col * 190;
      h('rect', { x: cx - 78, y: -125, width: 156, height: 245, rx: 6, fill: 'rgba(142,202,230,0.12)', stroke: PAL.blueprintLine, 'stroke-width': 2.5 }, ba);
      h('text', {
        x: cx, y: -88, 'text-anchor': 'middle',
        fill: PAL.stabilo, 'font-family': MONO, 'font-size': 21 * U, 'font-weight': '900',
        text: `VAR V${col + 1}..V${col + 4}`
      }, ba);
      for (let rw = 0; rw < 4; rw++) {
        h('rect', { x: cx - 55, y: -55 + rw * 42, width: 110, height: 24, rx: 3, fill: rw === 2 ? PAL.stabilo : PAL.blueprintLine, opacity: rw === 2 ? '0.9' : '0.45' }, ba);
      }
    }

    this.stampFirst = makeRubberStamp(notes, 685, 1255, 'ALGORITMA PERTAMA 1843', {
      color: PAL.red, rot: -10, size: 36, seed: 603
    });

    this.title = makeCutoutTitle(ui, ['KOREKSI', 'RUMUS', 'SANG', 'MENTOR'], { y: 235, seed: 604 });
  },
  update(t, r, p) {
    applyTransitionFX(r, t, this.dur, 'whip-left', 'whip-right');
    this.st.setCam(t, {
      scale: lerp(1.0, 1.10, p),
      y: lerp(35, -50, ease.inOut(p)),
      shakeAmp: 10, shakeT0: 2.8
    });

    this.title.show(t, 0.05);
    this.corrSheet.dropIn(t, 0.12);

    const sp = ease.out(prog(t, 0.55, 1.15));
    this.errStrike.setAttribute('x2', lerp(-365, 345, sp).toFixed(1));

    const hp = ease.out(prog(t, 1.15, 1.75));
    this.hiFix.setAttribute('width', (740 * hp).toFixed(1));

    this.bpAlgo.dropIn(t, 1.45);
    this.stampFirst.slam(t, 2.8);
  }
});

// ADEGAN 7 (The Climax / Part 2 — Kartu Mesin Tenun Merajut Simbol Musik & Karya Seni):
// "Saat ilmuwan lain cuma melihat mesin itu sebagai kalkulator raksasa, dia meramalkan kalau kelak mesin bisa memanipulasi simbol untuk menggubah musik dan karya seni, persis seperti alat tenun yang merajut benang jadi pola bunga."
S(7, {
  fadeIn: 0.2, fadeOut: 0.25,
  setup(r) {
    this.st = docStage(r);
    const { desk, notes, ui } = this.st;

    // Blueprint Utama: Kartu Berlubang Mesin Tenun -> Gelombang Notasi Musik & Seni Digital
    this.bpLoom = makeBlueprintSheet(desk, 540, 775, 900, 740, 'SYMBOLIC COMPUTING VISION • LOOM PUNCH CARDS TO MUSIC & ART', {
      rot: -1.4, seed: 701
    });
    const ba = this.bpLoom.artG;

    // Kiri-Atas Blueprint: Kartu Berlubang Alat Tenun (Jacquard Punch Card)
    this.card1 = drawPunchCard(ba, -185, -135, 350, 190, { bg: '#ebdcb9', stroke: PAL.ink, holeColor: PAL.blueprint, rot: -4, seed: 711 });
    this.card2 = drawPunchCard(ba, 165, -125, 350, 190, { bg: PAL.ivory, stroke: PAL.ink, holeColor: PAL.red, rot: 3, seed: 712 });

    // Benang-Benang Emas dari Kartu Berlubang yang Menenun Garis Paranada & Not Musik
    const staveG = h('g', { transform: 'translate(0, 115)' }, ba);
    for (let sy = -50; sy <= 50; sy += 25) {
      h('line', { x1: -375, y1: sy, x2: 375, y2: sy, stroke: PAL.blueprintLine, 'stroke-width': 2 }, staveG);
    }
    this.musicWave = h('path', {
      d: 'M -365 10 C -265 -115, -165 115, -65 -10 C 35 -125, 135 125, 235 -15 C 295 -85, 345 35, 375 -10',
      fill: 'none', stroke: PAL.stabilo, 'stroke-width': 7, 'stroke-linecap': 'round',
      'stroke-dasharray': 1100, 'stroke-dashoffset': 1100
    }, staveG);

    // Simbol Not Musik & Bunga Geometris Hasil Tenunan Algoritma
    for (const [nx, ny] of [[-245, -35], [-105, 25], [45, -40], [195, 20], [310, -30]]) {
      const ng = h('g', { transform: `translate(${nx}, ${ny})` }, staveG);
      h('ellipse', { cx: 0, cy: 0, rx: 16, ry: 12, fill: PAL.stabilo, transform: 'rotate(-20)' }, ng);
      h('line', { x1: 14, y1: 0, x2: 14, y2: -52, stroke: PAL.stabilo, 'stroke-width': 4.5 }, ng);
      h('path', { d: 'M 14 -52 Q 34 -42 30 -24', fill: 'none', stroke: PAL.stabilo, 'stroke-width': 4.5 }, ng);
    }

    // 2 Kartu Kontras di Bawah Meja: "BUKAN SEKADAR KALKULATOR" vs "MENENUN MUSIK & SENI"
    this.cardCalc = makeTornSheet(notes, 300, 1260, 415, 175, { bg: PAL.ivory, rot: -3.2, seed: 702 });
    h('text', {
      x: 0, y: -12, 'text-anchor': 'middle',
      fill: PAL.inkMuted, 'font-family': FONT, 'font-size': 27 * U, 'font-weight': '900', text: 'ILMUWAN LAIN:'
    }, this.cardCalc.inner);
    h('text', {
      x: 0, y: 32, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': MONO, 'font-size': 26 * U, 'font-weight': '900', text: '"CUMA KALKULATOR"'
    }, this.cardCalc.inner);

    this.cardArt = makeTornSheet(notes, 765, 1260, 430, 175, { bg: PAL.ivory, rot: 3.0, seed: 703 });
    this.hiArt = h('rect', { x: -190, y: -42, width: 0, height: 52, rx: 5, fill: PAL.stabilo }, this.cardArt.inner);
    h('text', {
      x: 0, y: -6, 'text-anchor': 'middle',
      fill: PAL.red, 'font-family': FONT, 'font-size': 29 * U, 'font-weight': '900', text: 'RAMALANNYA (1843):'
    }, this.cardArt.inner);
    h('text', {
      x: 0, y: 38, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': MONO, 'font-size': 25 * U, 'font-weight': '900', text: 'MENGGUBAH MUSIK & SENI!'
    }, this.cardArt.inner);

    this.title = makeCutoutTitle(ui, ['MENENUN', 'ANGKA', 'JADI', 'MUSIK'], { y: 235, seed: 704 });
  },
  update(t, r, p) {
    applyTransitionFX(r, t, this.dur, 'whip-right', 'whip-left');
    this.st.setCam(t, {
      scale: lerp(1.0, 1.10, ease.inOut(p)),
      x: lerp(-25, 25, p)
    });

    this.title.show(t, 0.05);
    this.bpLoom.dropIn(t, 0.12);

    const wp = ease.out(prog(t, 0.7, 2.5));
    this.musicWave.setAttribute('stroke-dashoffset', (1100 * (1 - wp)).toFixed(1));

    this.cardCalc.dropIn(t, 1.8);
    this.cardArt.dropIn(t, 2.4);
    const hp = ease.out(prog(t, 2.7, 3.3));
    this.hiArt.setAttribute('width', (380 * hp).toFixed(1));
  }
});

// ADEGAN 8 (The Climax / Part 3 — Tragedi Rumus Peluang Pacuan Kuda & Menggadaikan Berlian Keluarga):
// "Sayangnya, obsesi pada angka juga menyeretnya ke sisi gelap. Dia mencoba menaklukkan arena pacuan kuda pakai rumus peluang, yang justru gagal total dan membuatnya terlilit utang besar sampai harus diam-diam menggadaikan berlian keluarganya."
S(8, {
  fadeIn: 0.2, fadeOut: 0.25,
  setup(r) {
    this.st = docStage(r);
    const { desk, notes, ui, halftoneUrl } = this.st;

    // 1. Foto Arsip & Rumus Taruhan Pacuan Kuda 1851 yang Gagal Total (Atas)
    this.horsePhoto = makeHalftonePhoto(desk, 535, 555, 840, 410, '1851: EKSPERIMEN RUMUS PELUANG PACUAN KUDA', halftoneUrl, {
      rot: -1.8, seed: 801
    });
    const ha = this.horsePhoto.artG;
    // Siluet Kuda Pacu Berlari & Kurva Probabilitas yang Jatuh Anjlok
    h('path', {
      d: 'M -235 45 L -185 -25 L -115 -35 L -65 -85 L -35 -75 L -55 -25 L 15 -15 L 65 45 L 25 55 L -15 15 L -125 15 L -175 65 Z',
      fill: PAL.ink
    }, ha);
    h('text', {
      x: 155, y: -55, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': SERIF, 'font-style': 'italic', 'font-size': 32 * U, 'font-weight': '900',
      text: 'P(Win) = ∑ (λⁿ · e⁻ᵞ)'
    }, ha);
    this.crashLine = h('path', {
      d: 'M -280 -85 L -80 -65 L 45 25 L 185 110 L 295 125',
      fill: 'none', stroke: PAL.red, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
      'stroke-dasharray': 800, 'stroke-dashoffset': 800
    }, ha);

    // 2. Surat Tagihan Utang & Berlian Keluarga yang Digadaikan (Bawah)
    this.pawnSheet = makeTornSheet(desk, 540, 1110, 850, 490, {
      bg: PAL.ivory, tearSides: 'bottom', rot: 1.8, seed: 802, lined: true
    });
    const ps = this.pawnSheet.inner;
    h('text', {
      x: 0, y: -175, 'text-anchor': 'middle',
      fill: PAL.red, 'font-family': MONO, 'font-size': 25 * U, 'font-weight': '900',
      text: 'SURAT GADAI RAHASIA • UTang TARUHAN MEMBENGKAK'
    }, ps);

    // Ilustrasi Berlian & Kalung Perhiasan Bangsawan
    const diaG = h('g', { transform: 'translate(0, -25)' }, ps);
    h('polygon', {
      points: '-75,-45 75,-45 115,0 0,115 -115,0',
      fill: 'rgba(142,202,230,0.35)', stroke: PAL.ink, 'stroke-width': 5, 'stroke-linejoin': 'round'
    }, diaG);
    h('polyline', {
      points: '-115,0 115,0 -75,-45 -35,0 0,115 35,0 75,-45',
      fill: 'none', stroke: PAL.ink, 'stroke-width': 2.5
    }, diaG);

    this.hiPawn = h('rect', { x: -310, y: 120, width: 0, height: 64, rx: 6, fill: PAL.stabilo }, ps);
    h('text', {
      x: 0, y: 162, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': FONT, 'font-size': 33 * U, 'font-weight': '900',
      text: 'GADAIKAN BERLIAN KELUARGA!'
    }, ps);

    this.stampDebt = makeRubberStamp(notes, 710, 1025, 'GAGAL TOTAL', {
      color: PAL.red, rot: -14, size: 42, seed: 803
    });

    this.title = makeCutoutTitle(ui, ['TRAGEDI', 'RUMUS', 'PACUAN', 'KUDA'], { y: 235, seed: 804 });
  },
  update(t, r, p) {
    applyTransitionFX(r, t, this.dur, 'whip-left', 'whip-right');
    const pan = ease.inOut(prog(t, 1.8, 4.8));
    this.st.setCam(t, {
      scale: lerp(1.0, 1.10, p),
      y: lerp(40, -60, pan),
      shakeAmp: 10, shakeT0: 2.8
    });

    this.title.show(t, 0.05);
    this.horsePhoto.dropIn(t, 0.12);
    const lp = ease.out(prog(t, 0.5, 1.8));
    this.crashLine.setAttribute('stroke-dashoffset', (800 * (1 - lp)).toFixed(1));

    this.pawnSheet.dropIn(t, 1.75);
    this.stampDebt.slam(t, 2.8);

    const hp = ease.out(prog(t, 2.4, 3.2));
    this.hiPawn.setAttribute('width', (620 * hp).toFixed(1));
  }
});

// ADEGAN 9 (The Open-Ended Outro / Part 1 — Wafat di Usia 36 Tahun Persis di Usia Ayah Penyairnya):
// "Hidupnya berakhir tragis di usia tiga puluh enam tahun akibat kanker rahim, persis di usia yang sama saat ayah penyair yang tak pernah ia kenal itu meninggal dunia."
S(9, {
  fadeIn: 0.25, fadeOut: 0.3,
  setup(r) {
    this.st = docStage(r, { darkMode: true });
    const { desk, notes, ui, halftoneUrl } = this.st;

    // Foto Arsip Gelap: Dua Batu Nisan Berdampingan (1824 & 1852) dan Jam Saku Berhenti di Angka 36
    this.gravePhoto = makeHalftonePhoto(desk, 540, 765, 860, 660, '1852 • DUA TAKDIR YANG TERHENTI DI USIA 36 TAHUN', halftoneUrl, {
      rot: -1.2, seed: 901, darkPhoto: true
    });
    const ga = this.gravePhoto.artG;

    // Sorot cahaya redup dari atas
    h('polygon', { points: '-55,-270 55,-270 350,235 -350,235', fill: PAL.gold, opacity: '0.15' }, ga);

    // 2 Siluet Batu Nisan Berdampingan (Sang Ayah Penyair & Sang Putri Matematikawan — Tanpa Nama!)
    for (const [gx, labelTop, labelYear] of [[-175, 'SANG AYAH (PENYAIR)', 'WAFAT USIA 36 THN'], [175, 'SANG PUTRI (KODE)', 'WAFAT USIA 36 THN']]) {
      const stG = h('g', { transform: `translate(${gx}, 25)` }, ga);
      h('path', { d: 'M -115 165 L -115 -65 C -115 -145, 115 -145, 115 -65 L 115 165 Z', fill: '#1e293b', stroke: '#94a3b8', 'stroke-width': 3.5 }, stG);
      h('text', { x: 0, y: -35, 'text-anchor': 'middle', fill: '#cbd5e1', 'font-family': MONO, 'font-size': 18 * U, 'font-weight': '800', text: labelTop }, stG);
      h('text', { x: 0, y: 25, 'text-anchor': 'middle', fill: PAL.stabilo, 'font-family': FONT, 'font-size': 28 * U, 'font-weight': '900', text: '36 TAHUN' }, stG);
      h('text', { x: 0, y: 72, 'text-anchor': 'middle', fill: '#94a3b8', 'font-family': MONO, 'font-size': 17 * U, 'font-weight': '700', text: labelYear }, stG);
    }

    // Jam Saku Emas di Tengah Atas yang Jarumnya Berhenti di Angka 36
    const clk = h('g', { transform: 'translate(0, -135)' }, ga);
    h('circle', { cx: 0, cy: 0, r: 74, fill: PAL.ivory, stroke: PAL.gold, 'stroke-width': 8 }, clk);
    h('text', { x: 0, y: 16, 'text-anchor': 'middle', fill: PAL.red, 'font-family': FONT, 'font-size': 46 * U, 'font-weight': '900', text: '36' }, clk);

    // Catatan Kertas Kontras di Bawah
    this.noteAge = makeTornSheet(notes, 540, 1265, 760, 155, { bg: PAL.ivory, rot: 1.5, seed: 902 });
    this.hiAge = h('rect', { x: -340, y: -32, width: 0, height: 60, rx: 5, fill: PAL.stabilo }, this.noteAge.inner);
    h('text', {
      x: 0, y: 10, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': FONT, 'font-size': 31 * U, 'font-weight': '900',
      text: 'USIA WAFAT YANG PERSIS SAMA: 36 TAHUN'
    }, this.noteAge.inner);

    this.circ36 = makeRedMarkerCircle(notes, 540, 630, 95, 92, -4);
    this.title = makeCutoutTitle(ui, ['TERHENTI', 'DI', 'USIA', '36', 'TAHUN'], { y: 235, seed: 903 });
  },
  update(t, r, p) {
    applyTransitionFX(r, t, this.dur, 'whip-right', 'fade');
    this.st.setCam(t, {
      scale: lerp(1.0, 1.09, ease.inOut(p)),
      y: lerp(0, -25, p)
    });

    this.title.show(t, 0.05);
    this.gravePhoto.dropIn(t, 0.12);
    this.circ36.draw(t, 0.85, 0.45);

    this.noteAge.dropIn(t, 1.15);
    const hp = ease.out(prog(t, 1.45, 2.1));
    this.hiAge.setAttribute('width', (680 * hp).toFixed(1));
  }
});

// ADEGAN 10 (The Open-Ended Outro / Part 2 — Kartu Berlubang, Pena Bulu, & Tanda Tanya Blind Item):
// "Mesin yang ia tulis kodenya nggak pernah selesai dibangun semasa hidupnya, tapi visinya menghidupkan layar di genggaman lu hari ini. Tanpa nyebut namanya di komentar... lu tahu siapa sosok ini?"
S(10, {
  fadeIn: 0.25, fadeOut: 0.4,
  setup(r) {
    this.st = docStage(r, { darkMode: true });
    const { bg, desk, notes, ui } = this.st;

    // Sorot Lampu Meja Hangat di Tengah Meja Kerja Gelap
    const spotId = uid('spot');
    const rg = h('radialGradient', { id: spotId, cx: '50%', cy: '50%', r: '50%' }, this.st.defs);
    h('stop', { offset: '0%', 'stop-color': '#ffe58f', 'stop-opacity': '0.54' }, rg);
    h('stop', { offset: '55%', 'stop-color': '#d4882a', 'stop-opacity': '0.18' }, rg);
    h('stop', { offset: '100%', 'stop-color': '#000000', 'stop-opacity': '0' }, rg);
    h('circle', { cx: 540, cy: 830, r: 540, fill: `url(#${spotId})` }, bg);

    // Tumpukan Kertas Catatan Algoritma 1843 di Bawah Sorot Lampu
    this.sheet1 = makeTornSheet(desk, 530, 825, 780, 540, {
      bg: '#efe5cf', tearSides: 'all', rot: -4.2, seed: 1001, lined: true
    });
    this.sheet2 = makeTornSheet(desk, 545, 830, 780, 540, {
      bg: PAL.ivory, tearSides: 'bottom', rot: 2.0, seed: 1002, lined: true
    });
    const s2 = this.sheet2.inner;

    h('text', {
      x: 0, y: -185, 'text-anchor': 'middle',
      fill: PAL.inkMuted, 'font-family': SERIF, 'font-style': 'italic', 'font-size': 28 * U, 'font-weight': '800',
      text: '"Mesin ini menenun pola aljabar seperti alat tenun..." (1843)'
    }, s2);

    // Kartu Tenun Berlubang (Punch Card) & Roda Gigi Kuningan di Atas Meja
    drawMechanicalGear(s2, -195, -20, 78, 12, '#8b6f47');
    drawPunchCard(s2, 55, -20, 380, 200, { bg: '#ebdcb9', stroke: PAL.ink, holeColor: PAL.ink, rot: -5, seed: 1005 });

    // Pena Bulu Klasik (Quill Pen) Menyilang di Atas Kartu Berlubang
    const quillG = h('g', { transform: 'translate(145, -45) rotate(-32)' }, s2);
    h('path', { d: 'M -165 0 L 145 0', stroke: PAL.ink, 'stroke-width': 6, 'stroke-linecap': 'round' }, quillG);
    h('path', { d: 'M -45 0 C -10 -48, 95 -52, 165 0 C 95 42, -10 38, -45 0 Z', fill: PAL.red, opacity: '0.88' }, quillG);

    // Pertanyaan Blind Item di Bagian Bawah Kertas
    this.hiQ = h('rect', { x: -330, y: 135, width: 0, height: 66, rx: 6, fill: PAL.stabilo }, s2);
    h('text', {
      x: 0, y: 180, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': FONT, 'font-size': 36 * U, 'font-weight': '900',
      text: 'LU TAHU SIAPA SOSOK INI?'
    }, s2);

    this.circCard = makeRedMarkerCircle(notes, 585, 815, 225, 115, -5);
    this.title = makeCutoutTitle(ui, ['TANPA', 'NYEBUT', 'NAMANYA...'], { y: 245, seed: 1003 });
  },
  update(t, r, p) {
    applyTransitionFX(r, t, this.dur, 'zoom-pull', 'none');
    this.st.setCam(t, {
      scale: lerp(1.0, 1.15, ease.inOut(p)),
      y: lerp(0, -22, ease.inOut(p)),
      handheld: 0.6
    });

    this.title.show(t, 0.05);
    this.sheet1.dropIn(t, 0.1);
    this.sheet2.dropIn(t, 0.25);

    this.circCard.draw(t, 0.85, 0.5);
    const hp = ease.out(prog(t, 1.3, 2.0));
    this.hiQ.setAttribute('width', (660 * hp).toFixed(1));
  }
});

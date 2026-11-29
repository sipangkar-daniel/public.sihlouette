/* ============================================================================
 * SANG PENENUN KODE DI ATAS KERTAS — ADEGAN 1..5 (scenes-1.js)
 * Style: Kolase-Dokumenter (Meja Kraft, Kertas Sobek, Foto Siluet Halftone,
 *        Blueprint Roda Gigi & Kartu Tenun 1843, Kliping Jurnal, Stabilo & Spidol)
 * 0% Name Drop: Tanpa nama Ada, Lovelace, Byron, Babbage, Analytical Engine, A.A.L.
 * ============================================================================ */

// ADEGAN 1 (The Relatable Hook):
// "Tiap kali lu buka aplikasi atau dengerin musik di HP, pernah kebayang nggak kalau baris kode pertama di dunia itu ditulis seratus tahun sebelum komputer listrik ditemukan?"
S(1, {
  fadeIn: 0.2, fadeOut: 0.25,
  setup(r) {
    this.st = docStage(r);
    const { desk, notes, ui, halftoneUrl } = this.st;

    // 1. FOTO ARSIP ATAS: Layar HP Modern yang Terkelupas Menjadi Kertas Arsip 1843
    this.phonePhoto = makeHalftonePhoto(desk, 370, 585, 580, 490, 'LAYAR APLIKASI MODERN -> KERTAS 1843', halftoneUrl, {
      rot: -3.0, seed: 101, darkPhoto: true
    });
    const pa = this.phonePhoto.artG;

    // Bodi Smartphone Modern di Kiri
    const phG = h('g', { transform: 'translate(-110, -15)' }, pa);
    h('rect', { x: -85, y: -155, width: 170, height: 310, rx: 24, fill: '#0f172a', stroke: '#e2e8f0', 'stroke-width': 5 }, phG);
    h('rect', { x: -72, y: -130, width: 144, height: 255, rx: 10, fill: '#1e293b' }, phG);
    // Gelombang musik & ikon aplikasi di layar HP
    this.waveBars = [];
    for (let i = 0; i < 7; i++) {
      const bx = -54 + i * 18;
      const bar = h('rect', { x: bx, y: -35, width: 11, height: 50, rx: 4, fill: i % 2 === 0 ? PAL.stabilo : PAL.blueprintLine }, phG);
      this.waveBars.push(bar);
    }
    h('text', { x: 0, y: 78, 'text-anchor': 'middle', fill: '#ffffff', 'font-family': MONO, 'font-size': 17 * U, 'font-weight': '800', text: 'APP & MUSIC CODE' }, phG);

    // Panah Transisi Melintasi 100 Tahun menuju Gulungan Kertas Algoritma 1843 di Kanan
    h('path', { d: 'M -10 -15 L 48 -15', fill: 'none', stroke: PAL.stabilo, 'stroke-width': 6, 'stroke-linecap': 'round' }, pa);
    h('polygon', { points: '45,-28 68,-15 45,-2', fill: PAL.stabilo }, pa);
    h('text', { x: 25, y: -36, 'text-anchor': 'middle', fill: PAL.stabilo, 'font-family': FONT, 'font-size': 20 * U, 'font-weight': '900', text: '-100 THN' }, pa);

    const scrollG = h('g', { transform: 'translate(135, -15)' }, pa);
    h('rect', { x: -78, y: -135, width: 156, height: 270, rx: 4, fill: PAL.ivory, stroke: PAL.ink, 'stroke-width': 3.5 }, scrollG);
    for (let ry = -100; ry <= 80; ry += 28) {
      h('line', { x1: -55, y1: ry, x2: 55, y2: ry, stroke: PAL.ink, 'stroke-width': 2.5, 'stroke-dasharray': '18 8 10 6' }, scrollG);
    }
    h('text', { x: 0, y: 114, 'text-anchor': 'middle', fill: PAL.red, 'font-family': SERIF, 'font-size': 22 * U, 'font-weight': '900', text: 'TAHUN 1843' }, scrollG);

    // 2. BLUEPRINT BAWAH: Roda Gigi Mekanis & Tabel Algoritma Pertama Sebelum Listrik
    this.bpCode = makeBlueprintSheet(desk, 625, 1140, 680, 480, 'MECHANICAL ALGORITHM TABLE • PRE-ELECTRIC ERA (1843)', {
      rot: 2.2, seed: 102
    });
    const ba = this.bpCode.artG;

    this.gear1 = drawMechanicalGear(ba, -175, -10, 88, 12, PAL.blueprintLine);
    this.gear2 = drawMechanicalGear(ba, -52, 52, 58, 8, PAL.stabilo);

    // Tabel Langkah Algoritma di Sisi Kanan Blueprint
    const tblG = h('g', { transform: 'translate(135, -10)' }, ba);
    h('rect', { x: -155, y: -115, width: 310, height: 225, rx: 4, fill: 'rgba(9,25,47,0.88)', stroke: PAL.blueprintLine, 'stroke-width': 3 }, tblG);
    h('line', { x1: -155, y1: -68, x2: 155, y2: -68, stroke: PAL.blueprintLine, 'stroke-width': 2 }, tblG);
    h('text', { x: 0, y: -84, 'text-anchor': 'middle', fill: PAL.stabilo, 'font-family': MONO, 'font-size': 19 * U, 'font-weight': '800', text: 'TABEL INSTRUKSI MESIN' }, tblG);
    const ops = ['V1 × V2 -> V4', 'V4 - V3 -> V5', 'LOOP: STEP 1..7', 'OUTPUT: DERET ANGKA'];
    ops.forEach((op, idx) => {
      h('text', {
        x: -135, y: -32 + idx * 36,
        fill: idx === 2 ? PAL.stabilo : '#ffffff', 'font-family': MONO, 'font-size': 20 * U, 'font-weight': '700', text: op
      }, tblG);
    });

    // Catatan Kertas Sobek Stabilo
    this.note = makeTornSheet(notes, 275, 1225, 410, 155, { bg: PAL.ivory, rot: -4.2, seed: 103 });
    this.hi = h('rect', { x: -180, y: -32, width: 0, height: 60, rx: 5, fill: PAL.stabilo }, this.note.inner);
    h('text', {
      x: 0, y: 10, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': FONT, 'font-size': 30 * U, 'font-weight': '900', text: '100 THN SEBELUM LISTRIK'
    }, this.note.inner);

    this.ringCode = makeRedMarkerCircle(notes, 755, 1135, 165, 105, -3);
    this.title = makeCutoutTitle(ui, ['KODE', 'PERTAMA', 'DI', 'ATAS', 'KERTAS'], { y: 235, seed: 104 });
  },
  update(t, r, p) {
    applyTransitionFX(r, t, this.dur, 'zoom-pull', 'whip-left');
    const zFocus = ease.inOut(prog(t, 1.4, this.dur));
    this.st.setCam(t, {
      scale: lerp(1.0, 1.11, p),
      x: lerp(35, -55, zFocus),
      y: lerp(55, -80, zFocus)
    });

    this.title.show(t, 0.05);
    this.phonePhoto.dropIn(t, 0.12);

    const tq = Q(t);
    this.waveBars.forEach((bar, i) => {
      const bh = 22 + Math.abs(Math.sin(tq * 10 + i * 0.9)) * 68;
      bar.setAttribute('y', (-bh / 2 - 10).toFixed(1));
      bar.setAttribute('height', bh.toFixed(1));
    });

    this.bpCode.dropIn(t, 0.95);
    this.gear1.setAttribute('transform', `translate(-175,-10) rotate(${(tq * 36).toFixed(1)})`);
    this.gear2.setAttribute('transform', `translate(-52,52) rotate(${(-tq * 54).toFixed(1)})`);

    this.note.dropIn(t, 1.4);
    const hp = ease.out(prog(t, 1.7, 2.3));
    this.hi.setAttribute('width', (360 * hp).toFixed(1));
    this.ringCode.draw(t, 2.0, 0.45);
  }
});

// ADEGAN 2 (The Conflict / Part 1 — Pionir Komputasi vs Perempuan Dilarang Masuk Perpustakaan Ilmiah):
// "Hari ini, dunia memujanya sebagai pionir pemrograman modern. Tapi di zamannya, perempuan bahkan dilarang masuk perpustakaan ilmiah."
S(2, {
  fadeIn: 0.2, fadeOut: 0.25,
  setup(r) {
    this.st = docStage(r);
    const { desk, notes, ui, halftoneUrl } = this.st;

    // KIRI-ATAS: Foto Siluet Halftone Sang Pionir di Depan Diagram Mesin Roda Gigi
    this.pioneerPhoto = makeHalftonePhoto(desk, 325, 625, 480, 520, 'ERA MODERN: PIONIR PEMROGRAMAN', halftoneUrl, {
      rot: -3.5, seed: 201
    });
    drawMechanicalGear(this.pioneerPhoto.artG, 0, -55, 130, 14, 'rgba(23,22,25,0.22)');
    drawVictorianCountessSilhouette(this.pioneerPhoto.artG, 0, 25, 0.95, { fill: PAL.ink, rim: PAL.gold });

    // KANAN-BAWAH: Dokumen Larangan Perpustakaan Ilmiah Abad ke-19
    this.banSheet = makeTornSheet(desk, 710, 1085, 560, 500, {
      bg: PAL.news, tearSides: 'all', rot: 2.8, seed: 202
    });
    const bs = this.banSheet.inner;
    h('rect', { x: -240, y: -210, width: 480, height: 420, fill: 'none', stroke: PAL.ink, 'stroke-width': 3 }, bs);
    h('text', {
      x: 0, y: -158, 'text-anchor': 'middle',
      fill: PAL.inkMuted, 'font-family': SERIF, 'font-size': 23 * U, 'font-weight': '800',
      text: 'PERPUSTAKAAN ILMIAH • ABAD KE-19'
    }, bs);

    // Ilustrasi Gerbang Perpustakaan Ilmiah dengan Rantai Gembok
    const gateG = h('g', { transform: 'translate(0, -10)' }, bs);
    for (const px of [-135, -45, 45, 135]) {
      h('rect', { x: px - 14, y: -105, width: 28, height: 190, fill: PAL.ink }, gateG);
      h('rect', { x: px - 22, y: -115, width: 44, height: 16, fill: PAL.ink }, gateG);
    }
    h('polygon', { points: '-175,-115 0,-155 175,-115', fill: PAL.ink }, gateG);
    h('line', { x1: -165, y1: -15, x2: 165, y2: 25, stroke: PAL.red, 'stroke-width': 12 }, gateG);
    h('line', { x1: -165, y1: 25, x2: 165, y2: -15, stroke: PAL.red, 'stroke-width': 12 }, gateG);

    this.hiBan = h('rect', { x: -215, y: 112, width: 0, height: 56, rx: 5, fill: PAL.stabilo }, bs);
    h('text', {
      x: 0, y: 150, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': FONT, 'font-size': 28 * U, 'font-weight': '900',
      text: 'PEREMPUAN DILARANG MASUK'
    }, bs);

    this.stampNo = makeRubberStamp(notes, 710, 1040, 'AKSES DITOLAK', {
      color: PAL.red, rot: -14, size: 44, seed: 203
    });

    this.title = makeCutoutTitle(ui, ['DIPUJA', 'KINI', 'vs', 'DILARANG', 'DULU'], { y: 235, seed: 204 });
  },
  update(t, r, p) {
    applyTransitionFX(r, t, this.dur, 'whip-left', 'whip-right');
    const shift = ease.inOut(prog(t, 1.5, 4.2));
    this.st.setCam(t, {
      scale: lerp(1.0, 1.09, p),
      x: lerp(55, -65, shift),
      y: lerp(45, -60, shift),
      shakeAmp: 11, shakeT0: 2.6
    });

    this.title.show(t, 0.05);
    this.pioneerPhoto.dropIn(t, 0.12);
    this.banSheet.dropIn(t, 1.25);

    const hp = ease.out(prog(t, 1.8, 2.4));
    this.hiBan.setAttribute('width', (430 * hp).toFixed(1));
    this.stampNo.slam(t, 2.6);
  }
});

// ADEGAN 3 (The Conflict / Part 2 — Terbit Tanpa Nama Asli & Diremehkan Kritikus sebagai Juru Catat Mentor):
// "Dia terpaksa menerbitkan karyanya tanpa nama asli. Bahkan di mata sebagian kritikus sejarah yang skeptis, dia sempat diremehkan sebagai juru tulis yang cuma mendompleng mesin ciptaan mentornya."
S(3, {
  fadeIn: 0.2, fadeOut: 0.25,
  setup(r) {
    this.st = docStage(r);
    const { desk, notes, ui } = this.st;

    // 1. Dokumen Jurnal Tahun 1843 dengan Blok Sensor Nama Penulis (Atas)
    this.journalDoc = makeTornSheet(desk, 535, 555, 840, 390, {
      bg: PAL.ivory, tearSides: 'bottom', rot: -1.8, seed: 301
    });
    const jd = this.journalDoc.inner;
    h('text', {
      x: 0, y: -135, 'text-anchor': 'middle',
      fill: PAL.inkMuted, 'font-family': SERIF, 'font-size': 24 * U, 'font-weight': '700',
      text: 'MEMOAR ILMIAH • PUBLIKASI TAHUN 1843'
    }, jd);
    h('text', {
      x: 0, y: -75, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': SERIF, 'font-size': 36 * U, 'font-weight': '900',
      text: 'CATATAN ALGORITMA MESIN ANALITIS'
    }, jd);

    // Baris "DITULIS OLEH: [SENSOR HITAM - TANPA NAMA ASLI]"
    h('text', {
      x: -290, y: 15,
      fill: PAL.ink, 'font-family': MONO, 'font-size': 26 * U, 'font-weight': '800',
      text: 'PENULIS:'
    }, jd);
    h('rect', { x: -135, y: -22, width: 420, height: 52, rx: 4, fill: PAL.stabilo }, jd);
    h('text', {
      x: 75, y: 14, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': MONO, 'font-size': 26 * U, 'font-weight': '900',
      text: '3 HURUF INISIAL RAHASIA'
    }, jd);
    this.redactBar = h('rect', { x: -140, y: -24, width: 0, height: 56, rx: 4, fill: PAL.ink }, jd);
    h('text', {
      x: 0, y: 115, 'text-anchor': 'middle',
      fill: PAL.red, 'font-family': FONT, 'font-size': 30 * U, 'font-weight': '900',
      text: 'TERBIT TANPA NAMA ASLI!'
    }, jd);

    // 2. Kliping Kritik Skeptis (Bawah)
    this.clipCritic = makeNewspaperClip(
      desk, 545, 1115, 860, 490,
      '"CUMA JURU TULIS YANG MENDOMPLENG',
      'MESIN CIPTAAN SANG MENTOR?"',
      {
        subhead: 'PERSPEKTIF KRITIKUS SKEPTIS',
        dateStr: 'DEBAT SEJARAH KOMPUTASI',
        rot: 2.1, seed: 302, highlight: true
      }
    );

    this.circDoubt = makeRedMarkerCircle(notes, 540, 1055, 340, 78, -2);
    this.stampMyth = makeRubberStamp(notes, 725, 1265, 'DIREMEHKAN!', {
      color: PAL.red, rot: -10, size: 42, seed: 303
    });

    this.title = makeCutoutTitle(ui, ['TANPA', 'NAMA', '&', 'DIREMEHKAN'], { y: 235, seed: 304 });
  },
  update(t, r, p) {
    applyTransitionFX(r, t, this.dur, 'whip-right', 'whip-left');
    const panY = ease.inOut(prog(t, 1.4, 4.2));
    this.st.setCam(t, {
      scale: lerp(1.0, 1.09, p),
      y: lerp(45, -55, panY),
      shakeAmp: 9, shakeT0: 3.1
    });

    this.title.show(t, 0.05);
    this.journalDoc.dropIn(t, 0.12);

    // Garis sensor hitam menutup kolom nama penulis
    const rp = ease.out(prog(t, 0.65, 1.35));
    this.redactBar.setAttribute('width', (220 * rp).toFixed(1));

    this.clipCritic.animate(t, 1.45, 2.0);
    this.circDoubt.draw(t, 2.4, 0.5);
    this.stampMyth.slam(t, 3.1);
  }
});

// ADEGAN 4 (The Underdog Backstory / Part 1 — Ayah Penyair Pergi Saat 1 Bulan & Ibu Melarang Puisi Demi Matematika):
// "Padahal, hidup wanita ini adalah eksperimen yang brutal sejak bayi. Ayahnya, seorang penyair paling flamboyan sekaligus penuh skandal di Eropa, pergi meninggalkannya saat umurnya baru sebulan. Karena takut darah 'gila' ayahnya menurun, ibunya mengurung dia dalam disiplin matematika ekstrem dan melarangnya menyentuh puisi."
S(4, {
  fadeIn: 0.2, fadeOut: 0.25,
  setup(r) {
    this.st = docStage(r);
    const { desk, notes, ui, halftoneUrl } = this.st;

    // 1. Foto Arsip Halftone Kiri-Atas: Ayah Penyair Pergi Meninggalkan Bayi Usia 1 Bulan (1816)
    this.poetPhoto = makeHalftonePhoto(desk, 335, 595, 510, 480, '1816: DITINGGAL AYAH PENYAIR SAAT 1 BULAN', halftoneUrl, {
      rot: -3.2, seed: 401
    });
    const pa = this.poetPhoto.artG;
    // Siluet Ayah Penyair Berjubah Membalikkan Badan + Pena Bulu Patah
    h('path', { d: 'M -155 150 L -130 -25 C -115 -65, -75 -70, -55 -25 L -25 150 Z', fill: PAL.ink }, pa);
    h('circle', { cx: -95, cy: -90, r: 34, fill: PAL.ink }, pa);
    h('path', { d: 'M -125 -35 C -185 15, -210 95, -195 145 L -135 145 Z', fill: PAL.ink }, pa);
    // Ayunan bayi di kanan
    h('path', { d: 'M 45 65 L 165 65 L 145 135 L 65 135 Z', fill: PAL.ink }, pa);
    h('path', { d: 'M 45 65 Q 75 5 105 65', fill: PAL.ink }, pa);
    h('text', { x: 105, y: 35, 'text-anchor': 'middle', fill: PAL.red, 'font-family': FONT, 'font-size': 22 * U, 'font-weight': '900', text: 'USIA 1 BULAN' }, pa);

    // 2. Lembar Kurikulum Ibu Kanan-Bawah: Buku Puisi Dicoret Silang vs Buku Geometri & Aljabar
    this.mathDoc = makeTornSheet(desk, 665, 1115, 640, 520, {
      bg: PAL.ivory, tearSides: 'bottom', rot: 2.4, seed: 402, lined: true
    });
    const md = this.mathDoc.inner;
    h('text', {
      x: 0, y: -195, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': MONO, 'font-size': 23 * U, 'font-weight': '900',
      text: 'KURIKULUM KETAT SANG IBU: ANTI-PUISI'
    }, md);

    // Kiri: Buku Puisi Romantis yang Dicoret Silang Merah
    const bkPoet = h('g', { transform: 'translate(-145, -35)' }, md);
    h('rect', { x: -95, y: -95, width: 190, height: 190, rx: 8, fill: '#d8c3a5', stroke: PAL.ink, 'stroke-width': 3.5 }, bkPoet);
    h('text', { x: 0, y: -10, 'text-anchor': 'middle', fill: PAL.ink, 'font-family': SERIF, 'font-size': 28 * U, 'font-weight': '900', text: 'PUISI &' }, bkPoet);
    h('text', { x: 0, y: 26, 'text-anchor': 'middle', fill: PAL.ink, 'font-family': SERIF, 'font-size': 28 * U, 'font-weight': '900', text: 'SASTRA' }, bkPoet);
    this.cross1 = h('line', { x1: -105, y1: -105, x2: -105, y2: -105, stroke: PAL.red, 'stroke-width': 12, 'stroke-linecap': 'round' }, bkPoet);
    this.cross2 = h('line', { x1: 105, y1: -105, x2: 105, y2: -105, stroke: PAL.red, 'stroke-width': 12, 'stroke-linecap': 'round' }, bkPoet);

    // Kanan: Tumpukan Buku Geometri, Aljabar & Logika
    const bkMath = h('g', { transform: 'translate(145, -35)' }, md);
    h('rect', { x: -105, y: -95, width: 210, height: 190, rx: 8, fill: PAL.blueprint, stroke: PAL.ink, 'stroke-width': 3.5 }, bkMath);
    h('polygon', { points: '0,-65 -58,32 58,32', fill: 'none', stroke: PAL.stabilo, 'stroke-width': 4 }, bkMath);
    h('circle', { cx: 0, cy: 0, r: 32, fill: 'none', stroke: PAL.blueprintLine, 'stroke-width': 3 }, bkMath);
    h('text', { x: 0, y: 72, 'text-anchor': 'middle', fill: PAL.white, 'font-family': MONO, 'font-size': 22 * U, 'font-weight': '900', text: 'LOGIKA & ALJABAR' }, bkMath);

    this.hiMath = h('rect', { x: -265, y: 125, width: 0, height: 58, rx: 6, fill: PAL.stabilo }, md);
    h('text', {
      x: 0, y: 164, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': FONT, 'font-size': 28 * U, 'font-weight': '900',
      text: 'DIKURUNG DISIPLIN MATEMATIKA EKSTREM'
    }, md);

    this.title = makeCutoutTitle(ui, ['DILARANG', 'PUISI', 'SEJAK', 'KECIL'], { y: 235, seed: 403 });
  },
  update(t, r, p) {
    applyTransitionFX(r, t, this.dur, 'whip-left', 'whip-right');
    const shift = ease.inOut(prog(t, 2.0, 6.0));
    this.st.setCam(t, {
      scale: lerp(1.0, 1.10, p),
      x: lerp(55, -55, shift),
      y: lerp(45, -55, shift)
    });

    this.title.show(t, 0.05);
    this.poetPhoto.dropIn(t, 0.12);
    this.mathDoc.dropIn(t, 2.1);

    const cp1 = ease.out(prog(t, 2.8, 3.2));
    this.cross1.setAttribute('x2', lerp(-105, 105, cp1).toFixed(1));
    this.cross1.setAttribute('y2', lerp(-105, 105, cp1).toFixed(1));

    const cp2 = ease.out(prog(t, 3.2, 3.6));
    this.cross2.setAttribute('x2', lerp(105, -105, cp2).toFixed(1));
    this.cross2.setAttribute('y2', lerp(-105, 105, cp2).toFixed(1));

    const hp = ease.out(prog(t, 3.8, 4.6));
    this.hiMath.setAttribute('width', (530 * hp).toFixed(1));
  }
});

// ADEGAN 5 (The Underdog Backstory / Part 2 — Usia 13 Tahun Lumpuh 3 Tahun Akibat Campak Parah 1829):
// "Di umur tiga belas tahun, serangan campak parah membuat tubuhnya lumpuh dan terbaring hampir tiga tahun. Tapi saat kakinya nggak bisa melangkah, kepalanya justru berlari melampaui abadnya."
S(5, {
  fadeIn: 0.2, fadeOut: 0.25,
  setup(r) {
    this.st = docStage(r);
    const { desk, notes, ui, halftoneUrl } = this.st;

    // 1. Dokumen Medis Tahun 1829 & Sobekan Kalender 3 Tahun (Kiri-Atas)
    this.medSheet = makeTornSheet(desk, 330, 560, 470, 410, {
      bg: '#f9f4e8', tearSides: 'bottom', rot: -3.4, seed: 501, lined: true
    });
    const ms = this.medSheet.inner;
    h('rect', { x: -195, y: -165, width: 390, height: 54, rx: 4, fill: PAL.red }, ms);
    h('text', {
      x: 0, y: -128, 'text-anchor': 'middle',
      fill: PAL.white, 'font-family': MONO, 'font-size': 24 * U, 'font-weight': '900',
      text: 'REKAM MEDIS • JUNI 1829'
    }, ms);
    h('text', {
      x: 0, y: -48, 'text-anchor': 'middle',
      fill: PAL.ink, 'font-family': FONT, 'font-size': 33 * U, 'font-weight': '900',
      text: 'USIA 13 TAHUN: CAMPAK PARAH'
    }, ms);
    this.hiPar = h('rect', { x: -185, y: 5, width: 0, height: 58, rx: 5, fill: PAL.stabilo }, ms);
    h('text', {
      x: 0, y: 44, 'text-anchor': 'middle',
      fill: PAL.red, 'font-family': FONT, 'font-size': 32 * U, 'font-weight': '900',
      text: 'LUMPUH HAMPIR 3 TAHUN'
    }, ms);
    h('text', {
      x: 0, y: 122, 'text-anchor': 'middle',
      fill: PAL.inkMuted, 'font-family': MONO, 'font-size': 23 * U, 'font-weight': '800',
      text: '1829 ──► 1830 ──► 1831 ──► 1832'
    }, ms);

    // 2. Foto Siluet Halftone Kanan-Bawah: Terbaring di Ranjang dengan Kruk Kayu, Namun Pikirannya Melayang Membentuk Roda Gigi & Rumus
    this.bedPhoto = makeHalftonePhoto(desk, 625, 1105, 680, 540, 'TUBUH TERBARING • PIKIRAN MELAMPAUI ABADNYA', halftoneUrl, {
      rot: 2.0, seed: 502, darkPhoto: true
    });
    const ba = this.bedPhoto.artG;

    // Siluet Tempat Tidur & Kruk Kayu Bersandar
    h('rect', { x: -275, y: 95, width: 420, height: 22, fill: '#94a3b8' }, ba);
    h('rect', { x: -275, y: 15, width: 22, height: 150, fill: '#cbd5e1' }, ba);
    h('ellipse', { cx: -215, cy: 62, rx: 34, ry: 26, fill: '#f8fafc' }, ba);
    h('path', { d: 'M -185 88 Q -55 45 95 92 L -185 95 Z', fill: '#64748b' }, ba);
    // Kruk kayu di sisi kanan ranjang
    h('line', { x1: 215, y1: -75, x2: 175, y2: 155, stroke: PAL.gold, 'stroke-width': 8, 'stroke-linecap': 'round' }, ba);
    h('path', { d: 'M 190 -80 Q 215 -65 240 -80', fill: 'none', stroke: PAL.gold, 'stroke-width': 9, 'stroke-linecap': 'round' }, ba);

    // Konstelasi Roda Gigi & Geometri Emas yang Melayang dari Kepalanya
    this.mindG = h('g', { transform: 'translate(-25, -75)' }, ba);
    this.mindGear = drawMechanicalGear(this.mindG, 0, 0, 74, 10, PAL.stabilo);
    h('circle', { cx: 0, cy: 0, r: 118, fill: 'none', stroke: PAL.blueprintLine, 'stroke-width': 2.5, 'stroke-dasharray': '10 8' }, this.mindG);
    h('text', { x: 0, y: -132, 'text-anchor': 'middle', fill: PAL.stabilo, 'font-family': MONO, 'font-size': 21 * U, 'font-weight': '900', text: 'VISI KOMPUTASI MASA DEPAN' }, this.mindG);

    this.stampBed = makeRubberStamp(notes, 345, 1195, 'TAK TERBENDUNG', {
      color: PAL.red, rot: -12, size: 38, seed: 503
    });

    this.title = makeCutoutTitle(ui, ['1829:', 'LUMPUH', '3', 'TAHUN'], { y: 235, seed: 504 });
  },
  update(t, r, p) {
    applyTransitionFX(r, t, this.dur, 'whip-right', 'whip-left');
    const pan = ease.inOut(prog(t, 1.4, 4.5));
    this.st.setCam(t, {
      scale: lerp(1.0, 1.10, p),
      x: lerp(45, -45, pan),
      y: lerp(40, -55, pan)
    });

    this.title.show(t, 0.05);
    this.medSheet.dropIn(t, 0.12);
    const hp = ease.out(prog(t, 0.7, 1.35));
    this.hiPar.setAttribute('width', (370 * hp).toFixed(1));

    this.bedPhoto.dropIn(t, 1.45);
    const tq = Q(t);
    this.mindGear.setAttribute('transform', `translate(0,0) rotate(${(tq * 40).toFixed(1)})`);
    this.stampBed.slam(t, 2.8);
  }
});

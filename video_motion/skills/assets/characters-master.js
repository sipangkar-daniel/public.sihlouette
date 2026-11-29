/* ============================================================================
 * MASTER CHARACTER VISUAL ENGINE V2.5 — "DALANG DI BALIK CERMIN" (EP 01–30)
 * Style: Arcane / Spider-Verse Modern Noir + Magnific Human Asset Diversity
 *        (10 Face Shapes, 8 Eye Styles, 8 Nose Shapes, 7 Lip Styles,
 *         10 Facial Hair Types, 18 Hairstyles, 5 Body Builds, Signature Props)
 * ============================================================================ */

const RIM_PALETTE = {
  cyan:    { main: '#00f0ff', glow: 'rgba(0,240,255,0.45)', sub: '#38bdf8' },
  red:     { main: '#ff1e56', glow: 'rgba(255,30,86,0.45)',  sub: '#fb7185' },
  magenta: { main: '#d946ef', glow: 'rgba(217,70,239,0.45)', sub: '#f472b6' },
  amber:   { main: '#f59e0b', glow: 'rgba(245,158,11,0.45)', sub: '#fbbf24' },
  cold:    { main: '#60a5fa', glow: 'rgba(96,165,250,0.40)', sub: '#93c5fd' },
  green:   { main: '#10b981', glow: 'rgba(16,185,129,0.40)', sub: '#34d399' }
};

const CHARACTER_DB = {
  /* ==================== 8 CORE RECURRING CHARACTERS ==================== */
  raka: {
    id: 'raka', name: 'Raka Mahendra', age: 35,
    role: 'Konsultan Observasi Perilaku & Bahasa Tubuh',
    episodes: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
    gender: 'M', build: 'lean_tall',
    headShape: 'chiseled', eyeStyle: 'sharp_narrow', noseStyle: 'straight_sharp', mouthStyle: 'male_firm',
    facialHair: 'light_stubble', hair: 'raka_wolfcut',
    skin: '#d6a582', skinShadow: '#7e4d32', skinHi: '#f0c8ab',
    hairCol: '#14161d', hairHi: '#363d52', eyeCol: '#0f172a',
    defaultVariant: 'trench', defaultProp: 'pen', defaultRim: 'cyan',
    variants: {
      trench: { outfit: 'trench_high', coat: '#2b2d34', coatShadow: '#15171c', coatHi: '#484c59', shirt: '#171920', collar: '#1f222b', note: 'Rahang tirus tegas, stubble tipis, rambut wolf-cut agak berantakan, trench coat abu-abu arang' },
      rolled: { outfit: 'shirt_rolled', coat: '#1c1f28', coatShadow: '#0f1117', coatHi: '#323746', shirt: '#1c1f28', collar: '#282c38', note: 'Kemeja gelap lengan digulung (Ep 03, 18, 23, 28)' },
      formal: { outfit: 'suit_open', coat: '#191b22', coatShadow: '#0c0d12', coatHi: '#2f3340', shirt: '#e2e8f0', collar: '#cbd5e1', note: 'Setelan jas formal gelap tanpa dasi (Ep 29)' }
    }
  },
  sari: {
    id: 'sari', name: 'Kompol Sari Wijaya', age: 39,
    role: 'Kepala Unit Investigasi Khusus',
    episodes: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
    gender: 'F', build: 'female_tailored',
    headShape: 'heart_f', eyeStyle: 'almond_lashes', noseStyle: 'straight_sharp', mouthStyle: 'female_full',
    facialHair: 'none', hair: 'sari_highbun', earrings: 'stud_silver', lipCol: '#9f3a4b',
    skin: '#e5b898', skinShadow: '#966142', skinHi: '#fae0cb',
    hairCol: '#121318', hairHi: '#2e3240', eyeCol: '#1e1b18',
    defaultVariant: 'blazer', defaultProp: 'folder', defaultRim: 'cyan',
    variants: {
      blazer:     { outfit: 'blazer_f', coat: '#1b2845', coatShadow: '#0d1526', coatHi: '#2e4270', shirt: '#f0f2f7', collar: '#ffffff', badge: true, note: 'Wajah heart-shape tegas, mata almond berbulu mata tajam, sanggul tinggi rapi, blazer biru tua' },
      tactical:   { outfit: 'tactical_jkt', coat: '#1c222d', coatShadow: '#0e1117', coatHi: '#323c4f', shirt: '#1f2937', collar: '#293345', badge: true, note: 'Jaket taktis lapangan gelap (Ep 21–25, 28)' },
      vest:       { outfit: 'bomb_vest', coat: '#1b2845', coatShadow: '#0d1526', coatHi: '#2e4270', shirt: '#e2e8f0', collar: '#cbd5e1', bombVest: true, note: 'Rompi sensor detak jantung berbahan peledak (Ep 27)' },
      ceremonial: { outfit: 'police_dress', coat: '#252b38', coatShadow: '#131720', coatHi: '#3d4659', shirt: '#f8fafc', collar: '#eab308', goldPins: true, note: 'Seragam dinas upacara lengkap kepolisian (Ep 29)' }
    }
  },
  bara: {
    id: 'bara', name: 'Bara Pratama', age: 27,
    role: 'Analis Forensik Digital, Audio & Kimia',
    episodes: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
    gender: 'M', build: 'medium_male',
    headShape: 'youth_oval', eyeStyle: 'round_alert', noseStyle: 'short_youth', mouthStyle: 'male_firm',
    facialHair: 'none', hair: 'bara_curly_fade',
    skin: '#dfAF8c', skinShadow: '#8c5c3a', skinHi: '#f7d4b6',
    hairCol: '#1f1916', hairHi: '#4a3b32', eyeCol: '#0f172a',
    glasses: 'thin_cyan', neckHeadphones: true,
    defaultVariant: 'hoodie', defaultProp: 'tablet', defaultRim: 'cyan',
    variants: {
      hoodie: { outfit: 'utility_hoodie', coat: '#4a5942', coatShadow: '#283123', coatHi: '#65785b', shirt: '#1f232b', collar: '#14171d', note: 'Wajah oval muda clean-shaven, rambut keriting fade modern, kacamata cyan & jaket utility zaitun' }
    }
  },
  ardi: {
    id: 'ardi', name: 'Iptu Ardi', age: 32,
    role: 'Penyidik Senior Lapangan',
    episodes: [15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
    gender: 'M', build: 'athletic_broad',
    headShape: 'broad_square', eyeStyle: 'hooded_stern', noseStyle: 'broad_strong', mouthStyle: 'male_firm',
    facialHair: 'short_boxed_beard', hair: 'ardi_buzz_fade', browScar: true,
    skin: '#bd8762', skinShadow: '#6e3f20', skinHi: '#d9a481',
    hairCol: '#14161b', hairHi: '#2d313d', eyeCol: '#1e293b',
    defaultVariant: 'tactical', defaultProp: 'gun', defaultRim: 'amber',
    variants: {
      tactical:   { outfit: 'tactical_jkt', coat: '#232730', coatShadow: '#12141a', coatHi: '#3b4252', shirt: '#4b5563', collar: '#2e3440', badge: true, note: 'Rahang persegi kekar, kulit sawo matang, brewok pendek rapi, rambut buzz-cut militer & luka tipis di alis' },
      injured:    { outfit: 'tactical_jkt', coat: '#232730', coatShadow: '#12141a', coatHi: '#3b4252', shirt: '#4b5563', collar: '#2e3440', bruise: true, tornShoulder: true, note: 'Bahu robek & memar pelipis pasca-penyergapan (Ep 15)' },
      ceremonial: { outfit: 'police_dress', coat: '#252b38', coatShadow: '#131720', coatHi: '#3d4659', shirt: '#f8fafc', collar: '#eab308', goldPins: true, note: 'Seragam upacara kepolisian (Ep 29)' }
    }
  },
  nadia: {
    id: 'nadia', name: 'Nadia Kusuma', age: 31,
    role: 'Jurnalis Investigasi Independen',
    episodes: [2,3,4,5,10,23,28,29],
    gender: 'F', build: 'female_tailored',
    headShape: 'oval_f', eyeStyle: 'almond_lashes', noseStyle: 'button_f', mouthStyle: 'female_full',
    facialHair: 'none', hair: 'nadia_bob_bangs', earrings: 'hoop_gold', lipCol: '#b4464b', beautyMole: true,
    skin: '#e8bc9a', skinShadow: '#966240', skinHi: '#ffdfd4',
    hairCol: '#291a16', hairHi: '#59382e', eyeCol: '#271c19',
    slingStrap: true,
    defaultVariant: 'leather', defaultProp: 'recorder', defaultRim: 'magenta',
    variants: {
      leather: { outfit: 'leather_jkt', coat: '#4e3325', coatShadow: '#291911', coatHi: '#704b38', shirt: '#18181b', collar: '#3d271c', note: 'Rambut wavy bob berponi samping cokelat mahoni, anting hoop emas, tahi lalat manis & jaket kulit' }
    }
  },
  damar: {
    id: 'damar', name: 'Dr. Damar Aditya / Sang Maestro', age: 45,
    role: 'Psikiater Forensik & Arsitek TheMirrorArchitect',
    episodes: [2,5,10,12,13,14,17,18,19,20,21,22,23,24,25,26,30],
    gender: 'M', build: 'lean_tall',
    headShape: 'gaunt_tall', eyeStyle: 'sharp_narrow', noseStyle: 'aquiline', mouthStyle: 'thin_smirk',
    facialHair: 'chin_goatee', hair: 'damar_slick_silver',
    skin: '#d1a386', skinShadow: '#784b30', skinHi: '#ebd0bd',
    hairCol: '#1e2129', hairHi: '#94a3b8', eyeCol: '#0f172a',
    glasses: 'opaque_glare',
    defaultVariant: 'suit', defaultProp: 'origami', defaultRim: 'red',
    variants: {
      suit:    { outfit: 'suit_tie', coat: '#464b56', coatShadow: '#23262d', coatHi: '#686f80', shirt: '#e2e8f0', tie: '#1e2229', note: 'Wajah panjang aristokrat dengan tulang pipi cekung tajam, hidung mancung aquiline, goatee tipis & rambut klimis beruban tipis' },
      shadow:  { outfit: 'suit_tie', coat: '#12141a', coatShadow: '#07080c', coatHi: '#262b38', shirt: '#1e222d', tie: '#090a0f', silhouetteMode: true, note: 'Siluet misterius Sang Dalang dengan kilau kacamata putih (Ep 05, 10, 14, 17–21)' },
      coat:    { outfit: 'trench_high', coat: '#181a20', coatShadow: '#0a0b0e', coatHi: '#2f3440', shirt: '#2d323e', tie: '#111318', note: 'Mantel panjang hitam di pelabuhan peti kemas (Ep 22)' },
      hostage: { outfit: 'suit_open', coat: '#464b56', coatShadow: '#23262d', coatHi: '#686f80', shirt: '#cbd5e1', shoulderBlood: true, note: 'Jas abu-abu kusut tanpa dasi & luka tembak bahu kanan (Ep 25)' },
      prison:  { outfit: 'prison_suit', coat: '#353941', coatShadow: '#1c1e24', coatHi: '#525866', shirt: '#262930', shoulderBandage: true, note: 'Seragam tahanan penjara maksimum & perban bahu kanan (Ep 26 & 30)' }
    }
  },
  gunawan: {
    id: 'gunawan', name: 'AKBP Gunawan', age: 52,
    role: 'Kepala Sub-Direktorat & Pelindung Finansial Sindikat',
    episodes: [20,28,29],
    gender: 'M', build: 'stocky_heavy',
    headShape: 'heavy_pear', eyeStyle: 'hooded_stern', noseStyle: 'broad_strong', mouthStyle: 'stern_frown',
    facialHair: 'thick_mustache', hair: 'gunawan_receding_gray', sternLines: true, foreheadWrinkles: true,
    skin: '#c28d68', skinShadow: '#734323', skinHi: '#dba986',
    hairCol: '#2d313b', hairHi: '#cbd5e1', eyeCol: '#1e293b',
    defaultVariant: 'uniform', defaultProp: 'medal', defaultRim: 'amber',
    variants: {
      uniform:  { outfit: 'police_dress', coat: '#2d333f', coatShadow: '#161a22', coatHi: '#475063', shirt: '#cbd5e1', collar: '#eab308', goldPins: true, note: 'Rahang bawah lebar berwibawa, kumis tebal beruban, garis dahi tegas & seragam perwira menengah' },
      arrested: { outfit: 'police_dress', coat: '#2d333f', coatShadow: '#161a22', coatHi: '#475063', shirt: '#cbd5e1', collar: '#64748b', goldPins: false, note: 'Seragam dinas tanpa atribut kehormatan & diborgol (Ep 29)' }
    }
  },
  reyhan: {
    id: 'reyhan', name: 'Reyhan', age: 29,
    role: 'Asisten Dosen Psikologi Kriminal (Proyek Cermin Kedua)',
    episodes: [26,27,28],
    gender: 'M', build: 'lean_tall',
    headShape: 'gaunt_tall', eyeStyle: 'sharp_narrow', noseStyle: 'angular_thin', mouthStyle: 'thin_smirk',
    facialHair: 'none', hair: 'reyhan_center_curtain',
    skin: '#e0b89c', skinShadow: '#8c6146', skinHi: '#f7dac6',
    hairCol: '#13151c', hairHi: '#343847', eyeCol: '#0f172a',
    glasses: 'thin_magenta',
    defaultVariant: 'parka', defaultProp: 'stunner', defaultRim: 'magenta',
    variants: {
      parka: { outfit: 'parka_high', coat: '#252a34', coatShadow: '#12151b', coatHi: '#3e4657', shirt: '#111318', collar: '#1c2029', note: 'Wajah pucat tirus obsesif, rambut belah tengah lurus (curtain hair), kacamata tipis & parka gelap' }
    }
  },

  /* ==================== 28 EPISODIC CHARACTERS (EP 01–25) ==================== */
  haryo: {
    id: 'haryo', name: 'Haryo', age: 34,
    role: 'Suami Dita (Pelapor Palsu — Ep 01 & 05)',
    episodes: [1,5], gender: 'M', build: 'medium_male',
    headShape: 'round_soft', eyeStyle: 'weary_droop', noseStyle: 'round_bulb', mouthStyle: 'tense_parted',
    facialHair: 'light_stubble', hair: 'haryo_sweaty_part', eyeBags: true,
    skin: '#d4a381', skinShadow: '#825134', skinHi: '#edc3a4',
    hairCol: '#211c19', hairHi: '#453b35',
    defaultVariant: 'wet_suit', defaultProp: 'none', defaultRim: 'red',
    variants: {
      wet_suit: { outfit: 'suit_open', coat: '#23262e', coatShadow: '#111318', coatHi: '#3e4352', shirt: '#cbd5e1', wetLeftShoulder: true, note: 'Pipi agak bulat berkeringat, kantung mata cemas, jas hitam basah tidak merata di bahu kiri' }
    }
  },
  dita: {
    id: 'dita', name: 'Dita', age: 29,
    role: 'Istri Haryo / Desainer Katalog (Ep 01–05)',
    episodes: [1,5], gender: 'F', build: 'female_tailored',
    headShape: 'heart_f', eyeStyle: 'soft_lashes', noseStyle: 'button_f', mouthStyle: 'female_soft',
    facialHair: 'none', hair: 'dita_long_straight', lipCol: '#b55663',
    skin: '#eac0a2', skinShadow: '#996848', skinHi: '#ffe4cf',
    hairCol: '#17151c', hairHi: '#383445',
    defaultVariant: 'sweater', defaultProp: 'none', defaultRim: 'cyan',
    variants: {
      sweater: { outfit: 'knit_sweater', coat: '#94a3b8', coatShadow: '#475569', coatHi: '#cbd5e1', shirt: '#64748b', note: 'Rambut panjang lurus tergerai melewati bahu, wajah tenang lembut & sweater rajut abu-abu pucat' }
    }
  },
  hendra_dr: {
    id: 'hendra_dr', name: 'Dr. Hendra Gunawan', age: 52,
    role: 'Psikolog Forensik Senior & Mentor Raka (Ep 03–04)',
    episodes: [3,4], gender: 'M', build: 'medium_male',
    headShape: 'elder_angular', eyeStyle: 'elder_deep', noseStyle: 'aquiline', mouthStyle: 'stern_frown',
    facialHair: 'full_beard_gray', hair: 'hendra_balding_crown',
    glasses: 'round_amber', sternLines: true, foreheadWrinkles: true,
    skin: '#cfa07e', skinShadow: '#7d4e30', skinHi: '#e8be9f',
    hairCol: '#475569', hairHi: '#e2e8f0',
    defaultVariant: 'blazer_knit', defaultProp: 'cup', defaultRim: 'amber',
    variants: {
      blazer_knit: { outfit: 'suit_open', coat: '#4a372c', coatShadow: '#261b15', coatHi: '#6e5343', shirt: '#382920', note: 'Profesor setengah baya dengan dahi berkerut, janggut penuh beruban putih, kacamata baca bulat & blazer cokelat' }
    }
  },
  kevin_mgr: {
    id: 'kevin_mgr', name: 'Kevin (Manajer Keuangan)', age: 38,
    role: 'Pasien Klinik & Korban Pemerasan (Ep 03–04)',
    episodes: [3,4], gender: 'M', build: 'stocky_heavy',
    headShape: 'round_soft', eyeStyle: 'weary_droop', noseStyle: 'round_bulb', mouthStyle: 'tense_parted',
    facialHair: 'scruffy_unshaven', hair: 'haryo_sweaty_part', eyeBags: true,
    skin: '#d4a381', skinShadow: '#825233', skinHi: '#ecc1a1',
    hairCol: '#20232b', hairHi: '#3f4454',
    defaultVariant: 'office', defaultProp: 'none', defaultRim: 'amber',
    variants: {
      office:   { outfit: 'suit_tie', coat: '#475569', coatShadow: '#1e293b', coatHi: '#64748b', shirt: '#f1f5f9', tie: '#334155', note: 'Wajah bulat lelah dengan brewok berantakan belum bercukur & kantung mata tebal' },
      hospital: { outfit: 'knit_sweater', coat: '#7dd3fc', coatShadow: '#0284c7', coatHi: '#bae6fd', shirt: '#e0f2fe', note: 'Pakaian pasien rumah sakit (Ep 04)' }
    }
  },
  gilang: {
    id: 'gilang', name: 'Gilang', age: 27,
    role: 'Teknisi Audio Radio Malam (Ep 06)',
    episodes: [6], gender: 'M', build: 'lean_tall',
    headShape: 'youth_oval', eyeStyle: 'round_alert', noseStyle: 'short_youth', mouthStyle: 'male_firm',
    facialHair: 'none', hair: 'gilang_beanie',
    skin: '#d6a887', skinShadow: '#855638', skinHi: '#f0c7a8',
    hairCol: '#171920', hairHi: '#343947', glasses: 'thin_cyan', oneEarHeadphone: true,
    defaultVariant: 'studio', defaultProp: 'none', defaultRim: 'red',
    variants: {
      studio: { outfit: 'knit_sweater', coat: '#1e2028', coatShadow: '#0d0e12', coatHi: '#353947', shirt: '#111318', note: 'Kupluk beanie studio, kacamata anti-radiasi & headphone miring satu telinga' }
    }
  },
  vera: {
    id: 'vera', name: 'Vera', age: 30,
    role: 'Produser Radio Malam (Ep 06)',
    episodes: [6], gender: 'F', build: 'female_tailored',
    headShape: 'oval_f', eyeStyle: 'almond_lashes', noseStyle: 'slender_f', mouthStyle: 'female_full',
    facialHair: 'none', hair: 'vera_pixie_wave', earrings: 'hoop_gold', lipCol: '#991b1b',
    skin: '#dfb18f', skinShadow: '#8c5a3b', skinHi: '#f7d2b5',
    hairCol: '#291814', hairHi: '#5c372e',
    defaultVariant: 'blouse', defaultProp: 'none', defaultRim: 'red',
    variants: {
      blouse: { outfit: 'blazer_f', coat: '#432822', coatShadow: '#241410', coatHi: '#663f36', shirt: '#2b1814', note: 'Potongan rambut pendek pixie-wave ambisius, lipstik merah marun & blus cokelat tua' }
    }
  },
  raka_host: {
    id: 'raka_host', name: 'Raka Pratama (Penyiar)', age: 36,
    role: 'Penyiar Radio Malam — Korban (Ep 06)',
    episodes: [6], gender: 'M', build: 'medium_male',
    headShape: 'chiseled', eyeStyle: 'hooded_stern', noseStyle: 'straight_sharp', mouthStyle: 'male_firm',
    facialHair: 'short_boxed_beard', hair: 'damar_slick_silver',
    skin: '#c49b82', skinShadow: '#6e4934', skinHi: '#deb8a0',
    hairCol: '#1b1d24', hairHi: '#383c4b',
    defaultVariant: 'denim', defaultProp: 'cup', defaultRim: 'red',
    variants: {
      denim: { outfit: 'tactical_jkt', coat: '#28354a', coatShadow: '#141c29', coatHi: '#415575', shirt: '#18181b', note: 'Penyiar karismatik berbrewok tipis rapi & jaket denim gelap di ruang siaran ON AIR' }
    }
  },
  yoga: {
    id: 'yoga', name: 'Yoga', age: 26,
    role: 'Asisten Pribadi Pengacara (Ep 07)',
    episodes: [7], gender: 'M', build: 'lean_tall',
    headShape: 'round_soft', eyeStyle: 'round_alert', noseStyle: 'short_youth', mouthStyle: 'tense_parted',
    facialHair: 'none', hair: 'reyhan_center_curtain',
    skin: '#d9aa89', skinShadow: '#875738', skinHi: '#f2c9ab',
    hairCol: '#241c18', hairHi: '#4a3a31',
    defaultVariant: 'assistant', defaultProp: 'folder', defaultRim: 'red',
    variants: {
      assistant: { outfit: 'shirt_rolled', coat: '#93c5fd', coatShadow: '#3b82f6', coatHi: '#bfdbfe', shirt: '#93c5fd', collar: '#dbeafe', note: 'Asisten muda gugup berkemeja biru pucat dengan noda oli di sol sepatu kiri' }
    }
  },
  rina: {
    id: 'rina', name: 'Rina', age: 38,
    role: 'Istri Klien Miliarder (Ep 07)',
    episodes: [7], gender: 'F', build: 'female_tailored',
    headShape: 'oval_f', eyeStyle: 'almond_lashes', noseStyle: 'slender_f', mouthStyle: 'female_full',
    facialHair: 'none', hair: 'rina_glam_updo', earrings: 'pearl_drop', lipCol: '#be123c',
    skin: '#edd5c5', skinShadow: '#a37b62', skinHi: '#fff5ed',
    hairCol: '#1f1614', hairHi: '#4d3630',
    defaultVariant: 'silk', defaultProp: 'none', defaultRim: 'cyan',
    variants: {
      silk: { outfit: 'blazer_f', coat: '#475569', coatShadow: '#1e293b', coatHi: '#64748b', shirt: '#cbd5e1', note: 'Sosialita glamor dengan rambut blow-wave mewah, anting mutiara & mantel sutra abu-abu' }
    }
  },
  doni: {
    id: 'doni', name: 'Doni', age: 42,
    role: 'Pengacara Perceraian — Korban (Ep 07)',
    episodes: [7], gender: 'M', build: 'athletic_broad',
    headShape: 'broad_square', eyeStyle: 'hooded_stern', noseStyle: 'angular_thin', mouthStyle: 'male_firm',
    facialHair: 'short_boxed_beard', hair: 'damar_slick_silver',
    skin: '#c29982', skinShadow: '#6e4733', skinHi: '#dbb59e',
    hairCol: '#1e2028', hairHi: '#3c4050',
    defaultVariant: 'luxury_suit', defaultProp: 'none', defaultRim: 'red',
    variants: {
      luxury_suit: { outfit: 'suit_tie', coat: '#1e232e', coatShadow: '#0d1017', coatHi: '#374054', shirt: '#f8fafc', tie: '#7f1d1d', note: 'Pengacara elit berahang persegi & setelan jas mewah di sedan sport hitam' }
    }
  },
  alex: {
    id: 'alex', name: 'Alex', age: 45,
    role: 'Pemilik Klub Malam Bawah Tanah (Ep 08)',
    episodes: [8], gender: 'M', build: 'stocky_heavy',
    headShape: 'heavy_pear', eyeStyle: 'hooded_stern', noseStyle: 'aquiline', mouthStyle: 'thin_smirk',
    facialHair: 'lux_beard', hair: 'damar_slick_silver',
    skin: '#c7926e', skinShadow: '#754425', skinHi: '#e3b08d',
    hairCol: '#171518', hairHi: '#3d3740',
    defaultVariant: 'velvet', defaultProp: 'none', defaultRim: 'magenta',
    variants: {
      velvet: { outfit: 'suit_open', coat: '#5a1c28', coatShadow: '#2e0b12', coatHi: '#852b3c', shirt: '#141418', collar: '#27272f', note: 'Tubuh besar pemilik klub, janggut mewah terpotong tajam & jas beludru merah marun' }
    }
  },
  mona: {
    id: 'mona', name: 'Mona', age: 29,
    role: 'Pembagi Kartu Profesional / Dealer (Ep 08)',
    episodes: [8], gender: 'F', build: 'female_tailored',
    headShape: 'oval_f', eyeStyle: 'almond_lashes', noseStyle: 'button_f', mouthStyle: 'female_full',
    facialHair: 'none', hair: 'mona_blunt_bangs', earrings: 'stud_silver', lipCol: '#9f1239',
    skin: '#ebd5c7', skinShadow: '#9e765f', skinHi: '#fff6f0',
    hairCol: '#121117', hairHi: '#363342',
    defaultVariant: 'dealer', defaultProp: 'cards', defaultRim: 'magenta',
    variants: {
      dealer: { outfit: 'blazer_f', coat: '#181920', coatShadow: '#0b0c10', coatHi: '#323442', shirt: '#f8fafc', collar: '#e2e8f0', note: 'Poni rata tajam (blunt bangs) ala dealer kasino, tatapan dingin & rompi hitam' }
    }
  },
  hendrik: {
    id: 'hendrik', name: 'Hendrik', age: 48,
    role: 'Penjudi Kelas Atas — Korban (Ep 08)',
    episodes: [8], gender: 'M', build: 'stocky_heavy',
    headShape: 'heavy_pear', eyeStyle: 'elder_deep', noseStyle: 'broad_strong', mouthStyle: 'stern_frown',
    facialHair: 'lux_beard', hair: 'gunawan_receding_gray',
    skin: '#c49a80', skinShadow: '#704832', skinHi: '#deb69e',
    hairCol: '#292b33', hairHi: '#94a3b8',
    defaultVariant: 'gambler', defaultProp: 'cards', defaultRim: 'green',
    variants: {
      gambler: { outfit: 'suit_tie', coat: '#1e242b', coatShadow: '#0f1217', coatHi: '#36404d', shirt: '#e2e8f0', tie: '#065f46', pocketCard: true, note: 'Penjudi senior bertubuh berat dengan Kartu As Sekop di saku dada' }
    }
  },
  lina: {
    id: 'lina', name: 'Suster Lina', age: 35,
    role: 'Kepala Perawat Klinik Kecantikan (Ep 09)',
    episodes: [9], gender: 'F', build: 'female_tailored',
    headShape: 'oval_f', eyeStyle: 'soft_lashes', noseStyle: 'slender_f', mouthStyle: 'female_soft',
    facialHair: 'none', hair: 'lina_nurse_cap', lipCol: '#c06c78',
    skin: '#deb08e', skinShadow: '#8c5a3c', skinHi: '#f5d1b5',
    hairCol: '#1a1921', hairHi: '#373545',
    defaultVariant: 'nurse', defaultProp: 'none', defaultRim: 'cyan',
    variants: {
      nurse: { outfit: 'blazer_f', coat: '#94a3b8', coatShadow: '#475569', coatHi: '#cbd5e1', shirt: '#f8fafc', collar: '#e2e8f0', note: 'Kap perawat putih rapi, wajah lembut cemas & seragam perawat berkardigan abu-abu' }
    }
  },
  buronan: {
    id: 'buronan', name: 'Buronan Tanpa Nama', age: 48,
    role: 'Mantan Pejabat Korup Pasca-Operasi Wajah (Ep 09)',
    episodes: [9], gender: 'M', build: 'stocky_heavy',
    headShape: 'broad_square', eyeStyle: 'weary_droop', noseStyle: 'broad_strong', mouthStyle: 'tense_parted',
    facialHair: 'none', hair: 'hooded_shadow',
    skin: '#f1f5f9', skinShadow: '#94a3b8', skinHi: '#ffffff',
    hairCol: '#1e222a', hairHi: '#373e4d', fullBandageFace: true,
    defaultVariant: 'bandaged', defaultProp: 'none', defaultRim: 'cyan',
    variants: {
      bandaged: { outfit: 'parka_high', coat: '#1e232d', coatShadow: '#0e1117', coatHi: '#353e4f', shirt: '#14171f', note: 'Wajah tertutup lilitan perban medis putih tebal & tudung parka gelap' }
    }
  },
  bram: {
    id: 'bram', name: 'Dr. Bram', age: 50,
    role: 'Dokter Bedah Plastik — Korban (Ep 09)',
    episodes: [9], gender: 'M', build: 'lean_tall',
    headShape: 'gaunt_tall', eyeStyle: 'elder_deep', noseStyle: 'angular_thin', mouthStyle: 'male_firm',
    facialHair: 'short_boxed_beard', hair: 'gunawan_receding_gray',
    skin: '#c89e85', skinShadow: '#734b36', skinHi: '#e0b9a2',
    hairCol: '#2d313b', hairHi: '#94a3b8',
    defaultVariant: 'scrubs', defaultProp: 'none', defaultRim: 'cyan',
    variants: {
      scrubs: { outfit: 'knit_sweater', coat: '#115e59', coatShadow: '#042f2e', coatHi: '#0d9488', shirt: '#134e4a', surgicalMask: true, note: 'Dokter bedah senior berbaju operasi hijau tua (scrubs) & masker medis' }
    }
  },
  hadi: {
    id: 'hadi', name: 'Purnawirawan Hadi', age: 65,
    role: 'Mantan Kepala Penyidik — Korban (Ep 10)',
    episodes: [10], gender: 'M', build: 'medium_male',
    headShape: 'elder_angular', eyeStyle: 'elder_deep', noseStyle: 'broad_strong', mouthStyle: 'stern_frown',
    facialHair: 'full_beard_gray', hair: 'hendra_balding_crown', sternLines: true, foreheadWrinkles: true,
    skin: '#c49678', skinShadow: '#73472b', skinHi: '#deb396',
    hairCol: '#64748b', hairHi: '#f1f5f9',
    defaultVariant: 'retired', defaultProp: 'origami', defaultRim: 'amber',
    variants: {
      retired: { outfit: 'suit_open', coat: '#3b2820', coatShadow: '#1f1410', coatHi: '#5c4033', shirt: '#d6d3d1', note: 'Purnawirawan 65 tahun berambut & berjanggut putih keperakan, kerutan wajah dalam & origami gagak' }
    }
  },
  kevin_saksi: {
    id: 'kevin_saksi', name: 'Kevin (Saksi Kunci)', age: 29,
    role: 'Saksi Kunci Korupsi Dana Negara di Safe House (Ep 11)',
    episodes: [11], gender: 'M', build: 'lean_tall',
    headShape: 'youth_oval', eyeStyle: 'weary_droop', noseStyle: 'short_youth', mouthStyle: 'tense_parted',
    facialHair: 'light_stubble', hair: 'raka_wolfcut', eyeBags: true,
    skin: '#dec0ab', skinShadow: '#8c6952', skinHi: '#f7dfd0',
    hairCol: '#1b1e26', hairHi: '#373c4b',
    defaultVariant: 'safehouse', defaultProp: 'none', defaultRim: 'cyan',
    variants: {
      safehouse: { outfit: 'knit_sweater', coat: '#4b5563', coatShadow: '#1f2937', coatHi: '#6b7280', shirt: '#374151', note: 'Wajah pucat trauma disosiatif, kantung mata gelap & kaus abu-abu longgar' }
    }
  },
  sniper: {
    id: 'sniper', name: 'Penembak Misterius', age: 35,
    role: 'Eksekutor Luar Safe House (Ep 11)',
    episodes: [11], gender: 'M', build: 'athletic_broad',
    headShape: 'broad_square', eyeStyle: 'sharp_narrow', noseStyle: 'straight_sharp', mouthStyle: 'male_firm',
    facialHair: 'none', hair: 'helmet_visor',
    skin: '#1e222a', skinShadow: '#0d0f14', skinHi: '#38bdf8',
    hairCol: '#111318', hairHi: '#2c3240', helmetVisor: true,
    defaultVariant: 'rain_sniper', defaultProp: 'gun', defaultRim: 'red',
    variants: {
      rain_sniper: { outfit: 'parka_high', coat: '#12151c', coatShadow: '#07080c', coatHi: '#282f3d', shirt: '#090b0f', note: 'Helm taktis tertutup visor gelap bercahaya laser merah & jas hujan hitam' }
    }
  },
  putri_hakim: {
    id: 'putri_hakim', name: 'Putri Hakim Agung', age: 19,
    role: 'Sandera di Gudang Pelabuhan Tua (Ep 12)',
    episodes: [12], gender: 'F', build: 'female_tailored',
    headShape: 'petite_f', eyeStyle: 'soft_lashes', noseStyle: 'button_f', mouthStyle: 'female_soft',
    facialHair: 'none', hair: 'dita_long_straight', blindfolded: true, lipCol: '#c97a86',
    skin: '#edd0b9', skinShadow: '#9e7052', skinHi: '#fff0e3',
    hairCol: '#1a181e', hairHi: '#383442',
    defaultVariant: 'hostage_girl', defaultProp: 'none', defaultRim: 'amber',
    variants: {
      hostage_girl: { outfit: 'knit_sweater', coat: '#A8A29E', coatShadow: '#57534E', coatHi: '#D6D3D1', shirt: '#78716C', note: 'Gadis remaja 19 tahun berwajah mungil dengan mata tertutup kain hitam di gudang pelabuhan' }
    }
  },
  sarah: {
    id: 'sarah', name: 'Sarah', age: 33,
    role: 'Editor Senior Penerbitan (Ep 13)',
    episodes: [13], gender: 'F', build: 'female_tailored',
    headShape: 'oval_f', eyeStyle: 'soft_lashes', noseStyle: 'slender_f', mouthStyle: 'female_full',
    facialHair: 'none', hair: 'sarah_shoulder_curls', glasses: 'thin_amber', lipCol: '#a34857',
    skin: '#deb08e', skinShadow: '#8c5a3c', skinHi: '#f5d1b5',
    hairCol: '#2e1d18', hairHi: '#5e3c32',
    defaultVariant: 'editor', defaultProp: 'manuscript', defaultRim: 'amber',
    variants: {
      editor: { outfit: 'knit_sweater', coat: '#374151', coatShadow: '#1f2937', coatHi: '#4b5563', shirt: '#1f2937', note: 'Rambut ikal sebahu, kacamata baca persegi & memeluk draf naskah tebal' }
    }
  },
  reza: {
    id: 'reza', name: 'Reza Mahendra', age: 50,
    role: 'Novelis Kriminal Terkenal — Korban (Ep 13)',
    episodes: [13], gender: 'M', build: 'lean_tall',
    headShape: 'gaunt_tall', eyeStyle: 'elder_deep', noseStyle: 'aquiline', mouthStyle: 'stern_frown',
    facialHair: 'chin_goatee', hair: 'gunawan_receding_gray', glasses: 'round_amber', foreheadWrinkles: true,
    skin: '#c49a80', skinShadow: '#704832', skinHi: '#deb69e',
    hairCol: '#2b2e38', hairHi: '#94a3b8',
    defaultVariant: 'novelist', defaultProp: 'none', defaultRim: 'amber',
    variants: {
      novelist: { outfit: 'shirt_rolled', coat: '#3f2e26', coatShadow: '#1f1612', coatHi: '#5e4539', shirt: '#3f2e26', note: 'Novelis senior berwajah tirus, janggut goatee beruban, kacamata bulat & kemeja flanel' }
    }
  },
  penjaga_museum: {
    id: 'penjaga_museum', name: 'Penjaga Malam Museum', age: 55,
    role: 'Saksi/Korban di Museum Nasional (Ep 14)',
    episodes: [14], gender: 'M', build: 'stocky_heavy',
    headShape: 'elder_angular', eyeStyle: 'elder_deep', noseStyle: 'broad_strong', mouthStyle: 'stern_frown',
    facialHair: 'thick_mustache', hair: 'guard_peaked_cap', foreheadWrinkles: true,
    skin: '#b88665', skinShadow: '#693d20', skinHi: '#d4a383',
    hairCol: '#333842', hairHi: '#94a3b8',
    defaultVariant: 'guard', defaultProp: 'flashlight', defaultRim: 'cyan',
    variants: {
      guard: { outfit: 'police_dress', coat: '#1e293b', coatShadow: '#0f172a', coatHi: '#334155', shirt: '#94a3b8', badge: true, note: 'Topi pet sekuriti museum, kumis tebal beruban & senter patroli malam' }
    }
  },
  hendri: {
    id: 'hendri', name: 'Hendri', age: 41,
    role: 'Mantan Teknisi Forensik Korup di Apt 404 (Ep 15)',
    episodes: [15], gender: 'M', build: 'medium_male',
    headShape: 'gaunt_tall', eyeStyle: 'weary_droop', noseStyle: 'round_bulb', mouthStyle: 'tense_parted',
    facialHair: 'scruffy_unshaven', hair: 'haryo_sweaty_part', eyeBags: true,
    skin: '#c79675', skinShadow: '#754628', skinHi: '#e0b294',
    hairCol: '#21242c', hairHi: '#404654',
    defaultVariant: 'flannel', defaultProp: 'none', defaultRim: 'amber',
    variants: {
      flannel: { outfit: 'suit_open', coat: '#5c2d24', coatShadow: '#301510', coatHi: '#824236', shirt: '#d6d3d1', note: 'Wajah cekung kusam, janggut liar tidak terurus & kemeja flanel terbuka' }
    }
  },
  hendra_panitera: {
    id: 'hendra_panitera', name: 'Hendra (Panitera)', age: 38,
    role: 'Panitera Pengadilan Negeri (Ep 16)',
    episodes: [16], gender: 'M', build: 'medium_male',
    headShape: 'round_soft', eyeStyle: 'weary_droop', noseStyle: 'short_youth', mouthStyle: 'tense_parted',
    facialHair: 'none', hair: 'haryo_sweaty_part', glasses: 'thin_amber', eyeBags: true,
    skin: '#d4a381', skinShadow: '#825233', skinHi: '#ecc1a1',
    hairCol: '#1d2028', hairHi: '#3b4152',
    defaultVariant: 'clerk', defaultProp: 'folder', defaultRim: 'amber',
    variants: {
      clerk: { outfit: 'suit_tie', coat: '#272e3b', coatShadow: '#13171f', coatHi: '#3f4a5e', shirt: '#f1f5f9', tie: '#1e293b', thumbBandage: true, note: 'Panitera berkacamata dengan plester putih luka bakar kimia di ibu jari kiri' }
    }
  },
  jaksa_arif: {
    id: 'jaksa_arif', name: 'Jaksa Arif', age: 47,
    role: 'Jaksa Penuntut Umum — Korban (Ep 16)',
    episodes: [16], gender: 'M', build: 'athletic_broad',
    headShape: 'broad_square', eyeStyle: 'hooded_stern', noseStyle: 'aquiline', mouthStyle: 'stern_frown',
    facialHair: 'thick_mustache', hair: 'damar_slick_silver', sternLines: true,
    skin: '#c79b80', skinShadow: '#734830', skinHi: '#e0b79e',
    hairCol: '#232630', hairHi: '#64748b',
    defaultVariant: 'prosecutor', defaultProp: 'folder', defaultRim: 'red',
    variants: {
      prosecutor: { outfit: 'suit_tie', coat: '#1c1917', coatShadow: '#0c0a09', coatHi: '#38322e', shirt: '#f8fafc', tie: '#991b1b', collar: '#7f1d1d', note: 'Jaksa senior berkumis tegas dengan toga hitam-merah ruang sidang' }
    }
  },
  hendrawan: {
    id: 'hendrawan', name: 'Hendrawan', age: 54,
    role: 'Mantan Produser TV — Korban (Ep 17)',
    episodes: [17], gender: 'M', build: 'stocky_heavy',
    headShape: 'heavy_pear', eyeStyle: 'elder_deep', noseStyle: 'broad_strong', mouthStyle: 'stern_frown',
    facialHair: 'scruffy_unshaven', hair: 'hendra_balding_crown', foreheadWrinkles: true,
    skin: '#c2977e', skinShadow: '#6e4630', skinHi: '#dbb39b',
    hairCol: '#2e323d', hairHi: '#94a3b8',
    defaultVariant: 'producer', defaultProp: 'none', defaultRim: 'cyan',
    variants: {
      producer: { outfit: 'leather_jkt', coat: '#3b2a22', coatShadow: '#1c130f', coatHi: '#594034', shirt: '#27272a', note: 'Produser TV gaek bertubuh tambun, rambut menipis & jaket kulit tua' }
    }
  },
  kurir_hipnosis: {
    id: 'kurir_hipnosis', name: 'Pelaku Terhipnosis', age: 31,
    role: 'Asisten Lab & Sopir Pribadi Terhipnosis (Ep 18)',
    episodes: [18], gender: 'M', build: 'medium_male',
    headShape: 'youth_oval', eyeStyle: 'trance_hollow', noseStyle: 'short_youth', mouthStyle: 'tense_parted',
    facialHair: 'none', hair: 'ardi_buzz_fade', hollowEyes: true,
    skin: '#d4a687', skinShadow: '#805236', skinHi: '#ecc4a8',
    hairCol: '#1b1e26', hairHi: '#373c4b',
    defaultVariant: 'trance', defaultProp: 'none', defaultRim: 'magenta',
    variants: {
      trance: { outfit: 'shirt_rolled', coat: '#cbd5e1', coatShadow: '#64748b', coatHi: '#f1f5f9', shirt: '#cbd5e1', note: 'Mata terbuka lebar dengan pupil titik kecil kosong tanpa kesadaran (hipnosis)' }
    }
  },
  kurir_maestro: {
    id: 'kurir_maestro', name: 'Kurir Utama Maestro', age: 34,
    role: 'Eksekutor Lapangan TheMirrorArchitect (Ep 19 & 21)',
    episodes: [19,21], gender: 'M', build: 'athletic_broad',
    headShape: 'broad_square', eyeStyle: 'sharp_narrow', noseStyle: 'straight_sharp', mouthStyle: 'male_firm',
    facialHair: 'none', hair: 'hooded_shadow', surgicalMask: true,
    skin: '#c99876', skinShadow: '#754729', skinHi: '#e3b596',
    hairCol: '#14161c', hairHi: '#2c303d',
    defaultVariant: 'raincoat', defaultProp: 'gun', defaultRim: 'red',
    variants: {
      raincoat: { outfit: 'parka_high', coat: '#161922', coatShadow: '#090a0f', coatHi: '#2c3242', shirt: '#0f1117', note: 'Tudung jas hujan gelap menutupi dahi & masker taktis hitam' }
    }
  },
  maya: {
    id: 'maya', name: 'Maya', age: 30,
    role: 'Istri Iptu Ardi — Sandera di RS Pelita Kasih (Ep 25)',
    episodes: [25], gender: 'F', build: 'female_tailored',
    headShape: 'heart_f', eyeStyle: 'soft_lashes', noseStyle: 'button_f', mouthStyle: 'female_soft',
    facialHair: 'none', hair: 'sarah_shoulder_curls', lipCol: '#c46d7b',
    skin: '#e8bc9c', skinShadow: '#946243', skinHi: '#ffe1c9',
    hairCol: '#1c191f', hairHi: '#3b3542',
    defaultVariant: 'patient', defaultProp: 'none', defaultRim: 'cyan',
    variants: {
      patient: { outfit: 'knit_sweater', coat: '#7dd3fc', coatShadow: '#0284c7', coatHi: '#bae6fd', shirt: '#e0f2fe', note: 'Wajah lembut keibuan berambut ikal sebahu dengan pakaian pasien biru muda RS' }
    }
  }
};

const EPISODE_CAST_MAP = {
  1:  [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'haryo', variant: 'wet_suit', prop: 'none' }, { id: 'dita', variant: 'sweater', prop: 'none' }],
  2:  [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'uv' }, { id: 'nadia', variant: 'leather', prop: 'recorder' }, { id: 'damar', variant: 'suit', prop: 'cup' }],
  3:  [{ id: 'raka', variant: 'rolled', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'nadia', variant: 'leather', prop: 'recorder' }, { id: 'hendra_dr', variant: 'blazer_knit', prop: 'cup' }, { id: 'kevin_mgr', variant: 'office', prop: 'none' }],
  4:  [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'nadia', variant: 'leather', prop: 'recorder' }, { id: 'hendra_dr', variant: 'blazer_knit', prop: 'cup' }, { id: 'kevin_mgr', variant: 'hospital', prop: 'none' }],
  5:  [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'nadia', variant: 'leather', prop: 'camera' }, { id: 'haryo', variant: 'wet_suit', prop: 'none' }, { id: 'dita', variant: 'sweater', prop: 'none' }, { id: 'damar', variant: 'shadow', prop: 'origami' }],
  6:  [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'gilang', variant: 'studio', prop: 'none' }, { id: 'vera', variant: 'blouse', prop: 'none' }, { id: 'raka_host', variant: 'denim', prop: 'cup' }],
  7:  [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'yoga', variant: 'assistant', prop: 'folder' }, { id: 'rina', variant: 'silk', prop: 'none' }, { id: 'doni', variant: 'luxury_suit', prop: 'none' }],
  8:  [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'uv' }, { id: 'alex', variant: 'velvet', prop: 'none' }, { id: 'mona', variant: 'dealer', prop: 'cards' }, { id: 'hendrik', variant: 'gambler', prop: 'cards' }],
  9:  [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'lina', variant: 'nurse', prop: 'none' }, { id: 'buronan', variant: 'bandaged', prop: 'none' }, { id: 'bram', variant: 'scrubs', prop: 'none' }],
  10: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'nadia', variant: 'leather', prop: 'recorder' }, { id: 'hadi', variant: 'retired', prop: 'origami' }, { id: 'damar', variant: 'shadow', prop: 'origami' }],
  11: [{ id: 'raka', variant: 'trench', prop: 'watch' }, { id: 'sari', variant: 'blazer', prop: 'gun' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'kevin_saksi', variant: 'safehouse', prop: 'none' }, { id: 'sniper', variant: 'rain_sniper', prop: 'gun' }],
  12: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'radio' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'damar', variant: 'suit', prop: 'chess' }, { id: 'putri_hakim', variant: 'hostage_girl', prop: 'none' }],
  13: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'uv' }, { id: 'damar', variant: 'suit', prop: 'cup' }, { id: 'sarah', variant: 'editor', prop: 'manuscript' }, { id: 'reza', variant: 'novelist', prop: 'none' }],
  14: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'flashlight' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'damar', variant: 'shadow', prop: 'origami' }, { id: 'penjaga_museum', variant: 'guard', prop: 'flashlight' }],
  15: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'gun' }, { id: 'bara', variant: 'hoodie', prop: 'uv' }, { id: 'ardi', variant: 'injured', prop: 'gun' }, { id: 'hendri', variant: 'flannel', prop: 'none' }],
  16: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'radio' }, { id: 'hendra_panitera', variant: 'clerk', prop: 'folder' }, { id: 'jaksa_arif', variant: 'prosecutor', prop: 'folder' }],
  17: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'flashlight' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'flashlight' }, { id: 'hendrawan', variant: 'producer', prop: 'none' }, { id: 'damar', variant: 'shadow', prop: 'origami' }],
  18: [{ id: 'raka', variant: 'rolled', prop: 'watch' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'radio' }, { id: 'damar', variant: 'suit', prop: 'cup' }, { id: 'kurir_hipnosis', variant: 'trance', prop: 'none' }],
  19: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'gun' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'gun' }, { id: 'kurir_maestro', variant: 'raincoat', prop: 'gun' }, { id: 'damar', variant: 'shadow', prop: 'origami' }],
  20: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'folder' }, { id: 'gunawan', variant: 'uniform', prop: 'medal' }, { id: 'damar', variant: 'shadow', prop: 'chess' }],
  21: [{ id: 'raka', variant: 'trench', prop: 'thermos' }, { id: 'sari', variant: 'tactical', prop: 'gun' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'gun' }, { id: 'kurir_maestro', variant: 'raincoat', prop: 'gun' }, { id: 'damar', variant: 'shadow', prop: 'origami' }],
  22: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'tactical', prop: 'gun' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'gun' }, { id: 'damar', variant: 'coat', prop: 'origami' }],
  23: [{ id: 'raka', variant: 'rolled', prop: 'pen' }, { id: 'sari', variant: 'tactical', prop: 'radio' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'gun' }, { id: 'nadia', variant: 'leather', prop: 'recorder' }, { id: 'damar', variant: 'suit', prop: 'cup' }],
  24: [{ id: 'raka', variant: 'trench', prop: 'thermos' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'radio' }, { id: 'damar', variant: 'suit', prop: 'chess' }],
  25: [{ id: 'raka', variant: 'trench', prop: 'thermos' }, { id: 'sari', variant: 'tactical', prop: 'gun' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'gun' }, { id: 'damar', variant: 'hostage', prop: 'gun' }, { id: 'maya', variant: 'patient', prop: 'none' }],
  26: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'gun' }, { id: 'damar', variant: 'prison', prop: 'origami' }, { id: 'reyhan', variant: 'parka', prop: 'stunner' }],
  27: [{ id: 'raka', variant: 'trench', prop: 'pen' }, { id: 'sari', variant: 'vest', prop: 'radio' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'gun' }, { id: 'reyhan', variant: 'parka', prop: 'remote' }],
  28: [{ id: 'raka', variant: 'rolled', prop: 'pen' }, { id: 'sari', variant: 'tactical', prop: 'gun' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'gun' }, { id: 'nadia', variant: 'leather', prop: 'camera' }, { id: 'reyhan', variant: 'parka', prop: 'gun' }, { id: 'gunawan', variant: 'uniform', prop: 'medal' }],
  29: [{ id: 'raka', variant: 'formal', prop: 'mirror' }, { id: 'sari', variant: 'ceremonial', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'ceremonial', prop: 'cuffs' }, { id: 'nadia', variant: 'leather', prop: 'recorder' }, { id: 'gunawan', variant: 'arrested', prop: 'cuffs' }],
  30: [{ id: 'raka', variant: 'trench', prop: 'mirror' }, { id: 'sari', variant: 'blazer', prop: 'folder' }, { id: 'bara', variant: 'hoodie', prop: 'tablet' }, { id: 'ardi', variant: 'tactical', prop: 'radio' }, { id: 'damar', variant: 'prison', prop: 'origami' }]
};

function getEpisodeCast(epNo) {
  return EPISODE_CAST_MAP[Number(epNo)] || EPISODE_CAST_MAP[1];
}

function getCharacterSpec(charId) {
  return CHARACTER_DB[charId] || CHARACTER_DB.raka;
}

/* ============================================================================
 * SVG / DOM HELPER FALLBACK
 * ============================================================================ */
const _charUid = (typeof uid === 'function')
  ? uid
  : ((() => { let c = 0; return (p = 'cid') => `${p}_${++c}`; })());

const _SVG_RE = /^(svg|g|path|circle|rect|ellipse|line|polygon|polyline|defs|filter|fe[A-Za-z]+|linearGradient|radialGradient|stop|text|tspan|mask|clipPath|use|pattern)$/;
const _h = (typeof h === 'function')
  ? h
  : function(tag, attrs, parent) {
      const el = _SVG_RE.test(tag)
        ? document.createElementNS('http://www.w3.org/2000/svg', tag)
        : document.createElement(tag);
      for (const k in (attrs || {})) {
        if (k === 'style') el.style.cssText = attrs[k];
        else if (k === 'text') el.textContent = attrs[k];
        else el.setAttribute(k, attrs[k]);
      }
      if (parent) parent.appendChild(el);
      return el;
    };

/* ============================================================================
 * ANATOMICAL GEOMETRY TABLES (Inspired by Magnific Human Assets)
 * ============================================================================ */
const BUILD_METRICS = {
  lean_tall:       { shW: 90,  waistW: 62, neckW: 19, headY: -234 },
  athletic_broad:  { shW: 106, waistW: 72, neckW: 24, headY: -232 },
  stocky_heavy:    { shW: 112, waistW: 88, neckW: 26, headY: -226 },
  medium_male:     { shW: 86,  waistW: 66, neckW: 20, headY: -228 },
  female_tailored: { shW: 74,  waistW: 52, neckW: 15, headY: -228 }
};

function getHeadOutlinePath(headShape) {
  switch (headShape) {
    case 'chiseled': // Raka: High cheekbones, angular jaw corner, tapered chin
      return 'M -45 -134 C -48 -102, -45 -72, -32 -46 L -12 -24 L 0 -20 L 12 -24 L 32 -46 C 45 -72, 48 -102, 45 -134 C 40 -170, -40 -170, -45 -134 Z';
    case 'heart_f': // Sari, Dita, Maya: Feminine cheekbone curve tapering to delicate pointed chin
      return 'M -42 -132 C -46 -100, -40 -68, -20 -38 L 0 -21 L 20 -38 C 40 -68, 46 -100, 42 -132 C 38 -166, -38 -166, -42 -132 Z';
    case 'oval_f': // Nadia, Vera, Rina, Sarah, Mona, Lina: Sleek sculpted oval female face
      return 'M -41 -130 C -43 -94, -38 -56, -18 -32 C -6 -22, 6 -22, 18 -32 C 38 -56, 43 -94, 41 -130 C 37 -164, -37 -164, -41 -130 Z';
    case 'petite_f': // Putri Hakim (19yo): Compact delicate young face
      return 'M -38 -124 C -40 -90, -35 -54, -15 -31 C -5 -23, 5 -23, 15 -31 C 35 -54, 40 -90, 38 -124 C 34 -156, -34 -156, -38 -124 Z';
    case 'gaunt_tall': // Damar, Reyhan, Reza, Bram: Tall cranium, hollow cheeks, narrow aristocratic chin
      return 'M -43 -140 C -45 -106, -38 -74, -26 -42 L -9 -19 L 9 -19 L 26 -42 C 38 -74, 45 -106, 43 -140 C 39 -176, -39 -176, -43 -140 Z';
    case 'broad_square': // Ardi, Doni, Sniper: Wide tactical jaw, strong flat chin
      return 'M -49 -132 L -48 -52 L -28 -26 L 28 -26 L 48 -52 L 49 -132 C 45 -168, -45 -168, -49 -132 Z';
    case 'heavy_pear': // Gunawan, Alex, Hendrik, Hendrawan: Broader lower jaw/jowls, heavy presence
      return 'M -46 -130 C -48 -98, -54 -60, -40 -34 C -24 -18, 24 -18, 40 -34 C 54 -60, 48 -98, 46 -130 C 42 -166, -42 -166, -46 -130 Z';
    case 'elder_angular': // Dr. Hendra, Hadi, Penjaga Museum: Mature bony skull & pronounced chin
      return 'M -46 -134 L -44 -88 L -38 -46 L -16 -22 L 16 -22 L 38 -46 L 44 -88 L 46 -134 C 42 -168, -42 -168, -46 -134 Z';
    case 'round_soft': // Haryo, Kevin Mgr, Hendra Panitera: Rounder fuller cheeks
      return 'M -46 -126 C -50 -88, -46 -46, -22 -27 C -8 -19, 8 -19, 22 -27 C 46 -46, 50 -88, 46 -126 C 42 -162, -42 -162, -46 -126 Z';
    case 'youth_oval': // Bara, Gilang, Kevin Saksi: Youthful balanced oval
    default:
      return 'M -43 -128 C -45 -92, -39 -54, -18 -30 C -6 -22, 6 -22, 18 -30 C 39 -54, 45 -92, 43 -128 C 39 -162, -39 -162, -43 -128 Z';
  }
}

/* ============================================================================
 * MAIN FACTORY: spawnCharacter(parent, charId, opts)
 * ============================================================================ */
function spawnCharacter(parent, charId = 'raka', opts = {}) {
  const spec = getCharacterSpec(charId);
  const varKey = (opts.variant && spec.variants[opts.variant]) ? opts.variant : spec.defaultVariant;
  const v = spec.variants[varKey];
  const rimKey = opts.rim || spec.defaultRim || 'cyan';
  const rim = RIM_PALETTE[rimKey] || RIM_PALETTE.cyan;
  const propType = opts.prop !== undefined ? opts.prop : spec.defaultProp;
  const facing = opts.facing === -1 ? -1 : 1;
  const x = opts.x !== undefined ? opts.x : 540;
  const y = opts.y !== undefined ? opts.y : 1380;
  const scale = opts.scale !== undefined ? opts.scale : 1.0;
  const isSil = Boolean(v.silhouetteMode || opts.silhouette);
  const bm = BUILD_METRICS[spec.build] || BUILD_METRICS.medium_male;

  let rootSvg = null;
  let rootG = null;
  const isSvgParent = parent && parent.namespaceURI === 'http://www.w3.org/2000/svg';
  if (!isSvgParent) {
    rootSvg = _h('svg', {
      viewBox: '-220 -520 440 700',
      width: '440',
      height: '700',
      style: `position:absolute;left:${x}px;top:${y}px;width:${440 * scale}px;height:${700 * scale}px;transform:translate(-50%,-74%);overflow:visible;pointer-events:none;z-index:${opts.zIndex || 20};`
    }, parent);
    rootG = _h('g', { transform: `scale(${facing},1)` }, rootSvg);
  } else {
    rootG = _h('g', { transform: `translate(${x},${y}) scale(${scale * facing},${scale})` }, parent);
  }

  // Unique SVG Defs per character instance
  const defs = _h('defs', {}, rootG);
  const htId = _charUid('halftone');
  const coatGradId = _charUid('coatGrad');
  const faceGradId = _charUid('faceGrad');
  const rimFilterId = _charUid('rimGlow');

  const pat = _h('pattern', { id: htId, width: '8', height: '8', patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(25)' }, defs);
  _h('circle', { cx: '3', cy: '3', r: '1.5', fill: '#05060a', opacity: '0.40' }, pat);

  const cg = _h('linearGradient', { id: coatGradId, x1: '0', y1: '0', x2: '1', y2: '0.25' }, defs);
  _h('stop', { offset: '0%', 'stop-color': isSil ? '#07080d' : v.coatShadow }, cg);
  _h('stop', { offset: '58%', 'stop-color': isSil ? '#10131c' : v.coat }, cg);
  _h('stop', { offset: '100%', 'stop-color': isSil ? '#1d2230' : v.coatHi }, cg);

  const fg = _h('linearGradient', { id: faceGradId, x1: '0', y1: '0', x2: '1', y2: '0.15' }, defs);
  _h('stop', { offset: '0%', 'stop-color': isSil ? '#0b0d14' : spec.skinShadow }, fg);
  _h('stop', { offset: '46%', 'stop-color': isSil ? '#121520' : spec.skin }, fg);
  _h('stop', { offset: '100%', 'stop-color': isSil ? '#1c2030' : spec.skinHi }, fg);

  const rf = _h('filter', { id: rimFilterId, x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
  _h('feDropShadow', { dx: '4', dy: '-2', stdDeviation: '4', 'flood-color': rim.main, 'flood-opacity': '0.55' }, rf);

  const bodyG = _h('g', {}, rootG);

  /* ==================== 1. LEGS / LOWER COAT HEM ==================== */
  const legsG = _h('g', {}, bodyG);
  const legL = _h('path', {
    d: 'M -46 -10 L -54 155 L -16 155 L -10 -10 Z',
    fill: '#0e1017', stroke: '#05060a', 'stroke-width': '2.5'
  }, legsG);
  const legR = _h('path', {
    d: 'M 10 -10 L 16 155 L 54 155 L 46 -10 Z',
    fill: '#151822', stroke: '#05060a', 'stroke-width': '2.5'
  }, legsG);
  _h('path', { d: 'M 44 5 L 51 150', stroke: rim.main, 'stroke-width': '2.2', opacity: '0.7' }, legsG);

  if (v.outfit === 'trench_high') {
    _h('path', {
      d: 'M -74 -25 L -88 95 L -8 88 L 0 -15 L 12 90 L 86 94 L 74 -25 Z',
      fill: `url(#${coatGradId})`, stroke: '#08090d', 'stroke-width': '2.5'
    }, legsG);
  }

  /* ==================== 2. TORSO & OUTFIT ARCHITECTURE ==================== */
  const torsoG = _h('g', {}, bodyG);
  const shW = bm.shW;
  const waistW = bm.waistW;

  _h('path', {
    d: `M ${-shW} -218 C ${-shW - 14} -195, ${-waistW - 16} -85, ${-waistW - 8} -8 L ${waistW + 8} -8 C ${waistW + 16} -85, ${shW + 14} -195, ${shW} -218 C 45 -232, -45 -232, ${-shW} -218 Z`,
    fill: `url(#${coatGradId})`,
    stroke: '#07080c',
    'stroke-width': '3'
  }, torsoG);

  _h('path', {
    d: `M ${-shW} -218 C ${-shW - 12} -185, ${-waistW - 12} -85, ${-waistW - 6} -8 L -6 -8 L -8 -226 Z`,
    fill: `url(#${htId})`,
    opacity: '0.62'
  }, torsoG);

  _h('path', {
    d: `M ${-shW + 18} -195 L ${-waistW + 14} -40 M ${shW - 24} -185 L ${waistW - 15} -55 M -22 -140 L -32 -35`,
    stroke: '#07080d', 'stroke-width': '3.2', 'stroke-linecap': 'round', opacity: '0.48'
  }, torsoG);
  _h('path', {
    d: `M ${shW - 14} -198 L ${waistW - 8} -30`,
    stroke: v.coatHi, 'stroke-width': '4', 'stroke-linecap': 'round', opacity: isSil ? '0.2' : '0.55'
  }, torsoG);

  // Inner Shirt V-Neck / Crew Neck
  _h('path', {
    d: 'M -32 -224 L 0 -118 L 32 -224 Z',
    fill: isSil ? '#0b0d14' : (v.shirt || '#171920'),
    stroke: '#07080c', 'stroke-width': '2'
  }, torsoG);

  // Outfit-specific Collars & Lapels
  if (v.outfit === 'trench_high') {
    _h('path', { d: 'M -56 -255 L -72 -210 L -26 -130 L -10 -218 Z', fill: isSil ? '#0d1018' : v.coatShadow, stroke: '#07080c', 'stroke-width': '2.5' }, torsoG);
    _h('path', { d: 'M 56 -255 L 72 -210 L 26 -130 L 10 -218 Z', fill: isSil ? '#171b26' : v.coatHi, stroke: '#07080c', 'stroke-width': '2.5' }, torsoG);
    for (const by of [-135, -90, -45]) {
      _h('circle', { cx: '-24', cy: String(by), r: '4.5', fill: '#0f1117', stroke: '#475569', 'stroke-width': '1.2' }, torsoG);
      _h('circle', { cx: '24', cy: String(by), r: '4.5', fill: '#0f1117', stroke: '#475569', 'stroke-width': '1.2' }, torsoG);
    }
  } else if (v.outfit === 'blazer_f' || v.outfit === 'suit_open' || v.outfit === 'suit_tie') {
    _h('path', { d: 'M -28 -226 L -14 -192 L 0 -208 L 14 -192 L 28 -226', fill: isSil ? '#11141f' : (v.collar || v.shirt || '#f0f2f7'), stroke: '#0a0c12', 'stroke-width': '2' }, torsoG);
    _h('path', { d: 'M -44 -225 L -54 -175 L -34 -170 L -4 -112 L -16 -215 Z', fill: isSil ? '#0c0e16' : v.coatShadow, stroke: '#07080c', 'stroke-width': '2.2' }, torsoG);
    _h('path', { d: 'M 44 -225 L 54 -175 L 34 -170 L 4 -112 L 16 -215 Z', fill: isSil ? '#171b28' : v.coatHi, stroke: '#07080c', 'stroke-width': '2.2' }, torsoG);
    if (v.tie) {
      _h('path', { d: 'M -8 -204 L 8 -204 L 11 -125 L 0 -108 L -11 -125 Z', fill: isSil ? '#06070b' : v.tie, stroke: '#05060a', 'stroke-width': '1.5' }, torsoG);
    }
  } else if (v.outfit === 'utility_hoodie') {
    _h('path', { d: 'M -52 -236 C -35 -212, 35 -212, 52 -236 L 42 -210 L 0 -195 L -42 -210 Z', fill: '#181b22', stroke: '#07080c', 'stroke-width': '2.5' }, torsoG);
    _h('path', { d: 'M -18 -216 L -18 -95 M 18 -216 L 18 -95', stroke: '#94a3b8', 'stroke-width': '2.2', 'stroke-dasharray': '4 3' }, torsoG);
    _h('rect', { x: '-66', y: '-172', width: '34', height: '42', rx: '4', fill: v.coatShadow, stroke: '#090b10', 'stroke-width': '2' }, torsoG);
    _h('rect', { x: '32', y: '-172', width: '34', height: '42', rx: '4', fill: v.coat, stroke: '#090b10', 'stroke-width': '2' }, torsoG);
  } else if (v.outfit === 'tactical_jkt' || v.outfit === 'parka_high') {
    _h('path', { d: 'M -46 -248 L -54 -208 L 0 -198 L 54 -208 L 46 -248 Z', fill: v.coatShadow, stroke: '#07080c', 'stroke-width': '2.5' }, torsoG);
    _h('line', { x1: '0', y1: '-235', x2: '0', y2: '-10', stroke: '#090b10', 'stroke-width': '4' }, torsoG);
    _h('rect', { x: '26', y: '-176', width: '40', height: '32', rx: '3', fill: v.coatShadow, stroke: '#07080c', 'stroke-width': '2' }, torsoG);
  } else if (v.outfit === 'police_dress') {
    _h('rect', { x: String(-shW + 2), y: '-230', width: '34', height: '14', rx: '3', fill: v.goldPins ? '#eab308' : '#475569', stroke: '#090b10', 'stroke-width': '2' }, torsoG);
    _h('rect', { x: String(shW - 36), y: '-230', width: '34', height: '14', rx: '3', fill: v.goldPins ? '#eab308' : '#475569', stroke: '#090b10', 'stroke-width': '2' }, torsoG);
    _h('line', { x1: '0', y1: '-205', x2: '0', y2: '-10', stroke: '#090b10', 'stroke-width': '3' }, torsoG);
    if (v.goldPins) {
      for (const by of [-180, -140, -100, -60]) {
        _h('circle', { cx: '0', cy: String(by), r: '4.5', fill: '#facc15', stroke: '#713f12', 'stroke-width': '1' }, torsoG);
      }
      _h('rect', { x: '24', y: '-182', width: '36', height: '12', rx: '2', fill: '#ef4444', stroke: '#facc15', 'stroke-width': '1.5' }, torsoG);
      _h('rect', { x: '24', y: '-167', width: '36', height: '10', rx: '2', fill: '#3b82f6', stroke: '#facc15', 'stroke-width': '1.5' }, torsoG);
    }
  } else if (v.outfit === 'prison_suit') {
    _h('rect', { x: '22', y: '-172', width: '44', height: '18', rx: '2', fill: '#cbd5e1', stroke: '#0f172a', 'stroke-width': '1.5' }, torsoG);
    _h('line', { x1: '27', y1: '-163', x2: '60', y2: '-163', stroke: '#0f172a', 'stroke-width': '3', 'stroke-dasharray': '4 2' }, torsoG);
  } else if (v.outfit === 'leather_jkt') {
    _h('path', { d: 'M -44 -222 L -56 -165 L -12 -128 L -18 -216 Z', fill: v.coatShadow, stroke: '#090b10', 'stroke-width': '2.4' }, torsoG);
    _h('path', { d: 'M 44 -222 L 58 -160 L 8 -118 L 18 -216 Z', fill: v.coatHi, stroke: '#090b10', 'stroke-width': '2.4' }, torsoG);
    _h('line', { x1: '14', y1: '-130', x2: '-12', y2: '-12', stroke: '#d4d4d8', 'stroke-width': '2.2', 'stroke-dasharray': '3 2' }, torsoG);
  }

  if (spec.slingStrap) {
    _h('path', { d: 'M -60 -220 L 54 -25', stroke: '#1c1917', 'stroke-width': '13', 'stroke-linecap': 'round' }, torsoG);
    _h('path', { d: 'M -60 -220 L 54 -25', stroke: '#78350f', 'stroke-width': '2', 'stroke-dasharray': '6 4' }, torsoG);
  }
  if (spec.neckHeadphones) {
    _h('path', { d: 'M -42 -224 C -46 -195, 46 -195, 42 -224', fill: 'none', stroke: '#0f172a', 'stroke-width': '9', 'stroke-linecap': 'round' }, torsoG);
    _h('ellipse', { cx: '-32', cy: '-206', rx: '13', ry: '17', fill: '#1e293b', stroke: '#38bdf8', 'stroke-width': '2.2' }, torsoG);
    _h('ellipse', { cx: '32', cy: '-206', rx: '13', ry: '17', fill: '#1e293b', stroke: '#38bdf8', 'stroke-width': '2.2' }, torsoG);
  }
  if (v.badge) {
    _h('polygon', { points: '36,-178 46,-172 43,-156 29,-156 26,-172', fill: '#eab308', stroke: '#713f12', 'stroke-width': '1.5' }, torsoG);
  }
  if (v.bombVest) {
    _h('rect', { x: '-56', y: '-185', width: '112', height: '135', rx: '8', fill: '#1e222a', stroke: '#090b10', 'stroke-width': '3' }, torsoG);
    _h('rect', { x: '-42', y: '-165', width: '30', height: '85', rx: '3', fill: '#334155', stroke: '#0f172a', 'stroke-width': '2' }, torsoG);
    _h('rect', { x: '12', y: '-165', width: '30', height: '85', rx: '3', fill: '#334155', stroke: '#0f172a', 'stroke-width': '2' }, torsoG);
    _h('path', { d: 'M -35 -125 C -10 -145, 10 -105, 35 -125', fill: 'none', stroke: '#ef4444', 'stroke-width': '3' }, torsoG);
    _h('circle', { cx: '0', cy: '-125', r: '8', fill: '#ff1e56' }, torsoG);
  }
  if (v.wetLeftShoulder) {
    _h('path', {
      d: `M 25 -222 C 62 -222, ${shW + 6} -195, ${shW - 4} -125 C 55 -135, 35 -165, 25 -222 Z`,
      fill: '#090d16', opacity: '0.78', stroke: '#38bdf8', 'stroke-width': '1.5', 'stroke-dasharray': '5 3'
    }, torsoG);
  }
  if (v.shoulderBlood) {
    _h('circle', { cx: '-58', cy: '-186', r: '18', fill: '#881337', opacity: '0.85' }, torsoG);
    _h('path', { d: 'M -58 -172 L -62 -130 M -50 -175 L -48 -142', stroke: '#9f1239', 'stroke-width': '4', 'stroke-linecap': 'round' }, torsoG);
  }
  if (v.shoulderBandage || v.tornShoulder) {
    _h('path', {
      d: 'M -82 -212 L -42 -224 L -36 -170 L -84 -176 Z',
      fill: v.shoulderBandage ? '#e2e8f0' : '#7f1d1d',
      stroke: '#0f172a', 'stroke-width': '2'
    }, torsoG);
  }
  if (v.pocketCard) {
    _h('rect', { x: '26', y: '-176', width: '22', height: '28', rx: '2', fill: '#f8fafc', stroke: '#0f172a', 'stroke-width': '1.5', transform: 'rotate(8 37 -162)' }, torsoG);
    _h('circle', { cx: '37', cy: '-164', r: '4', fill: '#0f172a' }, torsoG);
  }

  const torsoRim = _h('path', {
    d: `M 34 -226 C ${shW - 4} -222, ${shW + 10} -195, ${waistW + 10} -12`,
    fill: 'none', stroke: rim.main, 'stroke-width': '4.5', 'stroke-linecap': 'round',
    filter: `url(#${rimFilterId})`
  }, torsoG);

  /* ==================== 3. NECK, BACK HAIR & DISTINCT HEAD SHAPE ==================== */
  const headG = _h('g', { transform: `translate(0, ${bm.headY})` }, bodyG);
  const nw = bm.neckW;

  // Back Hair Layer (rendered behind neck and face)
  if (spec.hair === 'sari_highbun') {
    // High commanding sculpted bun at crown
    _h('circle', { cx: '-8', cy: '-182', r: '26', fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5' }, headG);
    _h('path', { d: 'M -24 -188 C -12 -200, 8 -196, 14 -180', fill: 'none', stroke: spec.hairHi, 'stroke-width': '3' }, headG);
    _h('line', { x1: '-28', y1: '-168', x2: '14', y2: '-168', stroke: '#38bdf8', 'stroke-width': '3', 'stroke-linecap': 'round' }, headG);
  } else if (spec.hair === 'nadia_bob_bangs') {
    // Wavy chin-length bob back volume
    _h('path', {
      d: 'M -48 -125 C -66 -85, -64 -32, -46 -14 C -24 -6, 24 -6, 48 -14 C 64 -32, 64 -85, 48 -125 Z',
      fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
    }, headG);
  } else if (spec.hair === 'dita_long_straight') {
    // Long flowing straight hair draping past shoulders
    _h('path', {
      d: 'M -48 -140 C -62 -85, -64 -5, -56 48 L -26 44 L -24 -25 L 24 -25 L 26 44 L 56 48 C 64 -5, 62 -85, 48 -140 Z',
      fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
    }, headG);
    _h('path', { d: 'M -46 -60 L -48 35 M 46 -60 L 48 35', stroke: spec.hairHi, 'stroke-width': '3', opacity: '0.6' }, headG);
  } else if (spec.hair === 'sarah_shoulder_curls') {
    // Voluminous shoulder-length curls
    _h('path', {
      d: 'M -52 -130 C -72 -95, -68 -50, -56 -22 C -68 -4, -52 24, -34 22 L 34 22 C 52 24, 68 -4, 56 -22 C 68 -50, 72 -95, 52 -130 Z',
      fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
    }, headG);
  } else if (spec.hair === 'rina_glam_updo') {
    // High-volume glamorous blowout swept to one side
    _h('path', {
      d: 'M -44 -145 C -64 -105, -72 -35, -42 28 C -20 30, -14 0, -18 -30 L 42 -60 C 58 -95, 54 -140, 38 -155 Z',
      fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
    }, headG);
  } else if (spec.hair === 'mona_blunt_bangs') {
    // Sleek side ponytail behind ear
    _h('path', { d: 'M -42 -95 C -66 -85, -74 -35, -54 12 C -40 -2, -38 -45, -36 -75 Z', fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.2' }, headG);
  } else if (spec.hair === 'hooded_shadow') {
    _h('path', {
      d: 'M -66 -15 C -76 -95, -58 -175, 0 -184 C 58 -175, 74 -95, 62 -15 Z',
      fill: v.coatShadow, stroke: '#05060a', 'stroke-width': '3'
    }, headG);
  }

  // Neck cylinder + throat cast shadow
  _h('path', {
    d: `M ${-nw} 14 L ${-nw + 2} -36 L ${nw - 2} -36 L ${nw} 14 Z`,
    fill: isSil ? '#0b0e17' : spec.skinShadow, stroke: '#07080c', 'stroke-width': '2'
  }, headG);
  _h('polygon', { points: `${-nw + 2},-32 ${nw - 2},-32 -4,8`, fill: '#08090f', opacity: '0.62' }, headG);

  // Ears & Earrings
  const earX = (spec.headShape === 'broad_square' || spec.headShape === 'heavy_pear') ? 49 : (spec.gender === 'F' ? 41 : 45);
  _h('path', { d: `M ${-earX} -102 C ${-earX - 10} -104, ${-earX - 10} -72, ${-earX + 2} -70`, fill: isSil ? '#0b0d14' : spec.skinShadow, stroke: '#07080c', 'stroke-width': '2' }, headG);
  _h('path', { d: `M ${earX} -102 C ${earX + 10} -104, ${earX + 10} -72, ${earX - 2} -70`, fill: isSil ? '#161a28' : spec.skin, stroke: '#07080c', 'stroke-width': '2' }, headG);

  if (spec.earrings === 'hoop_gold') {
    _h('circle', { cx: String(-earX - 4), cy: '-65', r: '7', fill: 'none', stroke: '#facc15', 'stroke-width': '2.5' }, headG);
    _h('circle', { cx: String(earX + 4), cy: '-65', r: '7', fill: 'none', stroke: '#facc15', 'stroke-width': '2.5' }, headG);
  } else if (spec.earrings === 'pearl_drop') {
    _h('circle', { cx: String(-earX - 3), cy: '-64', r: '4.5', fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': '1' }, headG);
    _h('circle', { cx: String(earX + 3), cy: '-64', r: '4.5', fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': '1' }, headG);
  } else if (spec.earrings === 'stud_silver') {
    _h('circle', { cx: String(-earX - 2), cy: '-70', r: '2.8', fill: '#e2e8f0' }, headG);
    _h('circle', { cx: String(earX + 2), cy: '-70', r: '2.8', fill: '#e2e8f0' }, headG);
  }

  // Distinct Head & Jawline Silhouette
  const headPathD = getHeadOutlinePath(spec.headShape);
  _h('path', {
    d: headPathD,
    fill: `url(#${faceGradId})`,
    stroke: '#07080c',
    'stroke-width': '2.8'
  }, headG);

  // Chiaroscuro left-half shadow plane + halftone texture
  _h('path', {
    d: 'M -44 -132 C -45 -92, -39 -56, -18 -30 L 0 -20 L 0 -160 C -25 -160, -42 -148, -44 -132 Z',
    fill: '#060810', opacity: isSil ? '0.75' : '0.28'
  }, headG);
  _h('path', {
    d: 'M -44 -132 C -45 -92, -39 -56, -18 -30 L -4 -24 L -6 -154 Z',
    fill: `url(#${htId})`, opacity: '0.40'
  }, headG);

  /* ==================== 4. CHEEKBONES, WRINKLES, FACIAL HAIR & NOSE ==================== */
  if (!isSil && !spec.fullBandageFace && !spec.helmetVisor) {
    // Cheekbone shading tailored by face shape
    if (spec.headShape === 'gaunt_tall' || spec.headShape === 'chiseled' || spec.headShape === 'elder_angular') {
      // Sharp hollow cheekbone planes
      _h('polygon', { points: '-39,-88 -17,-78 -25,-50 -41,-66', fill: spec.skinShadow, opacity: '0.68' }, headG);
      _h('polygon', { points: '39,-88 18,-78 26,-54 41,-68', fill: spec.skinHi, opacity: '0.48' }, headG);
      _h('path', { d: 'M -34 -78 L -20 -54 M 34 -78 L 20 -54', stroke: spec.skinShadow, 'stroke-width': '2', opacity: '0.55' }, headG);
    } else if (spec.gender === 'F') {
      // Soft warm feminine cheekbone blush & highlight
      _h('ellipse', { cx: '-27', cy: '-78', rx: '10', ry: '6', fill: '#e11d48', opacity: '0.16' }, headG);
      _h('ellipse', { cx: '27', cy: '-78', rx: '10', ry: '6', fill: '#e11d48', opacity: '0.16' }, headG);
      _h('ellipse', { cx: '29', cy: '-82', rx: '7', ry: '3.5', fill: spec.skinHi, opacity: '0.55', transform: 'rotate(-15 29 -82)' }, headG);
    } else if (spec.headShape === 'heavy_pear' || spec.headShape === 'round_soft') {
      // Fuller cheek contour lines
      _h('path', { d: 'M -38 -72 Q -36 -52 -24 -44 M 38 -72 Q 36 -52 24 -44', fill: 'none', stroke: spec.skinShadow, 'stroke-width': '2.2', opacity: '0.55' }, headG);
    }

    // Forehead wrinkles & nasolabial stern lines for older characters
    if (spec.foreheadWrinkles) {
      _h('path', { d: 'M -22 -134 Q 0 -131 22 -134 M -18 -127 Q 0 -124 18 -127', fill: 'none', stroke: spec.skinShadow, 'stroke-width': '1.8', opacity: '0.75' }, headG);
    }
    if (spec.sternLines) {
      _h('path', { d: 'M -14 -68 Q -24 -56 -24 -44 M 14 -68 Q 24 -56 24 -44', fill: 'none', stroke: spec.skinShadow, 'stroke-width': '2.2', 'stroke-linecap': 'round' }, headG);
    }
    if (spec.beautyMole) {
      _h('circle', { cx: '22', cy: '-58', r: '1.8', fill: '#271712' }, headG);
    }

    // 8 DISTINCT NOSE STYLES
    const ns = spec.noseStyle || 'straight_sharp';
    if (ns === 'aquiline') {
      // Hooked / Roman aristocratic nose bridge
      _h('polygon', { points: '1,-108 -9,-71 3,-65 7,-86', fill: spec.skinShadow, opacity: '0.75' }, headG);
      _h('path', { d: 'M 1 -108 Q 12 -88 7 -69 L -4 -65', fill: 'none', stroke: '#090b10', 'stroke-width': '2.6', 'stroke-linecap': 'round' }, headG);
    } else if (ns === 'broad_strong') {
      // Wide strong nose with flared nostrils
      _h('polygon', { points: '0,-105 -12,-70 0,-66', fill: spec.skinShadow, opacity: '0.7' }, headG);
      _h('path', { d: 'M -9 -69 C -5 -64, 5 -64, 11 -69', fill: 'none', stroke: '#090b10', 'stroke-width': '2.6', 'stroke-linecap': 'round' }, headG);
      _h('line', { x1: '3', y1: '-103', x2: '8', y2: '-71', stroke: spec.skinHi, 'stroke-width': '2.5', 'stroke-linecap': 'round' }, headG);
    } else if (ns === 'button_f') {
      // Delicate small upturned female nose
      _h('path', { d: 'M 1 -96 L 5 -74 Q 1 -70 -4 -73', fill: 'none', stroke: '#090b10', 'stroke-width': '2', 'stroke-linecap': 'round' }, headG);
      _h('circle', { cx: '3', cy: '-75', r: '2.2', fill: spec.skinHi, opacity: '0.8' }, headG);
    } else if (ns === 'slender_f') {
      // Refined narrow female nose
      _h('polygon', { points: '1,-104 -5,-72 1,-69', fill: spec.skinShadow, opacity: '0.55' }, headG);
      _h('path', { d: 'M 2 -104 L 6 -73 L -2 -70', fill: 'none', stroke: '#090b10', 'stroke-width': '2', 'stroke-linecap': 'round' }, headG);
    } else if (ns === 'round_bulb') {
      // Rounded bulbous nose tip
      _h('ellipse', { cx: '1', cy: '-72', rx: '8', ry: '6', fill: spec.skinShadow, opacity: '0.45' }, headG);
      _h('path', { d: 'M -6 -72 C -6 -65, 8 -65, 8 -72', fill: 'none', stroke: '#090b10', 'stroke-width': '2.3', 'stroke-linecap': 'round' }, headG);
    } else if (ns === 'short_youth') {
      _h('path', { d: 'M 2 -98 L 6 -74 L -3 -71', fill: 'none', stroke: '#090b10', 'stroke-width': '2.1', 'stroke-linecap': 'round' }, headG);
    } else {
      // straight_sharp / angular_thin
      _h('polygon', { points: '2,-106 -7,-72 2,-68', fill: spec.skinShadow, opacity: '0.65' }, headG);
      _h('path', { d: 'M 2 -106 L 8 -72 L -4 -68', fill: 'none', stroke: '#090b10', 'stroke-width': '2.4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, headG);
      _h('line', { x1: '3', y1: '-104', x2: '7', y2: '-74', stroke: spec.skinHi, 'stroke-width': '2', 'stroke-linecap': 'round' }, headG);
    }

    // 10 DISTINCT FACIAL HAIR STYLES (Beards, Mustaches, Stubble, Goatees)
    const fh = spec.facialHair || 'none';
    if (fh === 'light_stubble') {
      // Raka / Haryo 5-o'clock shadow along jaw & upper lip
      _h('path', {
        d: 'M -34 -56 C -30 -32, -14 -21, 0 -21 C 14 -21, 30 -32, 34 -56 C 24 -42, 14 -58, 0 -58 C -14 -58, -24 -42, -34 -56 Z',
        fill: '#1e2430', opacity: '0.24'
      }, headG);
    } else if (fh === 'chin_goatee') {
      // Damar / Reza sharp anchor goatee & thin mustache
      _h('path', { d: 'M -15 -57 Q 0 -63 15 -57 Q 0 -54 -15 -57 Z', fill: spec.hairCol }, headG);
      _h('path', { d: 'M -12 -34 L 0 -42 L 12 -34 L 8 -20 L -8 -20 Z', fill: spec.hairCol }, headG);
    } else if (fh === 'short_boxed_beard' || fh === 'lux_beard') {
      // Ardi / Alex / Doni / Bram sculpted full boxed beard & mustache
      const bCol = spec.hairCol;
      _h('path', {
        d: 'M -44 -76 L -34 -50 L -18 -50 L -14 -60 L 14 -60 L 18 -50 L 34 -50 L 44 -76 L 44 -48 L 26 -24 L -26 -24 L -44 -48 Z',
        fill: bCol, opacity: fh === 'lux_beard' ? '0.95' : '0.82', stroke: '#07080c', 'stroke-width': '1.5'
      }, headG);
      // Lip cutout inside beard
      _h('ellipse', { cx: '0', cy: '-48', rx: '16', ry: '8', fill: spec.skin }, headG);
    } else if (fh === 'full_beard_gray') {
      // Dr. Hendra / Purnawirawan Hadi full distinguished gray/white beard & mustache
      _h('path', {
        d: 'M -44 -78 C -46 -45, -34 -18, 0 -14 C 34 -18, 46 -45, 44 -78 L 32 -54 L 18 -62 L -18 -62 L -32 -54 Z',
        fill: '#cbd5e1', stroke: '#475569', 'stroke-width': '2'
      }, headG);
      _h('path', { d: 'M -22 -56 Q 0 -66 22 -56 Q 12 -48 0 -53 Q -12 -48 -22 -56 Z', fill: '#94a3b8', stroke: '#334155', 'stroke-width': '1.5' }, headG);
    } else if (fh === 'thick_mustache') {
      // AKBP Gunawan / Penjaga Museum / Jaksa Arif thick authoritative mustache
      _h('path', {
        d: 'M -22 -53 C -18 -64, -4 -63, 0 -58 C 4 -63, 18 -64, 22 -53 C 14 -50, 6 -53, 0 -55 C -6 -53, -14 -50, -22 -53 Z',
        fill: spec.hairCol, stroke: '#07080c', 'stroke-width': '1.5'
      }, headG);
    } else if (fh === 'scruffy_unshaven') {
      // Hendri / Kevin Mgr / Hendrawan patchy unshaven scruff
      _h('path', {
        d: 'M -40 -62 C -36 -32, -20 -20, 0 -20 C 20 -20, 36 -32, 40 -62 L 28 -44 L -28 -44 Z',
        fill: spec.hairCol, opacity: '0.45', 'stroke-dasharray': '3 2', stroke: spec.hairCol, 'stroke-width': '2'
      }, headG);
    }
  }

  // Bandaged Face / Bruise / Eye Bags
  if (spec.fullBandageFace) {
    for (const by of [-136, -120, -76, -58, -42]) {
      _h('rect', { x: '-45', y: String(by), width: '90', height: '15', rx: '4', fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': '1.5' }, headG);
    }
  }
  if (v.bruise) {
    _h('ellipse', { cx: '26', cy: '-116', rx: '10', ry: '7', fill: '#7f1d1d', opacity: '0.72', transform: 'rotate(-15 26 -116)' }, headG);
  }
  if (spec.eyeBags && !isSil) {
    _h('path', { d: 'M -29 -89 Q -19 -83 -10 -89 M 10 -89 Q 19 -83 29 -89', fill: 'none', stroke: '#4c1d24', 'stroke-width': '2.2', opacity: '0.72' }, headG);
  }

  /* ==================== 5. DISTINCT EYE STYLES, PUPILS & EYEBROWS ==================== */
  const eyesG = _h('g', {}, headG);
  const eyeWhiteCol = isSil ? '#0f172a' : (spec.hollowEyes ? '#e2e8f0' : '#f8fafc');
  const es = spec.eyeStyle || 'sharp_narrow';

  const baseEyeRx = (es === 'round_alert' || es === 'trance_hollow') ? 10.5 : (es === 'sharp_narrow' ? 10.5 : 10);
  const baseEyeRy = (es === 'round_alert' || es === 'trance_hollow') ? 6.8 : (es === 'sharp_narrow' ? 4.4 : 5.6);

  const eyeL = _h('ellipse', { cx: '-19', cy: '-98', rx: String(baseEyeRx), ry: String(baseEyeRy), fill: eyeWhiteCol, stroke: '#07080c', 'stroke-width': '2' }, eyesG);
  const eyeR = _h('ellipse', { cx: '19', cy: '-98', rx: String(baseEyeRx), ry: String(baseEyeRy), fill: eyeWhiteCol, stroke: '#07080c', 'stroke-width': '2' }, eyesG);

  // Female Winged Eyelashes / Hooded Eyelid Folds / Elder Crow's Feet
  if (es === 'almond_lashes' || es === 'soft_lashes') {
    // Defined dark upper lash line with winged outer flick
    _h('path', { d: 'M -31 -100 Q -19 -107 -9 -98 M 9 -98 Q 19 -107 31 -100', fill: 'none', stroke: '#05060a', 'stroke-width': '3.4', 'stroke-linecap': 'round' }, eyesG);
    if (es === 'almond_lashes') {
      _h('path', { d: 'M -29 -99 L -34 -103 M 29 -99 L 34 -103', stroke: '#05060a', 'stroke-width': '2.4', 'stroke-linecap': 'round' }, eyesG);
    }
  } else if (es === 'hooded_stern' || es === 'sharp_narrow') {
    // Upper eyelid crease line
    _h('path', { d: 'M -29 -104 Q -19 -107 -9 -103 M 9 -103 Q 19 -107 29 -104', fill: 'none', stroke: spec.skinShadow, 'stroke-width': '1.8' }, eyesG);
  } else if (es === 'elder_deep') {
    // Crow's feet at outer eye corners
    _h('path', { d: 'M -30 -99 L -36 -102 M -30 -97 L -36 -96 M 30 -99 L 36 -102 M 30 -97 L 36 -96', stroke: spec.skinShadow, 'stroke-width': '1.6', 'stroke-linecap': 'round' }, eyesG);
  }

  const pupilG = _h('g', {}, eyesG);
  if (!isSil) {
    const pR = es === 'trance_hollow' ? '2.0' : (spec.gender === 'F' ? '4.8' : '4.2');
    _h('circle', { cx: '-18', cy: '-98', r: pR, fill: spec.eyeCol || '#0f172a' }, pupilG);
    _h('circle', { cx: '20', cy: '-98', r: pR, fill: spec.eyeCol || '#0f172a' }, pupilG);
    _h('circle', { cx: '-16', cy: '-100', r: '1.6', fill: '#ffffff' }, pupilG);
    _h('circle', { cx: '22', cy: '-100', r: '1.6', fill: '#ffffff' }, pupilG);
    if (es === 'round_alert' || spec.gender === 'F') {
      _h('circle', { cx: '-20', cy: '-96', r: '0.9', fill: '#ffffff' }, pupilG);
      _h('circle', { cx: '18', cy: '-96', r: '0.9', fill: '#ffffff' }, pupilG);
    }
  }

  // Eyebrows (Thickness & arch tailored to gender and character)
  const browW = spec.gender === 'F' ? '3.0' : (spec.build === 'stocky_heavy' || spec.build === 'athletic_broad' ? '5.2' : '4.2');
  const browCol = (spec.facialHair === 'full_beard_gray') ? '#cbd5e1' : spec.hairCol;
  const browL = _h('path', { d: 'M -31 -110 L -8 -107', stroke: browCol, 'stroke-width': browW, 'stroke-linecap': 'round' }, headG);
  const browR = _h('path', { d: 'M 8 -107 L 31 -110', stroke: browCol, 'stroke-width': browW, 'stroke-linecap': 'round' }, headG);
  if (spec.browScar) {
    // Ardi's tactical eyebrow scar slit
    _h('line', { x1: '23', y1: '-114', x2: '21', y2: '-104', stroke: spec.skin, 'stroke-width': '2.4' }, headG);
  }

  /* ==================== 6. DISTINCT MOUTH & LIP STYLES ==================== */
  const mouthG = _h('g', { transform: 'translate(0, -49)' }, headG);
  const ms = spec.mouthStyle || 'male_firm';

  if ((ms === 'female_full' || ms === 'female_soft') && !isSil) {
    // Sculpted upper Cupid's bow & lower lip with natural lip color
    const lCol = spec.lipCol || '#a84452';
    _h('path', {
      d: 'M -14 0 C -9 -5, -3 -4, 0 -2 C 3 -4, 9 -5, 14 0 C 8 6, -8 6, -14 0 Z',
      fill: lCol
    }, mouthG);
    _h('path', { d: 'M -5 2 Q 0 4 5 2', fill: 'none', stroke: '#ffffff', 'stroke-width': '1.2', opacity: '0.45' }, mouthG);
  }

  const mouthClosed = _h('path', {
    d: ms === 'stern_frown' ? 'M -14 3 Q 0 -2 14 3' : (ms === 'thin_smirk' ? 'M -13 1 Q 2 3 15 -3' : 'M -13 0 Q 0 2 14 0'),
    fill: 'none', stroke: '#090b10', 'stroke-width': spec.gender === 'F' ? '2.4' : '3', 'stroke-linecap': 'round'
  }, mouthG);

  if (spec.gender !== 'F') {
    _h('path', { d: 'M -8 5 Q 0 8 8 5', fill: 'none', stroke: spec.skinShadow, 'stroke-width': '2.2', 'stroke-linecap': 'round', opacity: isSil ? '0' : '0.75' }, mouthG);
  }

  const mouthOpen = _h('ellipse', {
    cx: '0', cy: '2', rx: '9', ry: '5',
    fill: '#3b0d14', stroke: '#090b10', 'stroke-width': '2', style: 'display:none'
  }, mouthG);

  if (v.surgicalMask || spec.surgicalMask) {
    _h('path', {
      d: 'M -38 -82 Q 0 -90 38 -82 L 32 -32 Q 0 -22 -32 -32 Z',
      fill: v.outfit === 'knit_sweater' ? '#99f6e4' : '#181b22',
      stroke: '#07080c', 'stroke-width': '2.2'
    }, headG);
  }
  if (spec.blindfolded) {
    _h('rect', { x: '-45', y: '-114', width: '90', height: '28', rx: '4', fill: '#18181b', stroke: '#05060a', 'stroke-width': '2.2' }, headG);
    _h('line', { x1: '-41', y1: '-98', x2: '41', y2: '-98', stroke: '#3f3f46', 'stroke-width': '2' }, headG);
  }

  /* ==================== 7. GLASSES & SIGNATURE EYEWEAR ==================== */
  let glassesGlareG = null;
  if (spec.glasses) {
    const gG = _h('g', {}, headG);
    const isOpaque = spec.glasses === 'opaque_glare' || isSil;
    const strokeCol = spec.glasses === 'thin_cyan' ? '#38bdf8'
                    : spec.glasses === 'thin_magenta' ? '#e879f9'
                    : spec.glasses === 'round_amber' ? '#d97706'
                    : '#cbd5e1';
    const lensFill = isOpaque ? 'rgba(241,245,249,0.90)'
                   : spec.glasses === 'thin_cyan' ? 'rgba(0,240,255,0.18)'
                   : 'rgba(255,255,255,0.12)';
    if (spec.glasses === 'round_amber') {
      _h('circle', { cx: '-19', cy: '-98', r: '14', fill: lensFill, stroke: strokeCol, 'stroke-width': '2.4' }, gG);
      _h('circle', { cx: '19', cy: '-98', r: '14', fill: lensFill, stroke: strokeCol, 'stroke-width': '2.4' }, gG);
    } else {
      _h('rect', { x: '-34', y: '-109', width: '28', height: '20', rx: '3', fill: lensFill, stroke: strokeCol, 'stroke-width': '2.2' }, gG);
      _h('rect', { x: '6', y: '-109', width: '28', height: '20', rx: '3', fill: lensFill, stroke: strokeCol, 'stroke-width': '2.2' }, gG);
    }
    _h('line', { x1: '-6', y1: '-99', x2: '6', y2: '-99', stroke: strokeCol, 'stroke-width': '2.2' }, gG);
    glassesGlareG = _h('g', {}, gG);
    _h('line', { x1: '-28', y1: '-105', x2: '-14', y2: '-92', stroke: '#ffffff', 'stroke-width': isOpaque ? '3.5' : '2', opacity: isOpaque ? '0.95' : '0.7' }, glassesGlareG);
    _h('line', { x1: '12', y1: '-105', x2: '26', y2: '-92', stroke: '#ffffff', 'stroke-width': isOpaque ? '3.5' : '2', opacity: isOpaque ? '0.95' : '0.7' }, glassesGlareG);
  }

  /* ==================== 8. 18 DISTINCT FRONT HAIRSTYLES & HEADGEAR ==================== */
  const hairG = _h('g', {}, headG);
  switch (spec.hair) {
    case 'raka_wolfcut':
      // Raka: Tousled dark wolf-cut with sharp curtain bangs falling across forehead
      _h('path', {
        d: 'M -48 -106 C -58 -150, -34 -186, 2 -184 C 40 -184, 58 -150, 48 -106 C 42 -130, 30 -142, 16 -122 C 10 -136, -2 -146, -14 -116 C -24 -136, -38 -132, -48 -106 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      _h('path', { d: 'M -16 -150 C -24 -128, -16 -108, -6 -98 M 14 -152 C 22 -130, 28 -112, 22 -100', fill: 'none', stroke: spec.hairCol, 'stroke-width': '5.5', 'stroke-linecap': 'round' }, hairG);
      _h('path', { d: 'M -28 -166 C -6 -176, 24 -172, 38 -152', fill: 'none', stroke: spec.hairHi, 'stroke-width': '3.5', 'stroke-linecap': 'round' }, hairG);
      break;

    case 'sari_highbun':
      // Sari: Sleek side-parted hair swept tightly up with one sharp temple strand
      _h('path', {
        d: 'M -43 -106 C -48 -152, -24 -174, 2 -174 C 30 -174, 48 -150, 43 -106 C 34 -138, 12 -148, -14 -144 C -30 -140, -38 -126, -43 -106 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      _h('path', { d: 'M -38 -124 C -36 -104, -40 -86, -35 -72', fill: 'none', stroke: spec.hairCol, 'stroke-width': '3.5', 'stroke-linecap': 'round' }, hairG);
      _h('path', { d: 'M -22 -160 C 0 -168, 22 -160, 34 -142', fill: 'none', stroke: spec.hairHi, 'stroke-width': '3', 'stroke-linecap': 'round' }, hairG);
      break;

    case 'bara_curly_fade':
      // Bara: Shaved fade sides + voluminous curly cloud top
      _h('path', {
        d: 'M -40 -128 C -48 -144, -42 -166, -24 -172 C -18 -186, 4 -188, 16 -176 C 34 -180, 48 -162, 40 -142 C 46 -130, 38 -118, 28 -124 C 16 -136, -16 -138, -28 -124 C -36 -118, -42 -120, -40 -128 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      _h('path', { d: 'M -22 -162 Q -12 -172 -2 -162 M 6 -166 Q 18 -174 26 -160 M -10 -148 Q 2 -156 14 -146', fill: 'none', stroke: spec.hairHi, 'stroke-width': '3', 'stroke-linecap': 'round' }, hairG);
      break;

    case 'ardi_buzz_fade':
      // Ardi / Kurir Hipnosis: Crisp military high-and-tight buzz cut
      _h('path', {
        d: 'M -47 -118 C -49 -152, -30 -170, 0 -170 C 30 -170, 49 -152, 47 -118 L 41 -136 L -41 -136 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.2'
      }, hairG);
      break;

    case 'nadia_bob_bangs':
      // Nadia: Deep side-swept curtain fringe over left brow
      _h('path', {
        d: 'M -44 -96 C -52 -150, -24 -176, 6 -176 C 38 -176, 52 -146, 44 -96 C 36 -130, 22 -146, 8 -144 C -6 -126, -24 -112, -44 -96 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      _h('path', { d: 'M 6 -156 C -10 -140, -24 -124, -38 -112', fill: 'none', stroke: spec.hairHi, 'stroke-width': '4', 'stroke-linecap': 'round' }, hairG);
      break;

    case 'damar_slick_silver':
      // Damar / Alex / Doni: High-volume combed-back pompadour with silver temple streaks
      _h('path', {
        d: 'M -46 -114 C -54 -162, -26 -188, 4 -186 C 36 -186, 54 -158, 46 -114 C 40 -146, 16 -154, -16 -152 C -34 -150, -40 -132, -46 -114 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      _h('path', { d: 'M -44 -134 L -40 -108 M 44 -134 L 40 -108', stroke: spec.hairHi, 'stroke-width': '5', 'stroke-linecap': 'round' }, hairG);
      _h('path', { d: 'M -24 -168 C 0 -178, 24 -172, 36 -154', fill: 'none', stroke: spec.hairHi, 'stroke-width': '3', 'stroke-linecap': 'round' }, hairG);
      break;

    case 'gunawan_receding_gray':
      // Gunawan / Hendrik / Reza: Authoritative M-shaped receding hairline with silver-gray temples
      _h('path', {
        d: 'M -47 -110 C -52 -152, -32 -176, 0 -174 C 32 -176, 52 -152, 47 -110 C 42 -140, 30 -156, 16 -146 L 0 -136 L -16 -146 C -30 -156, -42 -140, -47 -110 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      _h('path', { d: 'M -45 -134 L -42 -102 M 45 -134 L 42 -102', stroke: '#cbd5e1', 'stroke-width': '6.5', 'stroke-linecap': 'round' }, hairG);
      break;

    case 'hendra_balding_crown':
      // Dr. Hendra / Purnawirawan Hadi / Hendrawan: Bare forehead crown with gray/white side hair tufts
      _h('path', {
        d: 'M -48 -100 C -56 -124, -50 -148, -36 -150 L -38 -112 Z M 48 -100 C 56 -124, 50 -148, 36 -150 L 38 -112 Z',
        fill: spec.hairHi, stroke: '#05060a', 'stroke-width': '2.2'
      }, hairG);
      break;

    case 'reyhan_center_curtain':
      // Reyhan / Yoga: Center-parted straight curtain hair framing both temples
      _h('path', {
        d: 'M -46 -98 C -54 -148, -28 -180, 0 -178 C 28 -180, 54 -148, 46 -98 C 36 -116, 18 -134, 0 -154 C -18 -134, -36 -116, -46 -98 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      break;

    case 'gilang_beanie':
      // Gilang: Knit studio beanie cap pulled over forehead
      _h('path', {
        d: 'M -48 -124 C -50 -172, -26 -192, 0 -192 C 26 -192, 50 -172, 48 -124 Z',
        fill: '#27272a', stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      _h('rect', { x: '-49', y: '-136', width: '98', height: '18', rx: '5', fill: '#3f3f46', stroke: '#05060a', 'stroke-width': '2.2' }, hairG);
      break;

    case 'vera_pixie_wave':
      // Vera: Chic asymmetrical short wavy pixie cut
      _h('path', {
        d: 'M -45 -108 C -52 -154, -22 -182, 10 -178 C 40 -176, 54 -148, 44 -112 C 30 -140, 6 -144, -26 -116 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      break;

    case 'mona_blunt_bangs':
      // Mona: Razor-straight horizontal blunt bangs above eyebrows
      _h('path', {
        d: 'M -43 -114 C -46 -156, -24 -176, 0 -176 C 24 -176, 46 -156, 43 -114 L -43 -114 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      _h('line', { x1: '-32', y1: '-136', x2: '32', y2: '-136', stroke: spec.hairHi, 'stroke-width': '3' }, hairG);
      break;

    case 'lina_nurse_cap':
      // Suster Lina: Parted hair + white nurse cap with red cross pin
      _h('path', {
        d: 'M -43 -108 C -48 -150, -24 -172, 0 -172 C 24 -172, 48 -150, 43 -108 C 32 -138, -32 -138, -43 -108 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.4'
      }, hairG);
      _h('polygon', { points: '-32,-164 32,-164 40,-188 -40,-188', fill: '#f8fafc', stroke: '#475569', 'stroke-width': '2' }, hairG);
      _h('path', { d: 'M 0 -182 L 0 -170 M -6 -176 L 6 -176', stroke: '#ef4444', 'stroke-width': '2.8' }, hairG);
      break;

    case 'guard_peaked_cap':
      // Penjaga Museum: Security officer peaked cap with gold emblem
      _h('path', { d: 'M -50 -132 C -54 -172, -28 -192, 0 -192 C 28 -192, 54 -172, 50 -132 Z', fill: '#1e293b', stroke: '#05060a', 'stroke-width': '2.5' }, hairG);
      _h('path', { d: 'M -52 -132 Q 0 -120 54 -132 L 48 -142 L -48 -142 Z', fill: '#090b10', stroke: '#eab308', 'stroke-width': '1.8' }, hairG);
      _h('circle', { cx: '0', cy: '-162', r: '8', fill: '#eab308' }, hairG);
      break;

    case 'helmet_visor':
      _h('path', {
        d: 'M -56 -80 C -60 -150, -35 -184, 0 -184 C 35 -184, 60 -150, 56 -80 L 44 -32 L -44 -32 Z',
        fill: '#11131a', stroke: '#05060a', 'stroke-width': '3'
      }, hairG);
      _h('polygon', { points: '-44,-112 44,-112 36,-82 -36,-82', fill: '#0ea5e9', opacity: '0.35', stroke: '#38bdf8', 'stroke-width': '2' }, hairG);
      _h('circle', { cx: '18', cy: '-97', r: '5', fill: '#ff1e56' }, hairG);
      break;

    case 'dita_long_straight':
    case 'sarah_shoulder_curls':
    case 'rina_glam_updo':
      // Center/side parted feminine front hair framing temples
      _h('path', {
        d: 'M -43 -100 C -48 -150, -24 -176, 0 -176 C 24 -176, 48 -150, 43 -100 C 32 -132, 12 -148, 0 -156 C -12 -148, -32 -132, -43 -100 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      break;

    case 'haryo_sweaty_part':
    default:
      // Sweaty disheveled side part with loose anxious strands
      _h('path', {
        d: 'M -48 -108 C -56 -152, -28 -180, 2 -178 C 34 -178, 54 -148, 48 -108 C 36 -136, 12 -134, -8 -120 C -22 -134, -36 -128, -48 -108 Z',
        fill: spec.hairCol, stroke: '#05060a', 'stroke-width': '2.5'
      }, hairG);
      break;
  }

  if (spec.oneEarHeadphone) {
    _h('path', { d: 'M -50 -102 C -54 -192, 44 -194, 48 -128', fill: 'none', stroke: '#1e293b', 'stroke-width': '8', 'stroke-linecap': 'round' }, headG);
    _h('ellipse', { cx: '-50', cy: '-92', rx: '10', ry: '18', fill: '#0f172a', stroke: '#38bdf8', 'stroke-width': '2' }, headG);
  }

  const headRim = _h('path', {
    d: 'M 32 -158 C 48 -134, 46 -88, 38 -52 L 16 -26',
    fill: 'none', stroke: rim.main, 'stroke-width': '3.6', 'stroke-linecap': 'round',
    filter: `url(#${rimFilterId})`
  }, headG);

  /* ==================== 9. ARMS, HANDS & SIGNATURE PROPS ==================== */
  const armLG = _h('g', { transform: `translate(${-shW + 6}, -205)` }, bodyG);
  _h('path', {
    d: 'M -12 0 L -28 105 L -16 188 L 10 185 L 18 100 L 14 0 Z',
    fill: isSil ? '#080a10' : v.coatShadow, stroke: '#07080c', 'stroke-width': '2.5'
  }, armLG);
  _h('circle', { cx: '-4', cy: '196', r: '12', fill: isSil ? '#0b0e17' : spec.skinShadow, stroke: '#07080c', 'stroke-width': '2' }, armLG);

  const armRG = _h('g', { transform: `translate(${shW - 10}, -202)` }, bodyG);
  _h('path', {
    d: 'M -14 0 L -10 92 L 22 92 L 16 0 Z',
    fill: isSil ? '#121622' : (v.outfit === 'shirt_rolled' ? v.shirt : v.coat),
    stroke: '#07080c', 'stroke-width': '2.5'
  }, armRG);

  const forearmG = _h('g', { transform: 'translate(6, 86) rotate(-38)' }, armRG);
  _h('path', {
    d: 'M -13 0 L -10 82 L 14 82 L 15 0 Z',
    fill: isSil ? '#161b29' : (v.outfit === 'shirt_rolled' ? spec.skin : v.coatHi),
    stroke: '#07080c', 'stroke-width': '2.5'
  }, forearmG);
  const handG = _h('g', { transform: 'translate(2, 88)' }, forearmG);
  _h('circle', { cx: '0', cy: '0', r: '13', fill: isSil ? '#1a2030' : spec.skin, stroke: '#07080c', 'stroke-width': '2.2' }, handG);
  if (v.thumbBandage) {
    _h('rect', { x: '-9', y: '-6', width: '14', height: '9', rx: '3', fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': '1.2' }, handG);
  }

  const propG = _h('g', {}, handG);
  if (propType === 'pen') {
    _h('rect', { x: '-28', y: '-3.5', width: '56', height: '7', rx: '3', fill: '#e2e8f0', stroke: '#0f172a', 'stroke-width': '1.6' }, propG);
    _h('line', { x1: '-8', y1: '-3.5', x2: '-8', y2: '3.5', stroke: '#38bdf8', 'stroke-width': '2.5' }, propG);
    _h('polygon', { points: '28,-3.5 36,0 28,3.5', fill: '#94a3b8', stroke: '#0f172a', 'stroke-width': '1' }, propG);
  } else if (propType === 'watch') {
    _h('line', { x1: '0', y1: '0', x2: '0', y2: '44', stroke: '#cbd5e1', 'stroke-width': '2.2', 'stroke-dasharray': '3 2' }, propG);
    _h('circle', { cx: '0', cy: '56', r: '16', fill: '#e2e8f0', stroke: '#0f172a', 'stroke-width': '2.5' }, propG);
    _h('circle', { cx: '0', cy: '56', r: '12', fill: '#0f172a' }, propG);
    _h('path', { d: 'M 0 56 L 0 47 M 0 56 L 7 56', stroke: '#00f0ff', 'stroke-width': '2', 'stroke-linecap': 'round' }, propG);
  } else if (propType === 'thermos') {
    _h('rect', { x: '-14', y: '-34', width: '28', height: '54', rx: '6', fill: '#cbd5e1', stroke: '#0f172a', 'stroke-width': '2.2' }, propG);
    _h('rect', { x: '-14', y: '-34', width: '28', height: '12', rx: '3', fill: '#334155', stroke: '#0f172a', 'stroke-width': '1.8' }, propG);
    _h('path', { d: 'M -4 -42 Q -10 -54 -2 -64 M 6 -40 Q 12 -52 4 -62', fill: 'none', stroke: '#e2e8f0', 'stroke-width': '2', opacity: '0.65', 'stroke-linecap': 'round' }, propG);
  } else if (propType === 'mirror') {
    _h('rect', { x: '-4', y: '-2', width: '8', height: '26', rx: '3', fill: '#94a3b8', stroke: '#0f172a', 'stroke-width': '1.8' }, propG);
    _h('ellipse', { cx: '0', cy: '-24', rx: '20', ry: '25', fill: '#e2e8f0', stroke: '#0f172a', 'stroke-width': '2.2' }, propG);
    _h('ellipse', { cx: '0', cy: '-24', rx: '15', ry: '20', fill: '#0f172a', stroke: '#38bdf8', 'stroke-width': '1.5' }, propG);
    _h('line', { x1: '-11', y1: '-36', x2: '12', y2: '-11', stroke: '#00f0ff', 'stroke-width': '2' }, propG);
  } else if (propType === 'folder' || propType === 'manuscript') {
    const col = propType === 'manuscript' ? '#f1f5f9' : '#d97706';
    _h('rect', { x: '-24', y: '-38', width: '48', height: '60', rx: '3', fill: col, stroke: '#090b10', 'stroke-width': '2.2' }, propG);
    _h('rect', { x: '-18', y: '-28', width: '36', height: '10', fill: '#ef4444' }, propG);
  } else if (propType === 'tablet') {
    _h('rect', { x: '-26', y: '-42', width: '52', height: '66', rx: '5', fill: '#0f172a', stroke: '#00f0ff', 'stroke-width': '2.5' }, propG);
    _h('path', { d: 'M -18 -18 L -8 -28 L 0 -10 L 10 -32 L 18 -16', fill: 'none', stroke: '#00f0ff', 'stroke-width': '2.5', 'stroke-linecap': 'round' }, propG);
    _h('line', { x1: '-16', y1: '4', x2: '16', y2: '4', stroke: '#38bdf8', 'stroke-width': '3' }, propG);
  } else if (propType === 'uv' || propType === 'flashlight') {
    const beamCol = propType === 'uv' ? '#d946ef' : '#fef08a';
    _h('rect', { x: '-8', y: '-24', width: '16', height: '38', rx: '3', fill: '#1e293b', stroke: '#090b10', 'stroke-width': '2' }, propG);
    _h('polygon', { points: '-8,-24 8,-24 38,-95 -38,-95', fill: beamCol, opacity: '0.28' }, propG);
  } else if (propType === 'origami') {
    _h('polygon', {
      points: '0,-36 28,-14 10,-6 22,12 -4,2 -24,14 -14,-8 -30,-20',
      fill: '#090b10', stroke: '#ff1e56', 'stroke-width': '2', 'stroke-linejoin': 'round'
    }, propG);
    _h('line', { x1: '0', y1: '-36', x2: '-4', y2: '2', stroke: '#475569', 'stroke-width': '1.5' }, propG);
  } else if (propType === 'chess') {
    _h('path', {
      d: 'M -14 10 L 14 10 L 10 0 L 8 -22 L 16 -26 L 6 -42 L -8 -36 L -12 -14 Z',
      fill: 'rgba(224,242,254,0.75)', stroke: '#00f0ff', 'stroke-width': '2'
    }, propG);
  } else if (propType === 'cup') {
    _h('path', { d: 'M -14 -22 L 14 -22 L 11 6 L -11 6 Z', fill: '#11131a', stroke: '#cbd5e1', 'stroke-width': '1.8' }, propG);
    _h('path', { d: 'M -2 -30 Q -6 -40 2 -48', fill: 'none', stroke: '#cbd5e1', 'stroke-width': '1.8', opacity: '0.6' }, propG);
  } else if (propType === 'gun' || propType === 'stunner') {
    _h('path', { d: 'M -6 8 L -6 -16 L 34 -16 L 34 -4 L 8 -4 L 8 14 Z', fill: '#111318', stroke: '#475569', 'stroke-width': '2' }, propG);
    if (propType === 'stunner') {
      _h('circle', { cx: '36', cy: '-10', r: '6', fill: '#00f0ff' }, propG);
    }
  } else if (propType === 'recorder' || propType === 'remote' || propType === 'radio') {
    _h('rect', { x: '-10', y: '-26', width: '20', height: '38', rx: '3', fill: '#18181b', stroke: '#52525b', 'stroke-width': '2' }, propG);
    _h('circle', { cx: '0', cy: '-14', r: '4', fill: '#ff1e56' }, propG);
  } else if (propType === 'camera') {
    _h('rect', { x: '-22', y: '-18', width: '44', height: '30', rx: '4', fill: '#18181b', stroke: '#3f3f46', 'stroke-width': '2' }, propG);
    _h('circle', { cx: '0', cy: '-3', r: '11', fill: '#0f172a', stroke: '#38bdf8', 'stroke-width': '2' }, propG);
  } else if (propType === 'cards') {
    _h('rect', { x: '-16', y: '-32', width: '32', height: '46', rx: '3', fill: '#f8fafc', stroke: '#0f172a', 'stroke-width': '2' }, propG);
    _h('polygon', { points: '0,-18 8,-6 0,-2 -8,-6', fill: '#0f172a' }, propG);
  } else if (propType === 'cuffs') {
    _h('circle', { cx: '-12', cy: '4', r: '11', fill: 'none', stroke: '#94a3b8', 'stroke-width': '3.5' }, propG);
    _h('circle', { cx: '12', cy: '4', r: '11', fill: 'none', stroke: '#94a3b8', 'stroke-width': '3.5' }, propG);
  }

  /* ==================== 10. DETERMINISTIC FRAME ANIMATOR ==================== */
  function animate(t = 0, state = {}) {
    const seed = (charId.charCodeAt(0) * 17 + (charId.charCodeAt(1) || 5) * 31) % 10;
    const breath = Math.sin(t * 2.1 + seed) * 3.2;
    const walkAmp = state.walk || 0;
    const walkBob = walkAmp ? Math.abs(Math.sin(t * 7.5)) * 10 * walkAmp : 0;

    bodyG.setAttribute('transform', `translate(0, ${(breath - walkBob).toFixed(2)})`);
    if (walkAmp > 0) {
      const sw = Math.sin(t * 7.5) * 18 * walkAmp;
      legL.setAttribute('transform', `rotate(${sw.toFixed(1)} -30 0)`);
      legR.setAttribute('transform', `rotate(${(-sw).toFixed(1)} 30 0)`);
    }

    const blinkCycle = (t + seed * 0.41) % 3.7;
    const isBlink = !spec.hollowEyes && ((blinkCycle > 3.52 && blinkCycle < 3.66) || state.blink);
    const eyeRy = isBlink ? 0.7 : (state.emotion === 'shock' ? baseEyeRy + 2.0 : baseEyeRy);
    eyeL.setAttribute('ry', String(eyeRy));
    eyeR.setAttribute('ry', String(eyeRy));

    const lx = Math.max(-1, Math.min(1, state.lookX || 0)) * 4.2;
    const ly = Math.max(-1, Math.min(1, state.lookY || 0)) * 2.0;
    pupilG.setAttribute('transform', `translate(${lx.toFixed(2)}, ${ly.toFixed(2)})`);

    const emo = state.emotion || 'neutral';
    if (emo === 'focused' || emo === 'stern') {
      browL.setAttribute('d', 'M -31 -112 L -8 -104');
      browR.setAttribute('d', 'M 8 -104 L 31 -112');
    } else if (emo === 'anxious') {
      browL.setAttribute('d', 'M -31 -105 L -8 -113');
      browR.setAttribute('d', 'M 8 -113 L 31 -105');
    } else if (emo === 'smirk') {
      browL.setAttribute('d', 'M -31 -109 L -8 -107');
      browR.setAttribute('d', 'M 8 -110 L 31 -116');
      mouthClosed.setAttribute('d', 'M -12 1 Q 2 4 15 -4');
    } else if (emo === 'shock') {
      browL.setAttribute('d', 'M -31 -116 L -8 -116');
      browR.setAttribute('d', 'M 8 -116 L 31 -116');
    } else {
      browL.setAttribute('d', 'M -31 -110 L -8 -107');
      browR.setAttribute('d', 'M 8 -107 L 31 -110');
    }

    if (state.talking) {
      const talkOpen = Math.abs(Math.sin(t * 13.5 + seed)) * 0.7 + Math.abs(Math.cos(t * 8.2)) * 0.3;
      if (talkOpen > 0.28) {
        mouthClosed.style.display = 'none';
        mouthOpen.style.display = 'block';
        mouthOpen.setAttribute('ry', (2.2 + talkOpen * 5.2).toFixed(2));
        mouthOpen.setAttribute('rx', (7.5 + Math.sin(t * 17) * 2.0).toFixed(2));
      } else {
        mouthClosed.style.display = 'block';
        mouthOpen.style.display = 'none';
      }
    } else {
      mouthClosed.style.display = 'block';
      mouthOpen.style.display = 'none';
    }

    const gesture = state.gesture || (propType === 'pen' ? 'spin_pen' : 'idle');
    if (gesture === 'spin_pen' && propType === 'pen') {
      const deg = (t * 220) % 360;
      propG.setAttribute('transform', `rotate(${deg.toFixed(1)})`);
      forearmG.setAttribute('transform', `translate(6, 86) rotate(${(-42 + Math.sin(t * 3) * 4).toFixed(1)})`);
    } else if (propType === 'watch') {
      const swing = Math.sin(t * 3.6) * 22;
      propG.setAttribute('transform', `rotate(${swing.toFixed(1)})`);
      forearmG.setAttribute('transform', 'translate(6, 86) rotate(-58)');
    } else if (gesture === 'point') {
      forearmG.setAttribute('transform', `translate(6, 86) rotate(${(-72 + Math.sin(t * 4) * 3).toFixed(1)})`);
    } else {
      const armSway = Math.sin(t * 2.1 + seed) * 3.5;
      forearmG.setAttribute('transform', `translate(6, 86) rotate(${(-38 + armSway).toFixed(1)})`);
    }

    if (glassesGlareG) {
      const gx = Math.sin(t * 1.8 + seed) * 2.5;
      glassesGlareG.setAttribute('transform', `translate(${gx.toFixed(2)}, 0)`);
    }
  }

  animate(0, opts.initialState || {});

  return {
    id: charId,
    spec,
    variant: varKey,
    el: rootSvg || rootG,
    rootG,
    headG,
    torsoG,
    propG,
    animate,
    setRim(newRimKey) {
      const r = RIM_PALETTE[newRimKey] || RIM_PALETTE.cyan;
      torsoRim.setAttribute('stroke', r.main);
      headRim.setAttribute('stroke', r.main);
    }
  };
}

if (typeof window !== 'undefined') {
  window.CHARACTER_DB = CHARACTER_DB;
  window.EPISODE_CAST_MAP = EPISODE_CAST_MAP;
  window.RIM_PALETTE = RIM_PALETTE;
  window.getEpisodeCast = getEpisodeCast;
  window.getCharacterSpec = getCharacterSpec;
  window.spawnCharacter = spawnCharacter;
}

# Master Character Bible — Seri *"DALANG DI BALIK CERMIN"* (Episode 01–30)

Dokumen ini adalah referensi visual & teknis tunggal (**Single Source of Truth**) yang mengunci desain seluruh karakter utama, antagonis, dan karakter pendukung/tersangka/korban di sepanjang **30 Episode** seri film pendek vertikal (*9:16*) **"DALANG DI BALIK CERMIN"**.

Seluruh karakter ini telah diimplementasikan ke dalam engine visual reusable di [characters-master.js](file:///d:/Project/video-motion/v3/assets/characters-master.js) dan dapat diuji secara interaktif melalui [character-showcase.html](file:///d:/Project/video-motion/assets/characters/character-showcase.html).

---

## 1. Arahan Visual Global (Arcane / Spider-Verse Modern Noir)

- **Gaya Visual:** *Semi-Realist Modern Noir* (terinspirasi *Arcane* & *Spider-Man: Into the Spider-Verse*).
- **Tekstur & Pencahayaan:**
  - Sapuan kuas digital (*painterly brushstrokes*) pada lipatan pakaian dan struktur wajah.
  - Kontras *chiaroscuro* tinggi (3-layer shading: *deep shadow*, *mid-tone*, *specular highlight*).
  - **Dual Rim-Lighting** di tepi siluet karakter: `#00f0ff` (Cyan Forensik), `#ff1e56` (Merah Lampu Rem / Bahaya), `#d946ef` (Magenta Neon Kota), atau `#f59e0b` (Amber Lampu Jalan / Interogasi).
  - Pola *subtle halftone dots* di area bayangan pekat.
- **Zonasi Anti-Overlap (9:16 Vertical Safe Zone):**
  - Zona atas (`Y: 0–280px`) untuk **Teks Layar Kunci (Maksimal 4 Kata)**.
  - Zona bawah (`Y: 1540–1920px`) untuk **Caption Narasi / Subtitle & UI Platform**.
  - Kepala karakter wajib berada di `Y >= 340px` pada *Medium Shot / Wide Shot*, atau teks digeser otomatis mengikuti aturan anti-overlap.

---

## 2. Karakter Utama & Berulang (Core Recurring Cast — 8 Karakter)

| ID Engine | Nama Lengkap & Usia | Peran Utama | Episode Kemunculan | Siluet & Pakaian Standar (Beserta Varian Outfit) | Properti Ikonik (`Prop`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `raka` | **Raka Mahendra** (35) | Konsultan Observasi Perilaku & Bahasa Tubuh (Protagonis) | **Ep 01–30** (Semua Episode) | **Default (`trench`):** Mantel *trench coat* abu-abu arang berkerah tinggi (`#2b2d34`), kemeja gelap tanpa dasi (`#171920`), rambut hitam agak berantakan, tatapan tajam dingin.<br>**Varian `rolled` (Ep 03, 18, 23, 28):** Kemeja gelap lengan digulung.<br>**Varian `formal` (Ep 29):** Setelan jas gelap formal rapi tanpa dasi. | `pen` (Pulpen logam perak yang diputar di jari), `watch` (Jam saku perak antik — Ep 11), `thermos` (Termos perak teh melati — Ep 21, 24, 25, 29, 30), `umbrella` (Payung hitam), `mirror` (Cermin tangan bingkai perak mendiang istri — Ep 29–30). |
| `sari` | **Kompol Sari Wijaya** (39) | Kepala Unit Investigasi Khusus (Rasional, Tegas, Taktis) | **Ep 01–30** (Semua Episode) | **Default (`blazer`):** Blazer biru tua tajam (`#1b2845`), kemeja putih berkerah rapi (`#f0f2f7`), rambut hitam diikat rapi ke belakang (*low bun* tegas).<br>**Varian `tactical` (Ep 21–25, 28):** Jaket taktis lapangan gelap / jas hujan operasional.<br>**Varian `vest` (Ep 27):** Rompi detak jantung berbahan peledak dengan indikator LED merah.<br>**Varian `ceremonial` (Ep 29):** Seragam dinas upacara lengkap kepolisian. | `folder` (Map berkas kasus), `radio` (HT/Radio komunikasi taktis), `gun` (Pistol dinas), `flashlight` (Senter taktis). |
| `bara` | **Bara Pratama** (27) | Analis Forensik Digital, Audio & Kimia | **Ep 01–30** (Semua Episode) | **Default (`hoodie`):** *Hoodie* gelap (`#1f232b`) di balik jaket *utility* hijau zaitun (`#4a5942`), kacamata bingkai tipis memantulkan cahaya layar biru/hijau, *headphone* tergantung di leher. | `tablet` (Tablet/laptop forensik bercahaya cyan), `uv` (Senter UV forensik), `headphones` (Headphone studio). |
| `ardi` | **Iptu Ardi** (32) | Penyidik Senior Lapangan (Loyal pada Sari & Raka) | **Ep 15–30** | **Default (`tactical`):** Tubuh atletis, jaket taktis gelap (`#232730`) di atas kaus abu-abu, sabuk senjata.<br>**Varian `injured` (Ep 15):** Kaus sobek di bahu & memar pelipis akibat penyergapan.<br>**Varian `ceremonial` (Ep 29):** Seragam upacara kepolisian. | `gun` (Pistol taktis), `flashlight` (Senter lapangan), `phone` (Ponsel bukti). |
| `nadia` | **Nadia Kusuma** (31) | Jurnalis Investigasi Independen | **Ep 02–05, 10, 23, 28, 29** | **Default (`leather`):** Jaket kulit cokelat tua (`#4e3325`) di atas kaus hitam, tas selempang kamera kecil, rambut sebahu, tatapan penuh rasa ingin tahu. | `recorder` (Alat perekam suara mini), `notebook` (Buku catatan wartawan), `camera` (Kamera DSLR/mirrorless). |
| `damar` | **Dr. Damar Aditya / "Sang Maestro"** (45) | Psikiater Forensik, Kurator & Arsitek Sindikat *TheMirrorArchitect* | **Ep 02, 05, 10, 12–14, 17–26, 30** | **Default (`suit` — Ep 02, 12–24):** Setelan jas wol abu-abu rapi (`#464b56`), dasi gelap, kacamata bingkai tipis yang memantulkan cahaya hingga menyembunyikan pupil mata.<br>**Varian `shadow` (Ep 05, 10, 14, 17–21):** Siluet gelap dengan kilau kacamata dan cangkir porselen.<br>**Varian `coat` (Ep 22):** Mantel panjang hitam di pelabuhan peti kemas.<br>**Varian `hostage` (Ep 25):** Jas abu-abu kusut tanpa dasi, memegang pistol hitam, bahu kanan terluka tembak.<br>**Varian `prison` (Ep 26, 30):** Seragam tahanan abu-abu gelap (`#353941`) dengan perban di bahu kanan & borgol. | `origami` (Origami burung gagak hitam lipatan 45 derajat), `cup` (Cangkir kopi porselen hitam), `chess` (Bidak kuda catur kaca), `gun` (Pistol hitam — Ep 25). |
| `gunawan` | **AKBP Gunawan** (52) | Kepala Sub-Direktorat (Atasan Sari & Pelindung Finansial Sindikat) | **Ep 20, 28, 29** | **Default (`uniform`):** Seragam dinas lengkap perwira menengah (`#2d333f`) dengan pin emas, tanda pangkat, dan medali kehormatan, rambut beruban di pelipis, wajah keras berwibawa. | `medal` (Medali kehormatan & berkas rahasia), `cuffs` (Borgol di Ep 29). |
| `reyhan` | **Reyhan** (29) | Asisten Dosen Psikologi Kriminal ("Proyek Cermin Kedua") | **Ep 26–28** | **Default (`parka`):** Jaket parka gelap (`#252a34`), kacamata tipis, postur rapi terobsesi. | `stunner` (Alat kejut listrik tegangan tinggi — Ep 26), `gun` (Pistol hitam — Ep 28), `remote` (Pemicu frekuensi — Ep 27). |

---

## 3. Karakter Pendukung, Tersangka & Korban per Episode (28 Karakter Episodik)

| Episode | ID Engine | Nama Karakter & Usia | Peran di Episode | Ciri Visual & Detail Forensik Kunci (Locked Design) |
| :---: | :--- | :--- | :--- | :--- |
| **Ep 01 & 05** | `haryo` | **Haryo** (34) | Suami Dita (Pelapor Palsu) | Kemeja abu-abu muda kusut, jas hitam basah tidak merata di bahu kiri, jam tangan kulit, postur agak membungkuk cemas. |
| **Ep 01–05** | `dita` | **Dita** (29) | Istri Haryo (Desainer Katalog) | *Sweater* rajut abu-abu pucat (`#9ca3af`), rambut diikat rendah rapi, postur tegak tenang tanpa tanda trauma penyekapan. |
| **Ep 03–04** | `hendra_dr` | **Dr. Hendra Gunawan** (52) | Psikolog Forensik Senior (Mentor Raka) | *Sweater* rajut cokelat tua di balik blazer kasual rapi (jaket cokelat muda di Ep 04), kacamata baca bulat, tatapan kelelahan menyembunyikan rahasia. |
| **Ep 03–04** | `kevin_mgr` | **Kevin** (38) | Manajer Keuangan (Korban Pemerasan) | Setelan jas kantor abu-abu (pakaian pasien RS di Ep 04), sering menggosok tengkuk leher, kantung mata tebal. |
| **Ep 06** | `gilang` | **Gilang** (27) | Teknisi Audio Radio Malam | *Sweater* hitam tipis, kacamata anti-radiasi, *headphone* studio miring (telinga kanan terbuka), jari mengetuk *fader*. |
| **Ep 06** | `vera` | **Vera** (30) | Produser Radio Malam | Blus cokelat tua elegan, jam tangan logam yang sering diketuk saat gelisah. |
| **Ep 06** | `raka_host` | **Raka Pratama** (36) | Penyiar Radio Malam (Korban) | Jaket denim gelap di atas kaus hitam di depan mikrofon studio berlabel `ON AIR` merah. |
| **Ep 07** | `yoga` | **Yoga** (26) | Asisten Pribadi Pengacara | Kemeja biru pucat, celana bahan gelap, sepatu kulit hitam dengan noda oli roda gigi mengering di sol kiri. |
| **Ep 07** | `rina` | **Rina** (38) | Istri Klien Miliarder | Blus sutra abu-abu, mantel tipis mewah, sepatu hak tinggi bersih tanpa noda lumpur. |
| **Ep 07** | `doni` | **Doni** (42) | Pengacara Perceraian (Korban) | Setelan jas mewah di kursi kemudi sedan sport hitam dengan sabuk pengaman terpasang. |
| **Ep 08** | `alex` | **Alex** (45) | Pemilik Klub Malam Bawah Tanah | Jas beludru merah marun gelap (`#5a1c28`), kemeja hitam, jam tangan emas tebal, cincin besar. |
| **Ep 08** | `mona` | **Mona** (29) | Pembagi Kartu Profesional (*Dealer*) | Rompi hitam rapi di atas kemeja putih lengan digulung, sarung tangan tipis, gerakan jari sangat presisi. |
| **Ep 08** | `hendrik` | **Hendrik** (48) | Penjudi Kelas Atas (Korban) | Setelan jas malam gelap di meja poker hijau zamrud dengan Kartu As Sekop di saku dada. |
| **Ep 09** | `lina` | **Suster Lina** (35) | Kepala Perawat Klinik Kecantikan | Seragam perawat putih pucat dengan kardigan abu-abu tipis, sering memilin ujung lengan baju. |
| **Ep 09** | `buronan` | **Buronan Tanpa Nama** (48) | Mantan Pejabat Korup Pasca-Operasi | Wajah tertutup perban medis putih tebal (hanya mata cemas terlihat), jaket parka gelap & topi. |
| **Ep 09** | `bram` | **Dr. Bram** (50) | Dokter Bedah Plastik (Korban) | Baju bedah hijau tua (*scrubs*) dan masker medis di ruang operasi klinik privat. |
| **Ep 10** | `hadi` | **Purnawirawan Hadi** (65) | Mantan Kepala Penyidik (Korban) | Kemeja batik gelap / pakaian rumah klasik di ruang kerja kayu Menteng, memegang origami gagak hitam. |
| **Ep 11** | `kevin_saksi` | **Kevin** (29) | Saksi Kunci Korupsi Dana Negara | Kaus abu-abu longgar di *safe house*, tatapan kosong disosiatif, jari telunjuk menekan lutut mengikuti detak jam. |
| **Ep 11** | `sniper` | **Penembak Misterius** (35) | Eksekutor Luar *Safe House* | Jas hujan hitam basah, helm gelap tertutup kaca visor, senapan runduk berperedam dengan bidikan laser merah. |
| **Ep 12** | `putri_hakim` | **Putri Hakim Agung** (19) | Sandera di Gudang Pelabuhan | Jaket kardigan krem pucat, mata tertutup kain gelap, duduk di kursi besi di bawah lampu sorot tunggal. |
| **Ep 13** | `sarah` | **Sarah** (33) | Editor Senior Penerbitan | Blus rajut abu-abu tua, kacamata persegi, memeluk draf naskah cetak tebal di dada. |
| **Ep 13** | `reza` | **Reza Mahendra** (50) | Novelis Kriminal Terkenal (Korban) | Kemeja flanel gelap dan kacamata baca di depan laptop dengan huruf vokal beracun. |
| **Ep 14** | `penjaga_museum` | **Penjaga Malam Museum** (55) | Saksi/Korban di Museum Nasional | Seragam penjaga keamanan malam biru gelap, topi pet, di dekat cangkir kopi tumpah. |
| **Ep 15** | `hendri` | **Hendri** (41) | Mantan Teknisi Forensik Korup | Kaus dalam kusam di balik kemeja flanel kotak-kotak terbuka, bekas karet sarung tangan lateks merah di pergelangan tangan. |
| **Ep 16** | `hendra_panitera` | **Hendra** (38) | Panitera Pengadilan Negeri | Seragam panitera pengadilan dengan plester putih menutupi luka bakar kimia di ibu jari kiri. |
| **Ep 16** | `jaksa_arif` | **Jaksa Arif** (47) | Jaksa Penuntut Umum (Korban) | Toga jaksa hitam-merah resmi di ruang sidang utama, memegang botol air mineral kaca. |
| **Ep 17** | `hendrawan` | **Hendrawan** (54) | Mantan Produser TV (Korban) | Jaket kulit tua di kursi sutradara menghadap layar monitor tabung (CRT) yang menyala statis biru. |
| **Ep 18** | `kurir_hipnosis` | **Pelaku Terhipnosis** (31) | Asisten Lab & Sopir Pribadi | Kemeja polos pucat, tatapan mata kosong tanpa emosi (*"Cermin harus dibersihkan dari debu"*). |
| **Ep 19 & 21** | `kurir_maestro` | **Kurir Utama / Eksekutor Maestro** (34) | Agen Lapangan *TheMirrorArchitect* | Jas hujan gelap bertudung / masker taktis hitam, pisau lipat taktis & ponsel satelit *burner*. |
| **Ep 25** | `maya` | **Maya** (30) | Istri Iptu Ardi (Sandera Hamil Tua) | Pakaian pasien rumah sakit biru muda pucat, duduk di kursi roda lantai 7 RS Pelita Kasih. |

---

## 4. Peta Distribusi Karakter per Episode (Episode 01 – 30)

Setiap episode telah dipetakan secara deterministik di [character-bible.json](file:///d:/Project/video-motion/assets/characters/character-bible.json) dan [characters-master.js](file:///d:/Project/video-motion/v3/assets/characters-master.js) melalui fungsi `getEpisodeCast(episodeNumber)`:

1. **Episode 01 (*Wajah di Kaca Mobil*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `haryo`, `dita` (siluet/foto).
2. **Episode 02 (*Lukisan yang Menangis Darah*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `nadia (leather)`, `damar (suit — sebagai Kurator Damar)`.
3. **Episode 03 (*Pesan di BalikDetak*):** `raka (rolled)`, `sari (blazer)`, `bara (hoodie)`, `nadia (leather)`, `hendra_dr`, `kevin_mgr`.
4. **Episode 04 (*Alibi Sempurna Sang Dokter*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `nadia (leather)`, `hendra_dr`, `kevin_mgr`.
5. **Episode 05 (*Saksi yang Tidak Pernah Ada*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `nadia (leather)`, `haryo`, `dita`, `damar (shadow)`.
6. **Episode 06 (*Suara Terakhir di Udara*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `gilang`, `vera`, `raka_host`.
7. **Episode 07 (*Maut di Kursi Kemudi*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `yoga`, `rina`, `doni`.
8. **Episode 08 (*Kartu Terakhir Sang Bandar*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `alex`, `mona`, `hendrik`.
9. **Episode 09 (*Wajah Kedua Sang Buronan*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `lina`, `buronan`, `bram`.
10. **Episode 10 (*Tanda Tangan Sang Dalang*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `nadia (leather)`, `hadi`, `damar (shadow)`.
11. **Episode 11 (*Kesaksian yang Terkunci*):** `raka (trench + prop:watch)`, `sari (blazer)`, `bara (hoodie)`, `kevin_saksi`, `sniper`.
12. **Episode 12 (*Langkah Kuda di Papan Catur*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `damar (suit + prop:chess)`, `putri_hakim`.
13. **Episode 13 (*Bab Terakhir Sang Novelis*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `damar (suit)`, `sarah`, `reza`.
14. **Episode 14 (*Kebenaran yang Dicuri*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `damar (shadow)`, `penjaga_museum`.
15. **Episode 15 (*Jebakan untuk Sang Pengamat*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `ardi (injured)`, `hendri`.
16. **Episode 16 (*Racun di Ruang Sidang*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `ardi (tactical)`, `hendra_panitera`, `jaksa_arif`.
17. **Episode 17 (*Rekaman Masa Lalu*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `ardi (tactical)`, `hendrawan`, `damar (shadow)`.
18. **Episode 18 (*Memori yang Ditanam*):** `raka (rolled)`, `sari (blazer)`, `bara (hoodie)`, `ardi (tactical)`, `damar (suit)`, `kurir_hipnosis`.
19. **Episode 19 (*Pengkhianat di Dalam*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `ardi (tactical)`, `kurir_maestro`, `damar (shadow)`.
20. **Episode 20 (*Kursi Kosong Sang Atasan*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `ardi (tactical)`, `gunawan (uniform)`, `damar (shadow)`.
21. **Episode 21 (*Buru-Buru di Bawah Hujan*):** `raka (trench + prop:thermos)`, `sari (tactical)`, `bara (hoodie)`, `ardi (tactical)`, `kurir_maestro`, `damar (shadow)`.
22. **Episode 22 (*Pertemuan di AtasKaca*):** `raka (trench)`, `sari (tactical)`, `bara (hoodie)`, `ardi (tactical)`, `damar (coat)`.
23. **Episode 23 (*Kebenaran yang Dipelintir*):** `raka (rolled)`, `sari (tactical)`, `bara (hoodie)`, `ardi (tactical)`, `nadia (leather)`, `damar (suit)`.
24. **Episode 24 (*Suara yang Dipalsukan*):** `raka (trench + prop:thermos)`, `sari (blazer)`, `bara (hoodie)`, `ardi (tactical)`, `damar (suit)`.
25. **Episode 25 (*Skakmat untuk Sang Maestro*):** `raka (trench + prop:thermos)`, `sari (tactical)`, `bara (hoodie)`, `ardi (tactical)`, `damar (hostage)`, `maya`.
26. **Episode 26 (*Senyum di Balik Jeruji*):** `raka (trench)`, `sari (blazer)`, `bara (hoodie)`, `ardi (tactical)`, `damar (prison)`, `reyhan (parka + prop:stunner)`.
27. **Episode 27 (*Detak Jantung di Ujung Waktu*):** `raka (trench)`, `sari (vest)`, `bara (hoodie)`, `ardi (tactical)`, `reyhan (parka + prop:remote)`.
28. **Episode 28 (*Malam Tanpa Bintang*):** `raka (rolled)`, `sari (tactical)`, `bara (hoodie)`, `ardi (tactical)`, `nadia (leather)`, `reyhan (parka + prop:gun)`, `gunawan (uniform)`.
29. **Episode 29 (*Topeng yang Runtuh*):** `raka (formal + prop:mirror)`, `sari (ceremonial)`, `bara (hoodie)`, `ardi (ceremonial)`, `nadia (leather)`, `gunawan (uniform + prop:cuffs)`.
30. **Episode 30 (*Cermin yang Pecah — Finale*):** `raka (trench + prop:mirror)`, `sari (blazer)`, `bara (hoodie)`, `ardi (tactical)`, `damar (prison + prop:origami)`.

---

## 5. Cara Pemakaian di Kode Animasi Episode (`scenes-*.js`)

Engine karakter otomatis tersedia di dalam setiap proyek yang menggunakan `characters-master.js`:

```javascript
// 1. Spawn karakter dengan ID konsisten, varian pakaian, arah hadap, dan rim-light
const raka = spawnCharacter(sceneRoot, 'raka', {
  x: 340,
  y: 1380,          // posisi tumpuan/pinggul bawah (atau sesuaikan shot: 'closeup' | 'medium' | 'full')
  scale: 1.0,
  facing: 1,        // 1 = hadap kanan, -1 = hadap kiri
  variant: 'trench',// 'trench' | 'rolled' | 'formal'
  rim: 'cyan',      // 'cyan' | 'red' | 'magenta' | 'amber'
  prop: 'pen',      // 'pen' | 'watch' | 'thermos' | 'mirror' | 'none'
  shot: 'medium'    // 'closeup' | 'medium' | 'full'
});

// 2. Di dalam fungsi update(t, root, progress) setiap frame:
raka.animate(t, {
  talking: true,       // aktifkan lip-sync natural
  emotion: 'focused',  // 'neutral' | 'focused' | 'stern' | 'anxious' | 'smirk' | 'shock'
  lookX: 0.35,         // arah lirikan pupil (-1 s/d 1)
  lookY: -0.1,
  gesture: 'spin_pen', // 'idle' | 'spin_pen' | 'point' | 'hold_prop' | 'cross_arms'
  walk: 0              // 0 = diam (bernapas), >0 = siklus berjalan
});
```

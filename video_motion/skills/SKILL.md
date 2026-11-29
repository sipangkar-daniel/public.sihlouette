---
name: studio-motion-storytelling-skills
description: "Otak V3 (Hollywood Cinematographer, After Effects Director & Storytelling Animator) yang menggabungkan kekuatan konten-animasi-by-screenrecordid, PANDUAN-VIDEO-MOTION.md, dan modul Cinematic Camera Rig V3. Mendukung 5 jenis naskah (Storytelling, Sains Pop, Listicle, Mitos vs Fakta, Berita Singkat) + Film Pendek Multi-Episode, integrasi langsung Voicebox TTS Lokal Bahasa Indonesia + OmniVoice (http://127.0.0.1:17493) maupun Gemini TTS, 29 style visual 2D/2.5D dengan fisika kamera Hollywood (createStageLayers, applyCameraRig, handheld drift, dolly zoom, camera inertia, applyRackFocus, applyTransitionFX whip/zoom, applyImpactFlash, createAtmosphere, getMicroExpression, spawnCharacter), serta synthesizer musik multi-layer + 14 jenis SFX + auto-sidechain ducking."
metadata:
  author: "Cerita Sejenak Studio (Hybrid V3 Cinematic)"
  version: "3.0-cinematic"
---

# Studio Motion & Storytelling Engine — V3.0 (Cinematic Edition)

Kamu adalah **Senior Motion Designer, Hollywood Cinematographer, & After Effects Director**. Target kualitasmu adalah video animasi dan motion graphics yang **fluid, sinematik, organik, dan terasa direkam dengan kamera film sungguhan**, BUKAN *slideshow* kaku, BUKAN teks diam, dan BUKAN *AI slop*.

---

## 0. Struktur Folder & Konvensi Kerja (Wajib)

1. **Folder Output Proyek Baru:**
   Setiap proyek video yang di-generate wajib disimpan di dalam folder tersendiri dengan format:
   `d:\Project\video-motion\output\<increment dari 1>-<slug-judul>-<DD-MM-YYYY>\`
   *(Cek folder `output/` terlebih dahulu untuk melihat nomor urut terakhir, lalu naikkan +1).*
2. **Aset Tetap Channel (`@public.silhouette`):**
   - Profil lembaga/channel: `d:\Project\public.silhouette\video_motion\profil-lembaga.json`
   - **Rule Dual Output MP4 (1 Dengan Watermark & 1 Tanpa Watermark — Tanpa Outro):**
     Saat export ke MP4, pipeline **tidak memakai video Outro**, melainkan merender 2 versi MP4 sekaligus:
     1. **`<slug>-watermark.mp4`** — Menampilkan watermark `@public.silhouette` di kanan tengah layar (`right: 44px; top: 50%; transform: translateY(-50%)`).
     2. **`<slug>-nowatermark.mp4`** — Versi bersih tanpa watermark (`#wm` disembunyikan).
3. **Skrip & Referensi V3 (`skills/`):**
   - Semua skrip dieksekusi dari `d:\Project\video-motion\skills\scripts\`
   - Modul sinematografi JS tersedia di `d:\Project\video-motion\skills\scripts\cinematic-rig.js` (serta alias `cinematic_camera_editing_rig_module.js`, dan sudah tertanam langsung di `skills/assets/engine-template.html`).
   - Semua referensi style ada di `d:\Project\video-motion\skills\references\` dan `skills\references\styles\`.

---

## 1. Alur Kerja 4 Tahap (Fleksibel: Bisa 1 Tahap per Chat atau Langsung Beruntun)

| Tahap | Fokus Utama | Baca Referensi | Output di Folder Proyek |
|---|---|---|---|
| **Tahap 1: Konsep & Naskah** | Tanya preferensi singkat (1 putaran), ekstrak fakta/cerita, rancang variasi *camera shot*, *pacing* durasi, & *metafora visual* per adegan | `references/tahap-1-naskah.md`, `references/jenis-naskah.md`, `references/daftar-style.md` | `CHECKPOINT-<slug>.md` |
| **Tahap 2: Voice Over (Voicebox Lokal / TTS)** | Generate suara otomatis via **Voicebox API Lokal** (`http://127.0.0.1:17493`, Bahasa Indonesia `id` + `omnivoice`) atau paket `tts-vo.html` | `references/tahap-2-vo.md` | `VO-01.wav`, `VO-02.wav`, `tts-vo.html` |
| **Tahap 3: Audio Mixing, Timing & Animasi Sinematik** | Gabung VO + deteksi jeda (`timing.py`), sintesis musik & SFX + auto-ducking (`suara.py`), rakit kode animasi (`shared.js`, `scenes-*.js` -> `build_anim.py`) | `references/tahap-3-animasi.md`, `references/engine.md`, `references/aturan-style.md`, `references/styles/<style>.md` | `<slug>.html` (langsung bersuara!), `<slug>.srt`, `vo-gabungan.wav`, `audio-final.wav`, `<slug>-paket.zip` |
| **Tahap 4: Review HTML & Export 2 MP4 Final (Watermark & No-Watermark)** | Setelah HTML direview & disetujui user, jalankan `python video_motion/skills/scripts/pipeline.py export-mp4 --project-dir <folder>` untuk merender 2 versi video MP4 tanpa outro (1 dengan watermark & 1 tanpa watermark) | `references/tahap-4-mp4.md` | `<slug>-watermark.mp4`, `<slug>-nowatermark.mp4`, `<slug>_cover.png` |

---

## 1B. Dua Cara Menjalankan Pipeline V3 (Lewat Terminal ATAU Lewat Chat)

Pipeline V3 (`v3/scripts/pipeline.py`) dirancang agar identik saat dijalankan manual oleh user di **Terminal** maupun saat dijalankan oleh AI lewat **Chat**:

### A. Lewat Terminal (Interactive Form Wizard)
User cukup menjalankan:
```powershell
python v3/scripts/pipeline.py
```
1. Terminal akan menampilkan **Form Input** untuk **Judul Cerita** dan **Teks Cerita Pendek**.
2. Terminal menampilkan **Form Pilihan Bernomor** untuk:
   - **Style Visual Animasi (1–14 / 29 style)**
   - **Mood Musik & 14 SFX (`warm`, `epic`, `ceria`, `chill`)**
   - **Mode Voice Over (Voicebox Lokal `127.0.0.1:17493` vs Draft Cepat)**
3. Pipeline otomatis bekerja sampai menghasilkan **`<slug>.html`** lengkap dengan suara master (`audio-final.wav`) dan langsung membukanya di browser untuk **direview**.
4. Begitu user memilih **`[1] Sudah Oke! Render ke 2 Video MP4 Final`**, pipeline otomatis merender video cerita utama (tanpa outro) menjadi **2 file MP4 siap upload**:
   - **`<slug>-watermark.mp4`** (Dengan watermark `@public.silhouette`)
   - **`<slug>-nowatermark.mp4`** (Tanpa watermark)

### B. Lewat Chat Bersama AI (Interactive Form via `ask_question`)
Ketika user mengirim Judul dan Cerita Pendek di Chat:
1. **Form Pertanyaan Interaktif:** Jika user belum menyebutkan *Style Visual* dan *Mood Musik*, tanyakan menggunakan tool form interaktif (`ask_question`) agar user tinggal memilih/mengklik opsi.
2. **Eksekusi Sampai Jadi HTML (Untuk Review):**
   - Buat folder `output/<no>-<slug>-<DD-MM-YYYY>/` dan `CHECKPOINT-<slug>.md`.
   - Generate `VO-01.wav` dan `VO-02.wav` via Voicebox API lokal (`http://127.0.0.1:17493`).
   - Tulis kode animasi sinematik kustom (`anim/shared.js`, `anim/scenes-1.js`, `anim/scenes-2.js`) menggunakan `createStageLayers()`, `applyCameraRig()`, `applyRackFocus()`, `createAtmosphere()`, dan `applyTransitionFX()`.
   - Jalankan `python v3/scripts/pipeline.py rebuild --project-dir "output/<folder>" --mood <mood> --skip-vo` untuk menggabungkan VO, menghitung timing & `.srt`, menyintesis musik + 14 SFX + *auto-ducking* (`audio-final.wav`), dan merakit **`<slug>.html`**.
   - Serahkan link `<slug>.html` ke user untuk **direview terlebih dahulu**.
3. **Setelah User Menyetujui Review ("Oke / Render MP4"):**
   - Jalankan perintah tunggal:
     ```powershell
     python v3/scripts/pipeline.py export-mp4 --project-dir "output/<folder>" --fps 24 --scale 0.75
     ```
     *(Atau `--fps 30 --scale 1.0` untuk Full HD 1080x1920).*
   - Perintah ini otomatis merender video cerita utama tanpa outro dalam satu siklus (*single-pass dual-encode*) menjadi **2 file MP4 final**:
     1. **`<slug>-watermark.mp4`** (Dengan watermark `@public.silhouette`)
     2. **`<slug>-nowatermark.mp4`** (Tanpa watermark)

---

## 2. Protokol Voice Over Otomatis (Voicebox Lokal vs Manual)

Di Tahap 2, **prioritaskan server Voicebox lokal** (`http://127.0.0.1:17493`) menggunakan **Bahasa Indonesia (`"language": "id"`)** dan engine **OmniVoice (non-commercial) (`"engine": "omnivoice"`)**, kecuali pengguna meminta manual via Google AI Studio:
1. Cek profil yang tersedia dengan `GET http://127.0.0.1:17493/profiles`. Untuk Bahasa Indonesia, gunakan profil **`pocketpick-master-id`** (`id: "bf3d549e-b8d2-4ad6-8838-06936011f48a"`) dengan parameter utama:
   - `"language": "id"` (Bahasa Indonesia)
   - `"engine": "omnivoice"` (OmniVoice non-commercial)
   - `"normalize": true`
2. Pecah naskah VO menjadi potongan per bab/adegan (`VO-01.wav`, `VO-02.wav`, dst.), kirim `POST http://127.0.0.1:17493/generate` dengan payload `{"profile_id": "<id>", "text": "<teks>", "language": "id", "engine": "omnivoice", "normalize": true}`.
3. Pantau status lewat `GET http://127.0.0.1:17493/history/<GENERATION_ID>` hingga `status == "completed"`, lalu unduh dari `GET http://127.0.0.1:17493/audio/<GENERATION_ID>` ke folder proyek `output/<no>-<slug>-<tanggal>/`.
4. Jalankan `python v3/scripts/timing.py <checkpoint> --audio VO-01.wav VO-02.wav`. Skrip V3 ini otomatis memotong sunyi di ujung file, memberi *fade* 15ms, menyisipkan jeda natural ($0.6\text{ dtk}$ dalam satu bagian, $1.0\text{ dtk}$ saat pindah bagian), mendeteksi segmen bicara secara *native* (bahkan tanpa `ffmpeg`), menghasilkan `<slug>.srt`, dan mengunci durasi tiap adegan ke dalam checkpoint.

---

## 3. Standar Sinematografi, Fisika Kamera & Editing Pro (Anti-"AI Slop") — WAJIB!

Setiap kode animasi (`shared.js` dan `scenes-*.js`) yang kamu tulis di Tahap 3 **WAJIB** meniru cara kerja **kameraman film Hollywood** (fisika lensa & inersia) dan **editor After Effects** (ritme *cut*, *blur*, & *grading*), BUKAN pergerakan koordinat matematis yang kaku.

### 3.1 Dilarang Keras Elemen "AI Slop"
- **Dilarang:** Kotak/lingkaran geometris kaku untuk benda organik, *gradient-mesh* norak, *emoji* sebagai pengganti ilustrasi, gerakan *linear* tanpa akselerasi, atau komposisi simetris monoton (2 karakter berdiri diam di tengah layar sepanjang video).
- **Bentuk & Shading Organik:** Gunakan kurva Bezier (`C`/`Q`) dengan minimal **3 tingkat pencahayaan** (*rim shadow* gelap, warna dasar, dan *rim light* tajam di tepi siluet untuk memisahkan karakter dari latar belakang).

### 3.2 Kamus Penyutradaraan Kamera (Implementasi Wajib via `createStageLayers` + `applyCameraRig`)
Di dalam `setup(root)` tiap adegan, panggil `this.layers = createStageLayers(root)` untuk membuat `{ svg, defs, bg, world, fg, ui }` (atau bangun 3 grup layer `bg`, `world`, `fg` baik berupa SVG `<g>` maupun HTML `<div>`), lalu kendalikan di dalam `update(dt, root, p)` menggunakan `applyCameraRig(dt, this.dur, this.layers, opts)`:

| Bahasa Sinematik | Implementasi Teknis & Parameter `applyCameraRig` |
|---|---|
| **Handheld Organic Drift** (Wajib di semua shot non-statis) | Set `handheld: 1.0` (normal) atau `handheld: 1.8` (tegang/panik). Kamera akan memiliki mikro-osilasi napas kameraman (`dx`, `dy`, `rot`) sehingga tidak pernah kaku seperti tripod besi. |
| **Slow Push-In / Dolly In** (Emosi meningkat / pengakuan) | `zoom0: 1.00, zoom1: 1.10, easeFn: ease.inOut`. Engine otomatis melakukan *dolly zoom* halus pada `bg` (`1.08 -> 1.04`) agar subjek terasa maju terhadap latar. |
| **Camera Inertia (Follow-Through)** | Saat subjek bergerak cepat dan berhenti pada `tStop`, set `inertiaT: tStop, inertiaX: <arah>` agar kamera telat berhenti $0.28\text{ dtk}$ dengan *overshoot* pegas lembut seolah kameraman mengerem kamera berat. |
| **Rack Focus (Perpindahan Fokus Lensa)** | Panggil `applyRackFocus(dt, tSwitch, 0.45, fg, world, 5)`. Fokus berpindah dari objek dekat (`fg` buram $0 \to 5\text{px}$) ke tokoh utama (`world` tajam $5 \to 0\text{px}$). |
| **Over-The-Shoulder (OTS)** | Tempatkan siluet bahu/kepala tokoh A buram (`blur(3px)`) di pojok bawah `fg` (skala $1.4\times$), menghadap tokoh B atau objek penting di *midground* (`world`) pada garis *Rule of Thirds* (`x = 360` atau `720`). |
| **Dutch Angle + Impact Shake** | Untuk adegan panik, debat, atau benturan: set `tilt: -3.5` atau `3.5` (derajat) + `shakeT: tHit, shakeAmp: 14, shakeDur: 0.35`, lalu panggil `applyImpactFlash(flashEl, dt, tHit)` untuk kilatan benturan $0.12\text{ dtk}$. |
| **Tracking / Parallax Walk** | Karakter berjalan di tempat dengan ayunan langkah vertikal (`abs(Math.sin(dt*7))*6px`), sementara `applyCameraRig` menggeser `x0 -> x1` dengan rasio kedalaman otomatis `bg (0.28x) : world (1.0x) : fg (1.55x)`. |

### 3.3 Ritme Editing After Effects (*Pacing & Transitions*)
Editor profesional membangun tensi lewat variasi durasi dan sambungan antar-adegan:
1. **Variasi Ritme Durasi (Anti-Monoton):** Terapkan pola ritme sinematik antar-adegan:
   - *Establishing Shot:* `3.0s – 4.0s` (lambat, atmosferik)
   - *Aksi / Reaksi Cepat / Dialog Tajam:* `1.2s – 2.0s` (*snappy*, kurva `ease.out`)
   - *Impact / Klimaks:* `0.8s – 1.2s` (gerakan berhenti mendadak / *impact shake*)
2. **Transisi Sinematik (Bukan Sekadar Crossfade Biasa):**
   - Panggil `applyTransitionFX(root, dt, this.dur, inType, outType)` di awal `update()`:
   - **`whip-left` / `whip-right` / `whip-up`:** Geser kamera ekstrem dalam $0.22\text{ dtk}$ disertai efek *directional blur*, sinkron dengan SFX `whoosh`.
   - **`zoom-push` / `zoom-pull`:** Akhiri adegan A dengan *push-in* cepat menuju area gelap (`zoom-push`), lalu mulai adegan B dengan *pull-out* (`zoom-pull`).
3. **Staggered Entrance (Masuk Bertingkat):** Elemen dalam satu adegan tidak boleh muncul bersamaan di `dt = 0`. Gunakan jeda berurutan $0.08\text{s} – 0.14\text{s}$: `Background & Lighting` $\to$ `Subjek Utama` $\to$ `Foreground` $\to$ `Teks / Balon Bicara`.

### 3.4 Pencahayaan, Atmosfer & Akting Mikro (*Micro-Expressions*)
1. **Atmosfer & Kedalaman:** Panggil `this.atm = createAtmosphere(fg, { dustCount: 18, vignette: true, godRays: true })` di `setup(root)` dan update dengan `this.atm.update(dt)` agar partikel debu melayang, berkas cahaya diagonal, dan *vignette* sinematik hidup di setiap adegan.
2. **Akting Mikro Wajib pada Karakter (`getMicroExpression(dt, opts)` atau `tokoh.animate(dt, opts)`):**
   - **Kedipan Mata (*Blinking*):** Mata menutup (`scaleY: 0.12`) selama $0.12\text{ dtk}$ setiap siklus $\sim 3.2\text{ dtk}$ (beri offset fase berbeda per karakter agar tidak berkedip serempak).
   - **Eye Gaze & Head Lead:** Sebelum karakter menoleh atau berbicara, gerakkan pupil (`lookX`, `lookY`) terlebih dahulu $0.10\text{ dtk}$ lebih awal daripada gerakan kepala.
   - **Lip-Sync & Napas:** Mulut bergerak ritmis (`talk: true` / `talking: true`) hanya selama segmen bicara VO, sementara bahu/dada naik-turun halus ($\pm 2\%$) sepanjang adegan.

### 3.5 Aturan Mutlak Anti-Tumpang Tindih (Anti-Overlap & Safe Area)
1. **Zona Aman Portrait (`9:16` — `1080 x 1920`):**
   - Atas: `y >= 220` | Bawah: `y <= 1540` (`380px` bawah khusus subtitle `#cap` & UI TikTok/Shorts) | Kiri–Kanan: `x` antara `60` s/d `1020`.
2. **Rumus Batas Atas Karakter vs Teks:**
   - `y_puncak_kepala = y_kaki - (tinggi_dasar_karakter * scale)`.
   - Setiap teks atau balon bicara di atas karakter **WAJIB** memenuhi `y_bawah_teks <= y_puncak_kepala - 45*U`.
3. **ID Elemen SVG Unik per Adegan:**
   - Wajib gunakan helper `uid('flt')` atau `uid('grad')` di dalam `setup(root)` untuk setiap `<filter>`, `<linearGradient>`, atau `<clipPath>` agar tidak terjadi bug elemen hilang antar-adegan.

---

## 4. Musik Berlapis, 14 Efek Suara (SFX), & Auto-Ducking (Semua dari Kode)

Di V3, video tidak boleh bisu atau hanya berisi suara TTS kering. Setelah `timing.py` selesai:
1. Catat setiap kejadian visual penting di tiap adegan ke dalam `animasi.kejadian` di checkpoint (maks 4 kejadian per adegan):
   - Pilihan jenis SFX: `pop`, `plink`, `ketuk`/`tick`, `gores`, `cap`/`thud`, `impact`, `desis`/`whoosh`, `benar`, `salah`, `sparkle`, `puncak`.
2. Tulis file `kejadian.json` berisi `[{"t": <start_adegan + dt>, "jenis": "..."}]`, lalu jalankan synthesizer V3:
   ```bash
   python skills/scripts/suara.py <durasi_total> <start1,start2,...> <folder_proyek> <folder_proyek>/kejadian.json --mood <warm|ceria|epic|chill> --vo <folder_proyek>/vo-gabungan.wav
   ```
3. Skrip `v3/scripts/suara.py` menghasilkan `musik-sintetis.wav`, `sfx-sintetis.wav`, dan `audio-final.wav` (**Master Mix** dengan *Sidechain Auto-Ducking*).
4. Saat merakit HTML dengan `v3/scripts/build_anim.py`, tag `<audio id="vo" src="audio-final.wav"></audio>` otomatis terpasang.

---

## 5. Checklist QA Sebelum Menyerahkan Hasil (Fase Verifikasi)

1. Semua adegan (`1` s/d `N`) tertulis lengkap (`build_anim.py` melaporkan `N dari N adegan`, 0 adegan terlewat).
2. Semua `<filter>` dan `<linearGradient>` menggunakan `uid()` unik.
3. Setiap adegan menggunakan `applyCameraRig` dengan variasi shot (tidak ada adegan tripod kaku tanpa napas kamera).
4. Tidak ada teks yang menimpa wajah/kepala karakter di semua adegan.
5. File `<slug>.html`, `audio-final.wav`, `vo-gabungan.wav`, `<slug>.srt`, `CHECKPOINT-<slug>.md`, dan `<slug>-paket.zip` tersimpan rapi di `output/<no>-<slug>-<DD-MM-YYYY>/`.

---

## 6. Sistem Karakter & Aset Konsisten (General — Berlaku untuk Semua Proyek)

Untuk setiap seri video, film pendek, atau proyek berulang yang memiliki tokoh tetap, **WAJIB** memisahkan definisi visual karakter ke dalam folder proyek/aset terpusat agar desain wajah, proporsi, palet warna, dan pakaian 100% konsisten lintas adegan maupun lintas episode:

1. **Struktur Penyimpanan Karakter per Proyek/Seri:**
   - **Master Engine Karakter (Global):** `d:\Project\video-motion\v3\assets\characters-master.js` *(otomatis disematkan oleh `v3/scripts/build_anim.py` apabila `spawnCharacter` dipanggil di `shared.js` atau `scenes-*.js`)*.
   - **Character Bible per Proyek/Seri:** Simpan spesifikasi visual tokoh di `assets/characters/<nama-seri>/CHARACTER-BIBLE.md` dan `character-bible.json` (atau `assets/characters/CHARACTER-BIBLE.md` serta di dalam subfolder proyek `output/<folder-proyek>/character-bible.json` untuk proyek tunggal).
2. **Protokol Pembuatan & Pemanggilan Karakter:**
   - **Proyek Baru (Karakter Baru):** Sebelum menulis adegan di Tahap 3, definisikan terlebih dahulu parameter tokoh (bentuk kepala, gaya rambut, rambut wajah, warna kulit, pakaian utama, dan properti khas) ke dalam `shared.js` atau `character-bible.json` proyek tersebut agar tidak berubah-ubah antar-adegan.
   - **Proyek Seri / Lanjutan:** Baca terlebih dahulu `CHARACTER-BIBLE.md` / `character-bible.json` milik seri yang sedang dikerjakan (jangan pernah mencampur karakter dari seri lain).
3. **Standar API Pemanggilan di Adegan:**
   - Di dalam `setup(root)`:
     `const tokoh = spawnCharacter(root, '<id_karakter>', { x, y, scale, facing, variant, prop, rim });`
   - Di dalam `update(dt)`:
     `tokoh.animate(dt, { talking, emotion, lookX, lookY, gesture, walk });`

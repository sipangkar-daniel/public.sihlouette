# Public Silhouette (`@public.silhouette`) — Modular Multi-Agent Video Motion Studio

Sistem **Modular Multi-Agent AI** untuk meriset, memverifikasi fakta sejarah, menulis naskah storytelling pendek (`9:16` — TikTok, YouTube Shorts, Instagram Reels), menyintesis Voice Over + Musik + 14 SFX Auto-Ducked, merancang animasi sinematik HTML5/SVG, hingga merender video **MP4 Full HD** secara otomatis.

> **🤖 Catatan untuk AI Agent (Antigravity / Gemini CLI / Claude Code / Cursor):**
> Jika user baru saja melakukan `git clone` atau `fork` repositori ini dan meminta kamu melakukan setup awal, **jalankan perintah pada bagian [⚡ Quick Setup (One-Command Bootstrap)](#-quick-setup-one-command-bootstrap)** dan verifikasi menggunakan `python video_motion/skills/scripts/render_mp4.py --check`.

---

## 🗂️ Arsitektur Folder Modular

Setiap agent (`script_writer/` dan `video_motion/`) dirancang **100% independen & portabel** (hanya berisi `GEMINI.md` dan `skills/`). Seluruh hasil naskah dan render video dikumpulkan terpusat di dalam folder `output/`:

```text
public.silhouette/
├── GEMINI.md                     # Rules Orkestrasi Multi-Agent (Root)
├── README.md                     # Panduan Setup, Prasyarat Tools, & Penggunaan
├── requirements.txt              # Daftar pustaka Python yang diperlukan
│
├── script_writer/                # 🕵️ AGENT 1: Motion Video Scriptwriter
│   ├── GEMINI.md                 # Rules khusus Agent 1 (Rekomendasi 2-3 teknik di awal)
│   └── skills/                   # 7 Storytelling Skills + 5 Support Skills (Portabel)
│       ├── blind-item/
│       ├── in-medias-res/
│       ├── open-loop/
│       ├── contrarian-myth-busting/
│       ├── rashomon-pov/
│       ├── escalating-stakes/
│       ├── micro-cliffhanger-ambiguous-ending/
│       ├── fact-checker/
│       ├── grill-me/
│       ├── humanizer/
│       ├── scrapling/
│       └── yt-dlp/
│
├── video_motion/                 # 🎬 AGENT 2: Studio Motion & Storytelling Director V3
│   ├── GEMINI.md                 # Rules khusus Agent 2
│   ├── profil-lembaga.json       # Konfigurasi identitas & watermark channel
│   └── skills/                   # Engine V3, 29 Style Visual, & Pipeline Scripts
│       ├── SKILL.md
│       ├── assets/               # Engine template HTML, Character Bible, & rig kamera
│       ├── references/           # Panduan 4 tahap & 29 referensi style animasi
│       └── scripts/              # pipeline.py, render_mp4.py, suara.py, timing.py, dll.
│
├── shared_bridge/                # 🌉 JEMBATAN DATA ANTAR-AGENT
│   ├── handoff_script.json       # Kontrak data JSON (Agent 1 -> Agent 2)
│   ├── handoff_to_motion.py      # Konverter otomatis ke folder output/video_motion/
│   ├── docker_n8n_helper.py      # Helper CLI untuk integrasi Docker n8n & Telegram
│   └── n8n_telegram_workflow.json
│
└── output/                       # 📦 OUTPUT TERPUSAT SELURUH AGENT
    ├── script_writer/            # Hasil dokumen naskah & Lembar Cek Fakta (.md)
    └── video_motion/             # Hasil render proyek video motion (.html, .wav, .mp4)
```

---

## 🛠️ Prasyarat & Tools yang Diperlukan (Prerequisites)

Sebelum menjalankan project untuk pertama kali, pastikan komputer (atau Agent AI kamu) menginstal daftar tools berikut:

### 1. Core Runtime (Wajib)
| Tool | Versi Minimal | Fungsi Utama | Cara Cek |
| :--- | :--- | :--- | :--- |
| **Python** | `>= 3.10` (`3.11+` disarankan) | Menjalankan seluruh skrip pipeline (`pipeline.py`, `timing.py`, `suara.py`, `render_mp4.py`, `handoff_to_motion.py`) | `python --version` |
| **Git** | `>= 2.30` | Clone/fork repositori | `git --version` |
| **Browser Chromium / Edge / Chrome** | Terbaru | Digunakan oleh Playwright Headless (`render_mp4.py`) untuk merekam animasi HTML/SVG frame-by-frame menjadi video MP4 | Otomatis memakai Microsoft Edge / Google Chrome lokal atau `playwright install chromium` |
| **FFmpeg** | Terbaru (atau via `imageio-ffmpeg`) | Menggabungkan frame JPEG + audio WAV menjadi video H.264 `.mp4` serta menempelkan overlay watermark cepat | `ffmpeg -version` *(atau otomatis dari paket Python `imageio-ffmpeg`)* |

### 2. Python Packages (Wajib untuk Render Video & Riset)
Seluruh paket Python yang dibutuhkan sudah didaftarkan di `requirements.txt`:
- **`playwright`** — Headless browser controller untuk merender frame animasi HTML5/SVG pada 24/30 FPS.
- **`Pillow` (PIL)** — Membuat layer overlay watermark transparan (`@public.silhouette`) dan *contact sheet* preview frame.
- **`imageio-ffmpeg`** — Menyediakan binary `ffmpeg` otomatis jika di OS belum terinstal `ffmpeg` global.
- **`yt-dlp`** *(Opsional - untuk Agent 1)* — Mencari referensi video dokumenter dan mengekstrak subtitle/transkrip saat riset fakta sejarah.
- **`scrapling[ai]`** *(Opsional - untuk Agent 1)* — Mengekstrak artikel web/ensiklopedia saat riset mendalam.

### 3. Voice Over Engine (Pilih Salah Satu)
- **Opsi A — Server Voicebox Lokal (`jamiepine/voicebox` + Patch Bahasa Indonesia `id`):**
  - Berjalan di `http://127.0.0.1:17493` menggunakan engine **`omnivoice`** dan bahasa **`id` (Indonesian)**.
  - Karena di repositori asli [`https://github.com/jamiepine/voicebox`](https://github.com/jamiepine/voicebox) pilihan **Bahasa Indonesia (`id`)** belum dibuka di validasi kode mereka, ikuti panduan khusus di bagian **[🎙️ Setup Voicebox Lokal & Cara Mengaktifkan Bahasa Indonesia (`id`)](#️-setup-voicebox-lokal--cara-mengaktifkan-bahasa-indonesia-id)** di bawah (sudah disediakan skrip auto-patch 1 detik!).
- **Opsi B — Mode Tanpa Voicebox (`--skip-vo` / File WAV Eksternal):**
  - Jika temanmu **belum menginstal Voicebox**, project ini **tetap bisa langsung jalan 100%!**
  - Gunakan flag `--skip-vo` untuk memakai estimasi durasi otomatis + musik sintetis + 14 SFX, atau taruh rekaman suara `.wav` apa saja dengan nama `VO-01.wav` di folder proyek `output/video_motion/<folder>/`.

---

## 🎙️ Setup Voicebox Lokal & Cara Mengaktifkan Bahasa Indonesia (`id`)

Secara bawaan, repositori resmi **[`jamiepine/voicebox`](https://github.com/jamiepine/voicebox)** menggunakan model **OmniVoice (`k2-fsa/OmniVoice`)** yang sebenarnya **sudah menguasai 600+ bahasa termasuk Bahasa Indonesia (`id`)**, tetapi pembuat Voicebox lupa mendaftarkan kode `'id'` di dalam regex validasi backend (`backend/models.py`), daftar bahasa model (`backend/backends/__init__.py`), dan dropdown UI (`app/src/lib/constants/languages.ts`). Akibatnya, jika tidak di-patch, request `language: "id"` akan ditolak dengan error `422 Unprocessable Entity`.

Berikut panduan lengkap dari **Clone Voicebox -> Auto-Patch Bahasa Indonesia -> Menjalankan Server Lokal**:

### Langkah 1: Clone Repositori `jamiepine/voicebox`
Clone Voicebox di luar folder `public.silhouette` (misalnya sejajar di folder `Project/`):
```powershell
git clone https://github.com/jamiepine/voicebox.git ../voicebox
```

### Langkah 2: Aktifkan Bahasa Indonesia (`id`) di Voicebox
Kamu bisa menjalankan **Skrip Auto-Patcher** yang sudah kami sediakan di project ini (cukup 1 perintah), **ATAU** mengedit 3 file secara manual:

#### Cara Cepat (Otomatis dengan `patch_voicebox_id.py`):
Dari dalam folder `public.silhouette/`, jalankan:
```powershell
python shared_bridge/patch_voicebox_id.py --voicebox-dir "../voicebox"
```

#### Cara Manual (Jika Ingin Tahu Apa Saja yang Diubah):
1. **`backend/models.py`**:
   Tambahkan `|id` di dalam regex `pattern` bahasa pada `VoiceProfileCreate`, `GenerationRequest`, dan `SpeakRequest`:
   ```python
   SUPPORTED_LANGUAGE_PATTERN = (
       "^(zh|en|ja|ko|de|fr|ru|pt|es|it|he|ar|da|el|fi|hi|id|ms|nl|no|pl|sv|sw|tr)$"
   )
   ```
2. **`backend/backends/__init__.py`**:
   Di dalam fungsi `_get_non_qwen_tts_configs()` (konfigurasi `omnivoice` / `chatterbox_multilingual`), tambahkan `"id",` tepat di atas `"ms",`:
   ```python
                   "fi",
                   "hi",
                   "id",
                   "ms",
   ```
3. **`app/src/lib/constants/languages.ts`**:
   Tambahkan `id: 'Indonesian',` di objek `ALL_LANGUAGES` dan `'id',` di dalam array `ENGINE_LANGUAGES` (khususnya pada engine `omnivoice`):
   ```typescript
   export const ALL_LANGUAGES = {
     // ...
     hi: 'Hindi',
     id: 'Indonesian',
     it: 'Italian',
     // ...
   };
   ```

### Langkah 3: Instal Dependency Backend Voicebox & Jalankan Server di Port `17493`
Masuk ke folder `voicebox` yang sudah di-patch, buat environment Python-nya, dan nyalakan server backend:

```powershell
cd ../voicebox

# 1. Buat & aktifkan virtual environment khusus Voicebox (disarankan Python 3.11 / 3.12)
python -m venv .venv
.\.venv\Scripts\Activate.ps1

# 2. Instal PyTorch (gunakan versi CUDA jika punya GPU NVIDIA, atau CPU jika tanpa GPU)
# Contoh untuk GPU NVIDIA (CUDA 12.4):
pip install torch torchaudio --index-url https://download.pytorch.org/whl/cu124

# 3. Instal seluruh dependency backend Voicebox + OmniVoice
pip install -r backend/requirements.txt
pip install omnivoice

# 4. Jalankan Server API Voicebox di port 17493
python -m uvicorn backend.main:app --host 127.0.0.1 --port 17493
```
*(Catatan: Jika kamu menggunakan aplikasi desktop Tauri Voicebox yang sudah di-build atau menggunakan binary CUDA `%APPDATA%\sh.voicebox.app\backends\cuda\voicebox-server-cuda.exe`, pastikan binary tersebut di-build dari kode yang sudah di-patch di Langkah 2, atau jalankan langsung server Python `uvicorn` di atas agar perubahan Bahasa Indonesia `id` langsung aktif!)*

### Langkah 4: Verifikasi Bahasa Indonesia (`id`) & Buat Voice Profile
1. Cek apakah skema OpenAPI Voicebox sudah menerima kode `id`:
   Buka `http://127.0.0.1:17493/openapi.json` di browser dan pastikan `GenerationRequest` memuat `|id|`.
2. Buat 1 **Voice Profile** (Clone suara sampel `.wav` berdurasi 5–15 detik di aplikasi Voicebox atau lewat endpoint `POST http://127.0.0.1:17493/profiles` dengan `language: "id"`).
3. Salin `profile_id` tersebut:
   - Kamu bisa menaruhnya sebagai default `DEFAULT_PROFILE_ID` di `video_motion/skills/scripts/pipeline.py`, atau mengirimkannya lewat parameter `--profile-id "<UUID-PROFILE-KAMU>"`.
   - Saat `pipeline.py` berjalan, ia otomatis menembak payload:
     ```json
     {
       "profile_id": "<profile_id>",
       "text": "Narasi Bahasa Indonesia...",
       "language": "id",
       "engine": "omnivoice",
       "normalize": true
     }
     ```

---

## ⚡ Quick Setup (One-Command Bootstrap)

Setelah melakukan `git clone`, jalankan langkah berikut di terminal root project (`public.silhouette/`):

### Windows (PowerShell)
```powershell
# 1. Buat & aktifkan virtual environment (opsional tapi disarankan)
python -m venv .venv
.\.venv\Scripts\Activate.ps1

# 2. Instal seluruh dependency Python (Playwright, Pillow, FFmpeg binary, yt-dlp)
pip install -r requirements.txt

# 3. Instal browser Chromium untuk Playwright (jika belum ada Chrome/Edge)
playwright install chromium

# 4. Cek kesiapan sistem render (FFmpeg + Headless Browser)
python video_motion/skills/scripts/render_mp4.py --check
```

### Linux / macOS (Bash / Zsh)
```bash
# 1. Buat & aktifkan virtual environment
python3 -m venv .venv
source .venv/bin/activate

# 2. Instal seluruh dependency Python
pip install -r requirements.txt

# 3. Instal browser Chromium beserta system dependencies-nya
playwright install --with-deps chromium

# 4. Cek kesiapan sistem render (FFmpeg + Headless Browser)
python3 video_motion/skills/scripts/render_mp4.py --check
```

Jika langkah ke-4 menampilkan:
```text
ffmpeg: ADA (...)
playwright + browser (Chromium/Edge/Chrome): ADA
```
berarti sistem **100% siap membuat video motion!**

---

## 🎨 Kustomisasi Brand / Identitas Channel Temanmu

Jika temanmu ingin mengganti watermark `@public.silhouette` dengan nama akun TikTok/Shorts/Reels miliknya sendiri, cukup edit file [`video_motion/profil-lembaga.json`](file:///d:/Project/public.silhouette/video_motion/profil-lembaga.json):

```json
{
  "nama": "Nama Channel Baru",
  "akun": ["@akun.temanmu"],
  "tagline": "Tagline Channel",
  "warna": {
    "primer": "#0B2545",
    "aksen": "#D90429",
    "teks": "#F8F9FA",
    "latar": "#050A14"
  },
  "safe_zone": {
    "rasio": "9:16",
    "bawah_px": 380,
    "kanan_px": 130,
    "atas_px": 140
  }
}
```

---

## 🚀 Cara Penggunaan (End-to-End Workflow)

### Cara 1: Bersama AI Agent (Antigravity / Gemini CLI / Claude Code / Cursor)

Cukup buka folder project ini di AI Coding Agent dan ikuti alur percakapan berikut:

1. **Minta Naskah ke Agent 1 (`script_writer`):**
   > *"Saya mau buat video motion tentang [Nama Tokoh / Peristiwa Sejarah]. Tolong rekomendasikan teknik storytelling yang paling cocok."*
   - Agent 1 akan membaca [`script_writer/GEMINI.md`](file:///d:/Project/public.silhouette/script_writer/GEMINI.md) dan menawarkan **2–3 teknik terbaik** dari 7 skill yang tersedia:
     1. `blind-item` *(Riddle / Mystery 0% Name Drop)*
     2. `in-medias-res` *(Mulai di puncak detik bencana -> Rewind)*
     3. `open-loop` *(Zeigarnik Effect & Kotak Misteri Bersarang)*
     4. `contrarian-myth-busting` *(Patahkan mitos populer di 5 detik pertama)*
     5. `rashomon-pov` *(Dual Perspective Flip 180°: Sisi Pahlawan vs Sisi Rival)*
     6. `escalating-stakes` *(Efek Domino / Butterfly Effect dari hal sepele ke bencana global)*
     7. `micro-cliffhanger-ambiguous-ending` *(Jembatan potong-kalimat tiap 10 detik & dilema akhir menggantung)*
2. **Pilih Teknik & Biarkan Agent 1 Meriset:**
   - Setelah kamu memilih tekniknya, Agent 1 melakukan riset fakta (`fact-checker`), memoles bahasa VO (`humanizer`), menyimpan dokumen naskah ke `output/script_writer/naskah_<no>_<slug>.md`, dan memperbarui `shared_bridge/handoff_script.json`.
3. **Render Animasi & MP4 dengan Agent 2 (`video_motion`):**
   > *"Lanjutkan naskah ini ke Agent 2 (`video_motion`) dengan style `kolase-dokumenter` dan render ke MP4."*
   - Agent 2 akan menjalankan jembatan handoff, menulis kode animasi sinematik kustom (`anim/shared.js` & `anim/scenes-1.js`), merakit `<slug>.html` lengkap dengan musik + 14 SFX, dan merender 2 file MP4 final di `output/video_motion/<folder>/`.

---

### Cara 2: Menjalankan Lewat Terminal / CLI Manual

Kamu atau temanmu juga bisa menjalankan seluruh pipeline langsung dari terminal:

#### A. Transfer Naskah dari `handoff_script.json` ke Proyek Video Motion
```powershell
# Inisialisasi folder proyek & CHECKPOINT di output/video_motion/
python shared_bridge/handoff_to_motion.py

# Atau langsung jalankan sintesis audio + starter HTML (tambahkan --skip-vo jika tanpa Voicebox):
python shared_bridge/handoff_to_motion.py --run-pipeline --skip-vo
```

#### B. Rakit Ulang Audio (Timing + Musik + 14 SFX) & Preview HTML
Setelah mengedit animasi di `output/video_motion/<folder>/anim/scenes-1.js`:
```powershell
python video_motion/skills/scripts/pipeline.py rebuild --project-dir "output/video_motion/<nama-folder-proyek>" --mood chill --skip-vo
```
*(Hapus `--skip-vo` jika server Voicebox lokal di port `17493` sedang menyala).*

#### C. Export 2 Video MP4 Final (Dengan Watermark & Tanpa Watermark)
```powershell
# Render cepat standar (24 fps, scale 0.75)
python video_motion/skills/scripts/pipeline.py export-mp4 --project-dir "output/video_motion/<nama-folder-proyek>" --fps 24 --scale 0.75

# Atau Render Full HD (30 fps, scale 1.0)
python video_motion/skills/scripts/pipeline.py export-mp4 --project-dir "output/video_motion/<nama-folder-proyek>" --fps 30 --scale 1.0
```
Hasilnya akan tersimpan di `output/video_motion/<nama-folder-proyek>/`:
- `<slug>-watermark.mp4` *(dengan watermark channel)*
- `<slug>-nowatermark.mp4` *(versi bersih tanpa watermark)*
- `<slug>_cover.png` *(thumbnail cover)*

#### D. Mode Wizard Interaktif (Tanpa Agent 1)
Jika ingin langsung mengetik cerita pendek di terminal dan merendernya jadi video:
```powershell
python video_motion/skills/scripts/pipeline.py wizard
```

---

## 🧩 Memindahkan Skill ke Project Lain (Modular Portability)

Karena arsitektur folder ini sudah modular:
- Untuk memindahkan kemampuan **7 Teknik Storytelling + Fact-Checker + Humanizer** ke project lain, cukup salin folder [`script_writer/skills/`](file:///d:/Project/public.silhouette/script_writer/skills).
- Untuk memindahkan **Engine Animasi V3 + 29 Style Visual + Renderer MP4** ke project lain, cukup salin folder [`video_motion/skills/`](file:///d:/Project/public.silhouette/video_motion/skills).

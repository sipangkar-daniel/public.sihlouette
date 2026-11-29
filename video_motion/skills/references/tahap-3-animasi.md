# Tahap 3 - Audio Mixing, Timing & Animasi Sinematik (V3)

Baca `engine.md`, `aturan-style.md`, dan file style terpilih di `styles/` (atau `keputusan.style_kustom` di checkpoint bila ada). Ukuran stage (`1080x1920` untuk `9:16`) dan area aman (`safeB: 380`) diatur otomatis oleh `v3/scripts/build_anim.py`.

## 1. Gabung Audio VO, Hitung Timing & Buat Master Mix (`audio-final.wav`)

1. **Gabung file VO & deteksi segmen bicara (`.srt` + `timing`):**
   ```powershell
   python v3/scripts/timing.py <folder_proyek>/CHECKPOINT-<slug>.md --audio <VO-01.wav> <VO-02.wav> ...
   ```
   - `v3/scripts/timing.py` memproses file `.wav` secara *native* (tanpa bergantung pada `ffmpeg` global), merapikan jeda sunyi di ujung file, menyisipkan jeda natural (`0.6 dtk` dalam satu bagian, `1.0 dtk` saat pindah bagian, atau sesuai `--gap`), menghasilkan `<slug>.srt`, dan menyimpan array `timing` serta `captions` ke dalam checkpoint.
2. **Sintesis Musik, 14 SFX & Auto-Ducking (`audio-final.wav`):**
   ```powershell
   python v3/scripts/suara.py <durasi_total> <start1,start2,...> <folder_proyek> <folder_proyek>/kejadian.json --mood <warm|epic|ceria|chill> --vo <folder_proyek>/vo-gabungan.wav
   ```

## 2. Tulis Kode Animasi Sinematik di `<folder_proyek>/anim/`

- `anim/shared.js`: Fungsi latar/lokasi reusable, palet warna, komponen tipografi/banner, dan helper visual proyek.
- `anim/scenes-1.js`, `anim/scenes-2.js`, dst.: Definisi tiap adegan `S(no, { setup(root){...}, update(dt, root, p){...} })`.
- **Wajib menerapkan standar V3 (`engine.md` & `SKILL.md`):**
  - Gunakan `createStageLayers(root)` atau 3 layer kedalaman (`bg`, `world`, `fg`).
  - Gerakkan kamera dengan `applyCameraRig(dt, this.dur, this.layers, opts)` (handheld drift, dolly push-in/pull-out, Dutch tilt, camera inertia, impact shake).
  - Gunakan `applyTransitionFX(root, dt, this.dur, inType, outType)` dan `createAtmosphere(fg, opts)` untuk kedalaman visual setara After Effects.
  - Gunakan `spawnCharacter(parent, charId, opts)` bila memakai karakter dari `v3/assets/characters-master.js`.
  - Patuhi aturan **Anti-Overlap** (`y_bawah_teks <= y_puncak_kepala - 45*U`) dan gunakan `uid()` untuk setiap elemen `<defs>` SVG.

## 3. Rakit Animasi HTML Bersuara (`build_anim.py`)

```powershell
python v3/scripts/build_anim.py <folder_proyek>/CHECKPOINT-<slug>.md --dir <folder_proyek>/anim --out <folder_proyek>/<slug>.html --audio audio-final.wav
```
*(Atau jalankan satu perintah terpadu: `python v3/scripts/pipeline.py rebuild --project-dir "<folder_proyek>" --mood <mood> --skip-vo`).*

- `v3/scripts/build_anim.py` otomatis menyematkan:
  - `v3/assets/engine-template.html` (lengkap dengan `CinematicRig` & watermark `#wm` `@ceritasejenak` di kanan tengah)
  - `v3/assets/characters-master.js` (otomatis disematkan bila `spawnCharacter` digunakan)
  - `<audio id="vo" src="audio-final.wav"></audio>` sehingga preview HTML di browser **langsung bersuara penuh** (Voice Over + Musik + SFX).

## 4. Verifikasi Visual & Serahkan untuk Review

- Pastikan `build_anim.py` melaporkan **`N dari N adegan`** (tidak ada adegan yang terlewat).
- Opsional cek lembar kontak visual dengan Playwright:
  ```powershell
  python v3/scripts/render_mp4.py <folder_proyek>/<slug>.html --still scenes --sheet <folder_proyek>/cek.png --scale 0.3
  ```
- Serahkan link `<slug>.html` kepada user untuk direview di browser sebelum lanjut ke Tahap 4 (Render 2 MP4 + Outro).

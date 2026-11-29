# Tahap 4 - Export 2 Video MP4 Final (1 Dengan Watermark & 1 Tanpa Watermark — Tanpa Outro)

Setelah file `<slug>.html` direview oleh user di browser dan disetujui untuk dirender ke MP4:

## 1. Cara Cepat via Unified Pipeline V3 (Direkomendasikan)

Jalankan perintah tunggal berikut:
```powershell
python video_motion/skills/scripts/pipeline.py export-mp4 --project-dir "video_motion/output_renders/<nama-folder-proyek>" --fps 24 --scale 0.75
```
*(Gunakan `--fps 30 --scale 1.0` bila user meminta kualitas master Full HD `1080x1920`).*

### Apa yang Dilakukan `export-mp4` Secara Otomatis:
1. **Tanpa Outro:** Video tidak lagi digabungkan dengan video penutup (Outro).
2. **Single-Pass Dual MP4 Render:** Merender video cerita utama (`<slug>.html` + `audio-final.wav`) dalam satu siklus jalan menggunakan `skills/scripts/render_mp4.py` (`--out` dan `--out-nowm`) menjadi **2 file MP4 final siap unggah** di dalam folder proyek:
   - **`<slug>-watermark.mp4`** (Video lengkap dengan watermark `@public.silhouette` di kanan tengah layar)
   - **`<slug>-nowatermark.mp4`** (Video bersih tanpa watermark)
3. Mengambil gambar thumbnail **`<slug>_cover.png`** dan memperbarui status `CHECKPOINT-<slug>.md` ke **Tahap 4 (Selesai)**.

## 2. Cara Manual via `skills/scripts/render_mp4.py`

Jika ingin merender satu file HTML tertentu atau membuat *contact sheet* / *still frame*:
- Cek kesiapan Playwright + FFmpeg:
  ```powershell
  python video_motion/skills/scripts/render_mp4.py --check
  ```
- Render 2 versi MP4 sekaligus (Dengan Watermark + Tanpa Watermark):
  ```powershell
  python video_motion/skills/scripts/render_mp4.py <path_html> --audio <path_audio_final_wav> --fps 24 --scale 0.75 --out <slug>-watermark.mp4 --out-nowm <slug>-nowatermark.mp4
  ```
- Render hanya versi Tanpa Watermark:
  ```powershell
  python video_motion/skills/scripts/render_mp4.py <path_html> --audio <path_audio_final_wav> --fps 24 --scale 0.75 --no-watermark --out <slug>-nowatermark.mp4
  ```

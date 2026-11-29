# Public Silhouette (`@public.silhouette`) — Multi-Agent Orchestrator

Workspace ini menghubungkan **2 Agent Spesialis** melalui jembatan data terpusat (`shared_bridge/handoff_script.json`) untuk memproduksi video pendek **Blind Item / Mystery Storytelling** dari riset naskah hingga render MP4 sinematik siap unggah ke TikTok & YouTube Shorts:

---

## 🗺️ Arsitektur 2 Agent Terhubung

```
[Topik / Tokoh dari User]
        │
        ▼
┌──────────────────────────────────────────────────────────┐
│ 1. AGENT SCRIPTWRITER (`script_writer/GEMINI.md`)        │
│    • Skills: grill-me, scrapling, yt-dlp, fact-checker,  │
│              humanizer (`script_writer/skills/*`)        │
│    • Aturan: Blind Item 5 Babak, 0% Name Drop,           │
│              100% Terverifikasi Fakta Sejarah            │
└──────────────────────────┬───────────────────────────────┘
                           │
                           │ Menulis naskah & 8-12 scenes ke:
                           ▼
┌──────────────────────────────────────────────────────────┐
│ 🌉 SHARED BRIDGE (`shared_bridge/`)                      │
│    • `handoff_script.json` (Kontrak data JSON 2 agent)   │
│    • `handoff_to_motion.py` (Konverter otomatis ke       │
│      folder proyek & `CHECKPOINT-<slug>.md`)             │
└──────────────────────────┬───────────────────────────────┘
                           │
                           │ Membaca checkpoint & merender:
                           ▼
┌──────────────────────────────────────────────────────────┐
│ 2. AGENT VIDEO MOTION (`video_motion/GEMINI.md`)         │
│    • Skills: Studio Motion V3 (`video_motion/skills/*`)  │
│    • 29 Style Visual (`kolase-dokumenter`, `siluet`, dll)│
│    • Voicebox Lokal (`127.0.0.1:17493` - Bahasa Indonesia│
│      OmniVoice) + Synthesizer Musik + 14 SFX Auto-Ducked │
│    • Hollywood Camera Rig (`applyCameraRig`,             │
│      `applyTransitionFX`, `createAtmosphere`)            │
│    • Output: `video_motion/output_renders/<proyek>/`     │
│      (`-watermark.mp4`, `-nowatermark.mp4`, `.html`)     │
└──────────────────────────────────────────────────────────┘
```

---

## 🚀 Cara Menjalankan Workflow Antar-Agent

### Tahap A — Memanggil Agent 1 (`script_writer`)
Saat user meminta pembuatan naskah tentang seorang tokoh atau topik:
1. Baca dan patuhi seluruh instruksi di [`script_writer/GEMINI.md`](file:///d:/Project/public.silhouette/script_writer/GEMINI.md).
2. Gunakan skill di `script_writer/skills/` (`grill-me`, `scrapling`, `yt-dlp`, `fact-checker`, `humanizer`).
3. Simpan dokumen naskah lengkap beserta Lembar Cek Fakta ke `script_writer/naskah_<no>_<slug>.md`.
4. Ekspor struktur adegan (`scenes`), fakta, dan konfigurasi visual ke [`shared_bridge/handoff_script.json`](file:///d:/Project/public.silhouette/shared_bridge/handoff_script.json) dengan `"status": "ready_for_motion"`.

### Tahap B — Jembatan Handoff (`shared_bridge`)
Jalankan skrip jembatan untuk menginisialisasi proyek di `video_motion/output_renders/`:
```powershell
python d:\Project\public.silhouette\shared_bridge\handoff_to_motion.py
```
- Skrip ini otomatis membaca `shared_bridge/handoff_script.json` dan `video_motion/profil-lembaga.json`, membuat folder `video_motion/output_renders/<no>-<slug>-<DD-MM-YYYY>/`, menulis `CHECKPOINT-<slug>.md`, dan memperbarui status handoff.
- Tambahkan flag `--run-pipeline` (atau `--skip-vo` untuk draft cepat) bila ingin langsung menjalankan pembuatan audio & starter HTML.

### Tahap C — Memanggil Agent 2 (`video_motion`)
Saat melanjutkan ke produksi animasi dan video MP4:
1. Baca dan patuhi seluruh instruksi di [`video_motion/GEMINI.md`](file:///d:/Project/public.silhouette/video_motion/GEMINI.md) serta [`video_motion/skills/SKILL.md`](file:///d:/Project/public.silhouette/video_motion/skills/SKILL.md).
2. Baca panduan style yang dipilih di `video_motion/skills/references/styles/<style>.md` (misalnya `kolase-dokumenter.md` atau `siluet.md`).
3. Tulis kode animasi sinematik kustom di `video_motion/output_renders/<folder>/anim/shared.js` dan `scenes-1.js`.
4. Jalankan `pipeline.py rebuild` untuk menghasilkan preview `<slug>.html` bersuara penuh, lalu jalankan `pipeline.py export-mp4` setelah disetujui user untuk menghasilkan 2 file MP4 final tanpa outro (`<slug>-watermark.mp4` dan `<slug>-nowatermark.mp4`).

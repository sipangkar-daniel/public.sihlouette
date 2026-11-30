# Public Silhouette (`@public.silhouette`) — Modular Multi-Agent Workspace

Workspace ini mengadopsi arsitektur **Modular Multi-Agent** di mana setiap folder agent (`script_writer/` dan `video_motion/`) hanya berisi `GEMINI.md` (rules agent) dan `skills/` miliknya sendiri, sedangkan seluruh hasil kerja disimpan terpusat di dalam folder `output/`.

---

## 🗂️ Struktur Folder Modular

```
public.silhouette/
├── GEMINI.md                     # Rules Orkestrasi Multi-Agent (Root)
├── script_writer/                # AGENT 1: Motion Video Scriptwriter
│   ├── GEMINI.md                 # Rules khusus Agent 1
│   └── skills/                   # 7 Storytelling Skills + 4 Support Skills (Portabel)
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
├── video_motion/                 # AGENT 2: Studio Motion & Storytelling Director V3
│   ├── GEMINI.md                 # Rules khusus Agent 2
│   ├── profil-lembaga.json       # Konfigurasi identitas channel
│   └── skills/                   # Engine, 29 Style References, & Pipeline Scripts (Portabel)
├── shared_bridge/                # JEMBATAN DATA ANTAR-AGENT
│   ├── handoff_script.json       # Kontrak data JSON (Agent 1 -> Agent 2)
│   ├── handoff_to_motion.py      # Konverter otomatis ke folder output/video_motion/
│   ├── docker_n8n_helper.py      # Helper CLI untuk integrasi Docker n8n & Telegram
│   └── n8n_telegram_workflow.json
└── output/                       # OUTPUT TERPUSAT SELURUH AGENT
    ├── script_writer/            # Hasil dokumen naskah & Lembar Cek Fakta (.md)
    └── video_motion/             # Hasil render proyek video motion (.html, .wav, .mp4)
```

---

## 🚀 Cara Menjalankan Workflow Antar-Agent

### Tahap A — Agent 1 (`script_writer`)
Saat user meminta pembuatan naskah tentang seorang tokoh atau topik:
1. Baca dan patuhi aturan di [`script_writer/GEMINI.md`](file:///d:/Project/public.silhouette/script_writer/GEMINI.md).
2. **Jangan langsung menulis naskah dengan satu teknik:** rekomendasikan 2–3 teknik dari **7 Storytelling Skills** di `script_writer/skills/` yang paling cocok untuk topik tersebut agar user dapat memilih terlebih dahulu (kecuali user sudah menunjuk tekniknya di awal).
3. Setelah user memilih teknik, lakukan riset & verifikasi fakta (`fact-checker`) serta poles bahasa (`humanizer`).
4. Simpan dokumen naskah lengkap beserta Lembar Cek Fakta ke `output/script_writer/naskah_<no>_<slug>.md`.
5. Ekspor struktur adegan (`scenes`), fakta, dan konfigurasi visual ke [`shared_bridge/handoff_script.json`](file:///d:/Project/public.silhouette/shared_bridge/handoff_script.json) dengan `"status": "ready_for_motion"`.

### Tahap B — Jembatan Handoff (`shared_bridge`)
Jalankan skrip jembatan untuk menginisialisasi proyek di `output/video_motion/`:
```powershell
python shared_bridge/handoff_to_motion.py
```
- Skrip ini otomatis membaca `shared_bridge/handoff_script.json` dan `video_motion/profil-lembaga.json`, membuat folder `output/video_motion/<no>-<slug>-<DD-MM-YYYY>/`, menulis `CHECKPOINT-<slug>.md`, dan memperbarui status handoff.
- Tambahkan flag `--run-pipeline` (atau `--skip-vo` untuk draft cepat) bila ingin langsung menjalankan pembuatan audio & starter HTML.

### Tahap C — Agent 2 (`video_motion`)
Saat melanjutkan ke produksi animasi dan video MP4:
1. Baca dan patuhi seluruh instruksi di [`video_motion/GEMINI.md`](file:///d:/Project/public.silhouette/video_motion/GEMINI.md) serta [`video_motion/skills/SKILL.md`](file:///d:/Project/public.silhouette/video_motion/skills/SKILL.md).
2. Baca panduan style yang dipilih di `video_motion/skills/references/styles/<style>.md`.
3. Tulis kode animasi sinematik kustom di `output/video_motion/<folder>/anim/shared.js` dan `scenes-1.js`.
4. Jalankan `pipeline.py rebuild` untuk menghasilkan preview `<slug>.html` bersuara penuh, lalu jalankan `pipeline.py export-mp4` setelah disetujui user untuk menghasilkan 2 file MP4 final (`<slug>-watermark.mp4` dan `<slug>-nowatermark.mp4`) di `output/video_motion/<folder>/`.

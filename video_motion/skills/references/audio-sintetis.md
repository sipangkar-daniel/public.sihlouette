# Musik Berlapis, 14 Efek Suara (SFX), & Sidechain Auto-Ducking (V3)

Di Studio V3, synthesizer prosedural `v3/scripts/suara.py` menghasilkan musik latar multi-layer, 14 jenis efek suara (SFX) taktil, dan langsung menggabungkannya dengan Voice Over (`vo-gabungan.wav`) menjadi **`audio-final.wav`** lengkap dengan **Sidechain Auto-Ducking**.

## 1. Pilihan Mood Musik (`--mood`)
- `warm` — Akor hangat reflektif (`100 BPM`), cocok untuk cerita menyentuh & edukasi.
- `epic` — Akor minor sinematik penuh tensi (`116 BPM`), cocok untuk thriller noir, misteri, & klimaks.
- `ceria` — Akor mayor ringan (`116 BPM`), cocok untuk humor, keseharian, & listicle.
- `chill` — Akor 7th lembut (`100 BPM`), cocok untuk renungan malam & dokumenter tenang.

## 2. 14 Jenis Efek Suara (`kejadian.json`)
Catat kejadian visual penting per adegan di `kejadian.json` dengan format `[{"t": <detik_global>, "jenis": "<nama_sfx>"}]`:
- `desis` / `whoosh` — Sapuan transisi whip-pan atau pergerakan kamera cepat
- `pop` — Balon bicara, kartu, atau elemen UI muncul (`spring`)
- `plink` — Kilau cahaya, tetesan air, atau petunjuk kecil
- `ketuk` / `tick` — Teks terketik, ketukan sepatu/jari, atau angka berdetak
- `gores` — Garis/tulisan digambar atau goresan benda
- `cap` / `thud` — Stempel, berkas, atau benda berat mendarat di meja
- `impact` — Benturan dramatis, plot twist, atau guncangan kamera
- `benar` — Chime harmonis untuk solusi/fakta benar
- `salah` — Nada disonan untuk kontradiksi/kebohongan terungkap
- `sparkle` — Momen pencerahan atau penutup hangat
- `puncak` — Akor klimaks + impact untuk titik balik utama cerita

## 3. Cara Menjalankan `v3/scripts/suara.py`
```powershell
python v3/scripts/suara.py <durasi_total> <start1,start2,...> <folder_proyek> <folder_proyek>/kejadian.json --mood <warm|epic|ceria|chill> --vo <folder_proyek>/vo-gabungan.wav
```
Output yang dihasilkan di `<folder_proyek>`:
1. `musik-sintetis.wav` — Pad harmonis + sub-bass + arpeggio sesuai mood.
2. `sfx-sintetis.wav` — Efek suara sinkron dengan transisi dan `kejadian.json`.
3. `audio-final.wav` — Master mix (`VO + SFX + Auto-Ducked Music`) yang langsung disematkan ke `<audio id="vo" src="audio-final.wav"></audio>` oleh `v3/scripts/build_anim.py`.

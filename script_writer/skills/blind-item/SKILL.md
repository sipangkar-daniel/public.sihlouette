---
name: blind-item
description: >-
  Writes a 55-65 second motion video script using the Blind Item / Riddle &
  Mystery Narrative technique (0% name drop, relatable hook, rival conflict,
  underdog backstory, climax turning point, and open-ended guessing outro). Use
  when the user selects Blind Item or Riddle/Mystery storytelling.
---

# Skill Storytelling 0: Blind Item / Riddle & Mystery Narrative

Teknik **Blind Item / Riddle Narrative** adalah struktur bercerita misteri biografi atau peristiwa sejarah di mana identitas utama tokoh/subjek **disembunyikan sepenuhnya dari detik pertama hingga detik terakhir**, dan hanya diungkap melalui petunjuk (*clues*) berupa dampak karyanya, konflik rivalitasnya, serta tragedi masa mudanya.

---

## 1. Psikologi & Alasan Retensi (Kenapa Teknik Ini Menarik Penonton)
- **Gamifikasi & Ego-Trigger:** Penonton yang merasa tahu jawabannya di detik ke-20 akan merasa "pintar" dan terdorong menonton sampai akhir untuk memastikan tidak ada *plot twist*, lalu buru-buru mengetik tebakan di kolom komentar tanpa membocorkan nama secara gamblang.
- **Debat Kolom Komentar:** Petunjuk yang berlapis membuat penonton yang belum yakin saling berdebat di komentar, yang secara drastis mendongkrak algoritma *engagement* (TikTok, Shorts, Reels).

---

## 2. Aturan Ketat (Negative Constraints)
1. **ZERO NAME DROP:** Dilarang menyebutkan nama depan, nama belakang, nama panggilan, atau inisial tokoh di sepanjang `vo` maupun `teks` layar.
2. **NO OBVIOUS ICONIC CODES:** Dilarang menyebut julukan populer, jabatan spesifik yang cuma dimiliki 1 orang, atau nama kode karya yang bisa ditebak dalam 1 detik (misal: ganti *"N250 Gatotkaca"* menjadi *"pesawat baling-baling ganda karya anak bangsa"*, ganti *"Presiden ke-3 RI"* menjadi *"kursi paling panas saat negaranya krisis"*).
3. **PRONOUN & ARCHETYPE ONLY:** Gunakan kata ganti seperti *"dia"*, *"sosok ini"*, *"pria/wanita ini"*, *"sang penemu"*, atau julukan deskriptif baru.
4. **GRADUAL CLUE LAYERING:** Petunjuk di Babak 1–2 harus masih umum (bisa merujuk ke 3–5 tokoh), Babak 3 mengerucut lewat masa lalu unik, dan Babak 4 mengunci jawaban bagi mereka yang tahu sejarahnya.

---

## 3. Struktur 5 Babak (`8–12 Scenes`, Durasi 55–65 Detik / ~130–160 Kata VO)

| Babak | Rentang Waktu & Adegan | Tujuan Naratif | Formula VO & Arahan Visual (`video_motion`) |
| :--- | :--- | :--- | :--- |
| **Babak 1: The Relatable Hook** | `0–5 dtk` (Adegan 1) | Mengaitkan karya/dampak tokoh dengan benda atau pengalaman sehari-hari penonton saat ini. | **VO:** *"Pernah nggak pas lu lagi [aktivitas sehari-hari], lu kepikiran kenapa [fenomena dari karya tokoh]?"*<br>**Visual:** POV objek dekat (`macro zoom`) dengan transisi dramatis ke siluet misterius. |
| **Babak 2: The Conflict / Rival Perspective** | `5–15 dtk` (Adegan 2–3) | Menampilkan kontradiksi tajam: dipuja di satu sisi, tapi dijegal/dibenci oleh rival atau institusi besar. | **VO:** *"Di [tempat A], sosok di balik penemuan ini dipuja bak dewa. Tapi di mata [rival/pihak lawan], dia justru dianggap [tuduhan kontroversial]."*<br>**Visual:** *Split-screen* kontras (sisi terang apresiasi vs sisi gelap stempel penolakan/arsip koran kritik). |
| **Babak 3: The Underdog Backstory** | `15–35 dtk` (Adegan 4–6) | Mengungkap titik terendah, tragedi keluarga, kemiskinan, penyakit, atau kegagalan brutal di masa muda. | **VO:** *"Padahal, jalan hidup sosok ini dari awal udah penuh taruhan nyawa. Di umur [X] tahun, dia harus mengalami [tragedi nyata terverifikasi]..."*<br>**Visual:** Atmosfer dingin/kelam (`createAtmosphere`), siluet berjuang sendirian, kalender/dokumen tahun sejarah. |
| **Babak 4: The Climax / Turning Point** | `35–50 dtk` (Adegan 7–9) | Momen obsesi gila atau terobosan jenius yang membalikkan keadaan dan mengubah dunia/negaranya. | **VO:** *"Tapi dia nolak nyerah. Dari titik terendah itu, dia berhasil memecahkan [terobosan/angka dampak nyata] yang menyelamatkan jutaan orang sampai detik ini..."*<br>**Visual:** Grafik/diagram skematik menyala, efek *camera shake/push-in* cepat menuju mahakaryanya. |
| **Babak 5: The Open-Ended Outro** | `50–60 dtk` (Adegan 10) | Kalimat paradoks penutup yang memicu penonton menebak di komentar tanpa menyebut nama. | **VO:** *"Dunia mengenang karyanya, tapi melupakan luka di baliknya. Tanpa nyebut namanya di komentar... lu tahu siapa sosok ini?"*<br>**Visual:** Siluet tokoh membelakangi kamera, satu objek ikonik tertinggal di meja dalam sorot lampu tunggal. |

---

## 4. Rekomendasi Konfigurasi Handoff (`handoff_script.json`)
- `"jenis_naskah"`: `"blind-item"`
- `"style_animasi"`: `"kolase-dokumenter"` atau `"siluet"`
- `"mood_musik"`: `"chill"` atau `"mysterious"`
- **Checklist Khusus:** Pastikan `subjek_rahasia` hanya tertulis di metadata JSON dan Lembar Cek Fakta, sama sekali tidak bocor di array `scenes`.

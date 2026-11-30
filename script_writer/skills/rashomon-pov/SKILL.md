---
name: rashomon-pov
description: >-
  Writes a 55-65 second motion video script using the Rashomon Effect /
  Alternative POV storytelling technique: tells a famous event or rivalry from
  two clashing perspectives (30s Side A vs 30s Side B Perspective Flip) or
  through the unexpected eyes of the rival/victim before revealing who they are.
  Use when the user selects Rashomon Effect or Alternative POV storytelling.
---

# Skill Storytelling 4: Rashomon Effect / Alternative POV

Terinspirasi dari mahakarya Akira Kurosawa (*Rashomon*, 1950), teknik **Rashomon Effect / Alternative POV** menantang ilusi bahwa sejarah hanya punya satu kebenaran tunggal. Dalam format video pendek 60 detik, menampilkan 4 sudut pandang sekaligus akan membuat penonton bingung; karena itu skill ini mengadaptasinya menjadi **2 Sub-Format Tajam untuk Video Motion 9:16**:
1. **Format A — The 180° Perspective Flip (30 Detik Sisi Pahlawan vs 30 Detik Sisi Rival):** Babak 1–2 menampilkan kejadian dari kacamata pihak yang dipuja sejarah, lalu di detik ke-25 kaset diputar balik (`Camera Flip / Color Inversion`) untuk memperlihatkan peristiwa yang sama persis dari mata pihak yang dihancurkan/rivalnya.
2. **Format B — The Sympathetic Antagonist / Unseen Witness (Alternative POV):** Dari detik pertama cerita dibawakan dari sudut pandang seseorang yang terzalimi, dikhianati, atau saksi bisu, lalu di Babak 4–5 baru terungkap (*Plot Twist*) bahwa sosok yang sedang kita kasihani itu adalah tokoh yang selama ini dicap sebagai "lawan/antagonis" dalam sejarah populer (atau sebaliknya).

---

## 1. Psikologi & Alasan Retensi (Kenapa Teknik Ini Menarik Penonton)
- **Empathy Hijacking (Pembajakan Empati):** Penonton awalnya diarahkan untuk memihak satu sisi di 20 detik pertama, lalu tiba-tiba kepercayaannya diguncang saat sudut pandang lawan dibuka dengan bukti yang sama-sama valid.
- **Perang Perspektif di Komentar:** Karena kedua sudut pandang memiliki alasan moral dan fakta sejarah yang nyata, penonton akan terbelah menjadi dua kubu di kolom komentar (*"Tim Sosok Pertama"* vs *"Tim Sosok Kedua"*).

---

## 2. Aturan Ketat (`Rashomon Protocol`)
1. **NO STRAWMAN VILLAIN:** Kedua sudut pandang (Sisi A dan Sisi B) harus diceritakan dengan argumen terkuat dan fakta sejarah paling valid dari masing-masing pihak (gunakan klasifikasi `[TERVERIFIKASI / PERSPEKTIF RIVAL & FAKTA SEJARAH]` di `fact-checker`). Jangan membuat salah satu pihak terdengar bodoh tanpa alasan.
2. **THE PIVOT POINT (Detik 20–25):** Wajib ada kalimat dan transisi visual pembalik sudut pandang yang sangat jelas (contoh: *"Di buku sejarah, itu disebut kemenangan paling jenius. Tapi sekarang... balik kameranya ke seberang meja."*).
3. **ZERO NAME DROP (Default `@public.silhouette`):** Gunakan julukan kontras untuk kedua belah pihak (misal: *"Sang Arsitek Arus Searah"* vs *"Sang Imigran Penakluk Petir"*, atau *"Sang Jenderal"* vs *"Sang Diplomat"*), sehingga penonton menebak **dua tokoh sekaligus** di kolom komentar!

---

## 3. Struktur 5 Babak (`8–12 Scenes`, Durasi 55–65 Detik / ~130–160 Kata VO)

| Babak | Rentang Waktu & Adegan | Tujuan Naratif | Formula VO & Arahan Visual (`video_motion`) |
| :--- | :--- | :--- | :--- |
| **Babak 1: The Single Event & Side A Hook** | `0–5 dtk` (Adegan 1) | Menetapkan satu peristiwa/konflik besar dan langsung membuka dari kacamata Pihak Pertama (Sisi A). | **VO:** *"Satu ruangan, satu peristiwa, tapi dua ingatan yang saling membunuh. Dari mata Sosok Pertama, hari itu adalah [kemenangan suci / penyelamatan besar]..."*<br>**Visual:** Komposisi simetris atau palet warna hangat/emas (Sisi A), kamera menyorot dari balik bahu Sosok Pertama. |
| **Babak 2: Side A's Justification** | `5–20 dtk` (Adegan 2–4) | Membangun simpati penuh pada Sisi A: pengorbanannya, ancamannya, dan alasan kenapa tindakannyanya terlihat benar. | **VO:** *"Bayangin lu ada di posisinya: dia udah ngorbanin [fakta perjuangan Sisi A] demi membangun [karya/tujuan]. Buat dia, langkah ekstrem itu satu-satunya cara buat menyelamatkan keadaan."*<br>**Visual:** Dokumentasi bukti perjuangan Sisi A, grafik pencapaian, pencahayaan heroik. |
| **Babak 3: The Rashomon Flip (180° Pivot)** | `20–35 dtk` (Adegan 5–6) | Memutar kamera 180 derajat ke kacamata Pihak Kedua (Sisi B / Korban / Rival) di peristiwa yang sama persis. | **VO:** *"Masuk akal, kan? Tunggu sampai lu lihat hari yang sama persis dari mata pria yang duduk di seberangnya. Buat Sosok Kedua, hari itu bukan penyelamatan... tapi perampokan paling kejam dalam hidupnya."*<br>**Visual:** Efek kamera berputar 180 derajat (`applyTransitionFX`), palet warna berbalik drastis menjadi biru dingin/merah gelap (Sisi B). |
| **Babak 4: Side B's Counter-Truth** | `35–50 dtk` (Adegan 7–9) | Membongkar fakta yang disembunyikan Sisi A: janji yang diingkari, darah/keringat Sisi B yang dilupakan. | **VO:** *"Fakta yang jarang diceritain: justru Sosok Kedua inilah yang [fakta kontribusi/penderitaan nyata Sisi B]. Tapi saat proyek itu sukses, namanya dihapus dan dia ditinggalkan dengan [konsekuensi tragis]."*<br>**Visual:** Bukti tandingan dari arsip Sisi B, foto/kontrak yang dirobek atau dibakar, kontras tajam kedua siluet saling berhadapan. |
| **Babak 5: The Verdict is Yours (Outro)** | `50–60 dtk` (Adegan 10) | Menyerahkan palu hakim kepada penonton untuk menebak kedua sosok dan memilih kubu. | **VO:** *"Yang satu bilang itu strategi bertahan hidup, yang satu bilang itu pengkhianatan. Tanpa sebut nama keduanya... lu tahu siapa dua sosok ini, dan lu berdiri di pihak yang mana?"*<br>**Visual:** Layar terbelah diagonal (*split-screen*), Siluet A dan Siluet B saling membelakangi di bawah tanda tanya besar. |

---

## 4. Rekomendasi Konfigurasi Handoff (`handoff_script.json`)
- `"jenis_naskah"`: `"rashomon-pov"`
- `"style_animasi"`: `"siluet"`, `"kolase-dokumenter"`, atau `"split-duel"`
- `"mood_musik"`: `"dramatic"` atau `"tense"`
- **Checklist Khusus:** Di Lembar Cek Fakta, wajib memverifikasi **fakta dari kedua belah pihak (Sisi A & Sisi B)** secara berimbang dengan sumber sejarah masing-masing.

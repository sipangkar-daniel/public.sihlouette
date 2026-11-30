---
name: open-loop
description: >-
  Writes a 55-65 second motion video script using the Open Loop (Zeigarnik
  Effect & Nested Mystery Boxes) storytelling technique: plants a primary
  unanswered anomaly at second 0, opens a second deeper loop before closing the
  first, and chains cognitive tension across all 5 acts. Use when the user
  selects Open Loop storytelling.
---

# Skill Storytelling 2: Open Loop (Zeigarnik Effect & Nested Mystery Boxes)

Teknik **Open Loop** bekerja berdasarkan **Efek Zeigarnik** dalam psikologi kognitif: otak manusia mengalami ketegangan mental (*cognitive itch*) ketika diberi informasi atau teka-teki yang sengaja dibiarkan belum selesai, dan tidak akan tenang sebelum lingkaran informasi tersebut ditutup (*Closed Loop*).

Agar berdiri kuat sebagai struktur naskah utuh 60 detik (bukan sekadar kalimat pembuka), skill ini menggunakan arsitektur **Nested Open Loops (Kotak Misteri Bersarang: Loop A -> Loop B -> Close B -> Close A -> Final Loop C)**. Begitu penonton hampir mendapatkan jawaban untuk pertanyaan pertama, naskah membuka pertanyaan kedua yang lebih janggal sebelum menjawab pertanyaan pertama.

---

## 1. Psikologi & Alasan Retensi (Kenapa Teknik Ini Menarik Penonton)
- **Mencegah Drop-Off di Tengah Video (Detik 15–35):** Banyak video pendek kehilangan penonton di detik ke-20 karena misteri di awal sudah terjawab terlalu cepat atau penjelasannya membosankan. Dengan *Nested Open Loops*, penonton "dikunci" karena setiap 12–15 detik ada *loop* baru yang dibuka sebelum *loop* lama ditutup.
- **Dopamine Reward Cycle:** Setiap kali satu *loop* ditutup dengan fakta sejarah yang mengejutkan, otak penonton mendapat suntikan dopamin dan langsung percaya bahwa *loop* berikutnya juga akan sepadan untuk ditunggu sampai detik terakhir.

---

## 2. Aturan Arsitektur "Nested Loops" (Wajib Dipatuhi)
1. **JANGAN TUTUP LOOP A SEBELUM LOOP B TERBUKA:**
   - **Loop A (Detik 0–5):** Pertanyaan/anomali utama yang aneh dan kontradiktif.
   - **Loop B (Detik 10–15):** Saat mulai menjelaskan Loop A, munculkan kejanggalan baru (*"Tapi yang bikin para peneliti merinding bukan soal itu... melainkan satu benda/aturan aneh yang selalu dia bawa..."*).
2. **CLOSING SEQUENCE (Urutan Penutupan):**
   - Tutup **Loop B** di Babak 3–4 (`25–40 dtk`), yang ternyata menjadi kunci utama untuk menjawab **Loop A** di Babak 4 (`40–50 dtk`).
3. **THE IMMORTAL LOOP C (Babak 5):**
   - Setelah Loop A dan B terjawab dengan memuaskan (penonton tidak merasa kena *clickbait* kosong), buka satu **Loop C** di 5 detik terakhir yang mengarah ke kolom komentar (bisa berupa tebakan identitas tokoh/peristiwa atau misteri lanjutan yang belum terpecahkan).

---

## 3. Struktur 5 Babak (`8–12 Scenes`, Durasi 55–65 Detik / ~130–160 Kata VO)

| Babak | Rentang Waktu & Adegan | Tujuan Naratif | Formula VO & Arahan Visual (`video_motion`) |
| :--- | :--- | :--- | :--- |
| **Babak 1: Plant Master Loop A** | `0–5 dtk` (Adegan 1) | Melempar anomali, angka janggal, atau paradoks nyata yang memaksa otak bertanya *"Kok bisa?!"* | **VO:** *"Ada satu alasan rahasia kenapa [fenomena/fakta aneh terjadi], dan jawabannya disembunyikan di dalam [objek/kejadian tak terduga]."*<br>**Visual:** Objek misterius terkunci / dokumen dengan bagian teks yang disensor stabilo hitam (*redacted*), kamera *zoom-in* perlahan. |
| **Babak 2: Delay Loop A & Open Sub-Loop B** | `5–15 dtk` (Adegan 2–3) | Memberi sedikit petunjuk Loop A, tapi langsung membelokkan ke misteri kedua (Loop B) yang lebih spesifik. | **VO:** *"Sekilas, semua orang ngira ini cuma [asumsi biasa]. Tapi waktu arsip tahun [X] dibuka, muncul satu kejanggalan kedua yang jauh lebih gila: kenapa sosok di balik peristiwa ini selalu [kebiasaan/aturan/detail janggal Loop B]?"*<br>**Visual:** Dua layer bukti yang saling bertumpuk, muncul ikon tanda tanya / gembok visual kedua yang menyala merah. |
| **Babak 3: Investigate & Close Sub-Loop B** | `15–35 dtk` (Adegan 4–6) | Mengurai latar belakang dan menutup Loop B dengan fakta sejarah/sains yang nyata. | **VO:** *"Ternyata, kebiasaan aneh itu bukan tanpa alasan. Di masa lalunya, dia pernah mengalami [fakta terverifikasi]. Dari situlah dia sadar bahwa [jawaban Loop B] adalah satu-satunya cara buat bertahan..."*<br>**Visual:** Gembok kedua terbuka, diagram/ilustrasi mekanisme rahasia terungkap langkah demi langkah. |
| **Babak 4: The Master Payoff (Close Loop A)** | `35–50 dtk` (Adegan 7–9) | Menggunakan jawaban Loop B sebagai kunci untuk membongkar Loop A secara penuh dan memuaskan. | **VO:** *"Dan fakta itulah yang akhirnya menjawab misteri pertama kita tadi. Alasan sebenarnya kenapa [Loop A di Babak 1] adalah karena [jawaban pamungkas Loop A beserta angka dampaknya]."*<br>**Visual:** Sensor hitam pada dokumen Babak 1 terbuka sepenuhnya (*reveal transition*), menampilkan benang merah utuh dari awal hingga akhir. |
| **Babak 5: Plant Eternal Loop C (Outro)** | `50–60 dtk` (Adegan 10) | Setelah kepuasan intelektual terpenuhi, lempar satu teka-teki terakhir untuk memicu diskusi di komentar. | **VO:** *"Satu misteri terjawab, tapi dia ninggalin satu teka-teki terakhir yang bahkan sampai hari ini masih jadi perdebatan: [Loop C / Pertanyaan Tebakan Identitas]. Menurut lu gimana?"*<br>**Visual:** Kamera mundur menampilkan satu pintu/kotak arsip terakhir yang masih terkunci rapat di kegelapan. |

---

## 4. Rekomendasi Konfigurasi Handoff (`handoff_script.json`)
- `"jenis_naskah"`: `"open-loop"`
- `"style_animasi"`: `"kolase-dokumenter"`, `"papan-detektif"`, atau `"siluet"`
- `"mood_musik"`: `"mysterious"` atau `"chill"`
- **Checklist Khusus:** Di Lembar Cek Fakta atau catatan naskah, scriptwriter wajib menuliskan dengan eksplisit: **Apa Loop A-nya, apa Loop B-nya, di detik ke berapa Loop B dan A ditutup, dan apa Loop C di bagian akhir.**

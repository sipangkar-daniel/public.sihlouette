---
name: fact-checker
description: >-
  Verifies historical, biographical, and trivia claims before and after writing a
  script to ensure zero hallucination and separate documented facts from urban
  legends/myths. Use on every topic research and script draft in this project.
---

# Fact-Checker & Myth-Buster Protocol

Dalam penulisan naskah **Mystery Storytelling / Blind Item**, daya tarik utama terletak pada **fakta unik (trivia), masa lalu kelam (underdog backstory), dan konflik/rivalitas**. Namun, banyak kisah viral tentang tokoh terkenal di internet yang sebenarnya adalah **hoaks, kutipan palsu (misattributed quotes), atau legenda urban (urban legend)**.

Skill ini memastikan setiap klaim di dalam naskah **100% akurat dan terverifikasi** sebelum naskah diserahkan ke user.

---

## 1. Aturan Utama (Zero Hallucination & Anti-Hoax)

1. **Dilarang Mengarang Fakta Demi Drama:** Jangan pernah melebih-lebihkan angka, tanggal, atau kejadian sejarah yang tidak memiliki dasar sumber hanya agar naskah terdengar dramatis.
2. **Waspada Jebakan "Fakta Unik" Populer (Myth-Busting):**
   - Banyak trivia terkenal yang ternyata salah (contoh klasik: *"Einstein pernah tinggal kelas/gagal matematika waktu SD"* -> **MITOS**, dia justru sangat menguasai aljabar dan kalkulus sejak kecil; yang benar dia pernah gagal ujian masuk bagian umum di Politeknik Zurich karena bahasa Prancis/botani, bukan matematika).
   - Selalu lakukan pencarian khusus: `"<nama tokoh>" "<klaim unik>" myth OR hoax OR fact check OR debunked`.
3. **Cross-Verification (Minimal 2 Sumber Independen):**
   - Setiap klaim utama di bagian **Conflict (5–15s)**, **Underdog Backstory (15–35s)**, dan **Climax (35–50s)** harus dikonfirmasi oleh sumber kredibel (ensiklopedia seperti Britannica/Wikipedia dengan sitasi primer, jurnal sejarah, biografi resmi, artikel media bereputasi yang diekstrak via `scrapling-official`, atau dokumenter tepercaya via `yt-dlp`).

---

## 2. Klasifikasi Status Fakta

Setiap fakta yang dimasukkan ke dalam naskah harus diklasifikasikan ke dalam salah satu kategori berikut pada lembar verifikasi:

- **[TERVERIFIKASI / FAKTA HISTORIS]**: Didukung oleh catatan sejarah primer, biografi resmi, atau konsensus akademis. *(Aman disajikan sebagai pernyataan faktual mutlak di naskah).*
- **[KLAIM RIVAL / KONTROVERSI / RUMOR SEJARAH]**: Klaim yang memang diperdebatkan di zamannya atau tuduhan dari pihak lawan. *(Boleh dipakai di naskah, TAPI wajib menggunakan framing perspektif, misalnya: "Di mata rivalnya, dia dituduh..." atau "Banyak pihak di zamannya yang menganggap...", bukan disajikan sebagai fakta mutlak).*
- **[MITOS / DIBANTAH]**: Hoaks atau legenda urban yang sudah terbantahkan. *(DILARANG dipakai sebagai fakta; hanya boleh dipakai jika ingin mematahkan mitos tersebut di dalam hook/cerita, misalnya: "Banyak yang ngira dia gagal gara-gara X, padahal faktanya...")*.

---

## 3. Prosedur Kerja (Step-by-Step Fact-Checking)

### Tahap A: Pre-Script Fact Gathering (Saat Riset)
1. Cari fakta dasar tokoh dan daftar trivia/kisah masa mudanya menggunakan `search_web`, `scrapling-official`, atau transkrip dokumenter dari `yt-dlp`.
2. Untuk setiap fakta "mengejutkan" (*underdog story* atau *turning point*), lakukan **uji skeptis**:
   - Cari sumber aslinya (tahun berapa terjadi, di mana, siapa lawannya).
   - Cek apakah ada artikel *fact-check* yang membantah klaim tersebut.

### Tahap B: Post-Script Audit (Sebelum Output ke User)
Setiap kali menyajikan naskah ke user, **WAJIB** sertakan blok **"Lembar Cek Fakta & Sumber (Spoiler Alert)"** di bagian paling bawah (di luar teks Voice Over) yang berisi:
1. **Identitas Tokoh (Jawaban Tebakan)**: Nama tokoh yang dibahas (hanya ditulis di lembar cek fakta, TIDAK BOLEH ada di dalam naskah VO).
2. **Tabel Audit Klaim per Babak**:
   - Klaim di Naskah (Hook, Conflict, Backstory, Climax)
   - Fakta Sejarah Asli (Tanggal/Tahun, Nama Tempat/Rival Asli yang disamarkan di naskah)
   - Status (`Terverifikasi` / `Perspektif Rival` / `Bantahan Mitos`)
   - Sumber Referensi (Link/Nama Sumber)

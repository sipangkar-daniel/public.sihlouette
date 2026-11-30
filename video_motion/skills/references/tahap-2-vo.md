# Tahap 2 - Voice Over (Voicebox Lokal OmniVoice Bahasa Indonesia & Paket VO Gemini TTS)

## 0A. Mode Utama: Voicebox Lokal (`http://127.0.0.1:17493`) — Bahasa Indonesia + OmniVoice (Non-Commercial)

Secara default, studio V2 menggunakan **Voicebox Lokal** dengan konfigurasi **Bahasa Indonesia (`language: "id"`)** dan engine **OmniVoice (non-commercial) (`engine: "omnivoice"`)**:
- **Endpoint Generate:** `POST http://127.0.0.1:17493/generate`
- **Payload Standar Bahasa Indonesia (OmniVoice):**
  ```json
  {
    "profile_id": "bf3d549e-b8d2-4ad6-8838-06936011f48a",
    "text": "Teks narasi bahasa Indonesia...",
    "language": "id",
    "engine": "omnivoice",
    "normalize": true
  }
  ```
- **Polling Status:** `GET http://127.0.0.1:17493/history/<generation_id>` hingga `status == "completed"`.
- **Unduh Audio WAV:** `GET http://127.0.0.1:17493/audio/<generation_id>` -> simpan sebagai `VO-01.wav`, `VO-02.wav`, dst.
- **Catatan Penting Backend CUDA vs Main Binary:**
  Jika Voicebox dijalankan menggunakan *CUDA backend* (`%APPDATA%\sh.voicebox.app\backends\cuda\voicebox-server-cuda.exe`), pastikan binary CUDA backend sudah diperbarui ke versi yang memuat `omnivoice-0.2.1` dan `backend.backends.omnivoice_backend` (atau jalankan langsung backend Python yang sudah di-patch menggunakan `patch_voicebox_id.py`).

---

## 0B. Mode Alternatif: Paket VO Gemini TTS
Mengubah teks VO naskah menjadi potongan yang aman digenerate satu per satu di Google AI Studio (`gemini-3.8-flash-tts`), lengkap dengan Style, rekomendasi voice, dan halaman HTML dengan tombol salin. Baca `gemini-tts.md` sebelum mulai.

## 0. Masuk tanpa checkpoint

Kalau pengguna membawa naskah sendiri (bukan dari Tahap 1): ikuti instruksinya soal cakupan ("ambil bagian VO saja" berarti buang PTC, catatan visual, arahan kamera berdasarkan penanda di naskah). Kalau penandanya ambigu, tanyakan. Buat checkpoint baru dengan `naskah.scenes` berisi satu adegan per paragraf VO (`no`, `bagian` ditebak dari isi: hook/inti/penutup, `vo`, `teks: "-"`, `visual: "-"`) dan `keputusan` yang diketahui.

## 1. Ambil teks

`python scripts/checkpoint.py show <ckpt> --vo` mencetak teks VO utuh. Itu `source_text`.

## 2. Bersihkan untuk TTS

Terapkan tabel pembersihan di referensi. Hasilnya `cleaned_text` (tanpa tag).
- Jangan menghapus, menambah, atau menyusun ulang kalimat.
- Kalimat janggal atau tampak typo **tidak diubah**. Catat dan sebut di jawaban.

## 3. Voice dan teks tes

Pilih 2-3 voice dari tabel referensi dengan alasan satu kalimat spesifik ke naskah ini. Buat `voice_test`: satu atau dua kalimat (150-250 karakter) dari naskah yang mewakili nada dan memuat satu istilah sulit.

## 4. Satu pesan konfirmasi (ejaan + Style)

Dalam satu pesan:
- **Ejaan berisiko:** nama spesies, nama tempat, istilah asing, singkatan yang mungkin salah dibaca, beserta usulan ejaan yang lebih dekat ke pelafalan. Lewati bagian ini kalau tidak ada.
- **Style:** sama di semua potongan (paling konsisten) atau menyesuaikan mood tiap bagian (lebih ekspresif)?

Hanya ejaan yang disetujui yang diubah. Style ditulis dalam bahasa Inggris. `per_chunk`: setiap potongan diawali kalimat `base_style` yang sama, ditambah satu kalimat mood.

## 5. Ekspresi dan potongan

- Sisipkan tag secukupnya sesuai referensi.
- Pecah sekitar 500-800 karakter per potongan (batas keras 1000), selalu di akhir kalimat. Untuk video 60 detik biasanya 2-3 potongan; video panjang kira-kira 2-3 potongan per menit, dan potongan tidak melintasi batas bab. Beri `id` VO-01, VO-02, `label` pendek, `note` "Setelah ini: VO-xx" atau "Selesai.". Ikuti ukuran dari pengguna kalau ia menyebutnya.

## 6. Bangun halaman dan cek

Tulis `job.json`:

```json
{"title": "Judul", "model": "gemini-3.8-flash-tts", "tone": "santai, edukasi satwa",
 "voices": [{"name": "Achird", "why": "..."}], "voice_test": "...",
 "pronunciation": [{"from": "...", "to": "..."}], "style_mode": "same", "base_style": "...",
 "source_text": "...", "cleaned_text": "...",
 "chunks": [{"id": "VO-01", "label": "Hook", "note": "Setelah ini: VO-02.", "text": "..."}]}
```

```bash
python scripts/build_page.py job.json /mnt/user-data/outputs/tts-vo.html
```

Skrip keluar dengan kode 1 jika potongan tidak sama dengan `cleaned_text`, ada potongan di atas 1000 karakter, atau potongan tidak berakhir di akhir kalimat. Perbaiki dan jalankan ulang sampai bersih.

## 7. Simpan dan serahkan

Patch checkpoint (teks potongan **tidak** disimpan, karena bisa dibuat ulang dari naskah):

```json
{"tahap": 2, "next": "Tahap 3: animasi HTML dari audio VO",
 "vo": {"rekomendasi": ["Achird", "Puck"], "style_mode": "same", "base_style": "...",
        "pronunciation": [{"from": "...", "to": "..."}], "potongan": ["VO-01", "VO-02"]},
 "unggah_berikutnya": ["CHECKPOINT-<nama>.md", "semua file audio VO (berurutan)", "logo (bila ada profil lembaga)"],
 "files": {"paket_vo": "tts-vo.html"}}
```

Serahkan `tts-vo.html` dan checkpoint dengan `present_files` (atau publikasikan halaman VO lewat Artifact bila tersedia). Jawaban singkat: jumlah potongan, estimasi durasi (perkiraan kasar), hasil cek kelengkapan, voice yang disarankan, dan kalimat janggal yang perlu diputuskan. Lalu langkah di luar AI Agent:

1. Tes `voice_test` di 2-3 voice, pilih satu. Pakai voice dan Style yang sama untuk semua generate.
2. Generate. Beberapa potongan berurutan **boleh ditempel sekaligus dalam satu generate**. Tidak perlu memberi tahu AI Agent potongan mana masuk file mana.
3. Unduh dan beri nama file urut sesuai isinya, misalnya `VO1-4.wav`, `VO5-8.wav`. Semua file digabung otomatis di Tahap 3 dengan jeda natural.
4. Durasi video akhirnya mengikuti durasi audio ini, bukan durasi target.

Tutup dengan blok "Tahap 2 selesai" dari SKILL.md. Sebutkan bahwa voice yang akhirnya dipilih bisa ditulis saat melanjutkan.

## Yang tidak boleh dilupakan

- Instruksi gaya tidak boleh masuk ke teks. Gaya di Style, kejadian suara sesaat di tag.
- Ukuran potongan tetap 500-800 karakter walau pengguna menggabungkannya saat generate. Itu bukan batas resmi AI Studio. Estimasi durasi hanya perkiraan.
- Kualitas voice untuk bahasa Indonesia belum terverifikasi. Sarankan tes dulu.
- Dialog banyak pembicara tidak dicakup.

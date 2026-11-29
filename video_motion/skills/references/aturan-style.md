# Aturan untuk semua style (Tahap 3)

1. Tekstur diam (butir, serat, kertas) dibuat sekali di `setup` lalu dipakai ulang; jangan mengolah piksel per frame.
2. Adegan baru tidak selalu berarti ganti layar. Bila idenya berlanjut, elemen penting digambar di posisi yang sama pada akhir adegan lama dan awal adegan baru (lewat fungsi di `shared.js`) sehingga crossfade tidak terlihat, lalu elemen itu bergerak atau berubah. Ganti layar penuh hanya saat topik, waktu, atau tempat berpindah, memakai transisi khas style.
3. Ukuran teks dengan `U = Math.min(CFG.W, CFG.H) / 1080`: judul minimal `66*U`, label minimal `42*U`, angka kunci minimal `96*U`.
4. **Anti-Tumpang Tindih (Anti-Overlap) & Pemisahan Zona (Wajib):**
   - Hitung tinggi total karakter dari titik tanam kaki (`y_kaki`) ke puncak kepala/sanggul: `y_atas = y_kaki - (tinggi_dasar_karakter * scale)`. Untuk karakter dengan tinggi dasar ~520 px, puncak kepala berada di `y_kaki - 520 * scale`.
   - Teks, balon bicara, kartu kutipan, atau ikon di atas karakter **wajib** memiliki batas bawah `y_teks_bawah <= y_atas - 40*U` (beri jarak aman minimal `40*U` dari puncak rambut/sanggul karakter).
   - Di dalam kartu/buku yang memuat teks dan karakter sekaligus, pisahkan zona secara tegas: **Zona Teks** di paruh atas kartu dan **Zona Karakter/Ilustrasi** di paruh bawah kartu, atau letakkan karakter di luar kartu. Jangan pernah menaruh teks di rentang `y` yang dilewati kepala atau tubuh karakter.
   - Setiap elemen `<svg>` per adegan yang menggunakan `<filter id="...">` atau `<linearGradient id="...">` wajib memakai **ID unik per adegan** (mis. `id="flt_" + uid`) agar tidak bentrok atau hilang ketika adegan sebelumnya disembunyikan (`display: none`).
5. Catat kejadian yang perlu bunyi (untuk efek suara opsional di Tahap 4) lewat patch `{"animasi": {"kejadian": {"3": [{"dt": 0.8, "jenis": "pop"}]}}}`: kunci = nomor adegan, `dt` = detik sejak awal adegan, `jenis` salah satu dari pop (benda muncul), ketuk (label mendarat, angka berdetak), desis (ganti layar, gerak kamera besar), gores (garis digambar), cap (benda berat mendarat), benar, salah, puncak (momen terpenting). Paling banyak 4 per adegan dan satu `puncak` per video.

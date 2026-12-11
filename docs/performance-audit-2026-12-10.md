# Audit performa production — 10 Desember 2026

Home desktop sudah cepat pada pengujian ini. Prioritas berikutnya adalah Home mobile: tiga pengukuran menghasilkan skor 61–78 dengan LCP 3,70–3,90 detik. Layout stabil dengan CLS 0 di seluruh pengukuran.

## Metode dan batas pengukuran

- Build: `pnpm build`, berhasil; disajikan melalui `pnpm preview --port 4182`.
- Lighthouse CLI 13.8.0, Chrome headless 158, cache/storage direset oleh Lighthouse pada setiap pengukuran.
- Mobile: viewport 412 × 823, simulasi jaringan bawaan Lighthouse dan perlambatan CPU 4×.
- Desktop: preset desktop Lighthouse.
- Pengukuran dijalankan berurutan setelah build selesai. Home mobile diulang tiga kali karena hasil CPU bervariasi.
- Semua pengukuran mobile memberikan peringatan bahwa CPU mesin lebih lambat dari asumsi Lighthouse. Aplikasi lain juga aktif pada mesin ini. Skor ini merupakan baseline laboratorium lokal, bukan data pengguna atau performa hosting production.
- TBT mengukur pemblokiran thread saat loading. Audit navigasi ini tidak mengukur INP atau respons interaksi pengguna nyata.
- Percobaan pertama ketika output build belum tersedia gagal memuat halaman; hasilnya ditimpa oleh pengukuran berhasil dan tidak dipakai.

## Hasil

| Halaman / perangkat | Skor | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: |
| Home / mobile, run 1 | 61 | 3,90 dtk | 1.446 ms | 0 |
| Home / mobile, run 2 | 66 | 3,87 dtk | 965 ms | 0 |
| Home / mobile, run 3 | 78 | 3,70 dtk | 459 ms | 0 |
| Home / desktop | 99 | 0,97 dtk | 2 ms | 0 |
| Daftar event / mobile | 98* | 2,27 dtk* | 88 ms | 0 |
| Detail Nora Bayes / mobile | 82 | 2,48 dtk | 635 ms | 0 |

Median Home mobile: skor 66, LCP 3,87 detik, TBT 965 ms. Variasi TBT besar; hindari menganggap satu skor sebagai angka tetap.

\* Lighthouse mengidentifikasi logo pada skeleton loading sebagai elemen LCP daftar event. Screenshot akhir menunjukkan halaman daftar berhasil dirender, tetapi skor/LCP tersebut belum mewakili waktu tampil kartu event. Verifikasi konten yang benar-benar terlihat diperlukan sebelum menjadikan angka ini target optimasi.

## Temuan dan urutan optimasi

### 1. Prioritaskan loading dan render awal Home mobile

Pada run pertama, evaluasi JavaScript menyumbang sekitar 2,9 detik dari 6,6 detik kerja main thread yang dimodelkan Lighthouse. Ini petunjuk investigasi, bukan bukti bahwa Framer Motion sendiri menyebabkan seluruh kelambatan; hasil CPU berubah antar-run.

Entry JavaScript production berukuran 312,36 kB, gzip 101,06 kB. Lighthouse memperkirakan sekitar 36–37 KiB JavaScript transfer belum digunakan saat loading awal. `src/App.tsx` masih mengimpor AuthPage secara langsung, sedangkan shell bersama mengimpor katalog event. Kandidat tindak lanjut: pisahkan autentikasi dan evaluasi komponen/data yang belum diperlukan saat render awal; ukur ulang sebelum memutuskan pemisahan lebih lanjut.

### 2. Percepat penemuan gambar hero

Hero Home dan detail sudah menggunakan `fetchPriority="high"`, tetapi baru ditemukan setelah entry JavaScript dan modul halaman berjalan. Lighthouse menandai keduanya tidak dapat ditemukan pada dokumen HTML awal. Pada trace Home run pertama, jeda sebelum request hero sekitar 1,08 detik; angka ini berasal dari trace dan berbeda dari LCP simulasi pada tabel.

Kandidat tindak lanjut: preload hero yang sesuai dengan URL awal atau prerender halaman utama. Jangan memuat hero Home pada semua deep link, karena akan menambah transfer yang tidak dibutuhkan. Evaluasi juga animasi opacity pada seluruh halaman dan hero agar tidak menunda keterlihatan konten utama.

### 3. Kurangi transfer font

Home mobile memuat tiga font Inter sekitar 311.776 byte, sekitar 43% dari total transfer 731.909 byte. Home desktop memuat empat font sekitar 418.022 byte. Font merupakan porsi transfer besar meskipun gambar sudah WebP.

Kandidat tindak lanjut: subset font sesuai karakter yang dipakai katalog/UI, sambil mempertahankan lisensi dan glyph yang diperlukan. Alternatif variable font perlu dibandingkan ukurannya terlebih dahulu. Penghapusan file font yang tidak direquest hanya mengurangi ukuran deploy, bukan loading halaman.

### 4. Ganti cara animasi shimmer skeleton

Lighthouse menandai animasi `route-loading-shimmer` pada `background-position-x` sebagai animasi yang tidak dapat dijalankan sepenuhnya oleh compositor. Ini berasal dari skeleton yang baru ditambahkan. Kandidat tindak lanjut: gerakkan lapisan highlight menggunakan `transform`, batasi luas animasi, dan pertahankan dukungan reduced motion. Jangan menganggap temuan ini menjelaskan seluruh TBT tanpa pengukuran pembanding.

### 5. Tambahkan varian gambar sesuai ukuran tampilan

Estimasi penghematan gambar Lighthouse: Home mobile 48 KiB, daftar event mobile 97 KiB, dan Home desktop 281 KiB. Thumbnail memakai satu varian `-480.webp`; beberapa thumbnail dan avatar dapat memakai varian yang lebih sesuai. Gunakan `srcSet`/`sizes` atau ukuran avatar khusus setelah membandingkan kualitas visual. Estimasi penghematan belum merupakan hasil implementasi.

## Bukti lokal

Laporan HTML interaktif dan JSON lengkap berada di `artifacts/performance/`, yang diabaikan Git:

- [Home mobile run 1](../artifacts/performance/home-mobile.report.html)
- [Home mobile run 2](../artifacts/performance/home-mobile-2.report.html)
- [Home mobile run 3](../artifacts/performance/home-mobile-3.report.html)
- [Home desktop](../artifacts/performance/home-desktop.report.html)
- [Daftar event mobile](../artifacts/performance/events-mobile.report.html)
- [Detail event mobile](../artifacts/performance/detail-mobile.report.html)

Untuk mengulang, jalankan server preview setelah build selesai, lalu:

```sh
pnpm dlx lighthouse@13.8.0 http://127.0.0.1:4182/ \
  --chrome-path=/usr/bin/google-chrome \
  --chrome-flags='--headless --no-sandbox' \
  --only-categories=performance \
  --output=json --output=html \
  --output-path=artifacts/performance/home-mobile
```

Tambahkan `--preset=desktop` untuk desktop. Gunakan cold-cache dan konfigurasi yang sama saat membandingkan sebelum/sesudah. Validasi ulang pada hosting yang sebenarnya untuk menilai kompresi, cache, dan latensi server.

## Optimasi lanjutan dan pengukuran ulang

Implementasi setelah baseline:

- Empat subset Inter Latin ditambahkan melalui `tools/subset-fonts.py`; CSS memilih subset berdasarkan `unicode-range`. Font asli tetap menjadi fallback karakter di luar rentang tersebut. Preload font sekarang memakai subset. Copyright, metadata lisensi, file lisensi, dan metrik lebar glyph dipertahankan.
- Plugin `route-hero-preload` di `vite.config.ts` menghasilkan script kecil di HTML untuk memilih satu gambar sesuai pathname awal: Home, About, detail event, atau booking. Data berasal dari katalog saat build. Halaman lain dan slug tak dikenal tidak mendapat preload hero. Script berjalan sebelum React, sehingga request gambar dapat dimulai tanpa menunggu modul halaman. Tambahan HTML gzip sekitar 2,34 kB.
- Shimmer menggunakan pseudo-element yang bergerak dengan `transform`; background tidak lagi dianimasikan. Pada reduced motion, pseudo-element animasi tidak dibuat.

### Hasil sesudah optimasi

Konfigurasi Lighthouse sama dengan baseline. Tiga pengukuran mobile dijalankan berurutan; desktop satu pengukuran. Peringatan CPU lambat masih muncul pada pengukuran mobile, sehingga perubahan waktu CPU tidak dapat seluruhnya diatribusikan ke optimasi ini.

| Halaman / perangkat | Skor | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: |
| Home / mobile, run 1 | 85 | 3,07 dtk | 367 ms | 0 |
| Home / mobile, run 2 | 83 | 2,97 dtk | 455 ms | 0 |
| Home / mobile, run 3 | 84 | 2,95 dtk | 443 ms | 0 |
| Home / desktop | 99 | 0,74 dtk | 21 ms | 0,000135 |

Median Home mobile: skor **66 → 84**, LCP **3,87 → 2,97 detik**, TBT **965 → 443 ms**. Ini perbandingan laboratorium, bukan jaminan hasil pada perangkat pengguna.

Penghematan transfer yang terukur:

- Font mobile: **311.776 → 115.800 byte**, turun sekitar **63%**.
- Total transfer Home mobile: **731.909 → 537.985 byte**, turun sekitar **26%** dengan jumlah request tetap 22.
- Font desktop: **418.022 → 155.272 byte**.
- Semua empat laporan sesudah optimasi memiliki **0 temuan animasi non-composited**.

### Validasi

- `pnpm build`, pemeriksaan format file yang diubah, dan `git diff --check` berhasil.
- Cek browser production pada sembilan URL memblokir entry JavaScript sementara: preload hero sudah tersedia sebelum aplikasi berjalan, memilih gambar yang benar, dan tidak muncul pada halaman tanpa hero atau slug tak dikenal.
- Home, detail event, booking, dan About masing-masing meminta hero hanya sekali setelah aplikasi tampil; tidak ditemukan overflow horizontal pada viewport 390 px atau error JavaScript dalam cek tersebut.
- Cek skeleton dengan chunk halaman ditunda membuktikan shimmer memakai transform pada mode normal dan tidak beranimasi pada reduced motion.
- Home normal hanya memuat font Latin. Teks Yunani/Kiril memicu fallback font lengkap yang benar. Validasi font juga membandingkan metrik glyph subset dengan font asli dan cakupan karakter beraksen/mata uang.
- Screenshot Home mobile setelah perubahan diperiksa untuk keterbacaan dan layout. Animasi konten halaman dan Framer Motion tetap aktif.

### Bukti sesudah optimasi

- [Home mobile run 1](../artifacts/performance/optimized-home-mobile-1.report.html)
- [Home mobile run 2](../artifacts/performance/optimized-home-mobile-2.report.html)
- [Home mobile run 3](../artifacts/performance/optimized-home-mobile-3.report.html)
- [Home desktop](../artifacts/performance/optimized-home-desktop.report.html)

Untuk membuat ulang subset font di lingkungan tooling terpisah:

```sh
python3 -m venv /tmp/vybee-font-tools
/tmp/vybee-font-tools/bin/pip install 'fonttools[woff]==4.69.1'
/tmp/vybee-font-tools/bin/python tools/subset-fonts.py
```

Langkah berikutnya bila ingin menurunkan LCP mobile lebih jauh adalah mengevaluasi render awal/animasi opacity konten utama dan ukuran JavaScript. Pemisahan autentikasi, prerender, dan varian gambar baru belum diimplementasikan dalam perubahan ini.

## Optimasi berikutnya: autentikasi, gambar responsif, dan render awal

Tiga langkah berikutnya sudah diterapkan. Catatan sebelumnya tentang autentikasi dan gambar yang belum diimplementasikan berlaku untuk tahap pengukuran sebelumnya; prerender tetap belum dikerjakan.

- `AuthPage` dimuat melalui `React.lazy`, dengan judul dialog dipindahkan ke `src/lib/auth-routes.ts`. Hover/fokus tautan autentikasi memulai prefetch. Dialog tetap menyediakan tombol tutup dan status loading selama formulir belum tersedia. Home tanpa interaksi tidak meminta chunk autentikasi.
- `HeroImage` memakai `srcset` untuk Home, detail event, booking, dan About. `tools/resize-heroes.mjs` menghasilkan 79 varian dari 55 sumber, tanpa memperbesar gambar. Varian yang dihasilkan saat ini semuanya lebih kecil dalam byte dibanding sumbernya. Home memiliki crop tengah khusus viewport <=639px, mengikuti posisi center dan minimum tinggi backdrop 750px yang sudah ada. Browser memilih resolusi sesuai ukuran layar dan DPR; gambar asli tetap tersedia.
- Preload HTML memilih `imageSrcset` dan `imageSizes` yang sama dengan komponen gambar, termasuk sumber Home mobile. Pemeriksaan Home HP dan desktop masing-masing mencatat satu unduhan hero.
- Animasi masuk halaman dan konten hero menggunakan perpindahan kecil tanpa opacity awal nol. Tujuannya mempertahankan transisi navigasi sambil menampilkan konten segera. Animasi Framer Motion lain dan penghormatan reduced motion tetap tersedia.

Jalankan `node tools/resize-heroes.mjs` dari root project setelah mengubah sumber hero, lalu `pnpm build`. Manifest gambar di `src/data/hero-images.json` digunakan oleh komponen dan plugin preload.

### Pengukuran ulang Home mobile

Build production final dan konfigurasi Lighthouse sama dengan tahap sebelumnya. Audit dijalankan berurutan. Run 2 dan 3 memberi peringatan CPU lambat; skor dan TBT tetap dipengaruhi aktivitas mesin lokal.

| Run | Skor | LCP | TBT | CLS | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 84 | 2,77 dtk | 473 ms | 0 | 499.443 byte |
| 2 | 81 | 2,82 dtk | 555 ms | 0 | 499.443 byte |
| 3 | 89 | 2,80 dtk | 305 ms | 0 | 499.443 byte |

Dibanding tahap sebelumnya, median skor tetap **84**, LCP **2,97 → 2,80 detik**, dan TBT **443 → 473 ms**. Tidak ada bukti perbaikan waktu CPU yang konsisten. Penghematan transfer lebih pasti: **537.985 → 499.443 byte**, sekitar **7,2%**. Gambar hero mobile yang dipilih turun dari **90.724 menjadi 49.190 byte**. Jumlah request menjadi 23 dari 22 karena komponen gambar berbagi chunk tersendiri.

Bundle entry JavaScript turun dari **312,36 menjadi 305,42 kB** sebelum gzip. Ini bukan penghematan total JavaScript: manifest gambar menambah chunk dan data di HTML. HTML gzip naik dari **2,81 menjadi 4,50 kB**, dan total transfer script Home menjadi **132.860 byte** dari **131.562 byte**. Penghematan total halaman berasal terutama dari gambar. Ketiga laporan mencatat CLS 0 dan tidak menemukan animasi non-composited. Angka ini merupakan pengukuran lokal, bukan jaminan performa hosting atau INP pengguna.

### Delivery gate untuk perubahan ini

- **PASS R-03, R-35, C-4:** build, format file yang diubah, dan `git diff --check` berhasil. Browser production memeriksa Home, detail Nora Bayes, booking seats, About, dan event tidak ditemukan pada viewport 390 dan 1440 px; tidak ada overflow horizontal atau error JavaScript. Screenshot Home diperiksa.
- **PASS R-23, R-37, C-1:** varian hanya berasal dari gambar project yang sudah ada, sesuai optimasi gambar yang disetujui. Identitas, warna, tipografi, dan komposisi mengikuti interface yang ada.
- **PASS R-26, R-27, R-32, R-39:** fokus tautan Sign up memuat chunk, formulir terbuka, Escape menutupnya dan mengembalikan fokus ke pemicu. Login langsung berhasil menuju akun. Chunk autentikasi yang ditunda menampilkan status loading di dialog sampai formulir tersedia.
- **PASS R-19, R-40:** halaman dan judul hero tetap opacity 1 ketika chunk mesin animasi ditunda. Mode reduced motion menonaktifkan transform halaman. Gambar hero tetap prioritas tinggi dan memiliki dimensi; preload sesuai dengan gambar yang dirender.
- **PASS R-36, C-5:** angka berasal dari tiga laporan Lighthouse di bawah. Skor yang tidak meningkat dan biaya tambahan manifest juga dicatat.
- Bagian di luar perubahan ini, termasuk kontras/desain global dan alur pembayaran, tidak diaudit ulang.

### Bukti

- [Cek browser](../artifacts/performance/upgrade-browser-check.json)
- [Home mobile run 1](../artifacts/performance/upgrade-home-mobile-1.report.html)
- [Home mobile run 2](../artifacts/performance/upgrade-home-mobile-2.report.html)
- [Home mobile run 3](../artifacts/performance/upgrade-home-mobile-3.report.html)

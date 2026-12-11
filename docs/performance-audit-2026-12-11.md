# Audit halaman dan interaksi, 11 Desember 2026

Pemeriksaan ini mencakup loading, scroll, perpindahan halaman, dan interaksi utama. Animasi Framer Motion diperjelas sambil mengurangi pekerjaan yang tidak diperlukan pada autentikasi, booking, gambar, dan font.

## Temuan dan perubahan

| Bagian | Temuan | Perubahan |
| --- | --- | --- |
| Transisi halaman | Perpindahan 8 px dalam 240 ms sangat halus, termasuk header | Header tetap diam; konten masuk 24 px dalam 420 ms. Tidak ada opacity nol pada konten awal. |
| Home dan kartu | Gerak hero pendek; bagian kategori dan kartu sama-sama dianimasikan sebagai kelompok bertingkat | Hero masuk 28 px dalam 550 ms. Judul kategori dan kartu dianimasikan terpisah; kartu masuk 28 px selama 440 ms, bertahap per empat kartu. Hover dan tekan memakai transisi singkat tanpa delay masuk. |
| Autentikasi langsung | Home lengkap ikut dirender di belakang dialog pada URL login, signup, dan reset password | Latar bermerek sederhana untuk kunjungan langsung. Jika dialog dibuka dari halaman lain, latar halaman tersebut tetap dipertahankan. |
| Peta kursi | Pemilihan satu kursi merekonsiliasi seluruh tombol kursi | Tombol kursi menggunakan `memo`, callback pemilihan stabil, dan status terpilih berupa boolean per tombol. |
| Format harga | Instance `Intl.NumberFormat` baru dibuat setiap pemanggilan harga | Satu formatter dipakai ulang. |
| Foto penyanyi | Tujuh foto ukuran asli dipakai pada tampilan 75 px | Thumbnail 160 px, decoding async. Total file **119.094 → 33.594 byte**, turun **71,8%**. |
| Foto samping event | Gambar tetap eager meski aside disembunyikan di HP; beberapa file asli mencapai 732.728 byte | Gambar menggunakan lazy loading, decoding async, dan varian responsif yang sudah tersedia. Hero tetap prioritas tinggi. |
| Booking | Import aksi Share/Save melalui modul seluruh Discovery | Aksi dipisahkan ke `EventActions`; loading booking tidak lagi meminta chunk Discovery. |
| Akun dan tiket | Komponen tiket diimpor melalui modul halaman checkout | `OrderTicket` menjadi komponen bersama. QR dimemoisasi berdasarkan data tiket yang memengaruhi isinya. |
| Notifications | Emoji memicu font Inter lengkap meskipun glyph emoji tidak ada dalam font | `unicode-range` fallback dibatasi sesuai cmap asli. Emoji memakai fallback sistem; Yunani/Kiril tetap memuat font Inter lengkap. |
| Marquee | `will-change` aktif juga ketika marquee tidak terlihat | Promosi layer diminta hanya ketika marquee aktif. Kontrol pause dan reduced motion dipertahankan. |

Tidak ada perubahan warna, ukuran tipografi, isi katalog, data demo, ataupun proses pembayaran demo.

## Cakupan pemeriksaan

- **33 URL × 2 viewport** (390 dan 1440 px) sebelum dan sesudah perubahan utama: Home, empat kategori katalog, detail event konser/olahraga, pemilihan bagian/kursi konser dan stadion, enam langkah checkout, enam halaman akun, About, Terms, enam URL autentikasi, serta halaman tidak ditemukan. Mobile memakai perlambatan CPU 4×. Semua 66 kunjungan pada masing-masing tahap bebas error JavaScript dan overflow horizontal.
- Pemeriksaan sesudah perubahan utama dilakukan sebelum penyempurnaan terakhir pada font dan foto samping event. Build final kemudian diperiksa melalui cek terarah font/autentikasi/booking, alur interaksi, serta seluruh **54 detail event** di viewport 390 px/DPR 2. Semua hero berhasil dimuat, tidak ada respons HTTP gagal, error JavaScript, atau overflow. Ini mencakup semua slug katalog, bukan hanya Adele.
- Setelah scroll seluruh halaman pada pemeriksaan 66 kunjungan, tidak ada kartu yang tetap tersembunyi. Pemeriksaan opacity baseline awal tidak dipakai sebagai pembanding karena Motion memakai nilai 0,001 dan skrip awal hanya mengenali 0; pemeriksaan sesudahnya memakai ambang <0,01.
- Alur interaksi HP dan desktop: navigasi mobile/Escape/fokus kembali, FAQ, pause/play marquee, Save event, dialog jumlah tiket, pilih VIP, cari kursi berdekatan, validasi buyer kosong, buyer → metode pembayaran → kartu uji → review → pembayaran demo, dua QR tiket, download HTML, halaman tiket akun, buka/tutup dialog refund, tandai notifikasi dibaca, switch pengaturan, dan login menuju profil.
- Reduced motion: transform halaman dan kartu tidak berjalan, kartu terlihat, dan marquee tidak bergerak. Pada mode normal, sampel per frame membuktikan opacity kartu berubah melalui beberapa nilai lalu berakhir pada 1.
- Font: deklarasi Unicode keempat font lengkap dibandingkan dengan cmap asli dan cocok tepat. Greek/Cyrillic memicu Inter lengkap; emoji Notifications tidak lagi memicu font tersebut. Screenshot Notifications diperiksa.
- `pnpm build`, pemeriksaan Prettier file yang diubah, dan `git diff --check` berhasil.

## Pengukuran resource dan respons kursi

Angka resource berikut menjumlahkan `encodedBodySize` resource browser. Angka tidak mencakup HTML utama/header HTTP dan tidak sama dengan total transfer Lighthouse. Cache dingin dipakai pada konteks browser baru. Cek final autentikasi menunggu form dan font selesai dimuat agar tidak hanya mengukur skeleton.

| Bagian / mobile | Sebelum | Sesudah final |
| --- | ---: | ---: |
| Resource login | 402.852 byte | 293.276 byte |
| Elemen DOM login | 523 | 50 |
| Resource signup | 402.852 byte | 293.276 byte |
| Resource Notifications | 468.840 byte | 262.523 byte |
| Resource booking kursi Adele | 278.943 byte | 268.139 byte |

Pada Weightlifting dan Racing, pemeriksaan final hanya menemukan request hero 960 px sebesar **180.732 byte** dari keluarga gambar tersebut; foto samping asli **732.728 byte** tidak diminta di HP. Surfing memakai hero 960 px **163.482 byte**, tanpa meminta foto samping asli **653.494 byte**. Foto samping desktop tetap tersedia lewat varian responsif.

Dua belas klik pada tombol kursi yang sama, dengan perlambatan CPU 4×, menghasilkan median durasi event **40 → 32 ms** dan median pemrosesan handler **15,8 → 10,25 ms**. Ini pengamatan laboratorium satu rangkaian, bukan pengukuran INP pengguna. Beban CPU mesin berubah selama audit, sehingga penurunan waktu tidak dapat seluruhnya diklaim berasal dari kode.

## Bukti dan reproduksi

- [33 URL sebelum perubahan](../artifacts/performance/all-routes-before.json)
- [33 URL sesudah perubahan utama](../artifacts/performance/all-routes-after.json)
- [Seluruh 54 event pada build final](../artifacts/performance/all-events-final.json)
- [Alur interaksi HP, desktop, dan reduced motion](../artifacts/performance/all-flow-checks.json)
- [Font, pemisahan chunk, dan sampel animasi final](../artifacts/performance/targeted-final-checks.json)
- [Respons kursi sebelum](../artifacts/performance/seats-before.json) dan [sesudah](../artifacts/performance/seats-after.json)

Artifact pengujian berada dalam folder lokal yang diabaikan Git. Thumbnail penyanyi dapat dibuat ulang dengan `node tools/resize-singers.mjs`. Untuk mengecek ulang cakupan font, jalankan `/tmp/vybee-font-tools/bin/python tools/font-coverage.py` pada lingkungan FontTools yang dipakai audit sebelumnya; keluaran harus sesuai deklarasi fallback di `src/styles.css`.

## Delivery gate untuk perubahan ini

- **PASS R-03, R-35, C-4:** bukti route, 54 event, build, format, dan interaksi di atas; tidak ditemukan overflow atau error dalam cakupan pemeriksaan.
- **PASS R-19, R-40:** gerak halaman dan kartu lebih jelas; hanya transform/opacity untuk transisi tersebut; konten hero tidak menunggu fade-in; foto tersembunyi tidak dimuat eager. Reduced motion diverifikasi di browser.
- **PASS R-23, R-37, C-1:** thumbnail berasal dari foto project yang sudah ada sesuai permintaan optimasi. Identitas dan komposisi mengikuti desain yang ada; tidak menambah aset visual baru dari sumber luar.
- **PASS R-26, R-27, R-32, R-39:** form, dialog, pemilihan kursi, tiket, kontrol pause, keyboard/Escape, dan status loading tetap berfungsi dalam alur yang diuji.
- **PASS R-25:** warna dan metrik font tetap; cakupan glyph fallback cocok dengan font asli dan teks non-Latin tetap tersedia. Ini bukan audit ulang kontras seluruh project.
- **PASS R-36, C-5:** angka ditautkan ke artifact; variasi CPU dan perbedaan metode pengukuran disebutkan. Audit ini tidak mengukur keamanan server, pembayaran nyata, atau INP pengguna production.
- Blok di luar perubahan ini, termasuk isi data demo, desain global, dan audit keamanan server: tidak diaudit ulang.

## Lighthouse dan perbaikan stabilitas dialog terakhir

Lighthouse 13.8.0, Chrome headless, konfigurasi mobile bawaan (jaringan simulasi dan CPU 4×), build production melalui preview port 4182. Pengukuran dijalankan berurutan tanpa build/pengujian browser lain dari task ini. Aplikasi pengguna lain tetap berjalan pada mesin. Tiga run Home dipakai untuk median; halaman lain masing-masing satu run. Tidak ada peringatan CPU dari enam run awal ini, tetapi variasi antarrun tetap terlihat.

| Halaman | Skor | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: |
| Home run 1 | 85 | 2,77 dtk | 451 ms | 0 |
| Home run 2 | 96 | 2,73 dtk | 92 ms | 0 |
| Home run 3 | 94 | 2,74 dtk | 141 ms | 0 |
| Booking kursi Adele | 97 | 1,88 dtk | 175 ms | 0 |
| Notifications | 90 | 2,71 dtk | 304 ms | 0 |
| Login, setelah dialog distabilkan | 100 | 1,87 dtk | 50 ms | 0 |

Median Home dibanding pengukuran tahap sebelumnya: skor **84 → 94**, LCP **2,80 → 2,74 detik**, TBT **473 → 141 ms**. Perubahan waktu CPU tidak sepenuhnya dapat diatribusikan ke kode karena beban mesin lokal berubah. Total transfer awal Home justru sedikit naik dari **499.443 → 501.062 byte**, terutama karena kode/cakupan font; penghematan thumbnail penyanyi baru berpengaruh ketika bagian tersebut dimuat saat scroll. Dengan demikian, perubahan ini tidak diklaim menurunkan semua metrik pada setiap halaman.

Run login pertama menemukan **CLS 0,613**: dialog mengecil saat fallback loading, lalu membesar dan bergeser ke tengah saat form tersedia. Masalah itu diperbaiki sebelum penyerahan:

- Dimensi dialog ditentukan dari jenis halaman autentikasi sebelum chunk form tersedia, dibatasi tinggi viewport.
- Header/tombol tutup dan catatan sesi tetap pada tempatnya; bagian form mempunyai area scroll tersendiri untuk layar pendek dan signup.
- Dua belas pemeriksaan chunk tertunda (enam URL autentikasi × dua viewport) memverifikasi ukuran stabil, form dapat difokuskan, dan Escape kembali ke Home.
- Alur checkout, QR, unduhan, login, akun, keyboard, dan reduced motion dijalankan ulang sesudah perubahan ini dan tetap lolos. Build final, format, dan `git diff --check` juga lolos.
- Lighthouse login diulang pada build tersebut: skor **77 → 100**, CLS **0,613 → 0**, LCP **1,88 → 1,87 detik**. Perbandingan ini khusus perbaikan dialog; bukan baseline login sebelum keseluruhan audit.

**PASS R-27, R-32, R-35, R-40:** loading dialog menjaga ruang, tombol tutup dapat diakses, keyboard dan alur utama diuji ulang, serta run login final membuktikan CLS 0. Hasil Home/booking/Notifications diambil sebelum perubahan khusus dialog terakhir; perubahan itu tidak mengubah struktur konten halaman tersebut.

Bukti Lighthouse:

- [Home run 1](../artifacts/performance/full-audit-home-1.report.html), [run 2](../artifacts/performance/full-audit-home-2.report.html), [run 3](../artifacts/performance/full-audit-home-3.report.html)
- [Booking kursi](../artifacts/performance/full-audit-booking.report.html)
- [Notifications](../artifacts/performance/full-audit-notifications.report.html)
- [Login sebelum stabilisasi](../artifacts/performance/full-audit-login.report.html), [login final](../artifacts/performance/full-audit-login-stable.report.html)
- [Dua belas cek stabilitas autentikasi](../artifacts/performance/auth-stability-final.json)

Prioritas yang masih dapat diteliti setelah perubahan ini: main bundle sekitar 306 kB sebelum gzip, gambar hero kompleks pada event olahraga tertentu, serta prerender halaman publik. Pengukuran lapangan dan perangkat fisik tetap diperlukan untuk mengetahui pengalaman pengguna sesungguhnya; audit ini tidak menyatakan seluruh perangkat atau jaringan akan mendapatkan skor yang sama.

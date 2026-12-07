# Perbaikan implementasi UI, 6 Desember 2026

Riwayat sesi sebelumnya. Perilaku genre yang di bagian akhir masih menunggu klarifikasi sudah diteruskan dalam [progress filter genre](genre-filter-progress-2026-12-06.md). Validasi dan perapian terbaru ada di [laporan 6-7 Desember](antislop-cleanup-2026-12-06.md); angka pengujian di bawah adalah bukti pada waktu laporan ini dibuat.

Acuan perbaikan adalah implementasi yang sudah ada, `.ua/DESIGN_REFERENCE.md`, dan ekspor `.ua/references/Home.jpg`. Identitas Evenjo tetap mengikuti sumber: tema gelap, warna pembelian ungu, Inter untuk konten, Lobster untuk wordmark, serta ikon dan foto asli. ENERGY 3 / RHYTHM 2 / MOTION 1 mengikuti catatan desain sebelumnya. Tidak ada arah desain baru.

## Masalah dan perbaikan

1. **Chip kategori terpotong atau bertabrakan.** Contoh: Alternative dan Classical pada Concert, Basketball pada Sports, serta Film & Cinema pada Festivals. Lebar beberapa instance masih memakai ukuran komponen dasar walaupun label dan path bentuknya sudah memakai ukuran override. Ekspor Home menunjukkan chip yang utuh. Lebar sekarang mengikuti label dan padding sumber; reflow mobile mempertahankan satu baris per label. Untuk chip normal yang hanya berisi teks, permukaan native memakai fill `#242424`, border `#303030`, dan radius sumber karena viewport SVG hasil ekstraksi memotong path. Chip yang memuat ikon atau panah tidak termasuk perbaikan ini. File SVG dan arsip sumber tidak diubah.
2. **Pesan validasi menimpa label berikutnya.** Terlihat ketika formulir signup dan pembayaran dikirim kosong, terutama saat kolom menjadi bertumpuk di mobile. Ruang pesan sekarang dihitung setelah layout responsif dan hanya ditambahkan pada field yang memiliki error. Tinggi artwork, input, dan tombol password tetap mengikuti sumber. Pertumbuhan kolom yang berdampingan dihitung per baris agar tidak menggandakan jarak.
3. **Filter What, When, Where, dan Price tidak membuka menu.** Binding input generik mengambil alih keempat kontrol sebelum binding dropdown diperiksa. Prioritas binding diperbaiki sehingga kontrol memakai menu dan alur filter yang sudah tersedia, termasuk keyboard, Escape, pemulihan fokus, serta `aria-haspopup` dan `aria-expanded`.
4. **Tanggal filter tidak mengikuti URL ketika menu dibuka kembali.** Nilai draft tanggal sekarang dimulai dari parameter URL. Apply menyimpan atau menghapus tanggal; Escape membatalkan draft. Memuat ulang halaman mempertahankan tanggal yang sudah diterapkan.
5. **Pencarian lewat Enter mengabaikan lokasi.** Kedua searchbox sekarang menggunakan handler tombol pencarian yang sama, termasuk trim kata pencarian dan parameter lokasi.

Framer Motion tetap menjadi dasar animasi yang sudah ada. Menu masih menggunakan `m.div` dan menghormati `useReducedMotion`; tidak ada animasi, dependensi, section, konten, foto, ikon, atau tema baru.

## Berkas yang berubah

- `src/components/SourcePage.tsx`: rendering chip, field dengan error, binding pencarian keyboard, atribut dropdown, dan draft tanggal.
- `src/lib/bindings.ts`: prioritas binding filter event sebelum input generik.
- `src/lib/dynamic-layout.ts`: perhitungan ruang validasi dan propagasi pertumbuhan per baris.
- `src/lib/responsive.ts`: label chip teks tetap satu baris pada adaptasi mobile.
- `src/lib/source.ts`: identifikasi chip teks agar kontrol dengan ikon/panah tidak ikut berubah.
- `src/types.ts`: metadata tinggi visual field saat layout menyediakan ruang error.
- `src/styles.css`: satu aturan `.source-category` yang terbatas pada permukaan chip normal.
- `tests/ui-repairs.spec.ts`: 12 tes regresi untuk layout dan interaksi yang diperbaiki.
- Dokumen ini dan bukti pemeriksaan di `artifacts/ui-repairs-2026-12-06/`.

Tidak ada perubahan pada token desain atau aturan styling global. Hasil build memperbarui berkas turunan di `dist/` dan cache TypeScript sebagaimana perintah build proyek.

## Verifikasi

- Sebelum perubahan: 15 tes Playwright yang sudah tersedia lulus.
- Tes regresi baru: 12 tes lulus pada 375, 390, 768, dan 1440 piksel sesuai cakupan masing-masing tes.
- `pnpm typecheck`: lulus.
- `pnpm build`: lulus setelah perubahan implementasi terakhir.
- Suite gabungan: **27 tes lulus**, 0 gagal, 0 dilewati, dan 0 flaky. Hasil mesin dicatat pada `artifacts/ui-repairs-2026-12-06/tests.json`.
- Pemeriksaan browser memakai Google Chrome headless yang terpasang pada proyek.
- Pemeriksaan overflow halaman `/`, `/events`, `/signup`, dan `/checkout/card` pada 320, 375, 390, 768, 1199, 1200, 1280, 1440, dan 1920 piksel: seluruh 36 kombinasi memiliki overflow horizontal 0 piksel.
- Tidak ada `pageerror` atau console error pada pemeriksaan tambahan tersebut.
- Menu dengan reduced motion: opacity langsung 1 dan 0 animasi browser aktif pada kontrol yang diperiksa.
- Kontras teks chip normal terhadap permukaannya, dihitung dari warna hasil render: rasio minimum 7,40:1. Ini bukan audit kontras seluruh produk.

### Perbandingan visual pada ukuran yang sama

Screenshot sebelum dan sesudah diambil pada viewport 1440 × 1024 dan 390 × 1024; screenshot halaman penuh dapat lebih tinggi dari viewport. Perbandingan menghitung perubahan piksel, termasuk antialiasing, dengan threshold 0.

| Halaman, state awal | 1440 piksel | 390 piksel |
| --- | --- | --- |
| Home | 11.023 piksel berubah, semuanya berada pada baris chip kategori; tinggi tetap 6.425 piksel | Tinggi berkurang dari 16.256 menjadi 16.149 piksel karena label chip tidak lagi pecah dan barisnya tersusun ulang; bukan perbandingan piksel satu-ke-satu karena tinggi berbeda |
| Event list | 0 piksel berubah | 0 piksel berubah |
| Login | 0 piksel berubah | 0 piksel berubah |
| Personal info | 0 piksel berubah | 0 piksel berubah |
| Checkout card | 0 piksel berubah | 0 piksel berubah |
| Notifications | 0 piksel berubah | 0 piksel berubah |
| Adele seat selection | 0 piksel berubah | 0 piksel berubah |

Form signup dan checkout juga diperiksa secara visual sebelum/sesudah dalam state error. Tes memeriksa irisan bounding box pesan error terhadap label, input, select, dan kontrol lain: tidak ada tumpang tindih pada empat viewport uji. Tinggi input tetap sama saat error muncul.

Screenshot terpilih tersimpan di `artifacts/ui-repairs-2026-12-06/before/` dan `after/`. `source-home-categories.png` adalah crop ekspor desain asli, bukan screenshot implementasi. Pengukuran lengkap berada pada `comparison.json` dan `browser-checks.json`.

### Bukti interaksi

- What: Enter membuka menu; Shows menavigasi ke `?category=Shows` dan menampilkan Flying Trapeze; All menghapus filter kategori.
- Where: Las Vegas menghasilkan parameter lokasi dan menampilkan Adele; All menghapus parameter lokasi.
- Price: Under $200 menambahkan filter harga dan mengeluarkan Adele yang berada pada rentang harga lain; All menghapus filter harga.
- When: Apply menyimpan tanggal; Ariana Grande ditemukan pada tanggal sumber 2016-04-28; Escape menutup menu dan mengembalikan fokus; reload mempertahankan tanggal; nilai kosong dengan Apply menghapus parameter tanggal.
- Pencarian event dan lokasi: Enter pada masing-masing searchbox menghasilkan URL yang sama dengan klik tombol pencarian, termasuk lokasi.
- Signup dan pembayaran kosong: empat pesan validasi muncul, field pertama memperoleh fokus, tinggi input tidak berubah, dan mengisi satu field menghapus pesan miliknya.
- Menu filter tetap berada dalam lebar viewport mobile dan desktop.
- Alur yang sudah ada tercakup oleh suite proyek: autentikasi dan pemulihan, FAQ, booking konser/olahraga, checkout simulasi, download tiket, notifikasi, switch pengaturan, sidebar, navigasi mobile, serta scroll seating plan.

## Delivery Gate antislop untuk perubahan ini

Gate ini menilai cakupan perbaikan, bukan menyertifikasi seluruh 158 frame atau seluruh produk. Pilihan visual dan copy sumber yang diminta dipertahankan oleh pemilik tidak diganti berdasarkan preferensi skill.

- **PASS, R-02 / R-15 / R-16:** tidak ada copy atau CTA UI baru; teks sumber dipertahankan.
- **PASS, R-03 / C-4:** 36 pemeriksaan overflow dan empat viewport tes layout memberi bukti responsivitas pada bagian yang disentuh.
- **PASS, R-17 / R-18 / R-23 / R-36 / R-38 / C-5:** tidak menambah data, klaim, identitas, testimonial, atau aset UI; screenshot dan pengukuran berasal dari browser dan sumber lokal.
- **PASS, R-24 / R-26 / C-2 untuk kontrol yang diperbaiki:** dropdown dan pencarian menjalankan aksi nyata; daftar klik dan keyboard tercantum di atas. Perilaku genre yang masih ambigu dicatat terpisah dan tidak diubah.
- **PASS, R-25 untuk permukaan chip yang diperbaiki:** rasio kontras minimum hasil render 7,40:1; warna lainnya tetap mengikuti sumber dan tidak dinyatakan sudah diaudit seluruhnya.
- **PASS, R-27 untuk state validasi yang diperbaiki:** error tampil tanpa tabrakan, memperoleh fokus, dan hilang saat field terkait diisi. State loading/error/empty halaman yang lain tetap memakai implementasi sebelumnya.
- **PASS, R-28 / C-3:** tidak menambah, menghapus, atau menyusun ulang FAQ maupun section.
- **PASS, R-32 / R-39 pada kontrol yang diperbaiki:** tombol native, nama aksesibel, state popup, fokus terlihat, Enter, Escape, dan pemulihan fokus diperiksa.
- **PASS, R-33:** perubahan implementasi ditulis langsung pada sumber React/TypeScript/CSS; tidak ada script penambal source atau CSS.
- **PASS, R-34 / R-21:** tema gelap sumber dipertahankan; tidak menambahkan tema atau toggle.
- **PASS, R-35 untuk cakupan ini:** aplikasi dijalankan, build/typecheck dan tes browser dilakukan, serta screenshot dan bukti interaksi dicatat. Tidak mengklaim setiap kontrol produk sudah diverifikasi.
- **PASS, R-37 / R-20 / R-30:** arah desain berasal dari produk dan ekspor Evenjo yang sudah tersedia; tidak memperkenalkan identitas atau layout pengganti.
- **PASS, R-40 dalam perubahan ini:** tidak memperkenalkan media atau script pihak ketiga; tidak mengklaim skor Lighthouse atau Web Vitals.
- **PASS, Purpose-Gate R-01 / R-04 / R-06 / R-07 / R-08 / R-09 / R-10 / R-12 / R-13 / R-14 / R-22:** teknik visual sumber dipertahankan untuk menjaga identitas; tidak menambah ornamen atau memperluas pemakaiannya.
- **PASS, R-19:** animasi tetap Framer Motion, tidak ada rangkaian gerak baru; reduced motion diperiksa pada menu filter.
- **PASS, Liveliness / R-05 / R-11 / R-29 / R-31 / C-1:** dials, fokus visual, komposisi, whitespace, aksen pembelian, font, dan radius mengikuti desain sumber. Lebar chip berubah untuk memuat label sumber; ruang validasi berubah hanya untuk keterbacaan error; prioritas binding berubah agar interaksi yang sudah dimaksudkan bisa digunakan.

## Bagian yang memerlukan klarifikasi

**Homepage, chip genre seperti Pop dan Alternative:** menu yang ada berisi pilihan generik, misalnya All / Pop / Popular / Best Selling. Memilih Pop hanya mengubah state menu lokal; daftar event dan URL tidak berubah. Data runtime tidak menyediakan pemetaan genre ke event. Belum ada dasar untuk memutuskan apakah chip seharusnya memfilter event, menavigasi ke daftar khusus, atau sekadar menjadi indikator.

Perbaikan visual chip sudah dilakukan. Perilaku genre tetap seperti sebelumnya sambil menunggu keputusan pemilik. Mengaktifkan filter genre memerlukan pemetaan data yang benar; mengubahnya menjadi indikator akan mengubah sifat interaksinya dan memerlukan persetujuan.

## Pemeriksaan yang belum dilakukan

- Proyek tidak menyediakan script lint; tidak ada hasil lint yang diklaim.
- Tidak menjalankan ulang `pnpm test:visual` untuk semua 158 frame atau penerimaan Figma 1:1. Perbandingan dilakukan pada halaman dan state yang dijelaskan di atas.
- Belum menguji Safari, Firefox, perangkat fisik, atau pembaca layar.
- Tidak melakukan audit aksesibilitas/kontras seluruh produk atau pengukuran Lighthouse maupun Web Vitals.
- Autentikasi dan pembayaran tetap merupakan simulasi lokal; tidak menguji layanan eksternal atau transaksi nyata.

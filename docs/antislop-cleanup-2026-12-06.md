# Perapian UI dan kode Evenjo, 6-7 Desember 2026

Mode antislop: `during`, pilihan pemilik pada sesi ini. Seluruh markdown milik proyek ditinjau, termasuk brief awal, analisis sumber, matriks 158 frame, audit sebelumnya, adaptasi mobile, dan progres filter genre. Markdown dependensi dan keluaran build bukan catatan progres produk.

## Arah dan ruang lingkup

Identitas Evenjo mengikuti Figma dan [DESIGN.md](../DESIGN.md): tema gelap, foto dan ikon asli, Inter, Lobster, serta aksen ungu. ENERGY 3 / RHYTHM 2 / MOTION 1. Koreksi tampilan kontrol aktif, label demo, navigasi, dan responsivitas merupakan perubahan yang disengaja. Kesamaan 1:1 terhadap sumber tetap memerlukan penilaian terpisah.

## Progres yang diperbaiki

- Laporan awal masih mengatakan belum ada website dan font browser belum diverifikasi. Dokumen tersebut sekarang diberi konteks historis dan diarahkan ke laporan terkini.
- Matriks lama menandai seluruh 158 frame sebagai baru diinventarisasi, walaupun fixture, route, screenshot, dan implementasinya tersedia.
- README menautkan `visual-verification.md` yang belum ada. Generator diperbaiki untuk memisahkan hasil lama dari hasil untuk kode saat ini melalui fingerprint.
- Catatan filter genre sudah memiliki implementasi URL dan pemetaan parsial. Pemetaan yang sebelumnya sengaja ditunda tetap belum ditetapkan secara spekulatif.
- Sweep awal seluruh 158 frame pada 390, 768, dan 1440px menemukan 14 frame dengan overflow pada 390px. Bukti: [before-sweep.json](../artifacts/antislop-2026-12-06/before-sweep.json).
- Suite awal menghasilkan 42 lulus dan satu timeout pada tes seluruh chip genre. Bukti: [baseline-tests.json](../artifacts/antislop-2026-12-06/baseline-tests.json).

## Perubahan UI dan perilaku

- Denah stadion memakai viewport tanpa transform; transform hanya diterapkan sekali pada isi. Grup kursi, garis, dan label tetap berada di area scroll.
- Tombol dalam satu grup tetap menjadi aksi terpisah dan membungkus ketika ruang kurang. Counter popup memiliki tombol tambah/kurang, batas 1-5, dan jumlah yang diteruskan ke booking.
- Target sentuh kecil diperluas tanpa membesarkan artwork secara sembarang. Digit OTP memakai dua baris pada lebar sempit.
- Navigasi mobile dikelompokkan menjadi acara dan akun. Dialog native, Escape, siklus fokus, pemulihan fokus, tujuan aktif, serta collapse sidebar yang terlihat tersedia.
- Heading tetap semantik setelah ukuran font berubah. Urutan DOM mengikuti urutan baca, sementara urutan paint mempertahankan susunan visual sumber.
- Tombol form yang aktif memakai tampilan aktif. Teks gelap di atas ungu mempunyai kontras terhitung 5,12:1; teks chip terpilih memakai putih.
- Pilihan filter generik yang tidak mengubah hasil dihapus. Filter yang belum memiliki atribut sumber menjelaskan ketersediaannya. Pilihan bahasa dibatasi pada English.
- Sorting membandingkan harga/tanggal sumber; Terms, 404, kategori See all, pencarian, dan Share memiliki aksi yang sesuai konteks.
- Data halaman, katalog, dan notifikasi mempunyai kegagalan yang dapat dicoba ulang. Kategori tidak menampilkan daftar acara lain ketika data kategorinya gagal dimuat.
- Profil mempertahankan field yang disimpan; Discard mengembalikan nilai terakhir yang disimpan. Password dan data kartu sensitif tetap tidak ditulis ke browser storage.
- Membuka dan menandai notifikasi memperbarui status baca lokal. Tab, jumlah, dan empty state mengikuti pesan yang tersedia; status bertahan setelah reload.
- Tampilan menyebut bahwa data adalah contoh dan pembayaran tidak nyata. Tidak ada testimoni, angka pemasaran, identitas, foto, atau logo baru.

## Perubahan kode

Menu filter dan navigasi mobile dipisahkan dari renderer. Utilitas navigasi, semantik halaman, sorting, dan data notifikasi mempunyai tanggung jawab yang terpisah. Reflow mempertahankan subtree yang tidak berubah dan memakai cache yang dibatalkan saat font selesai dimuat. Mengetik tanpa error tidak lagi mengubah objek error dan memicu penghitungan layout yang tidak diperlukan.

Prettier dipasang sebagai dependensi development yang dipin. `pnpm format` dan `pnpm format:check` meliputi kode frontend, tes, dan konfigurasi; aset sumber dan fixture hasil ekstraksi dikecualikan. Tidak ada dependensi runtime baru. `pnpm test:ui` mengaudit semua frame pada empat lebar viewport dan menyimpan bukti mesin.

## Verifikasi akhir

Pemeriksaan akhir sedang dilengkapi. Hasil final, jumlah tes, sweep seluruh frame, bukti visual, dan Delivery Gate diperbarui setelah semua pemeriksaan selesai.

## Batas penerimaan

- Mobile merupakan adaptasi; tidak ada frame mobile Figma untuk klaim 1:1.
- Sebagian frame belum memiliki render pembanding independen. Daftar exact ID dan status perbandingan berada di [matriks](implementation-matrix.md) dan [laporan visual](visual-verification.md).
- Koreksi aksesibilitas dan disclosure demo menyebabkan perbedaan yang disengaja dari sumber. Metrik piksel tidak dianggap sertifikasi kesamaan visual.
- Pengukuran Lighthouse, Core Web Vitals lapangan, Safari, Firefox, perangkat fisik, dan pembaca layar belum dilakukan.
- Autentikasi, pemulihan akun, booking, pembayaran, refund, dan tiket unduhan merupakan simulasi lokal. Tidak ada pengiriman email/SMS atau transaksi nyata.

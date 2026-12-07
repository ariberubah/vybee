# Checkout dan rencana membership

Pembaruan 7 Desember 2026: tahap guest/member dan benefit kini tersedia sebagai demo opsional. Lihat [implementasi membership demo](membership-demo.md) untuk aturan contoh, snapshot pesanan dan hasil tes. Bagian rencana di bawah merekam kondisi sebelum tahap tersebut; keputusan bisnis produksi tetap belum ditetapkan.

## Perilaku yang sudah tersedia

Pembelian guest tidak memerlukan akun atau login. Nama dan email pembeli wajib; nomor telepon opsional. Data pembeli disimpan sebagai `booking.buyer`, terpisah dari profil akun. Pengguna login mendapat nilai awal dari profil dan dapat mengubah penerima untuk pesanan tersebut tanpa mengubah profil. Data dan pesanan saat ini tetap berupa demo lokal dalam sesi tab.

Ringkasan di seluruh checkout membaca event, section, baris, kursi dan jumlah dari booking bersama. `bookingCosts` menghasilkan subtotal tiket, biaya layanan, pajak dan total; `totalFor` memakai hasil yang sama. Angka biaya layanan dan pajak tetap berasal dari nilai demo yang sudah ada, dihitung per tiket. Mengurangi jumlah tiket memangkas pilihan kursi pertama sampai jumlah baru. Menambah jumlah atau mengganti posisi dilakukan melalui halaman kursi. Konfirmasi membutuhkan satu kursi per tiket.

Review menunjukkan data pembeli aktual dan metode pembayaran yang dipilih. Halaman selesai menyediakan unduhan untuk guest maupun pengguna login. Tidak ada klaim email terkirim, pembayaran nyata, jaminan refund, atau hitung mundur penguncian harga pada checkout yang diperbarui.

## Arahan pemilik untuk tahap membership

Guest tetap dapat membeli. Pengguna login/member nantinya dapat memperoleh benefit seperti diskon, snack gratis atau merch. Membership dan benefit belum diimplementasikan pada tahap ini; login saat ini hanya mendukung pengisian awal data pembeli.

Rancangan lanjutan:

- Hak benefit mengikuti akun dan status membership yang diverifikasi, terpisah dari nama/email penerima pada `booking.buyer`.
- Diskon ditampilkan sebagai pengurangan harga yang eksplisit pada ringkasan. Total di review, transaksi, konfirmasi dan tiket harus berasal dari perhitungan pesanan yang sama.
- Snack atau merch ditampilkan sebagai item benefit dengan jumlah dan instruksi penukaran, bukan otomatis dianggap potongan uang.
- Benefit yang diperoleh disimpan sebagai snapshot pada pesanan agar perubahan membership berikutnya tidak mengubah pesanan lama.
- Ketika backend tersedia, server memvalidasi membership, ketersediaan benefit dan total sebelum membuat transaksi. State browser saat ini bukan bukti hak benefit.

Keputusan bisnis yang belum ditetapkan: apakah setiap akun login langsung menjadi member atau memerlukan aktivasi; jenis/tingkat membership; nilai diskon dan dasar perhitungannya; acara yang memenuhi syarat; kuota snack/merch; batas penggunaan dan cara penukaran; aturan penggabungan promo. UI saat ini tidak mengarang nilai atau menjanjikan benefit tersebut.

## Design Read dan verifikasi

Mengikuti DESIGN.md: ENERGY 3 / RHYTHM 2 / MOTION 2, Inter, page gelap, surface dan border proyek. Ringkasan biaya diberi satu panel yang konsisten agar pembeli dapat menelusuri total pada setiap tahap. Form dan review berada di panel pendamping; CTA utama mengikuti tahap. Layout mengalir satu kolom di mobile dan dua kolom di desktop. Tidak menambah aset atau animasi.

Build dan format lulus. Lima tes akhir lulus: guest lengkap pada 375/1440 px, isian awal pengguna login dan pemisahan profil, guard review tanpa pembeli, serta alur dari pemilihan kursi sampai tiket unduhan. Sepuluh tes lain untuk kursi otomatis, navigasi, autentikasi dan layout homepage lulus pada pemeriksaan sebelumnya. Screenshot form mobile dan review desktop ditinjau di `/tmp/evenjo-checkout-buyer-375.png` dan `/tmp/evenjo-checkout-review-1440.png`.

Delivery Gate, cakupan checkout:

- PASS R-02/R-15/R-16/R-36/R-38/C-5: label menjelaskan aksi, harga berasal dari state booking, identitas contoh diganti input pembeli, disclosure demo terlihat dan tidak mengklaim email terkirim.
- PASS R-03/R-32/R-39/C-4: input native, label terhubung, autocomplete, ukuran teks input 16 px dan tinggi minimal 48 px, fokus error pertama diuji, navigasi checkout dan tanpa overflow pada 375/1440 px diuji.
- PASS R-25/R-29: pasangan warna mengikuti token putih/neutral-300 pada surface dan teks page pada primary sebagaimana DESIGN.md; fokus memakai ring proyek.
- PASS R-26/R-27/R-35/C-2: validasi nama/email, pesan per field, data tidak hilang saat refresh, login tidak wajib, guard sebelum Pay, unduhan dan total dari checkout ke tiket diverifikasi; build dan format lulus.
- PASS R-05/R-11/R-20/R-21/R-23/R-31/R-33/R-37/C-1/C-3: pola panel, palet dan tipografi mengikuti booking Evenjo; source React/TypeScript diubah langsung, tanpa aset baru atau dekorasi. Arah dan alasan desain tercatat sebelum implementasi di percakapan.
- Blok di luar perubahan: pemasaran, katalog, membership aktif, backend, inventaris server dan pembayaran nyata. Animasi dan tema global tidak berubah.

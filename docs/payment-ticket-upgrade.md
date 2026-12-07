# Perbaikan payment method, detail kartu dan QR tiket

Diperbarui 7 Desember 2026. Mengikuti permintaan pemilik dengan UI/UX Pro Max dan Antislop During, pilihan sesi yang sudah ada.

## Design Read

Mengikuti DESIGN.md: ENERGY 3 / RHYTHM 2 / MOTION 2, Inter, page #0d0d0d, surface #1b1b1b dan primary #c14fe6. Panel pembayaran kini mengikuti panel ringkasan dan data pembeli. Satu CTA utama per tahap, tanpa artwork kartu palsu, pilihan gateway yang menduplikasi instrumen, atau animasi tambahan. QR hitam di atas putih dipilih untuk fungsi pemindaian, dengan quiet zone empat modul dan ukuran 216 px. QR adalah aset fungsional yang diminta pemilik.

Pencarian skill terfokus: `input formatting validation --domain ux`. Hasil Input Types dan Input Labels sesuai kebutuhan keyboard dan label; hasil Number Formatting tentang angka besar tidak dipakai untuk kartu. Detail formatting kartu mengikuti kebutuhan yang disebut pemilik dan diverifikasi dengan tes input.

## Perubahan

- Payment method memakai radio native dan fieldset. Pilihan Credit or debit card menggantikan duplikasi Visa versus Stripe. Nilai internal Stripe dipertahankan sebagai jalur demo. PayPal dan Bitpay dijelaskan belum tersedia, tanpa tombol yang seolah menerima pembayaran.
- Detail kartu menggunakan form native tersendiri, label terhubung, inputmode numeric dan autocomplete cc-number/cc-name/cc-exp/cc-csc. Field tetap type text untuk mendukung kontrol caret dan format; bukan input number yang menghilangkan nol awal.
- Nomor kartu dibatasi 16 digit dan ditampilkan empat kelompok. MMYY menjadi MM/YY saat diketik atau dipaste. Huruf/pemisah dibersihkan pada input numerik. Paste diproses sebelum batas panjang browser dapat memotong teks mentah.
- Backspace pada pemisah dan penggantian digit di tengah diuji. Form tidak memindahkan fokus otomatis ke field berikutnya. Validasi berjalan saat blur untuk field yang sudah diisi dan saat submit; error terhubung ke field dan fokus menuju error pertama.
- Nomor kartu diverifikasi panjang dan checksum, expiry diverifikasi bulan/tahun dan masa berlaku sampai akhir bulan, security code 3–4 digit. Demo ini mendukung kartu 16 digit; bukan klaim dukungan semua jenis kartu.
- Data kartu hanya berada di state komponen, dibersihkan sebelum review, dan tidak ditulis ke booking atau storage. Setiap kunjungan kembali ke form memulai field kartu kosong.
- ID pesanan menggunakan UUID baru ketika demo Pay selesai. Setiap kursi mendapat QR berbeda dari referensi pesanan/event/section/baris/kursi. QR tidak memuat nama, email, nomor telepon, PAN atau CVV.
- QR tersedia pada konfirmasi selesai, tiket akun, serta file HTML unduhan yang dapat dibuka offline dan dicetak. QR dekoratif lama pada tiket akun dihapus. QR generator dimuat saat dibutuhkan melalui chunk terpisah.
- QR tetap berlabel demo dan belum valid untuk masuk venue. Belum ada server pemeriksa tiket, tanda tangan server, inventaris transaksi, atau pencegahan pemakaian ulang.

## Verifikasi

Build dan format lulus. Pemeriksaan terakhir: **8 tes lulus (30,6 detik)** untuk checkout guest 375/1440 px, profil pembeli login, guard review tanpa buyer, alur dari kursi sampai unduhan, aturan kartu, serta interaksi pembayaran dan QR mobile/desktop. Empat tes posisi error di 375/390/768/1440 px juga lulus pada pemeriksaan sebelumnya.

Cakupan tes baru: ketik 16 digit tanpa spasi, batas digit, input berseparator, backspace pada spasi/slash, ganti digit di tengah, MMYY, bulan tidak valid, kartu kedaluwarsa, paste security code berisi huruf, inputmode/autocomplete, fokus error, satu H1 checkout, landscape 844×390 dengan reduced motion, dan tanpa overflow. QR diverifikasi dengan decoder jsQR yang terpisah dari generator qrcode: rasterisasi SVG, screenshot QR aktual di layar, dan semua SVG pada file unduhan. Isi QR unik per kursi dan tetap sama setelah refresh. Halaman tiket akun juga dicek menampilkan dua kode sesuai pesanan dua kursi.

Screenshot ditinjau: `/tmp/evenjo-payment-method-1440.png`, `/tmp/evenjo-payment-details-375.png`, `/tmp/evenjo-payment-details-1440.png`, `/tmp/evenjo-ticket-qr-375.png`, `/tmp/evenjo-ticket-account-375.png`. Tampilan final tiket akun menghapus QR ungu dekoratif yang masih tampak pada peninjauan pertama.

Tes overlap lama sebelumnya menghitung posisi kontrol halaman belakang modal signup sebagai tabrakan dengan error dialog. Pengukuran sekarang dibatasi pada form yang berisi error. Tidak ada perubahan UI signup untuk mengatasi artefak tes tersebut.

Satu suite gabungan 27 tes terhenti dengan exit 143 setelah delapan tes selesai; suite itu tidak diklaim lulus. Pemeriksaan terfokus diselesaikan kembali sebagaimana angka di atas.

Build akhir memisahkan generator QR menjadi chunk sekitar 26,05 kB, komponen kode 1,21 kB, dan entry utama 496,66 kB, tanpa peringatan chunk besar. Ini ukuran hasil build, bukan pengukuran Core Web Vitals.

## Delivery Gate, cakupan perubahan

- PASS R-02/R-15/R-16/R-36/R-38/C-5: copy menjelaskan aksi, batas dukungan kartu dan status demo; tidak menjanjikan gateway, email atau akses venue sungguhan.
- PASS R-03/R-32/R-39/C-4: radio, label, fieldset dan input native; tinggi input minimal 48 px, teks input 16 px, fokus terlihat dan error pertama diuji; overflow diperiksa pada 375/1440 dan landscape 844×390. Empat tes overlap error pada viewport tambahan lulus.
- PASS R-25/R-29: rasio dihitung dengan luminance sRGB, putih/surface 17,22:1, neutral-300/surface 11,62:1, primary/surface 4,53:1, page/primary 5,12:1, ring fokus/page 10,24:1. QR hitam/putih 21:1.
- PASS R-26/R-27/R-35/C-2: pilihan kartu, guard metode kosong, error spesifik, format, paste, caret, validasi, review, Pay dan unduhan bekerja pada tes. QR berhasil didekode dari tampilan dan file offline; build/format lulus.
- PASS R-05/R-11/R-19/R-20/R-21/R-23/R-31/R-33/R-37/C-1/C-3: panel, warna, radius dan tipografi mengikuti checkout Evenjo; source React/TypeScript diubah langsung. Tidak ada aset dekoratif, navigasi atau motion baru. QR fungsional diminta eksplisit; Design Read disampaikan sebelum perubahan.
- Di luar cakupan: katalog, pemasaran, aturan membership, backend, gateway nyata, pemeriksa tiket venue dan keamanan anti-replay. Tidak ada klaim audit seluruh aplikasi atau benchmark performa lapangan.

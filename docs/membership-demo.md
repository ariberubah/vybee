# Checkout membership dan benefit demo

7 Desember 2026. Cakupan: pengalaman guest/member dan pencatatan benefit pada pesanan lokal. Backend dan membership produksi belum dibuat.

## Design Read

Checkout tiket untuk pembeli guest dan member, memakai bahasa visual Evenjo dari DESIGN.md, ENERGY 3 / RHYTHM 2 / MOTION 2. UI/UX Pro Max dan Antislop During diterapkan. Inter, permukaan gelap, ungu untuk aksi, radius panel/field dan grid checkout dipertahankan. Bagian membership berada dekat data pembeli agar pilihan akun dan penerima mudah dibedakan. Reward memakai radio native karena hanya satu yang dapat dipilih. Tidak menambah aset, ikon, navigasi, efek atau animasi.

## Perilaku dan kebijakan contoh

- Guest tetap membeli tanpa akun dengan harga standar. Link login membuka dialog yang ada. Escape mengembalikan fokus; login mengembalikan pembeli ke checkout dengan data dan kursi tetap tersimpan. Tujuan kembali diteruskan ketika berpindah antarhalaman autentikasi, dan hanya tujuan checkout yang diizinkan dipakai setelah login.
- Pengguna login dengan email dapat mencentang **Apply demo member benefits**. Ini pratinjau aturan, bukan status membership yang diverifikasi. Tidak aktif secara otomatis.
- Kebijakan contoh terpusat di `src/lib/membership.ts`: diskon 10% subtotal tiket, satu snack **atau** satu merch item per pesanan. Besaran, ketersediaan dan syarat tersebut belum merupakan keputusan bisnis produksi. UI mengungkapkan ini sebagai demo.
- Diskon dibulatkan ke sen dan dihitung ulang ketika jumlah/harga tiket berubah. Biaya layanan dan pajak demo tidak berubah. Reward tidak diperlakukan sebagai potongan uang. Contoh: tiket $400 + fee $65 + pajak $10 − diskon $40 = $435, ditambah satu reward.
- Reward awal snack; pengguna dapat mengganti ke merch atau melepas seluruh benefit. Ringkasan menunjukkan jumlah reward, diskon, dan total; perubahan diumumkan melalui status aksesibel.
- Identitas member berasal dari akun, terpisah dari penerima pada `booking.buyer`. Akun tanpa email mendapat kontrol disabled dan link profil untuk melengkapi email.
- Saat Pay, snapshot menyimpan versi kebijakan, email member, persentase, jumlah diskon, jenis dan jumlah reward pada pesanan. Pesanan selesai memakai snapshot tersebut saat reload atau akun berubah. Logout tidak lagi menghapus booking selesai; untuk booking belum selesai, logout melepas pilihan benefit.
- Benefit tampil pada ringkasan/review, konfirmasi, tiket akun dan HTML unduhan offline. Instruksi menjelaskan referensi penukaran untuk demo dan perlunya instruksi organizer untuk acara nyata; tidak ada penukaran nyata atau status “redeemed” yang dibuat-buat.

State masih lokal dalam sessionStorage, bukan bukti kelayakan atau entitlement. Hanya booking aktif terakhir yang disimpan, bukan sistem riwayat banyak pesanan. Belum ada aktivasi member, tier, inventaris reward, promo gabungan, redeem ledger, autentikasi server, gateway atau validasi server. Browser dapat memodifikasi data demo ini. Semua itu perlu backend sebelum digunakan untuk transaksi nyata.

## Verifikasi

- Delapan tes akhir lulus (`tests/membership.spec.ts` dan `tests/payment-ticket.spec.ts`, 22,1 detik): kalkulasi, toggle benefit, dua pilihan reward, perubahan jumlah, profil/penerima terpisah, persistensi, login/close/return, sesi guest, akun tanpa email, unduhan dan regresi formatter kartu/QR yang dipindai decoder terpisah.
- Sebelas tes guest/buyer dan dialog autentikasi lulus pada batch sebelumnya. Satu tes membership awal menekan Escape sebelum dialog siap; tes diperbaiki agar menunggu dialog dan field, lalu lulus pada run terpisah dan batch akhir. Tidak ada kegagalan yang dianggap lulus.
- Build TypeScript/Vite dan pemeriksaan format lulus. Vite memberi peringatan chunk utama 501,98 kB (gzip 155,58 kB), sedikit melampaui ambang 500 kB; QR tetap lazy chunk 26,05 kB. Tidak ada klaim Core Web Vitals atau performa produksi.
- Tidak ada horizontal overflow pada checkout member 320, 375, 844×390 dan 1440 piksel. Navigasi keyboard, checkbox Space, fokus saat kembali dari dialog dan reduced motion diperiksa. Tampilan tiket akun 375/1440 juga diperiksa tanpa overflow.
- Screenshot yang ditinjau: `/tmp/evenjo-membership-375.png`, `/tmp/evenjo-membership-1440.png`, `/tmp/evenjo-member-ticket-375.png`. File versi 1440 tiket juga dibuat oleh tes.
- Preview yang sudah berjalan tetap memakai Bun pada port 4173.

## Delivery Gate: PASS, cakupan membership

- R-02/R-15/R-16/R-17/R-18/R-23/R-36/R-38/C-5 PASS: copy spesifik, aturan contoh ditandai demo, tidak ada klaim benefit, pembayaran atau penukaran produksi, statistik atau aset baru.
- R-03/R-32/R-39/C-4 PASS: tidak overflow pada empat ukuran di atas; checkbox/radio native dengan label dan target minimal 48 px, fieldset/legend, link profil, state disabled, fokus dan live status; mengikuti focus ring serta reduced motion yang ada.
- R-25/R-29 PASS: rasio terhitung putih/surface 17,22:1, neutral-300/surface 11,62:1, primary/surface 4,53:1, border neutral-500/surface 3,63:1, ring fokus/page 10,24:1. Palet tetap dari DESIGN.md.
- R-24/R-26/R-27/R-35/C-2 PASS: login, close, lanjut checkout, pilihan reward, hapus benefit, kuantitas, Pay, unduhan dan link profil memiliki perilaku yang diuji; state guest dan akun tanpa email menjelaskan langkah berikutnya. Build dan delapan tes akhir lulus.
- R-01/R-04/R-06/R-07/R-08/R-09/R-10/R-11/R-12/R-13/R-14/R-19/R-22/R-30/R-31/C-1 PASS: komponen mengikuti checkout Evenjo yang sudah ada; native radio karena pilihan eksklusif, checkbox karena benefit opsional, bagian ringkasan untuk memperjelas biaya/reward; tanpa dekorasi, aset atau efek baru.
- R-05/R-20/R-21/R-33/R-37/C-3 PASS: Design Read sebelum implementasi, source TSX/TS diedit langsung, form mengikuti keputusan pembeli dan panel biaya, satu CTA utama per tahap. Identitas dan dials sumber dipertahankan.
- R-34/R-40 dan checklist UI/human PASS dalam cakupan: tidak ada tema, media, font, script pihak ketiga atau animasi baru; layout mengalir saat reward muncul; tidak ada klaim performa yang tidak diukur. Kontrol dan kontras diperiksa di atas.
- Blok di luar perubahan: katalog/pemasaran, fitur akun lainnya, kebijakan produksi, backend dan redeem nyata. Tema dan motion global tidak diubah.

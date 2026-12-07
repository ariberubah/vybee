# Rebrand Vybee dan showcase interaktif

7 Desember 2026. Cakupan: identitas produk, aset resmi pemilik, penghapusan dialog pemberitahuan demo, serta penyambungan kartu event ke alur lokal. Bukan implementasi backend, deployment atau push GitHub.

## Design Read dan alasan

Showcase booking event untuk pengunjung guest dan member, mengikuti struktur visual proyek, ENERGY 3 / RHYTHM 2 / MOTION 2. Panduan Brand, UI/UX Pro Max dan Antislop During dipakai. Layout dan gerakan yang sudah ada dipertahankan. Warna primary `#a284dc` mengikuti SVG Vybee yang disediakan pemilik; Inter tetap dipakai untuk isi. Logo SVG mempertahankan proporsi dan dimensi intrinsik. Pada layar di bawah 360 px, lebarnya menjadi 120 px agar menu dan bahasa tetap muat. Tidak membuat logo, ikon atau gambar baru.

Logo dipakai pada header desktop/mobile, footer, sidebar, loading dan error boundary. Favicon menggunakan `vybee-icon.svg`. Metadata browser, copy UI termasuk hasil swap FAQ, package name, tiket offline, nama file unduhan dan prefix QR memakai Vybee. SVG logo disematkan dalam HTML unduhan agar tersedia offline. ID sumber Figma, key sessionStorage dan variabel tooling lama dipertahankan untuk kompatibilitas; laporan lama adalah arsip, bukan verifikasi brand baru.

## Perilaku showcase

- Dialog yang hanya mengatakan demo/fitur tidak tersedia dihapus. Keterangan singkat showcase berada di bawah halaman; detail pembayaran dan tiket tetap menjelaskan bahwa tidak ada charge, email atau akses venue nyata.
- Dialog login, pemilihan jumlah tiket, isi notifikasi, share fallback, refund dan konfirmasi hapus tetap dipakai untuk tugasnya. Status validasi dan feedback nonblocking tetap tersedia.
- Kartu dari katalog beranda serta daftar konser dan olahraga mempunyai halaman detail sendiri dan dapat menggunakan section, kursi, checkout, membership serta tiket lokal. Nama, gambar, tanggal, venue dan harga berasal dari kartu yang dipilih. Context kartu dipertahankan saat reload; URL langsung juga dapat dimuat dari fixture katalog.
- Rekomendasi memakai kartu katalog yang dapat dibuka, menggantikan kartu berulang yang sebelumnya mengarah ke pemberitahuan tidak tersedia. URL event tak dikenal memberi jalan kembali ke katalog, dan gagal memuat katalog menyediakan Retry event.
- Alur generic memakai template konser dan denah bersama sebagai ilustrasi. Sesi default 7:30 PM dan pengali section VIP 1,25 / A 1 / B 0,8 / C 0,6 adalah aturan contoh UI, bukan fakta acara atau tarif penjualan nyata. Harga section dan checkout memakai fungsi yang sama dan dibulatkan ke sen. Header booking mengikuti tanggal, venue dan gambar kartu; judul panjang tidak mewarisi tracking lebar wordmark ADELE.
- Contact us membuka form inline terpisah dari form halaman. Input email/pesan dapat divalidasi dan dipreview, tanpa mengirim atau menyimpan pesan ke server.
- Social sign-in membawa pengunjung ke login email/telepon lokal, tidak berpura-pura melakukan OAuth. See plans membuka bagian membership; View more concerts membuka katalog. Filter tanpa atribut yang mendukungnya memberi status nonblocking alih-alih pilihan filter palsu.

Belum ada server membership, OAuth, gateway, email, inbox kontak, tiket venue atau penukaran reward. Aksi eksternal lain yang belum tersambung diberi feedback, bukan dianggap sukses. Data tetap fixture contoh dan state lokal sesi browser. Petunjuk build/deployment berada di README; host perlu fallback client route ke index.html. Tidak ada deployment atau perubahan repository Git pada pekerjaan ini.

## Bukti verifikasi

- Batch final setelah perluasan daftar: 4 tes lulus (27,0 detik), mencakup booking kartu katalog lengkap pada 375/1440 px, konsistensi gambar/nama/tanggal/venue/harga, retry/unknown route serta kartu Ariana Grande dan Boxing dari daftar berikut reload tanpa state sesi.
- Batch sebelumnya: 8 tes lulus (49,1 detik), yaitu brand pada 320/375/1440 px, formatter kartu dan QR yang dibaca decoder terpisah pada layar/tiket offline, serta booking generic mobile/desktop.
- Lima regresi lulus (24,3 detik): kontak/social login, recovery/FAQ keyboard, feedback filter nonblocking, navigasi desktop/bahasa, serta layout header/katalog lebar. Tiga pemeriksaan membership, termasuk 320 px dan landscape 844×390, lulus setelah koreksi header sempit. Rekomendasi dan 16 route katalog beranda juga lulus pada batch showcase sebelumnya.
- Build TypeScript/Vite final dan format lulus. Peringatan ukuran chunk tetap tercatat: utama 511,42 kB, gzip 158,84 kB; QR 26,05 kB terpisah. Tidak ada klaim metrik performa produksi.
- Batch besar 39 tes sempat berhenti dengan exit 143 dan tidak dinyatakan lulus. Kegagalan selama iterasi (teks EVENJO uppercase, selector SVG yang menghitung logo sebagai QR, nested form kontak, header overflow 320 px, selector tombol denah/daftar dan pengenalan gambar hero) diperbaiki lalu diuji ulang pada cakupannya. TypeScript tuple katalog yang gagal build juga diperbaiki sebelum build final lulus.
- Screenshot homepage dan detail 375/1440 px ditinjau. Screenshot kursi terbaru `/tmp/vybee-seats-375.png` ditinjau setelah koreksi metadata, gambar dan tracking judul. Screenshot tersedia di `/tmp/vybee-home-*.png`, `/tmp/vybee-event-*.png` dan `/tmp/vybee-seats-*.png`. Preview yang sudah berjalan tetap menggunakan Bun di port 4173.

## Delivery Gate: PASS, cakupan rebrand dan showcase

- R-02/R-15/R-16/R-17/R-18/R-23/R-36/R-38/C-5 PASS: copy baru menjelaskan aksi; aset berasal dari pemilik, event dari fixture, tidak membuat identitas/testimoni/statistik atau mengklaim transaksi, OAuth maupun pesan terkirim. Aturan contoh dan batasan terlihat.
- R-03/R-32/R-39/C-4 PASS: brand 320/375/1440 diuji tanpa overflow; membership juga diuji pada 844×390. Logo sempit dikoreksi. Kontrol native, label, keyboard, state fokus dan reduced motion dipertahankan; autentikasi dan FAQ diuji.
- R-25/R-29 PASS: primary/surface 5,64:1, primary/page dan teks page/primary 6,36:1. Isi putih/neutral-300 mengikuti kontras proyek yang sudah diperiksa; warna fokus tetap berkontras tinggi.
- R-24/R-26/R-27/R-35/C-2 PASS: jalur kartu, rekomendasi, booking, payment, download, kontak, login, filter, retry dan keluar dari unknown route mempunyai perilaku yang diuji. Aksi eksternal tidak diklaim terintegrasi. Build final lulus dan click-through tercatat dalam tes.
- R-01/R-04/R-06/R-07/R-08/R-09/R-10/R-11/R-12/R-13/R-14/R-19/R-22/R-30/R-31/C-1 PASS: SVG logo resmi menggantikan wordmark lama, primary berasal dari logo; layout, radius, Inter dan motion proyek dipertahankan. Tidak menambah efek, ikon, latar atau pola dekoratif.
- R-05/R-20/R-21/R-33/R-37/C-3 PASS: Design Read dan alasan tertulis sebelum perubahan, source React/TypeScript/CSS diedit langsung; template booking yang sudah ada diadaptasi mengikuti data kartu. Tidak ada redesign shell atau pergantian tema global.
- R-34/R-40 dan checklist UI/human PASS dalam cakupan: logo memakai ukuran/aspect ratio yang tetap, CTA jelas, tidak ada script pihak ketiga, mode tema baru atau animasi baru. Angka bundle dilaporkan apa adanya, bukan klaim Core Web Vitals.
- Blok di luar perubahan: copy marketing/testimoni/FAQ warisan selain nama brand, keakuratan data event contoh, backend, kebijakan produksi, integrasi eksternal, hosting dan GitHub. Hasil ini tidak menyertifikasi seluruh fixture Figma atau semua tes repository.

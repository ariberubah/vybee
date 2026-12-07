# Perapian halaman kursi konser

Perubahan ini mengikuti permintaan pemilik untuk mempertahankan denah melengkung dan membuat header booking menggunakan lebar penuh. Mode antislop tetap during, dengan panduan ui-ux-pro-max mengenai hierarki dan reflow teks.

## Hasil dan alasan

- Pembatas `max-w-4xl` pada detail hero booking dilepas. Lebar mengikuti parent dan gutter proyek, sehingga judul dan aksi dapat memakai seluruh ruang layar.
- Halaman kursi Adele memakai kolom denah fleksibel dan panel ringkasan 320–400 px pada desktop, ditumpuk pada layar sempit. Geometri, foto, dan aset kursi sumber dipertahankan.
- Legenda dan petunjuk ditempatkan sebelum denah. Nomor baris/kolom memakai teks yang lebih terang dan ruang yang cukup agar nomor dua digit tidak terpotong. Area scroll tetap terbatas pada denah.
- Panel kanan mengelompokkan section, harga per tiket, kursi terpilih, subtotal, dan Continue. Angka memakai data booking yang sama dengan alur checkout. Label subtotal menyatakan bahwa biaya dan pajak ditampilkan di checkout.
- Continue disabled saat belum ada kursi dipilih. Empty state menyebut tindakan yang diperlukan; jumlah kursi diumumkan melalui status; Change section kembali ke pemilihan section.
- Tooltip tiket lepas dan tag dekoratif tidak lagi memenuhi halaman. Preview sumber yang menyorot VIP hanya muncul pada section VIP, agar tidak memberi gambaran keliru pada section A/B/C.
- Kursi bawaan sumber yang sebelumnya tetap ungu meski tidak dipilih kini memakai artwork kursi tersedia. Ungu dan border putih hanya menandai pilihan aktif.

Arah: ENERGY 3 / RHYTHM 2 / MOTION 2 dari DESIGN.md. Foto panggung dan denah memberi karakter; jarak 16/24/32 px memisahkan kelompok informasi; Inter dan warna sumber menjaga konsistensi. Tidak ada aset baru atau motion baru.

## Delivery Gate terbatas

- PASS R-03/R-32/R-39: tes 375, 844 landscape, 1440, 1920 px memeriksa tanpa overflow, header memenuhi parent tanpa max-width, tombol Continue disabled/aktif, pemilihan kursi, dan navigasi checkout. Kontrol native dan focus-visible proyek dipakai. Screenshot mobile/desktop ditinjau.
- PASS R-25: neutral-300 di atas surface 11,62:1; primary di atas surface 4,53:1; teks page di atas primary 5,12:1. Nomor denah menggunakan neutral-300. Kontrol tersedia dan unavailable tetap memiliki semantik disabled; pilihan aktif juga memakai border.
- PASS R-26/R-27/R-35: build dan format berhasil. Pengujian akhir 12 tes kursi/alur lulus, termasuk checkout demo dan unduhan tiket. Tiga tes popup juga lulus pada pemeriksaan sebelumnya. State belum memilih kursi, perubahan jumlah, subtotal, dan status diperiksa.
- PASS R-23/R-31/R-37/R-40 dan C-1 sampai C-5: alasan tercatat, media bersumber dari aset lama, tidak ada klaim atau aset baru, demo tetap ditandai, struktur kursi dipertahankan.
- Pemeriksaan awal sempat terganggu reload preview ketika source masih diedit; hasil akhir berasal dari pengujian setelah seluruh edit selesai.
- Di luar perubahan: backend, pembayaran nyata, filter tanpa dukungan data, dan denah olahraga.

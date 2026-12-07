# Perapian layout, 7 Desember 2026

Perbaikan ini memprioritaskan kerapian dan responsivitas sesuai permintaan pemilik. Warna, font, foto, data demo, dan identitas Evenjo tetap mengikuti sumber. Koordinat Figma tidak lagi menentukan posisi card, form, atau section halaman.

- Grid acara dipakai bersama oleh Shows, Concerts, Sports, Festivals, beranda, serta rekomendasi. Baris sumber diratakan sebelum ditampilkan sehingga tidak menyisakan lubang di antara kartu.
- Top Singers mengganti track sepanjang 6.200 piksel dengan grid responsif. Duplikat marquee dihapus berdasarkan nama penyanyi.
- Form memakai label terlihat, input native, tombol password, serta error dalam alur dokumen. Error dapat membungkus tanpa menutupi kontrol berikutnya.
- Header, footer, pencarian, filter, FAQ, fitur, profil, dan checkout memakai kelompok konten serta jarak yang mengikuti breakpoint.
- Denah kursi memakai SVG dengan tombol native dalam `foreignObject`. Area scroll terbatas pada denah, tanpa posisi absolut pada layout halaman.
- Panel dekoratif yang sebelumnya menambah tinggi atau melewati container tidak lagi menjadi elemen layout terpisah.
- Indikator checkout memakai tiga kolom pada layar sempit. Informasi acara di hero booking mengelompokkan tanggal, lokasi, waktu, harga, dan pilihan kursi.
- Matriks transformasi SVG memakai enam nilai yang valid. Area klik kursi dan label denah diperluas dengan `foreignObject`, tanpa membesarkan artwork atau memakai CSS absolut.

## Alasan layout

| Keputusan | Tujuan |
| --- | --- |
| Kartu acara satu, dua, lalu empat kolom | Menjaga ukuran baca dan mengisi sel grid secara berurutan di semua kategori. |
| Lebar konten bersama dan gap 24 piksel | Menyamakan tepi foto, kartu, filter, dan section utama. |
| Label di atas field dan error di bawahnya | Mempertahankan alignment input ketika validasi tampil atau teks membungkus. |
| Footer, sidebar, dan stepper sebagai komponen semantik | Menghindari perbedaan susunan antarvarian yang berasal dari koordinat Figma. |
| Artwork sumber di dalam SVG | Menjaga bentuk ikon, ilustrasi, dan denah ketika container halaman berubah ukuran. |
| Foto hero dengan area yang disiapkan dan scrim gelap | Menjaga keterbacaan heading; gambar memakai prioritas muat tinggi. |

Palet, Inter, Lobster, dan foto panggung mengikuti [DESIGN.md](../DESIGN.md), dengan ENERGY 3 / RHYTHM 2 / MOTION 1. Tidak ada tema, aset pengganti, atau data pelanggan baru.

## Verifikasi

Bukti screenshot sebelum/sesudah berada di `artifacts/layout-repair/`; tes regresi layout berada di `tests/layout.spec.ts`. Suite utama menghasilkan **78 lulus, 0 gagal**. Dua skenario tambahan memeriksa nama section yang panjang pada 375 dan 1440 piksel; keduanya lulus. Setelah koreksi terakhir pada isi kartu section, **6 regresi booking lulus**: seluruh varian booking pada 375/390/768 piksel, sorting section, pemilihan section/kursi sampai unduhan tiket, dan booking olahraga sampai checkout.

Audit mengunjungi 158 route/frame dan mengubah viewport ke 320, 375, 768, 1024, 1200, 1440, serta 1920 piksel. Pemeriksaan mencakup lebar dokumen, heading utama, kegagalan aset, ukuran media, target kontrol, posisi absolut, dan error browser. Tes layout juga memeriksa urutan sel, lebar/tinggi kartu, gap antarbaris, dan batas setiap kartu penyanyi.

**Audit akhir PASS:** 158 frame, 1.106 kombinasi viewport; 0 overflow horizontal, 0 error browser, 0 heading utama hilang/duplikat, 0 gambar gagal/tanpa ukuran, 0 target kecil di luar denah, dan 0 elemen layout absolut. Fingerprint implementasi tidak berubah selama audit. Bukti: [ui-audit.json](../artifacts/layout-repair/ui-audit.json).

Pasangan warna kontrol yang disusun ulang telah dihitung: teks `#0d0d0d` di atas `#c14fe6` menghasilkan 5,12:1; teks `#d4d4d4` di atas `#1b1b1b` menghasilkan 11,62:1.

`pnpm build` dan `pnpm format:check` berhasil. TypeScript diperiksa kembali melalui proses build.

Sebanyak **18 screenshot akhir** meliputi sembilan halaman pada desktop 1440 piksel dan mobile 375 piksel. Seluruhnya mempunyai lebar dokumen yang sama dengan viewport. Manifest screenshot menyertakan fingerprint kode untuk membedakan hasil terkini dari hasil sebelumnya.

- [Homepage desktop](../artifacts/layout-repair/after-home.png)
- [Shows desktop](../artifacts/layout-repair/after-shows.png)
- [Shows mobile](../artifacts/layout-repair/after-shows-mobile.png)
- [Top Singers desktop](../artifacts/layout-repair/top-singers-1440.png)
- [Top Singers mobile](../artifacts/layout-repair/top-singers-375.png)
- [Profil desktop](../artifacts/layout-repair/after-profile.png)
- [Checkout mobile](../artifacts/layout-repair/after-checkout-mobile.png)
- [Denah stadion](../artifacts/layout-repair/after-sports.png)
- [Manifest screenshot](../artifacts/layout-repair/screenshots.json)
- [Hasil suite utama](../artifacts/test-results.json)

## Interaksi yang diverifikasi

| Kontrol | Hasil aktual |
| --- | --- |
| Search dan Enter pada input acara/lokasi | Menuju URL hasil yang sama, mempertahankan query dan lokasi. |
| What, Where, When, Price | Menu native terbuka, pilihan mengubah URL dan hasil, Escape memulihkan fokus. |
| Chip genre setiap kategori | Mengubah section terkait, menyimpan URL, mendukung empty state, reload, serta Back/Forward. |
| Kartu acara | Adele dan Chelsea membuka detail yang sesuai; acara lain memakai dialog ketersediaan. |
| View More Concerts | Membuka dialog Available events; Escape menutupnya. |
| Form login/signup/recovery dan tombol password | Validasi terlihat, field pertama gagal mendapat fokus, password dapat ditampilkan, data sensitif tidak tersimpan. |
| Enam digit verifikasi | Menerima input, paste, dan keyboard; kode benar melanjutkan alur. |
| Sidebar dan menu mobile | Tujuan dapat dibuka, halaman aktif ditandai, minimize/expand bekerja, dialog mobile menahan dan memulihkan fokus. |
| Profil Save/Discard | Nilai tersimpan bertahan setelah reload; Discard mengembalikan nilai terakhir. |
| Tab notifikasi dan Mark All as Read | Daftar, jumlah, empty state, pesan lengkap, dan status tersimpan berubah sesuai aksi. |
| Switch pengaturan | Lima switch dapat diubah dan dikembalikan; `aria-checked` mengikuti tampilan. |
| Pilihan section, kursi, dan sorting harga | Mengubah pilihan, urutan harga, booking aktif, dan total. |
| Counter popup dan quantity select | Menghormati batas 1-5 dan jumlah kursi; pilihan diteruskan ke checkout. |
| Metode pembayaran, data kartu, Review, Pay | Alur demo selesai dan total mengikuti pilihan; tidak ada transaksi nyata. |
| Download ticket | Menghasilkan file tiket lokal untuk acara dan pilihan saat ini. |
| FAQ, Contact us, dan dialog | Respons terhadap keyboard, buka/tutup, serta Escape bekerja. |
| Terms Accept/Decline dan tombol 404 | Menuju signup atau homepage sesuai tombol. |
| Retry halaman dan katalog | Memuat ulang data setelah kegagalan tanpa kehilangan route atau filter. |

## Delivery Gate untuk perapian layout

Konten demo dan identitas visual mengikuti sumber yang telah ditetapkan di `DESIGN.md`. Pemeriksaan ini menilai perubahan layout dan interaksi yang disentuh.

- PASS, R-02/R-17/R-18/R-23/R-36/R-38: tidak menambah klaim, angka pemasaran, testimoni, identitas, atau aset baru. Disclosure data demo tetap terlihat.
- PASS, R-03: grid, batas kartu penyanyi, wrap label, form, dan overflow diperiksa pada rentang 320-1920 piksel.
- PASS, R-24/R-26: tujuan navigasi dan aksi yang disusun ulang diverifikasi dalam tabel interaksi; View More mempunyai dialog yang dapat ditutup.
- PASS, R-25: kontras teks kontrol baru dihitung pada pasangan warna yang tercatat di atas.
- PASS, R-27/R-28: state loading, error/retry, kosong, dan FAQ acara tetap tersedia serta tercakup regresi.
- PASS, R-32/R-39: kontrol native, label, nama aksesibel, fokus, Escape, OTP, dan menu mobile diperiksa melalui browser.
- PASS, R-33: perubahan ditulis langsung di file sumber dengan patch; tidak ada skrip pengganti teks CSS.
- PASS, R-34: tetap memakai tema gelap Evenjo yang ditetapkan sumber, tanpa toggle tema baru.
- PASS, R-35: build, pemeriksaan format, tes alur, audit browser, serta screenshot dijalankan; hasil tidak disimpulkan dari inspeksi kode saja.
- PASS, R-37: keputusan layout dicatat di laporan ini dan `DESIGN.md`, sesuai prioritas kerapian dari pemilik.
- PASS, R-40: media mempunyai ukuran, hero memakai prioritas tinggi, dan tidak menambah skrip pihak ketiga yang memblokir render.
- PASS, Purpose-Gate: warna, font, foto panggung, card acara, serta SVG dipertahankan untuk identitas dan pembacaan konten; gradient hero menjaga keterbacaan teks.
- PASS, Liveliness: ENERGY 3 / RHYTHM 2 / MOTION 1 dipertahankan melalui foto panggung, hierarki heading, variasi section, dan gerak interaksi singkat.
- PASS, Craftsmanship: urutan card ditentukan grid, whitespace berasal dari gap/padding, form tumbuh mengikuti isi, dan layout tidak memakai CSS absolut.

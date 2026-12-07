# Layout lebar dan animasi, 7 Desember 2026

Arahan pemilik memperjelas bahwa perapian sebelumnya membatasi karakter desain: container terlalu sempit, animasi hampir tidak terlihat, dan Top Singers berubah menjadi grid statis. Perbaikan ini mengembalikan ruang dan gerak pada identitas konser Evenjo. Arah aktif adalah **ENERGY 3 / RHYTHM 2 / MOTION 2** di [DESIGN.md](../DESIGN.md).

| Perubahan | Alasan |
| --- | --- |
| Header, katalog, layout akun, dan booking mengikuti viewport | Foto dan kumpulan acara memakai ruang desktop, dengan gutter adaptif 16-80 piksel. |
| Hero lebih besar dengan foto selebar layar | Suasana panggung dan heading menjadi fokus pertama; heading masuk bertahap dan foto melakukan zoom masuk sekali. |
| Pencarian lebih lebar dengan ikon kategori sumber | Menjadikan pencarian bagian utama hero dan memperjelas kategori tanpa aset pengganti. |
| Section muncul saat masuk viewport | Memberi ritme pada halaman panjang; posisi filter tetap stabil ketika diklik. |
| Kartu acara terangkat dan foto membesar ketika hover | Menunjukkan bahwa kartu dapat dibuka tanpa mengubah alur grid. |
| Dua baris Top Singers bergerak berlawanan arah | Mengembalikan komposisi horizontal pada referensi Figma dan loop yang diminta pemilik. |
| Kelompok kartu digandakan sesuai lebar viewport | Sambungan loop terisi pada layar lebar; salinan disembunyikan dari pembaca layar. |
| Pause/play, jeda hover/fokus, dan jeda di luar viewport | Pengunjung dapat membaca nama dan jadwal tanpa harus mengikuti kartu bergerak. |
| Reduced motion memakai scroll manual | Semua penyanyi tetap tersedia melalui sentuhan, trackpad, dan tombol panah tanpa gerak otomatis. |
| Form autentikasi, FAQ, dan dokumen panjang mempunyai batas baca | Lebar layar dipakai untuk komposisi visual, sementara teks dan input tetap nyaman dipindai. |

Sumber Top Singers diperiksa melalui Figma MCP pada node `6097:51217`. Foto, warna, font, nama, dan jadwal mengikuti fixture asli; konten tetap berlabel demo. Override loop berasal dari permintaan eksplisit pemilik dan menggantikan batas MOTION 1 dalam laporan perapian sebelumnya.

## Verifikasi

Tes animasi berada di [design-motion.spec.ts](../tests/design-motion.spec.ts), termasuk gerak dua arah, pause/play, jeda fokus, sambungan loop, reduced motion, scroll keyboard, dan lebar layout desktop. Tes layout lama kini memeriksa batas kedua jalur marquee; kartu pada tepi memang boleh terpotong di dalam jalur, sedangkan lebar dokumen harus tetap sama dengan viewport.

Audit browser akhir memeriksa **18 halaman pada lima lebar viewport (320, 375, 768, 1440, dan 1920 piksel)**, mencakup dua varian homepage, katalog, detail acara, booking, checkout, akun, autentikasi, About, Terms, dan 404. Seluruh **90 kombinasi lulus**: tidak ada overflow horizontal, error browser, heading utama hilang/duplikat, gambar gagal/tanpa ukuran, target kontrol kecil, atau layout absolut. Fingerprint implementasi tidak berubah selama audit. Bukti: [ui-audit.json](../artifacts/design-refresh/ui-audit.json).

`pnpm build` (termasuk TypeScript) dan `pnpm format:check` berhasil. Pasangan warna kontrol baru dihitung di [contrast.json](../artifacts/design-refresh/contrast.json): judul penyanyi 17,22:1, metadata 11,62:1, tombol Pause 15,43:1, dan tombol Search 5,12:1.

Suite lengkap menjalankan 85 skenario. Sebanyak 84 lulus pada proses tersebut; satu pemeriksaan tinggi input membandingkan `56.0000305` dan `56` secara identik setelah animasi. Assertion diperbaiki menjadi toleransi 0,005 piksel, yang tetap mendeteksi perubahan ukuran nyata. **Keempat tes validasi pada 375, 390, 768, dan 1440 piksel kemudian lulus**, sehingga seluruh 85 skenario telah terverifikasi melalui proses lengkap dan pengujian ulang terarah. Hasil proses lengkap tetap tersimpan di [test-results.json](../artifacts/test-results.json); hasil ulang berada di [validation-results.json](../artifacts/design-refresh/validation-results.json).

Screenshot dan rekaman gerak berada di `artifacts/design-refresh/`. Pemeriksaan gambar memakai browser dengan motion aktif; setiap section terlebih dahulu masuk viewport agar hasil full page mencerminkan section yang telah ditampilkan.

- [Homepage desktop](../artifacts/design-refresh/home-1440.png)
- [Homepage lengkap desktop](../artifacts/design-refresh/home-full-1440.png)
- [Homepage mobile](../artifacts/design-refresh/home-375.png)
- [Top Singers desktop](../artifacts/design-refresh/top-singers-1440.png)
- [Top Singers mobile](../artifacts/design-refresh/top-singers-375.png)
- [Rekaman animasi](../artifacts/design-refresh/homepage-motion.mp4)
- [Manifest screenshot dan fingerprint](../artifacts/design-refresh/screenshots.json)

## Interaksi yang diperiksa

| Kontrol | Hasil browser |
| --- | --- |
| Pause / Play | Menahan posisi kedua jalur, lalu melanjutkan dari posisi yang sama. |
| Hover dan fokus pada jalur penyanyi | Menghentikan gerak selama membaca; gerak berlanjut ketika pointer dan fokus keluar. |
| Jalur di luar viewport | Animasi dijeda; masuk viewport mengaktifkannya kembali. |
| Reduced motion dan tombol panah kanan | Animasi otomatis hilang; baris tetap bisa digulir dengan keyboard. |
| Loop pada 375, 1440, dan 1920 piksel | Dua arah gerak terdeteksi; posisi kartu tetap menyambung di batas pengulangan. |
| Chip genre seluruh kategori | Hanya hasil di section terkait yang berubah; URL, Back/Forward, fokus keyboard, serta empty state tetap bekerja. |
| Input pencarian dan lokasi | Search dan Enter menggunakan query dan lokasi yang sama. |
| Navigasi desktop/mobile | Tujuan kategori dapat dibuka; dialog mobile menahan fokus, menandai halaman aktif, dan ditutup melalui Escape. |
| Form autentikasi dan checkout | Validasi tidak menutupi kontrol, tombol password berfungsi, dan alur demo tetap dapat dilanjutkan. |
| Section, kursi, quantity, dan pembayaran | Pilihan, jumlah, harga, dan acara diteruskan sampai checkout serta unduhan tiket lokal. |
| Profil, notifikasi, switch, dan sidebar | Save/discard, status baca, toggle, serta collapse/expand tetap berfungsi. |
| FAQ, Contact, Terms, 404, dan retry | Buka/tutup, navigasi, Escape, serta pemulihan dari kegagalan memuat tetap berfungsi. |

## Delivery Gate

Penilaian ini mencakup perubahan layout dan motion; isi fixture dan identitas visual berasal dari sumber demo yang sudah tersedia.

- PASS, R-02/R-17/R-18/R-23/R-36/R-38: tidak menambah klaim, data pemasaran, testimoni, identitas, foto, atau navigasi baru; disclosure demo tetap tersedia.
- PASS, R-03: 90 kombinasi halaman/viewport pada 320-1920 piksel tidak mempunyai overflow; screenshot portrait dan landscape ditinjau.
- PASS, R-24/R-26: kontrol dan tujuan yang tersentuh mempunyai hasil nyata seperti tercatat pada tabel interaksi.
- PASS, R-25: pasangan teks kontrol baru mempunyai kontras 5,12:1 sampai 17,22:1; gradient hero menjaga teks di atas foto.
- PASS, R-27/R-28: loading, error/retry, hasil kosong, serta FAQ sumber tetap tersedia dalam alur yang sudah ada.
- PASS, R-32/R-39: tombol native, nama aksesibel, fokus terlihat, pause, jeda hover/fokus, reduced motion, keyboard scroll, dan duplikat yang disembunyikan diperiksa di browser.
- PASS, R-33: perubahan ditulis langsung pada kode komponen dan CSS melalui patch.
- PASS, R-34: tema gelap Evenjo berasal dari sumber; tidak ada varian tema baru yang perlu diselaraskan.
- PASS, R-35: aplikasi dijalankan, build serta format berhasil, interaksi diuji, dan bukti screenshot/rekaman disimpan.
- PASS, R-37: arahan layout lebar dan loop berasal dari pemilik, dengan keputusan tertulis pada laporan ini dan DESIGN.md.
- PASS, R-40: audit tidak menemukan media tanpa ukuran atau gambar gagal; hero mempunyai prioritas muat tinggi dan tidak ada skrip pihak ketiga baru.
- PASS, Purpose-Gate: foto panggung dan warna sumber memberi identitas, scrim menjaga keterbacaan, shadow memisahkan panel pencarian, dan motion mengarahkan perhatian serta menunjukkan kontinuitas daftar penyanyi.
- PASS, Liveliness: ENERGY 3 / RHYTHM 2 / MOTION 2 tampak melalui hero besar, katalog lebar, marquee horizontal, FAQ lebih sempit, dan gerak yang dapat dijeda.
- PASS, Craftsmanship: layout memakai alur dokumen dan gutter bersama; form mengikuti konten, animasi section menjaga posisi kontrol, aset sumber tetap dipakai, dan tujuan setiap keputusan tercatat.

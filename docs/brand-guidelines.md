# Vybee

Identitas ditetapkan pemilik pada 7 Desember 2026. Aset resmi yang disediakan: `public/assets/logo/vybee-logo.svg` untuk logo horizontal dan `public/assets/logo/vybee-icon.svg` untuk favicon. Jangan menggambar ulang, memotong atau meregangkan aset. SVG logo dimuat dengan ukuran intrinsik agar layout stabil, termasuk header mobile, desktop, sidebar, footer, loading dan error boundary. Tiket offline menyematkan SVG asli sehingga tidak bergantung pada koneksi setelah diunduh.

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| Primary | `#a284dc` | Warna dari logo, CTA dan pilihan aktif |
| Page | `#0d0d0d` | Latar panggung |
| Surface | `#1b1b1b` | Panel dan field |
| Divider | `#303030` | Pemisah konten |
| Isi | Inter | Label, harga, metadata dan paragraf |

Token aplikasi berada di `src/styles.css`; warna aksen sumber lama dipetakan saat render. Tidak ada sistem token paralel. Proporsi SVG dan warna aset asli dipertahankan. Kontras primary/surface 5,64:1, primary/page 6,36:1 dan teks page/primary 6,36:1.

Penulisan produk dalam teks adalah **Vybee**; wordmark mempertahankan lowercase dari aset. Copy menjelaskan aksi dan hasilnya secara singkat. Footer menandai showcase serta data contoh, sementara pembayaran dan tiket tetap menjelaskan bahwa tidak ada charge, email atau akses venue nyata. Informasi ini tidak membuka modal yang menghambat navigasi.

Nama Evenjo yang masih ada pada ID sumber Figma, kunci storage, variabel tooling pengujian dan catatan historis dipertahankan untuk kompatibilitas data dan arsip. UI aktif, metadata browser, logo, favicon, nama file tiket serta prefix QR menggunakan Vybee. Referensi hasil verifikasi lama tidak otomatis menyertifikasi tampilan yang sudah berganti brand.

# Audit dan perbaikan pemilihan section

Mode antislop: during, mengikuti pilihan pengguna pada sesi ini. Pemeriksaan memakai ui-ux-pro-max untuk target interaksi dan controlled select React.

## Temuan dan hasil

1. R-03/R-39: denah konser hanya mengikat aksi pada huruf section. Bidang VIP dan pita A/B/C kini menerima klik sesuai geometri denah. Tombol alternatif setinggi minimal 48 px tersedia di bawah denah untuk sentuhan dan keyboard. Denah konser menyesuaikan lebar layar.
2. R-03/R-31: label Sort by Price dan ikon terlalu rapat. Panel section kini memakai label Sort by dan select native, gap 12 px, padding panel 20 px, serta pembungkusan alami pada layar sempit.
3. C-2/C-5: header menyebut 5 listing meskipun tersedia 4 kartu. Jumlah kini dihitung dari kartu yang ditampilkan. Pengurutan harga benar-benar mengubah urutan kartu dan pilihan aktif terlihat.
4. R-04/R-31: kartu listing memuat ikon dan tag yang mengaburkan aksi utama. Kartu kini menampilkan nama section, harga per tiket, jumlah tiket, dan aksi pemilihan. Seluruh kartu dapat diklik, dengan label aksesibel dan fokus terlihat.

## Alasan desain

Halaman ini dibaca sebagai pemilihan area konser untuk pembeli tiket, mengikuti bahasa visual panggung Evenjo, ENERGY 3 / RHYTHM 2 / MOTION 2. Foto dan denah sumber mempertahankan identitas; ruang antara denah dan listing memisahkan orientasi lokasi dari perbandingan harga. Permukaan gelap dan Inter mengikuti DESIGN.md. Ungu menandai interaksi, hover, dan aksi section. Tidak ada aset, klaim stok, atau kategori harga baru. VIP+ pada denah tetap dipetakan ke VIP sesuai perilaku data sumber sebelumnya.

## Delivery Gate terbatas

- PASS R-03: 375, 844 landscape, dan 1440 px diperiksa tanpa overflow. Screenshot mobile dan desktop ditinjau.
- PASS R-25/R-39: teks putih/neutral-300 pada page/surface; accent primary pada surface; border kontrol neutral-500. Label Sort by terlihat, select native, kartu berupa button, bidang denah berupa link dengan tujuan nyata. Hover, active, dan fokus tersedia; tombol alternatif minimal 48 px.
- PASS R-26/R-32/R-35: lima tes khusus memeriksa pengurutan dua arah, klik seluruh bidang jauh dari label, keyboard untuk empat section, serta penyimpanan section. Build, format, dan 15 tes popup/alur/section sebelumnya lulus. Alur sampai checkout demo tetap lulus.
- PASS R-23/R-31/R-37 dan C-1 sampai C-5: arah dan alasan tercatat, aset sumber dipakai, jumlah dihitung dari data, identitas demo dipertahankan. Reduced motion dipakai dalam tes seluruh bidang; tidak ada animasi baru.
- Di luar cakupan: header booking, filter tanpa data pendukung, pemilihan kursi individual, denah olahraga, backend, dan pembayaran.

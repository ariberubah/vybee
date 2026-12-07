# Progress filter genre dan preview responsif

Riwayat sesi filter genre. Status suite dan perbaikan berikutnya dicatat dalam [laporan perapian 6-7 Desember](antislop-cleanup-2026-12-06.md); hasil di bawah tetap dipertahankan sebagai bukti historis.

**Tanggal:** 6 Desember 2026  
**Status:** Filter genre dan perbaikan responsif dapat dipreview. Pemetaan genre yang belum terverifikasi tetap ditunda.

## Fungsi filter

- Chip pada Concerts, Sports, Shows, dan Festivals memfilter kartu di section masing-masing.
- Chip aktif mengikuti gaya pilihan yang sudah ada.
- Pilihan disimpan pada query URL, sehingga tetap berlaku setelah reload dan mendukung Back/Forward.
- `All` menghapus filter section terkait dan mengembalikan semua kartu, termasuk event tanpa pemetaan genre.
- Hasil kosong menjelaskan bahwa tidak ada event dengan genre terkonfirmasi dan mengarahkan pengguna untuk memilih `All`.
- Navigasi antar pilihan tidak membuat entri riwayat ganda.

Parameter URL: `concertGenre`, `sportGenre`, `showGenre`, dan `festivalGenre`.

## Perbaikan responsif dan gerakan

- Reflow kartu homepage mengatur kolom berdasarkan lebar area konten: satu kolom di bawah 600px, dua kolom di bawah 900px, dan tiga kolom di atasnya selama layout mobile/tablet. Susunan empat kartu sumber tetap dipakai pada desktop.
- Kartu dipusatkan pada barisnya dan diperkecil secara proporsional jika ruangnya kurang dari lebar sumber 288px. Informasi dan kontrol kartu tetap dapat digunakan, termasuk pada viewport 320px.
- Identifikasi kartu mempertahankan dimensi sumbernya setelah adaptasi agar binding tombol tidak hilang akibat perubahan ukuran.
- Transisi singkat memberi umpan balik saat chip dipilih dan saat kartu hasil berpindah posisi. Gerakan non-esensial dinonaktifkan untuk preferensi reduced motion; tidak ada animasi loop.
- Kartu yang difilter keluar langsung dari DOM agar tidak tertinggal sementara dalam urutan navigasi keyboard.
- Layout mobile di bawah 1200px adalah adaptasi; tidak ada frame mobile Figma untuk dijadikan pembanding 1:1.

## Berkas terkait

- Filter dan data: `src/data/event-genres.json`, `src/lib/genres.ts`, `src/lib/bindings.ts`, `src/hooks/usePageController.ts`, dan `src/components/SourcePage.tsx`.
- Perbaikan responsif dan animasi: `src/lib/responsive.ts`, `src/lib/source.ts`, `src/types.ts`, `src/styles.css`, serta `src/components/SourcePage.tsx`.
- Tes regresi: `tests/genres.spec.ts`.
- Catatan adaptasi: `docs/mobile-adaptation.md`.

## Preview

Server development: `http://localhost:4173/`  
All: `/`  
Contoh filter Pop: `/?concertGenre=Pop`

- Screenshot homepage mobile 390px: [`home-390.png`](../artifacts/genre-filters-2026-12-06/preview/home-390.png)
- Concerts, All, mobile 390px: [`concerts-all-390.png`](../artifacts/genre-filters-2026-12-06/preview/concerts-all-390.png)
- Concerts, Pop, mobile 390px: [`concerts-pop-390.png`](../artifacts/genre-filters-2026-12-06/preview/concerts-pop-390.png)
- Concerts, Pop, desktop 1440px: [`concerts-pop-1440.png`](../artifacts/genre-filters-2026-12-06/preview/concerts-pop-1440.png)

## Verifikasi

- `pnpm typecheck`: lulus pada kode terakhir.
- `pnpm build`: lulus pada kode terakhir.
- `pnpm test -- tests/genres.spec.ts`: **16 tes lulus** setelah penyesuaian animasi terakhir. Tes responsif memeriksa lebar 320, 375, 390, 600, 768, 900, 1024, 1199, 1200, dan 1440px.
- `pnpm test`: **43 tes lulus** sebelum penyesuaian animasi terakhir. Suite penuh belum dijalankan ulang setelah perubahan tersebut.
- Pemeriksaan browser pada lebar 320, 375, 390, 768, 1024, 1199, 1200, dan 1440px tidak menemukan overflow horizontal atau `pageerror`.
- State Pop diuji pada mobile dengan reduced motion: Tony Bennett tampil sebagai hasil, chip Pop aktif, tanpa overflow atau `pageerror`.
- Screenshot homepage All desktop berukuran 1440 × 6425 dibandingkan dengan baseline yang sudah tersimpan: **0 piksel berbeda dari 9.252.000 piksel**. Perubahan mobile memang disengaja untuk memperbaiki susunan dan ukuran kartu.

## Pemetaan genre yang masih menunggu

Sesuai keputusan saat ini, genre belum ditetapkan untuk Nora Bayes, Joan Baez, Devendra Banhart, Slave’s Snow, Aquacolor, Holiwave, dan Cultura Viva. Semua event tersebut tetap muncul di `All`.

# GenZie — GitHub Pages Edition

Semua file aplikasi utama diletakkan langsung di root repository (tanpa folder `src` atau `server`). Folder `.github/workflows` tetap diperlukan oleh GitHub Actions untuk proses deploy otomatis.

## Deploy dari HP
1. Buat repository GitHub baru bernama `genzie` dan pilih branch `main`.
2. Upload seluruh file yang ada di ZIP ini ke halaman utama repository (termasuk folder `.github` jika uploader mendukung folder tersembunyi).
3. Buka **Settings → Pages** dan pilih **GitHub Actions** sebagai Build and deployment source.
4. Buka tab **Actions**, tunggu workflow **Deploy GenZie to GitHub Pages** selesai.
5. URL publik akan tampil pada **Settings → Pages**.

## Catatan
- Website ini adalah versi statis untuk GitHub Pages. Tidak membutuhkan Termux, server Express, database, atau login.
- Pengolahan gambar berlangsung di browser pengguna.
- Statistik teks menggunakan fallback lokal karena GitHub Pages tidak menjalankan backend Express.

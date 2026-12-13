# DanaTumbuh — Frontend Prototype

Prototipe frontend responsif untuk konsep fintech P2P lending produktif DanaTumbuh, berdasarkan dokumen konsep yang diberikan.

## Isi proyek
- `index.html` — struktur halaman aplikasi
- `styles.css` — desain responsif biru-putih
- `app.js` — interaksi demo dan data ilustrasi

## Menjalankan
Tidak perlu Node.js, npm, atau VS Code. Cukup buka `index.html` di browser, atau unggah file proyek ke GitHub Pages.

## Publikasi melalui GitHub menggunakan HP
1. Ekstrak `DanaTumbuh-Frontend.zip` menggunakan aplikasi File Manager di HP.
2. Masuk ke https://github.com dan buat repository baru, misalnya `danatumbuh-frontend`.
3. Buka repository → **Add file** → **Upload files**.
4. Pilih dan unggah `index.html`, `styles.css`, `app.js`, dan `README.md` dari folder hasil ekstrak. Jangan hanya mengunggah file ZIP.
5. Tekan **Commit changes**.
6. Buka **Settings** → **Pages**.
7. Pada **Build and deployment**, pilih **Deploy from a branch**.
8. Pilih branch `main` dan folder `/ (root)`, lalu **Save**.
9. Tunggu proses publikasi. URL situs akan tampil pada bagian GitHub Pages.

## Fitur demo
- Dashboard pemberi dana dengan ringkasan portofolio dan grafik ilustratif.
- Marketplace UMKM dengan pencarian dan filter profil risiko.
- Form simulasi pengajuan modal Rp1–50 juta.
- Riwayat aktivitas dan unduh CSV.
- Profil, preferensi, notifikasi, dan navigasi responsif.

## Catatan penting
Ini **hanya frontend/prototipe**. Seluruh saldo, transaksi, profil, skor usaha, imbal hasil, dan status merupakan data contoh. Tidak ada autentikasi sungguhan, database, pencairan dana, pembayaran, integrasi QRIS/dompet digital, e-KYC, tanda tangan digital, atau koneksi WhatsApp.

Sebelum digunakan secara operasional, aplikasi memerlukan backend, keamanan data, integrasi penyedia pembayaran, proses verifikasi, serta pemenuhan perizinan dan ketentuan regulator yang berlaku. Jangan menampilkan prototipe ini sebagai layanan pendanaan berizin atau menerima dana pengguna.


## Pembaruan versi autentikasi
- Halaman awal login dan daftar dengan pilihan peran Pemberi Dana atau Peminjam.
- Loading screen animasi saat masuk/daftar.
- Dashboard Pemberi Dana dan dashboard Peminjam dengan ringkasan dan fitur yang berbeda.
- Tombol keluar akun untuk kembali ke halaman login.
- Seluruh autentikasi masih simulasi frontend; tidak ada penyimpanan akun/password di server.

### Catatan keamanan
Jangan gunakan kata sandi atau data pribadi asli. Login dan pendaftaran versi ini hanya simulasi sisi browser. Untuk produksi, wajib menambahkan backend autentikasi yang aman, database, manajemen sesi, verifikasi identitas, dan perlindungan data.

# Inventaris Barang Sekolah

Sistem pengelolaan inventaris barang untuk sekolah yang dibangun dengan HTML, CSS, dan JavaScript. Data disimpan menggunakan localStorage browser, sehingga dapat dijalankan tanpa server database.

## ✨ Fitur

- 🔐 **Login System** - Autentikasi user dengan localStorage
- 📊 **Dashboard** - Statistik dan ringkasan data
- 📦 **Manajemen Barang** - CRUD lengkap (Tambah, Edit, Hapus, Tampil)
- 🏷️ **Manajemen Kategori** - Kelola kategori barang
- 📈 **Laporan** - Statistik dan laporan stok barang
- 🔍 **Pencarian** - Filter dan cari barang dengan mudah
- 📱 **Responsive** - Tampilan yang bisa dibuka di HP dan Desktop
- 💾 **localStorage** - Data tersimpan di browser

## 🚀 Cara Menjalankan

### Cara 1: Langsung di Browser (Recommended)

1. Clone atau download repository ini
2. Buka folder `inventris_barang`
3. Klik dua kali `index.html` untuk membuka di browser

### Cara 2: Menggunakan VSCode Live Server

1. Buka folder project di VSCode
2. Install ekstensi "Live Server"
3. Klik kanan pada `index.html` → "Open with Live Server"

### Cara 3: Deploy ke GitHub Pages

1. Buat repository baru di GitHub
2. Upload semua file ke repository
3. Pergi ke Settings → Pages
4. Pilih branch main dan simpan
5. Website akan tersedia di `https://username.github.io/repo-name/`

## 👤 Default Login

```
Username: admin
Password: admin123
```

## 📁 Struktur Folder

```
inventris_barang/
├── index.html           # Halaman Login
├── dashboard.html       # Dashboard Utama
├── barang.html          # Data Barang
├── barang-tambah.html   # Tambah Barang
├── barang-edit.html     # Edit Barang
├── kategori.html        # Kategori
├── kategori-tambah.html # Tambah Kategori
├── kategori-edit.html   # Edit Kategori
├── laporan.html         # Laporan & Statistik
├── profile.html        # Profile User
├── assets/
│   ├── css/
│   │   └── style.css   # Styling
│   └── js/
│       └── app.js      # Logika Aplikasi
└── README.md           # Dokumentasi
```

## 🛠️ Teknologi

- **HTML5** - Struktur halaman
- **CSS3** - Styling modern dengan Flexbox & Grid
- **JavaScript ES6** - Logika aplikasi
- **localStorage** - Penyimpanan data di browser
- **Font Awesome** - Ikon

## 📝 Catatan

- Data tersimpan di localStorage browser. Jika cache dihapus, data akan hilang.
- Untuk production yang lebih baik, disarankan menggunakan PHP + MySQL atau framework modern.
- Project ini cocok untuk pembelajaran atau aplikasi skala kecil.

## 📄 Lisensi

MIT License - Bebas digunakan dan dimodifikasi.

---

Dibuat dengan ❤️ untuk sekolah Indonesia

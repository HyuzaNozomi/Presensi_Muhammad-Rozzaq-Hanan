🎓 Student Hub - UI Form Terinspirasi Discord

    Aplikasi manajemen mahasiswa dengan desain modern ala Discord, dibangun menggunakan prinsip OOP dan Separation of Concerns (SoC).

🌟 Fitur Utama
📋 Input Form Modern

    ✅ Validasi form secara real-time.

    ✅ Pesan umpan balik visual (sukses/error/info).

    ✅ Tombol reset untuk membersihkan input.

    ✅ Layout responsif.

👥 Manajemen Mahasiswa

    ✅ Tambah mahasiswa baru (Nama, NIM, Program Studi).

    ✅ Hapus data mahasiswa dengan konfirmasi.

    ✅ Lihat detail data mahasiswa.

    ✅ Pembaruan jumlah daftar secara otomatis.

💾 Penyimpanan Data (Persistence)

    ✅ Menggunakan LocalStorage untuk menyimpan data.

    ✅ Data tetap tersimpan meskipun browser di-refresh.

    ✅ Penanganan error untuk masalah penyimpanan.

🎨 UI ala Discord

    ✅ Tema gelap (Dark Mode) dengan warna gradien.

    ✅ Palet Warna: Blurple, Hijau, Merah, Pink, Kuning.

    ✅ Transisi halus & efek hover.

    ✅ Layout tiga panel (sidebar, channel, konten utama).

    🚀 Memulai Cepat
Prasyarat

    Browser modern (Chrome, Firefox, Safari, Edge).

    Text editor (VS Code, Sublime, dll).

    (Opsional) Python 3 untuk server lokal.

Instalasi

    Clone/Unduh Proyek

Bash

cd /path/to/Project_Four

    Jalankan Server Lokal (Opsional, tapi sangat disarankan)

Bash

# Menggunakan Python 3
python3 -m http.server 8000

# Atau menggunakan Node.js
npx http-server

    Buka di Browser

http://localhost:8000

Atau buka langsung file index.html di browser Anda.
📖 Cara Penggunaan
1. Menambah Mahasiswa

    Isi form di panel kanan: Nama Lengkap, NIM, dan Program Studi.

    Klik tombol "➕ Tambah Mahasiswa".

    Data mahasiswa akan muncul di daftar sebelah kiri.

2. Melihat Detail

    Klik nama mahasiswa pada daftar di panel kiri.

    Detail lengkap akan muncul di panel bawah.

3. Menghapus Mahasiswa

    Klik tombol ✕ merah di samping nama mahasiswa.

    Konfirmasi penghapusan pada dialog yang muncul.

4. Reset Form

    Klik tombol "🔄 Reset" untuk mengosongkan semua field input.

📁 Struktur File

Project_Four/
├── index.html                  # Template utama HTML
├── README.md                   # Dokumentasi ini
├── ARCHITECTURE.md             # Dokumentasi teknis arsitektur
│
└── js/                         # Sumber kode JavaScript
    ├── app.js                  # Titik masuk (entry point) aplikasi
    │
    ├── models/
    │   └── Student.js          # Class Student dengan validasi
    │
    ├── services/
    │   └── StudentService.js   # Layanan untuk CRUD & persistensi
    │
    ├── views/
    │   └── DashboardView.js    # Class untuk rendering UI
    │
    └── presenters/
        └── DashboardPresenter.js # Presenter untuk koordinasi logika

🎨 Skema Warna (Discord Palette)

    Blurple (#7289da): Warna utama (tombol, aksen).

    Hijau (#43b581): Indikator sukses.

    Kuning (#faa61a): Indikator peringatan.

    Merah (#f04747): Indikator bahaya/hapus.

    Abu-abu Tua (#2c2f33): Latar belakang utama.

🔐 Fitur Keamanan

✅ HTML Escaping - Mencegah serangan XSS.
✅ Validasi Input - Dilakukan di sisi Model untuk memastikan integritas data.
✅ Error Handling - Menggunakan blok try-catch untuk menangani kegagalan sistem secara elegan.
📊 Alur Data

    Input Pengguna → Diterima oleh View.

    Presenter → Mengambil data dari View, membuat Model, dan memvalidasinya.

    Service → Menyimpan data ke LocalStorage dan memberi tahu (notify) perubahan.

    Update UI → Presenter memerintahkan View untuk me-render ulang daftar terbaru.

🎯 Praktik Terbaik (Best Practices)
Praktik	Implementasi	Manfaat
SoC	Pemisahan Model, Service, View, Presenter	Mudah dirawat & diuji
OOP	Class dengan tanggung jawab spesifik	Kode reusable & modular
DI	Constructor injection	Ketergantungan antar class yang rendah
Observer	Listener pada Service	Pembaruan UI secara real-time
🚀 Pengembangan Mendatang

    [ ] Fitur Edit data mahasiswa.

    [ ] Fitur Pencarian (Search) & Filter.

    [ ] Ekspor data ke format CSV.

    [ ] Mode Terang/Gelap (Light/Dark Mode).

    [ ] Integrasi ke Backend API & Database sungguhan.

📝 Lisensi

Open source untuk keperluan pembelajaran.

Penulis: Dibuat sebagai bagian dari pembelajaran pengembangan web di Kampus.

Terakhir Diperbarui: 2026-04-28

Versi: 1.0.0

Status: ✅ Siap Digunakan

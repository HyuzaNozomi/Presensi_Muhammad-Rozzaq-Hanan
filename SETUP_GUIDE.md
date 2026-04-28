# 🚀 Panduan Setup & Running Project Student Hub

## 📋 Daftar Isi
1. [Prerequisites](#prerequisites)
2. [Instalasi & Setup](#instalasi--setup)
3. [Cara Menjalankan](#cara-menjalankan)
4. [Testing](#testing)
5. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Sebelum menjalankan project ini, pastikan Anda memiliki:

### ✅ Wajib
- **Browser Modern** (Chrome, Firefox, Safari, Edge)
  - Chrome 90+ atau Firefox 88+ recommended
  - Minimal support untuk ES6 modules & localStorage

### ✅ Opsional (untuk development)
- **Node.js** (v16+) - untuk menjalankan local test
- **Python 3** atau **npm http-server** - untuk local development server
- **Text Editor** - VS Code recommended

---

## Instalasi & Setup

### Opsi 1: ZIP File
```bash
# 1. Extract file dari ZIP
unzip Project_Four.zip

# 2. Masuk ke folder
cd Project_Four

# Done! ✅
```

### Opsi 2: Git Clone
```bash
# 1. Clone dari repository (jika menggunakan Git)
git clone <repository-url>
cd Project_Four

# 2. Install dependencies (jika ada package.json)
npm install

# Done! ✅
```

### Opsi 3: Direct Edit
```bash
# 1. Buka folder project di editor favorit
code Project_Four  # Jika menggunakan VS Code

# 2. Atau buka index.html langsung di browser
```

---

## Cara Menjalankan

### 🌐 Method 1: Buka Direct di Browser (Termudah)

**Untuk Windows:**
```bash
# 1. Buka File Explorer
# 2. Navigate ke folder Project_Four
# 3. Double-click file "index.html"
# 4. Browser akan terbuka otomatis
```

**Untuk Mac/Linux:**
```bash
# Dari terminal, buka file:
open index.html  # Mac
xdg-open index.html  # Linux

# Atau drag index.html ke browser window
```

### 💻 Method 2: Local Server dengan Python (Recommended)

**Python 3:**
```bash
cd /path/to/Project_Four

# Jalankan server
python3 -m http.server 8000

# Output:
# Serving HTTP on 0.0.0.0 port 8000

# Buka di browser:
# http://localhost:8000
```

**Python 2:**
```bash
cd /path/to/Project_Four

python -m SimpleHTTPServer 8000

# Buka di browser:
# http://localhost:8000
```

### 📦 Method 3: Local Server dengan Node.js

**Menggunakan npx:**
```bash
cd /path/to/Project_Four

# Install & jalankan http-server
npx http-server

# Output:
# http://127.0.0.1:8080
# http://192.168.1.x:8080

# Tekan CTRL+C untuk stop server
```

**Menggunakan npm:**
```bash
# Install global
npm install -g http-server

# Jalankan
cd /path/to/Project_Four
http-server

# Untuk port custom:
http-server -p 3000
```

### 🎯 Method 4: Live Server di VS Code

1. **Install Extension:**
   - Buka VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Cari "Live Server"
   - Install by Ritwick Dey

2. **Jalankan:**
   - Right-click `index.html` → "Open with Live Server"
   - Browser otomatis membuka di `http://127.0.0.1:5500`

---

## 📖 Cara Menggunakan Aplikasi

### 1️⃣ Launch Aplikasi
- Buka project sesuai salah satu method di atas
- Akan melihat **Student Hub** interface

### 2️⃣ Struktur UI

```
┌─────────────────────────────────────────────────────────┐
│           Student Hub - Discord Inspired                │
├──────────┬──────────────────┬──────────────────────────┤
│          │                  │                          │
│  SIDEBAR │  CHANNEL LIST    │    MAIN CONTENT          │
│          │ • 0 mahasiswa   │                          │
│  🎓      │                  │  📝 Tambah Mahasiswa     │
│          │  (empty)         │  ├─ Nama Lengkap        │
│          │                  │  ├─ NIM                 │
│          │                  │  ├─ Program Studi       │
│          └──────────────────┤  ├─ Jenis Kelamin       │
│                             │  ├─ Tanggal Lahir       │
│                             │  ├─ Agama               │
│                             │  ├─ Alamat              │
│                             │  ├─ Password            │
│                             │  └─ [Tombol] Reset      │
│                             │                          │
│                             │  📋 Detail Mahasiswa     │
│                             │  (Pilih dari list)       │
└─────────────────────────────────────────────────────────┘
```

### 3️⃣ Operasi Dasar

#### A. Menambah Mahasiswa
```
1. Isi form di panel kanan:
   ├─ Nama Lengkap: "Hana"
   ├─ NIM: "202412004"
   ├─ Program Studi: "Teknik Informatika"
   ├─ Jenis Kelamin: "Perempuan"
   ├─ Tanggal Lahir: "2005-06-02"
   ├─ Agama: "Islam"
   ├─ Alamat: "Jl. GajahMada No.02, Bontang"
   └─ Password: "MyQueenMei7"

2. Klik tombol "➕ Tambah Mahasiswa"

3. Jika valid:
   ✅ Akan melihat: "✅ Mahasiswa X berhasil ditambahkan!"
   ✅ Mahasiswa muncul di list kiri

4. Jika invalid:
   ❌ Akan melihat error message
   ❌ Perbaiki field yang bermasalah
```

#### B. Melihat Detail Mahasiswa
```
1. Di panel kiri, klik nama mahasiswa dari list
2. Di section "Detail Mahasiswa", akan melihat:
   ├─ Nama Lengkap
   ├─ NIM
   ├─ Program Studi
   ├─ Jenis Kelamin
   ├─ Agama
   ├─ Tanggal Lahir
   ├─ Password (masked)
   └─ Alamat
```

#### C. Menghapus Mahasiswa
```
1. Hover pada nama mahasiswa di list kiri
2. Klik tombol merah "✕" di kanan nama
3. Konfirmasi: "Hapus [Nama]?"
4. Klik OK / Cancel
5. Mahasiswa dihapus dari list dan storage
```

#### D. Reset Form
```
1. Klik tombol "🔄 Reset"
2. Semua input akan kosong
3. Focus otomatis ke field "Nama Lengkap"
```

---

## 🧪 Testing

### Test Web Manual
```bash
cd /path/to/Project_Four

# Buka browser console (F12 atau Cmd+Option+I)
# Klik tab "Console"
# Coba input form dan lihat pesan sukses/error
```

### Test Otomatis dengan Node.js
```bash
cd /path/to/Project_Four

# Jalankan test file
node js/tests/Student.test.js

# Output:
# 📋 Student Model - Nama Validation
# ==================================================
# ✅ valid nama (3+ karakter)
# ✅ invalid nama - terlalu pendek
# ...
# 
# 📊 Test Results
# ✅ Passed: 26
# ❌ Failed: 2
# 📝 Total: 28
```

### Baca Test File untuk Detail
```javascript
// File: js/tests/Student.test.js
// Lihat test cases untuk cara validasi yang benar
```

---

## 📊 Data Persistence

Data disimpan di **Browser LocalStorage**, bukan di database.

### Lihat Data yang Disimpan
```
1. Buka browser DevTools (F12)
2. Go to tab "Application" atau "Storage"
3. Di sidebar, klik "Local Storage"
4. Klik URL "http://localhost:8000" (atau URL Anda)
5. Akan melihat key "students" dengan value JSON array

Contoh:
students = [
  {
    "id": 1234567890,
    "name": "Hana",
    "nim": "202412004",
    "major": "Teknik Informatika",
    ...
  }
]
```

### Clear Data
```
1. DevTools → Application → Local Storage
2. Klik kanan key "students" → Delete
3. Atau klik tombol "Clear All"
4. Refresh browser - data kosong ✓
```

---

## 🐛 Troubleshooting

### ❌ Error: "Browser tidak support ES6 modules"
**Solusi:**
- Update browser ke versi terbaru
- Gunakan browser alternative (Chrome/Firefox)
- Check: chrome://version atau firefox://about

### ❌ Form tidak submit / Button tidak berfungsi
**Solusi:**
```
1. Buka DevTools (F12) → Console
2. Lihat error message
3. Check:
   ├─ Apakah semua field terisi?
   ├─ Apakah data valid?
   ├─ Apakah ada JavaScript error?

4. Refresh page (Ctrl+R) dan coba lagi
```

### ❌ Data hilang setelah refresh
**Solusi:**
```
1. Ini normal jika first time atau sudah di-clear
2. Check LocalStorage:
   ├─ DevTools → Application → Local Storage
   ├─ Pastikan ada key "students"
   ├─ Jika kosong, tambah mahasiswa baru

3. Jika error:
   ├─ Mungkin browser quota penuh
   ├─ Clear cache browser
   ├─ Try private/incognito mode
```

### ❌ Styling tidak load (warna berantikan, layout jelek)
**Solusi:**
```
1. Hard refresh:
   ├─ Windows: Ctrl+Shift+R
   ├─ Mac: Cmd+Shift+R

2. Check:
   ├─ DevTools → Network tab
   ├─ Cek apakah Tailwind CSS CDN berhasil load
   ├─ Jika 404, cek koneksi internet

3. Manual check Tailwind:
   open index.html
   search: "cdn.tailwindcss.com"
   pastikan URL accessible
```

### ❌ "Module not found" atau import error
**Solusi:**
```
1. Pastikan structure folder benar:
   Project_Four/
   ├── index.html
   └── js/
       ├── app.js
       ├── models/Student.js
       ├── services/StudentService.js
       ├── views/DashboardView.js
       └── presenters/DashboardPresenter.js

2. Pastikan path import benar:
   ✅ import { Student } from '../models/Student.js'
   ❌ import { Student } from './Student.js'

3. Jalankan dengan local server (tidak bisa buka file:// langsung)
```

### ❌ "Localhost refused to connect"
**Solusi:**
```
1. Pastikan server running:
   python3 -m http.server 8000

2. Check port tidak dipakai program lain:
   # Windows
   netstat -ano | findstr :8000

   # Mac/Linux
   lsof -i :8000

3. Gunakan port lain:
   python3 -m http.server 9000
   Buka: http://localhost:9000
```

---

## 📝 Development Workflow

### Setup untuk Development
```bash
# 1. Clone/Extract project
cd /path/to/Project_Four

# 2. Jalankan local server
python3 -m http.server 8000

# 3. Buka text editor
code .  # Jika VS Code

# 4. Open browser
# http://localhost:8000

# 5. Development:
# ├─ Edit file di editor
# ├─ Save (Ctrl+S)
# ├─ Refresh browser (F5 atau Cmd+R)
# └─ Lihat perubahan langsung
```

### Tips Development
- **DevTools Console**: Check error messages real-time
- **DevTools Network**: Debug file loading issues
- **DevTools Application**: Monitor localStorage changes
- **DevTools Elements**: Inspect DOM & CSS

---

## 📚 Dokumentasi Tambahan

Untuk detail teknis, lihat file:

1. **README.md** - Fitur, cara pakai, best practices
2. **ARCHITECTURE.md** - Struktur MVP, design patterns, OOP
3. **js/models/Student.js** - Data model & validasi
4. **js/services/StudentService.js** - Business logic
5. **js/views/DashboardView.js** - UI management
6. **js/presenters/DashboardPresenter.js** - Koordinasi

---

## ✅ Checklist Sebelum Deploy

Sebelum push ke production:

- [ ] Semua test passing: `node js/tests/Student.test.js`
- [ ] Tidak ada console error: DevTools → Console (kosong)
- [ ] Data persist setelah refresh ✓
- [ ] Semua fitur berfungsi normal ✓
- [ ] Responsive di berbagai ukuran layar ✓
- [ ] Styling load dengan benar (Tailwind) ✓
- [ ] Form validation berfungsi ✓

---

## 🎯 Next Steps

### Setelah Setup Berhasil
1. ✅ Explore aplikasi
2. ✅ Lihat data di LocalStorage
3. ✅ Baca source code di `js/`
4. ✅ Jalankan test: `node js/tests/Student.test.js`
5. ✅ Modify & customize sesuai kebutuhan

### Untuk Development Lebih Lanjut
- Tambah fitur edit mahasiswa
- Integrasikan dengan backend API
- Add proper routing/navigation
- Setup build tool (Webpack, Vite)
- Add CI/CD pipeline

---

## 💡 Tips & Tricks

### Shortcut Useful
```
Browser DevTools: F12 atau Cmd+Option+I
Full Reload: Ctrl+Shift+R atau Cmd+Shift+R
Clear LocalStorage: Application tab → Clear All
View Page Source: Ctrl+U atau Cmd+Option+U
```

### Debug Tips
```javascript
// Di browser console, cek data:
localforage.getItem('students').then(data => console.log(data))

// Atau:
JSON.parse(localStorage.getItem('students'))

// Reset semua data:
localStorage.clear()
location.reload()
```

---

## 📞 Need Help?

1. **Check Console** (F12)
   - Lihat error message detail
   - Copy error untuk search di Google

2. **Read Documentation**
   - README.md → Fitur & cara pakai
   - ARCHITECTURE.md → Design & teknis

3. **Debug dengan DevTools**
   - Console → Check error
   - Network → Check file loading
   - Application → Check localStorage

4. **Check Test File**
   - js/tests/Student.test.js
   - Lihat test case untuk valid/invalid input

---

## 📅 Version Info

- **Project Version**: 1.0.0
- **Last Updated**: 2026-04-28
- **Status**: ✅ Production Ready
- **Tech Stack**: HTML5 + CSS3 + ES6 JavaScript
- **Framework**: Tailwind CSS
- **Pattern**: MVP (Model-View-Presenter)
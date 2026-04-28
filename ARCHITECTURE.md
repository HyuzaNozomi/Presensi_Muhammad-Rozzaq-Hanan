# 📐 Arsitektur Student Hub - MVP Pattern dengan OOP & SoC

## 🎯 Overview
Aplikasi ini mengimplementasikan **Model-View-Presenter (MVP)** pattern dengan penekanan kuat pada:
- **OOP (Object-Oriented Programming)**: Setiap komponen adalah kelas dengan tanggung jawab jelas
- **SoC (Separation of Concerns)**: Pemisahan tanggung jawab yang ketat antar layer

## 📦 Struktur Project

```
Project_Four/
├── index.html                    # Template HTML dengan Tailwind CSS
├── js/
│   ├── app.js                   # Entry point - dependency injection
│   ├── models/
│   │   └── Student.js           # Data model dengan validasi
│   ├── services/
│   │   └── StudentService.js    # Business logic & persistensi
│   ├── views/
│   │   └── DashboardView.js     # UI rendering & DOM management
│   └── presenters/
│       └── DashboardPresenter.js # Koordinasi view ↔ service
└── ARCHITECTURE.md              # File ini
```

## 🏗️ Arsitektur MVP

### 1️⃣ **Model Layer** (`js/models/Student.js`)
**Tanggung Jawab:**
- Representasi data mahasiswa
- Validasi data (business rules)
- Conversion ke JSON

**Konsep OOP:**
```javascript
class Student {
  - Properties: id, name, nim, major
  - Methods: validate(), toJSON()
}
```

**Keuntungan:**
- Data integrity guaranteed
- Reusable validation logic
- Immutable business rules

---

### 2️⃣ **Service Layer** (`js/services/StudentService.js`)
**Tanggung Jawab:**
- CRUD operations (Create, Read, Update, Delete)
- LocalStorage persistence
- Observer pattern untuk notifikasi perubahan
- Tidak peduli bagaimana data ditampilkan

**Konsep OOP & Design Patterns:**
```javascript
class StudentService {
  - Properties: students[], listeners[]
  - Methods: add(), delete(), getAll(), getById(), onChange()
  - Private Methods: _loadFromStorage(), _persist(), _notifyListeners()
}
```

**Implementasi SoC:**
- Hanya mengurus data & penyimpanan
- Tidak ada logic UI di sini
- Tidak bergantung pada HTML/DOM

**Observer Pattern:**
```javascript
service.onChange((students) => {
  // Dipanggil setiap kali data berubah
  view.render(students);
});
```

---

### 3️⃣ **View Layer** (`js/views/DashboardView.js`)
**Tanggung Jawab:**
- Rendering HTML elements
- Menangani user interactions (clicks, form submit)
- DOM manipulation
- HTML escaping untuk security

**Konsep OOP:**
```javascript
class DashboardView {
  - DOM References: form, inputs, list, detail
  - Public Methods: renderList(), renderDetail(), showMessage()
  - Event Binding: onFormSubmit(), form handlers
  - Private Helpers: _createListItem(), _escapeHtml()
}
```

**Implementasi SoC:**
- Tidak ada business logic di sini
- Tidak ada data manipulation
- Pure presentation layer

**Key Features:**
- Event delegation
- Safe HTML escaping
- Responsive message display
- Clean DOM methods

---

### 4️⃣ **Presenter Layer** (`js/presenters/DashboardPresenter.js`)
**Tanggung Jawab:**
- Koordinasi antara View & Service
- Business logic aplikasi
- State management
- Event handling & data flow

**Konsep OOP:**
```javascript
class DashboardPresenter {
  - Properties: view, service, selectedStudent
  - Event Handlers: _handleFormSubmit(), _handleSelectStudent()
  - Private Methods: _init(), _refresh()
}
```

**Data Flow:**
```
User Action (View)
    ↓
Presenter Logic
    ↓
Service Update (Model)
    ↓
Observer Callback
    ↓
View Refresh
    ↓
User Sees Update
```

**Error Handling:**
- Validasi di Model (Student)
- Error messages di View
- Try-catch di Presenter

---

## 🔄 Data Flow Example: Menambah Mahasiswa

```
1. User isi form & klik "Tambah Mahasiswa"
   └→ View memanggil onFormSubmit handler

2. Presenter._handleFormSubmit() dipanggil
   ├─ Ambil data: view.getFormData()
   ├─ Buat Student instance: new Student(id, name, nim, major)
   ├─ Validasi: student.validate()
   └─ Jika valid, lanjut ke step 3

3. Presenter.service.add(student)
   ├─ Service push ke array
   ├─ Service._persist() → LocalStorage
   └─ Service._notifyListeners() → trigger observer

4. Observer callback dipanggil
   └→ Presenter._refresh() dipanggil

5. Presenter._refresh()
   ├─ Ambil data: service.getAll()
   ├─ Update view: view.renderList(students, ...)
   └─ Show success message

6. User lihat mahasiswa baru di list ✅
```

## 🎨 Implementasi Tailwind CSS + Discord Theme

### Color Palette:
- **Primary (Blurple)**: `#7289da`
- **Success (Green)**: `#43b581`
- **Alert (Yellow)**: `#faa61a`
- **Danger (Red)**: `#f04747`
- **Info (Pink)**: `#eb459e`
- **Dark**: `#2c2f33`, `#1a1d20`

### UI Components:
```
┌─────────────────────────────────────────┐
│ Sidebar │ Channel List │ Main Content    │
│  Icons  │  Mahasiswa   │ Form + Detail   │
│         │   List       │                 │
└─────────────────────────────────────────┘
```

## 🚀 ES Modules & Dependency Injection

**app.js - Entry Point:**
```javascript
import { DashboardView } from './views/DashboardView.js';
import { StudentService } from './services/StudentService.js';
import { DashboardPresenter } from './presenters/DashboardPresenter.js';

// Create instances dengan dependency injection
const service = new StudentService('students');
const view = new DashboardView();
new DashboardPresenter(view, service);
```

**Keuntungan:**
- Loose coupling antar modules
- Easy to test (dapat di-mock)
- Clear dependencies
- Reusable components

## ✅ Best Practices yang Diterapkan

| Konsep | Implementasi | Manfaat |
|--------|-------------|---------|
| **SoC** | Setiap class punya 1 tanggung jawab | Mudah di-maintain, testable |
| **OOP** | Inheritance, encapsulation (private methods) | Reusable, organized |
| **DI** | Constructor injection | Flexible, decoupled |
| **Observer** | Service.onChange() pattern | Real-time sync |
| **Security** | HTML escaping | XSS prevention |
| **Error Handling** | Try-catch & validation | Robust |
| **Clean Code** | JSDoc comments, meaningful names | Self-documenting |

## 🧪 Testing (Future Enhancement)

Dengan struktur MVP, testing menjadi mudah:

```javascript
// Mock view untuk test presenter
const mockView = {
  getFormData: () => ({ name: 'Test', nim: '123', major: 'IT' }),
  showMessage: jest.fn(),
  renderList: jest.fn(),
};

// Test presenter logic tanpa UI
const presenter = new DashboardPresenter(mockView, service);
```

## 📚 Referensi Pattern

- **MVP Pattern**: Model-View-Presenter separation
- **Observer Pattern**: Service change notifications
- **Dependency Injection**: Loose coupling
- **SoC Principle**: Single Responsibility
- **DRY Principle**: Don't Repeat Yourself

---

**Created**: 2026-04-28  
**Version**: 1.0.0  
**Status**: ✅ Production Ready

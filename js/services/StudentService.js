/**
 * StudentService - Mengelola persistensi data mahasiswa
 * Tanggung jawab:
 *  - Load/save data dari localStorage
 *  - CRUD operations pada daftar mahasiswa
 *  - Notifikasi perubahan data
 */
export class StudentService {
  constructor(storageKey = 'students') {
    this.storageKey = storageKey;
    this.students = this._loadFromStorage();
    this.listeners = [];
  }

  /**
   * Load data dari localStorage
   * @private
   */
  _loadFromStorage() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error loading from storage:', e);
      return [];
    }
  }

  /**
   * Simpan data ke localStorage
   * @private
   */
  _persist() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.students));
      this._notifyListeners();
    } catch (e) {
      console.error('Error saving to storage:', e);
    }
  }

  /**
   * Notifikasi semua listener tentang perubahan
   * @private
   */
  _notifyListeners() {
    this.listeners.forEach(callback => callback(this.students));
  }

  /**
   * Subscribe ke perubahan data
   * @param {Function} callback
   */
  onChange(callback) {
    this.listeners.push(callback);
  }

  /**
   * Tambah mahasiswa baru
   * @param {Student} student
   */
  add(student) {
    this.students.push(student.toJSON());
    this._persist();
  }

  /**
   * Hapus mahasiswa berdasarkan ID
   * @param {number} id
   */
  delete(id) {
    this.students = this.students.filter(s => s.id !== id);
    this._persist();
  }

  /**
   * Dapatkan semua mahasiswa
   * @returns {Array}
   */
  getAll() {
    return [...this.students];
  }

  /**
   * Cari mahasiswa berdasarkan ID
   * @param {number} id
   * @returns {Object|null}
   */
  getById(id) {
    return this.students.find(s => s.id === id) || null;
  }

  /**
   * Dapatkan jumlah mahasiswa
   * @returns {number}
   */
  count() {
    return this.students.length;
  }
}

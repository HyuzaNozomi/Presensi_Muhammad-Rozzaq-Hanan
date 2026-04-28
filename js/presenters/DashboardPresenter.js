import { Student } from '../models/Student.js';

/**
 * DashboardPresenter - Mengkoordinasi antara View dan Service
 * Tanggung jawab:
 *  - Menangani form submission dan validasi
 *  - Mengelola state aplikasi
 *  - Update UI berdasarkan perubahan data
 *  - Business logic aplikasi
 */
export class DashboardPresenter {
  constructor(view, service) {
    this.view = view;
    this.service = service;
    this.selectedStudent = null;

    this._init();
  }

  /**
   * Initialize presenter
   * @private
   */
  _init() {
    // Subscribe ke perubahan service
    this.service.onChange(() => this._refresh());

    // Bind view events
    this.view.onFormSubmit(() => this._handleFormSubmit());

    // Initial render
    this._refresh();
  }

  /**
   * Handle form submission
   * @private
   */
  async _handleFormSubmit() {
    const data = this.view.getFormData();

    // Create student instance
    const student = new Student(
      Date.now(),
      data.name,
      data.nim,
      data.major,
      data.gender,
      data.dateOfBirth,
      data.religion,
      data.address,
      data.password
    );

    // Validate
    const validation = student.validate();
    if (!validation.isValid) {
      this.view.showMessage(
        `❌ Error: ${validation.errors.join(', ')}`,
        'error'
      );
      return;
    }

    // Hash password sebelum disimpan
    try {
      await student.hashPassword();
    } catch (error) {
      this.view.showMessage(
        `❌ Error hashing password: ${error.message}`,
        'error'
      );
      return;
    }

    // Add to service
    try {
      this.service.add(student);
      this.view.resetForm();
      this.view.showMessage(
        `✅ Mahasiswa ${student.name} berhasil ditambahkan!`,
        'success'
      );
    } catch (error) {
      this.view.showMessage(
        `❌ Terjadi error: ${error.message}`,
        'error'
      );
    }
  }

  /**
   * Handle student selection
   * @private
   */
  _handleSelectStudent(student) {
    this.selectedStudent = student;
    this.view.renderDetail(student);
  }

  /**
   * Handle student deletion
   * @private
   */
  _handleDeleteStudent(id) {
    const student = this.service.getById(id);
    if (!student) return;

    try {
      this.service.delete(id);
      if (this.selectedStudent?.id === id) {
        this.selectedStudent = null;
        this.view.renderDetail(null);
      }
      this.view.showMessage(
        `🗑️ ${student.name} berhasil dihapus`,
        'success'
      );
    } catch (error) {
      this.view.showMessage(
        `❌ Gagal menghapus: ${error.message}`,
        'error'
      );
    }
  }

  /**
   * Refresh UI dengan data terbaru
   * @private
   */
  _refresh() {
    const students = this.service.getAll();
    this.view.renderList(
      students,
      this._handleSelectStudent.bind(this),
      this._handleDeleteStudent.bind(this)
    );

    // Refresh detail jika student masih ada
    if (this.selectedStudent) {
      const updated = this.service.getById(this.selectedStudent.id);
      if (updated) {
        this.view.renderDetail(updated);
      } else {
        this.selectedStudent = null;
        this.view.renderDetail(null);
      }
    }
  }
}

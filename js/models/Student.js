import { CryptoUtil } from '../utils/CryptoUtil.js';

/**
 * Student Model - Representasi data mahasiswa
 * Tanggung jawab: menyimpan dan memvalidasi data mahasiswa
 */
export class Student {
  constructor(
    id,
    name,
    nim,
    major = '',
    gender = '',
    dateOfBirth = '',
    religion = '',
    address = '',
    password = '',
    passwordHash = null,
    passwordSalt = null
  ) {
    this.id = id;
    this.name = name;
    this.nim = nim;
    this.major = major;
    this.gender = gender;
    this.dateOfBirth = dateOfBirth;
    this.religion = religion;
    this.address = address;
    this.password = password; // Plain text (hanya untuk validasi, tidak disimpan)
    this.passwordHash = passwordHash; // Stored hash
    this.passwordSalt = passwordSalt; // Stored salt
  }

  /**
   * Validasi data mahasiswa
   * @returns {Object} { isValid: boolean, errors: string[] }
   */
  validate() {
    const errors = [];

    // Validasi Nama
    if (!this.name || this.name.trim().length < 3) {
      errors.push('Nama minimal 3 karakter');
    }
    if (this.name && !/^[a-zA-Z\s]+$/.test(this.name)) {
      errors.push('Nama hanya boleh mengandung huruf dan spasi');
    }

    // Validasi NIM
    if (!this.nim || this.nim.trim().length < 8) {
      errors.push('NIM minimal 8 karakter');
    }
    if (this.nim && !/^[0-9]+$/.test(this.nim)) {
      errors.push('NIM hanya boleh berisi angka');
    }

    // Validasi Program Studi
    if (!this.major || this.major.trim().length < 3) {
      errors.push('Program studi minimal 3 karakter');
    }

    // Validasi Jenis Kelamin
    if (!this.gender) {
      errors.push('Jenis kelamin harus dipilih');
    }
    if (this.gender && !['Laki-laki', 'Perempuan'].includes(this.gender)) {
      errors.push('Jenis kelamin tidak valid');
    }

    // Validasi Tanggal Lahir
    if (!this.dateOfBirth) {
      errors.push('Tanggal lahir harus diisi');
    } else if (!this._isValidDate(this.dateOfBirth)) {
      errors.push('Tanggal lahir tidak valid');
    } else if (!this._isAgeValid()) {
      errors.push('Usia minimal 17 tahun untuk mahasiswa');
    }

    // Validasi Agama
    if (!this.religion) {
      errors.push('Agama harus dipilih');
    }
    const validReligions = [
      'Islam',
      'Kristen Protestan',
      'Kristen Katolik',
      'Hindu',
      'Buddha',
      'Konghucu'
    ];
    if (this.religion && !validReligions.includes(this.religion)) {
      errors.push('Agama tidak valid');
    }

    // Validasi Alamat
    if (!this.address || this.address.trim().length < 10) {
      errors.push('Alamat minimal 10 karakter');
    }

    // Validasi Password
    if (!this.password || this.password.length < 8) {
      errors.push('Password minimal 8 karakter');
    }
    if (this.password && !/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])/.test(this.password)) {
      errors.push('Password harus mengandung huruf besar, huruf kecil, dan angka');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Validasi format tanggal
   * @private
   */
  _isValidDate(dateString) {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
  }

  /**
   * Validasi usia minimal 17 tahun
   * @private
   */
  _isAgeValid() {
    const today = new Date();
    const birthDate = new Date(this.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age >= 17;
  }

  /**
   * Calculate age dari tanggal lahir
   */
  getAge() {
    const today = new Date();
    const birthDate = new Date(this.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }

  /**
   * Hash password sebelum disimpan
   * Menggunakan SHA-256 + salt
   * @returns {Promise<void>}
   */
  async hashPassword() {
    if (!this.password) {
      throw new Error('Password harus diisi sebelum di-hash');
    }

    try {
      const { hash, salt } = await CryptoUtil.hashPassword(this.password);
      this.passwordHash = hash;
      this.passwordSalt = salt;
      this.password = null; // Jangan simpan plain text
    } catch (error) {
      console.error('Error hashing password:', error);
      throw error;
    }
  }

  /**
   * Verify password terhadap stored hash
   * @param {string} plainPassword - Plain text password untuk diverifikasi
   * @returns {Promise<boolean>} True jika password match
   */
  async verifyPassword(plainPassword) {
    if (!this.passwordHash || !this.passwordSalt) {
      return false;
    }

    try {
      return await CryptoUtil.verifyPassword(
        plainPassword,
        this.passwordHash,
        this.passwordSalt
      );
    } catch (error) {
      console.error('Error verifying password:', error);
      return false;
    }
  }

  /**
   * Get password strength
   * @returns {Object} { score, strength, feedback, isValid }
   */
  getPasswordStrength() {
    return CryptoUtil.checkPasswordStrength(this.password || '');
  }

  /**
   * Return object JSON-friendly (AMAN - tidak menyimpan plain password)
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      nim: this.nim,
      major: this.major,
      gender: this.gender,
      dateOfBirth: this.dateOfBirth,
      religion: this.religion,
      address: this.address,
      passwordHash: this.passwordHash,
      passwordSalt: this.passwordSalt
      // NOTE: password (plain text) TIDAK disimpan!
    };
  }
}

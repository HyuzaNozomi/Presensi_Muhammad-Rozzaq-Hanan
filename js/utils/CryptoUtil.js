/**
 * CryptoUtil - Utility untuk hashing password dan enkripsi data
 * Tanggung jawab:
 *  - Hash password menggunakan SHA-256
 *  - Generate salt untuk keamanan tambahan
 *  - Verify password dengan hash
 */
export class CryptoUtil {
  /**
   * Generate salt (random string)
   * @returns {string} Random salt
   */
  static generateSalt(length = 16) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let salt = '';
    for (let i = 0; i < length; i++) {
      salt += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return salt;
  }

  /**
   * Hash password dengan SHA-256 + salt
   * @param {string} password - Plain text password
   * @param {string} salt - Optional salt (akan di-generate jika tidak ada)
   * @returns {Promise<Object>} { hash, salt }
   */
  static async hashPassword(password, salt = null) {
    if (!salt) {
      salt = this.generateSalt();
    }

    const combined = password + salt;
    const encoder = new TextEncoder();
    const data = encoder.encode(combined);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    return { hash, salt };
  }

  /**
   * Verify password dengan hash
   * @param {string} password - Plain text password
   * @param {string} storedHash - Stored hash
   * @param {string} salt - Stored salt
   * @returns {Promise<boolean>} True jika password match
   */
  static async verifyPassword(password, storedHash, salt) {
    const { hash } = await this.hashPassword(password, salt);
    return hash === storedHash;
  }

  /**
   * Hash password synchronously (for simple use cases)
   * Note: This is a synchronous version using a simpler algorithm
   * For production, use the async version with Web Crypto API
   *
   * @param {string} password
   * @param {string} salt
   * @returns {string} Hash
   */
  static hashPasswordSync(password, salt = null) {
    if (!salt) {
      salt = this.generateSalt();
    }

    const combined = password + salt;
    let hash = 0;
    let char;

    // Simple hash function (untuk demo, bukan production-grade)
    if (combined.length === 0) return hash.toString();

    for (let i = 0; i < combined.length; i++) {
      char = combined.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // Convert to 32-bit integer
    }

    // Convert to hex string
    return 'sha' + Math.abs(hash).toString(16) + salt.substring(0, 8);
  }

  /**
   * Format password untuk display (mask)
   * @param {string} password
   * @returns {string} Masked password
   */
  static maskPassword(password) {
    if (!password) return '';
    const visible = Math.min(2, password.length);
    const masked = '•'.repeat(Math.max(password.length - visible, 6));
    return password.substring(0, visible) + masked;
  }

  /**
   * Check password strength
   * @param {string} password
   * @returns {Object} { score: 0-5, feedback: string }
   */
  static checkPasswordStrength(password) {
    let score = 0;
    const feedback = [];

    if (password.length >= 8) score++; else feedback.push('Minimal 8 karakter');
    if (password.length >= 12) score++; else feedback.push('Minimal 12 karakter untuk kuat');
    if (/[a-z]/.test(password)) score++; else feedback.push('Tambahkan huruf kecil');
    if (/[A-Z]/.test(password)) score++; else feedback.push('Tambahkan huruf besar');
    if (/[0-9]/.test(password)) score++; else feedback.push('Tambahkan angka');
    if (/[!@#$%^&*]/.test(password)) feedback.push('Tambahkan simbol untuk lebih kuat');

    const strength = ['Sangat Lemah', 'Lemah', 'Sedang', 'Kuat', 'Sangat Kuat'];
    const minScore = Math.min(score, 4);

    return {
      score: minScore,
      strength: strength[minScore],
      feedback,
      isValid: score >= 3
    };
  }
}

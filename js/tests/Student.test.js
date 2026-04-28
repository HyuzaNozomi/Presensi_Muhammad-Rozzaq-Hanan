import { Student } from '../models/Student.js';
class TestRunner {
  constructor() {
    this.tests = [];
    this.results = {
      passed: 0,
      failed: 0,
      total: 0
    };
  }

  describe(description, testFn) {
    console.log(`\
📋 ${description}`);
    console.log('='.repeat(50));
    testFn();
  }

  it(description, testFn) {
    this.results.total++;
    try {
      testFn();
      this.results.passed++;
      console.log(`✅ ${description}`);
    } catch (error) {
      this.results.failed++;
      console.error(`❌ ${description}`);
      console.error(`   Error: ${error.message}`);
    }
  }

  assertEquals(actual, expected, message = '') {
    if (actual !== expected) {
      throw new Error(
        `Expected ${expected} but got ${actual}. ${message}`
      );
    }
  }

  assertFalse(condition, message = '') {
    if (condition !== false) {
      throw new Error(
        `Expected false but got ${condition}. ${message}`
      );
    }
  }

  assertTrue(condition, message = '') {
    if (condition !== true) {
      throw new Error(
        `Expected true but got ${condition}. ${message}`
      );
    }
  }

  assertIncludes(array, value, message = '') {
    if (!array.includes(value)) {
      throw new Error(
        `Expected array to include ${value}. ${message}`
      );
    }
  }

  assertNotIncludes(array, value, message = '') {
    if (array.includes(value)) {
      throw new Error(
        `Expected array to not include ${value}. ${message}`
      );
    }
  }

  reportResults() {
    console.log('\
' + '='.repeat(50));
    console.log('📊 Test Results');
    console.log('='.repeat(50));
    console.log(`✅ Passed: ${this.results.passed}`);
    console.log(`❌ Failed: ${this.results.failed}`);
    console.log(`📝 Total: ${this.results.total}`);
    console.log(
      `\
${this.results.failed === 0 ? '🎉 All tests passed!' : '⚠️  Some tests failed'}`
    );
    console.log('='.repeat(50) + '\
');
  }
}

// Initialize test runner
const test = new TestRunner();

// ========== TEST CASES ==========

test.describe('Student Model - Nama Validation', () => {
  test.it('valid nama (3+ karakter)', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Nama hanya boleh mengandung huruf dan spasi', 'Nama dengan spasi harus valid');
  });

  test.it('invalid nama - terlalu pendek', () => {
    const student = new Student(
      1,
      'Jo',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Nama minimal 3 karakter');
  });

  test.it('invalid nama - mengandung angka', () => {
    const student = new Student(
      1,
      'John123',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Nama hanya boleh mengandung huruf dan spasi');
  });

  test.it('invalid nama - kosong', () => {
    const student = new Student(
      1,
      '',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Nama minimal 3 karakter');
  });
});

test.describe('Student Model - NIM Validation', () => {
  test.it('valid NIM (8+ angka)', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertNotIncludes(result.errors, 'NIM minimal 8 karakter');
    test.assertNotIncludes(result.errors, 'NIM hanya boleh berisi angka');
  });

  test.it('invalid NIM - terlalu pendek', () => {
    const student = new Student(
      1,
      'hana',
      '1234567',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'NIM minimal 8 karakter');
  });

  test.it('invalid NIM - mengandung huruf', () => {
    const student = new Student(
      1,
      'hana',
      '123456A8',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'NIM hanya boleh berisi angka');
  });
});

test.describe('Student Model - Password Validation', () => {
  test.it('valid password (8+ karakter, uppercase, lowercase, digit)', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertNotIncludes(result.errors, 'Password minimal 8 karakter');
    test.assertNotIncludes(result.errors, 'Password harus mengandung huruf besar, huruf kecil, dan angka');
  });

  test.it('invalid password - terlalu pendek', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'Pass1'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Password minimal 8 karakter');
  });

  test.it('invalid password - hanya huruf kecil', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Password harus mengandung huruf besar, huruf kecil, dan angka');
  });

  test.it('invalid password - tanpa angka', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'PasswordABC'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Password harus mengandung huruf besar, huruf kecil, dan angka');
  });
});

test.describe('Student Model - Gender Validation', () => {
  test.it('valid gender - Laki-laki', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertNotIncludes(result.errors, 'Jenis kelamin harus dipilih');
  });

  test.it('valid gender - Perempuan', () => {
    const student = new Student(
      1,
      'Jane Doe',
      '202412004',
      'Informatika',
      'Perempuan',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertNotIncludes(result.errors, 'Jenis kelamin harus dipilih');
  });

  test.it('invalid gender - kosong', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      '',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Jenis kelamin harus dipilih');
  });

  test.it('invalid gender - nilai tidak valid', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Other',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Jenis kelamin tidak valid');
  });
});

test.describe('Student Model - Religion Validation', () => {
  test.it('valid religion - Islam', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertNotIncludes(result.errors, 'Agama harus dipilih');
  });

  test.it('valid religion - Kristen Protestan', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Kristen Protestan',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertNotIncludes(result.errors, 'Agama harus dipilih');
  });

  test.it('invalid religion - kosong', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      '',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Agama harus dipilih');
  });
});

test.describe('Student Model - Date of Birth Validation', () => {
  test.it('valid date - umur 17 tahun', () => {
    const today = new Date();
    const birthYear = today.getFullYear() - 17;
    const dateString = `${birthYear}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      dateString,
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertNotIncludes(result.errors, 'Usia minimal 17 tahun untuk mahasiswa');
  });

  test.it('invalid date - umur kurang dari 17 tahun', () => {
    const today = new Date();
    const birthYear = today.getFullYear() - 16;
    const dateString = `${birthYear}-01-15`;

    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      dateString,
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Usia minimal 17 tahun untuk mahasiswa');
  });

  test.it('invalid date - format tidak valid', () => {
    const student = new Student(
      1,
      'hana',
      '202412004',
      'Informatika',
      'Laki-laki',
      '2006-13-45',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Tanggal lahir tidak valid');
  });

  test.it('invalid date - kosong', () => {
    const student = new Student(
      1,
      'hana',
      '12345678',
      'Informatika',
      'Laki-laki',
      '',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Tanggal lahir harus diisi');
  });
});

test.describe('Student Model - Address Validation', () => {
  test.it('valid address (10+ karakter)', () => {
    const student = new Student(
      1,
      'hana',
      '12345678',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertNotIncludes(result.errors, 'Alamat minimal 10 karakter');
  });

  test.it('invalid address - terlalu pendek', () => {
    const student = new Student(
      1,
      'hana',
      '12345678',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. 123',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Alamat minimal 10 karakter');
  });

  test.it('invalid address - kosong', () => {
    const student = new Student(
      1,
      'hana',
      '12345678',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      '',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertIncludes(result.errors, 'Alamat minimal 10 karakter');
  });
});

test.describe('Student Model - Complete Valid Data', () => {
  test.it('should validate with all valid data', () => {
    const student = new Student(
      1,
      'hana',
      '12345678',
      'Teknik Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. Merdeka No. 123, Kelurahan Matraman, Kecamatan Kramat Jati, Jakarta',
      'MyQueenMei7'
    );
    const result = student.validate();
    test.assertEquals(result.isValid, true, 'Data lengkap harus valid');
    test.assertEquals(result.errors.length, 0, 'Tidak boleh ada error');
  });
});

test.describe('Student Model - Age Calculation', () => {
  test.it('should calculate age correctly', () => {
    const today = new Date();
    const birthYear = today.getFullYear() - 20;
    const dateString = `${birthYear}-01-15`;

    const student = new Student(
      1,
      'hana',
      '12345678',
      'Informatika',
      'Laki-laki',
      dateString,
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );

    const age = student.getAge();
    test.assertEquals(age >= 19 && age <= 21, true, 'Age calculation should be approximately 20');
  });
});

test.describe('Student Model - JSON Serialization', () => {
  test.it('should not include plain password in toJSON', () => {
    const student = new Student(
      1,
      'hana',
      '12345678',
      'Informatika',
      'Laki-laki',
      '2005-06-02',
      'Islam',
      'Jl. GajahMada No.02, Bontang',
      'MyQueenMei7'
    );
    const json = student.toJSON();
    test.assertEquals('password' in json, false, 'Plain password should not be in JSON');
    test.assertEquals('passwordHash' in json, true, 'Password hash should be in JSON');
    test.assertEquals('passwordSalt' in json, true, 'Password salt should be in JSON');
  });
});

// Run tests dan tampilkan hasil
test.reportResults();

export { test, TestRunner };
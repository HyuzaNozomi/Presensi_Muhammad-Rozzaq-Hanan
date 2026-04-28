/**
 * DashboardView - Mengelola rendering UI dan user interactions
 * Tanggung jawab:
 *  - Render list mahasiswa
 *  - Render detail mahasiswa
 *  - Render form dan validasi visual
 *  - Menangani user interactions (clicks, form submit)
 */
export class DashboardView {
  constructor() {
    // Form elements
    this.form = document.getElementById('studentForm');
    this.nameInput = document.getElementById('nameInput');
    this.nimInput = document.getElementById('nimInput');
    this.majorInput = document.getElementById('majorInput');
    this.genderInput = document.getElementById('genderInput');
    this.dobInput = document.getElementById('dobInput');
    this.religionInput = document.getElementById('religionInput');
    this.addressInput = document.getElementById('addressInput');
    this.passwordInput = document.getElementById('passwordInput');
    this.passwordToggle = document.getElementById('passwordToggle');
    this.resetBtn = document.getElementById('resetBtn');
    this.formMessage = document.getElementById('formMessage');

    // List elements
    this.studentList = document.getElementById('studentList');
    this.studentCount = document.getElementById('studentCount');

    // Marquee elements
    this.studentMarquee = document.getElementById('studentMarquee');

    // Detail elements
    this.studentDetail = document.getElementById('studentDetail');

    this._bindInternalEvents();
  }

  /**
   * Bind internal form events
   * @private
   */
  _bindInternalEvents() {
    this.resetBtn.addEventListener('click', () => this._clearForm());
    this.passwordToggle.addEventListener('click', () => this._togglePasswordVisibility());
  }

  /**
   * Toggle password visibility
   * @private
   */
  _togglePasswordVisibility() {
    const isPassword = this.passwordInput.type === 'password';
    this.passwordInput.type = isPassword ? 'text' : 'password';
    this.passwordToggle.textContent = isPassword ? '👁️‍🗨️ Sembunyikan' : '👁️ Tampilkan';
    this.passwordToggle.style.color = isPassword ? '#eb459e' : '#7289da';
  }

  /**
   * Clear form inputs
   * @private
   */
  _clearForm() {
    this.form.reset();
    this.nameInput.focus();
    this._hideMessage();
  }

  /**
   * Get form data
   * @returns {Object} { name, nim, major }
   */
  getFormData() {
    return {
      name: this.nameInput.value.trim(),
      nim: this.nimInput.value.trim(),
      major: this.majorInput.value.trim(),
      gender: this.genderInput.value,
      dateOfBirth: this.dobInput.value,
      religion: this.religionInput.value,
      address: this.addressInput.value.trim(),
      password: this.passwordInput.value
    };
  }

  /**
   * Reset form ke state awal
   */
  resetForm() {
    this._clearForm();
  }

  /**
   * Render daftar mahasiswa
   * @param {Array} students - Array mahasiswa
   * @param {Function} onSelect - Callback ketika mahasiswa dipilih
   * @param {Function} onDelete - Callback ketika mahasiswa dihapus
   */
  renderList(students, onSelect, onDelete) {
    this.studentList.innerHTML = '';
    this.studentCount.textContent = `${students.length} mahasiswa`;

    if (students.length === 0) {
      const emptyMsg = document.createElement('li');
      emptyMsg.className = 'px-3 py-6 text-center text-[#72767d] text-sm';
      emptyMsg.textContent = 'Belum ada mahasiswa. Tambahkan yang baru!';
      this.studentList.appendChild(emptyMsg);
      return;
    }

    students.forEach(student => {
      const item = this._createListItem(student, onSelect, onDelete);
      this.studentList.appendChild(item);
    });
  }

  /**
   * Update marquee animation dengan nama mahasiswa
   * @private
   */
  _updateMarquee(students) {
    this.studentMarquee.innerHTML = '';

    if (students.length === 0) {
      const emptyItem = document.createElement('div');
      emptyItem.className = 'marquee-item';
      emptyItem.textContent = 'Belum ada mahasiswa';
      this.studentMarquee.appendChild(emptyItem);
      return;
    }

    // Create marquee items (duplicate for smooth animation)
    const marqueeItems = [...students, ...students, ...students]; // Triple for smooth loop

    marqueeItems.forEach(student => {
      const item = document.createElement('div');
      item.className = 'marquee-item';
      item.textContent = this._escapeHtml(student.name);
      item.title = `${student.name} - ${student.nim}`;
      item.addEventListener('click', () => {
        // Trigger student selection (we'll need to pass the callback)
        // For now, just visual feedback
        item.style.transform = 'scale(1.1)';
        setTimeout(() => item.style.transform = 'scale(1)', 300);
      });
      this.studentMarquee.appendChild(item);
    });
  }

  /**
   * Create list item element
   * @private
   */
  _createListItem(student, onSelect, onDelete) {
    const li = document.createElement('li');
    li.className = `
      px-3 py-2 mx-1 rounded-lg flex items-center justify-between gap-2
      bg-gradient-to-r from-[#0f1425]/80 to-[#1a1f35]/60 hover:from-[#1a1f3a] hover:to-[#0f1425]
      cursor-pointer smooth-transition
      border border-[#7289da]/40 hover:border-[#eb459e]/60
      shadow-lg hover:shadow-[#7289da]/20
    `;

    const content = document.createElement('div');
    content.className = 'flex-1 min-w-0';
    content.innerHTML = `
      <p class="font-semibold text-white truncate hover:text-[#7289da]"># ${this._escapeHtml(student.name)}</p>
      <p class="text-xs text-[#7289da]/70 truncate">${this._escapeHtml(student.nim)} • ${this._escapeHtml(student.major || '-')}</p>
    `;
    content.addEventListener('click', () => onSelect(student));

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = `
      w-6 h-6 rounded flex items-center justify-center flex-shrink-0
      bg-gradient-to-r from-[#f04747] to-[#eb459e] hover:from-[#ff6b6b] hover:to-[#ff5580]
      text-white text-sm font-bold
      smooth-transition hover:shadow-lg hover:shadow-[#f04747]/50
      border border-[#f04747]/40
    `;
    deleteBtn.textContent = '✕';
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (confirm(`Hapus ${student.name}?`)) {
        onDelete(student.id);
      }
    });

    li.appendChild(content);
    li.appendChild(deleteBtn);
    return li;
  }

  /**
   * Render detail mahasiswa
   * @param {Object|null} student
   */
  renderDetail(student) {
    if (!student) {
      this.studentDetail.innerHTML = '<p class="text-[#7289da]/70 text-center py-8">Pilih mahasiswa untuk melihat detail.</p>';
      return;
    }

    this.studentDetail.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-gradient-to-br from-[#0f1425]/80 to-[#1a1f35]/60 rounded-lg p-4 border border-[#7289da]/40 md:col-span-2">
          <p class="text-xs font-bold text-[#7289da] uppercase tracking-widest">Nama Lengkap</p>
          <p class="text-lg font-bold text-white mt-1">${this._escapeHtml(student.name)}</p>
        </div>
        <div class="bg-gradient-to-br from-[#0f1425]/80 to-[#1a1f35]/60 rounded-lg p-4 border border-[#7289da]/40">
          <p class="text-xs font-bold text-[#7289da] uppercase tracking-widest">NIM</p>
          <p class="text-lg font-bold text-[#7289da] mt-1">${this._escapeHtml(student.nim)}</p>
        </div>
        <div class="bg-gradient-to-br from-[#0f1425]/80 to-[#1a1f35]/60 rounded-lg p-4 border border-[#43b581]/40">
          <p class="text-xs font-bold text-[#43b581] uppercase tracking-widest">Program Studi</p>
          <p class="text-lg font-bold text-[#43b581] mt-1">${this._escapeHtml(student.major)}</p>
        </div>
        <div class="bg-gradient-to-br from-[#0f1425]/80 to-[#1a1f35]/60 rounded-lg p-4 border border-[#faa61a]/40">
          <p class="text-xs font-bold text-[#faa61a] uppercase tracking-widest">Jenis Kelamin</p>
          <p class="text-lg font-bold text-[#faa61a] mt-1">${this._escapeHtml(student.gender)}</p>
        </div>
        <div class="bg-gradient-to-br from-[#0f1425]/80 to-[#1a1f35]/60 rounded-lg p-4 border border-[#eb459e]/40">
          <p class="text-xs font-bold text-[#eb459e] uppercase tracking-widest">Agama</p>
          <p class="text-lg font-bold text-[#eb459e] mt-1">${this._escapeHtml(student.religion)}</p>
        </div>
        <div class="bg-gradient-to-br from-[#0f1425]/80 to-[#1a1f35]/60 rounded-lg p-4 border border-[#9c27b0]/40">
          <p class="text-xs font-bold text-[#9c27b0] uppercase tracking-widest">Tanggal Lahir</p>
          <p class="text-lg font-bold text-[#9c27b0] mt-1">${this._escapeHtml(student.dateOfBirth)}</p>
        </div>
        <div class="bg-gradient-to-br from-[#0f1425]/80 to-[#1a1f35]/60 rounded-lg p-4 border border-[#f04747]/40">
          <p class="text-xs font-bold text-[#f04747] uppercase tracking-widest">Password</p>
          <p class="text-lg font-bold text-[#f04747] mt-1">${'•'.repeat(Math.max((student.password || '').length, 8))}</p>
        </div>
        <div class="bg-gradient-to-br from-[#0f1425]/80 to-[#1a1f35]/60 rounded-lg p-4 border border-[#43b581]/40 md:col-span-2">
          <p class="text-xs font-bold text-[#43b581] uppercase tracking-widest">Alamat</p>
          <p class="text-base font-medium text-white mt-1 leading-relaxed">${this._escapeHtml(student.address)}</p>
        </div>
      </div>
    `;
  }

  /**
   * Show form message
   * @param {string} message
   * @param {string} tone - 'info', 'success', 'error'
   */
  showMessage(message, tone = 'info') {
    this.formMessage.textContent = message;
    this.formMessage.dataset.tone = tone;
    this.formMessage.style.display = 'block';

    // Auto hide success messages
    if (tone === 'success') {
      setTimeout(() => this._hideMessage(), 3000);
    }
  }

  /**
   * Hide form message
   * @private
   */
  _hideMessage() {
    this.formMessage.style.display = 'none';
  }

  /**
   * Escape HTML entities
   * @private
   */
  _escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Bind form submission
   * @param {Function} handler - Callback untuk form submit
   */
  onFormSubmit(handler) {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      handler();
    });
  }
}

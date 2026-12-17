export function FormPendaftaran({ onSubmitSuccess }) {
  const form = document.createElement("form");
  form.className = "form-card";
  form.noValidate = true;

  form.innerHTML = `
    <div class="form-group">
      <label for="input-nama">Nama Lengkap Siswa / Pengirim *</label>
      <input type="text" id="input-nama" name="nama" placeholder="Contoh: I Made Arya Pratama" required />
      <small class="error-text" id="error-nama" aria-live="polite"></small>
    </div>

    <div class="form-group">
      <label for="input-email">Alamat Email *</label>
      <input type="email" id="input-email" name="email" placeholder="nama@email.com" required />
      <small class="error-text" id="error-email" aria-live="polite"></small>
    </div>

    <div class="form-group">
      <label for="input-telepon">Nomor WhatsApp / Telepon *</label>
      <input type="tel" id="input-telepon" name="telepon" placeholder="Contoh: 081234567890" required />
      <small class="error-text" id="error-telepon" aria-live="polite"></small>
    </div>

    <div class="form-group">
      <label for="input-kategori">Keperluan *</label>
      <select id="input-kategori" name="kategori" required>
        <option value="">-- Pilih Keperluan --</option>
        <option value="Pendaftaran Siswa Baru (PPDB)">Pendaftaran Siswa Baru (PPDB)</option>
        <option value="Kunjungan & Tur Sekolah">Kunjungan & Tur Sekolah</option>
        <option value="Pertanyaan Informasi Akademik">Pertanyaan Informasi Akademik</option>
      </select>
      <small class="error-text" id="error-kategori" aria-live="polite"></small>
    </div>

    <div class="form-group">
      <label for="input-pesan">Catatan atau Pesan Tambahan *</label>
      <textarea id="input-pesan" name="pesan" rows="4" placeholder="Tuliskan asal sekolah atau pertanyaan Anda..." required></textarea>
      <small class="error-text" id="error-pesan" aria-live="polite"></small>
    </div>

    <button type="submit" class="btn btn-primary">Kirim & Simpan Data</button>
    <p class="form-feedback" id="form-feedback" role="status" aria-live="polite"></p>
  `;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nama = form.nama.value.trim();
    const email = form.email.value.trim();
    const telepon = form.telepon.value.trim();
    const kategori = form.kategori.value.trim();
    const pesan = form.pesan.value.trim();

    const errors = {
      nama: "",
      email: "",
      telepon: "",
      kategori: "",
      pesan: ""
    };

    if (nama.length < 3) {
      errors.nama = "Nama lengkap wajib diisi minimal 3 karakter.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.email = "Masukkan format alamat email yang valid (contoh: nama@email.com).";
    }

    const telRegex = /^(\+62|62|0)[0-9]{8,13}$/;
    if (!telRegex.test(telepon.replace(/[\s-]/g, ""))) {
      errors.telepon = "Masukkan nomor telepon Indonesia yang valid (10–14 digit).";
    }

    if (!kategori) {
      errors.kategori = "Silakan pilih salah satu keperluan.";
    }

    if (pesan.length < 10) {
      errors.pesan = "Pesan wajib diisi minimal 10 karakter.";
    }

    let hasError = false;
    Object.entries(errors).forEach(([field, message]) => {
      const errorEl = form.querySelector(`#error-${field}`);
      const inputEl = form.querySelector(`[name="${field}"]`);
      if (errorEl) errorEl.textContent = message;
      if (inputEl) inputEl.classList.toggle("is-invalid", Boolean(message));
      if (message) hasError = true;
    });

    const feedbackEl = form.querySelector("#form-feedback");
    if (hasError) {
      feedbackEl.textContent = "Periksa kembali kolom yang bertanda merah.";
      feedbackEl.className = "form-feedback is-error";
      return;
    }

    if (typeof onSubmitSuccess === "function") {
      onSubmitSuccess({ nama, email, telepon, kategori, pesan });
    }

    form.reset();
    feedbackEl.textContent = "Data berhasil divalidasi dan disimpan ke Local Storage!";
    feedbackEl.className = "form-feedback is-success";
  });

  return form;
}
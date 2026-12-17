export function renderNotFound(container, attemptedHash) {
  container.innerHTML = `
    <section class="section-block not-found-box">
      <span class="badge">404</span>
      <h1>Halaman Tidak Ditemukan</h1>
      <p>Alamat <code>${attemptedHash}</code> tidak tersedia pada aplikasi ini.</p>
      <a href="#/home" class="btn btn-primary">Kembali ke Beranda</a>
    </section>
  `;
}
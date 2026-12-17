import { Card } from "../components/Card.js";

export function renderHome(container, data, state) {
  container.innerHTML = "";

  const hero = document.createElement("section");
  hero.className = "hero-section";
  hero.innerHTML = `
    <span class="badge">Profil Sekolah Resmi</span>
    <h1>${data.profil.namaSekolah}</h1>
    <p class="hero-tagline">${data.profil.tagline}</p>
    <div class="hero-actions">
      <a href="#/profil" class="btn btn-primary">Lihat Visi & Misi</a>
      <a href="#/kontak" class="btn btn-secondary">Daftar / Hubungi Kami</a>
    </div>
  `;

  const highlightSection = document.createElement("section");
  highlightSection.className = "section-block";
  highlightSection.innerHTML = `
    <div class="section-header">
      <h2>Fasilitas & Prestasi Unggulan</h2>
      <p>Ringkasan informasi utama yang dimuat secara dinamis dari berkas JSON.</p>
    </div>
  `;

  const grid = document.createElement("div");
  grid.className = "grid-cards";

  data.fasilitas.slice(0, 2).forEach((fas) => {
    grid.appendChild(
      Card({
        id: fas.id,
        title: fas.nama,
        subtitle: `Kategori: ${fas.kategori}`,
        description: fas.deskripsi,
        image: fas.gambar,
        imageAlt: `Foto ${fas.nama}`,
        badgeText: "Fasilitas",
        isFavorite: state.favoritIds.includes(fas.id)
      })
    );
  });

  data.prestasi.slice(0, 2).forEach((pres) => {
    grid.appendChild(
      Card({
        id: pres.id,
        title: pres.judul,
        subtitle: `${pres.tingkat} • Tahun ${pres.tahun}`,
        description: pres.deskripsi,
        badgeText: "Prestasi"
      })
    );
  });

  highlightSection.appendChild(grid);
  container.append(hero, highlightSection);
}
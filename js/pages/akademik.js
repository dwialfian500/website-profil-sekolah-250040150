import { Card } from "../components/Card.js";

let searchQuery = "";

export function renderAkademik(container, data, state, actions) {
  container.innerHTML = "";

  const section = document.createElement("section");
  section.className = "section-block";

  const header = document.createElement("div");
  header.className = "section-header";
  header.innerHTML = `
    <h1>Fasilitas, Guru & Prestasi</h1>
    <p>Cari informasi fasilitas sekolah, tenaga pendidik, maupun capaian prestasi siswa.</p>
  `;

  const searchBar = document.createElement("div");
  searchBar.className = "filter-bar";
  searchBar.innerHTML = `
    <label for="search-akademik">Cari Fasilitas, Guru, atau Prestasi:</label>
    <input
      type="search"
      id="search-akademik"
      placeholder="Ketik nama guru, fasilitas, atau prestasi..."
      value="${searchQuery}"
    />
  `;

  const contentArea = document.createElement("div");

  function renderLists(keyword) {
    const q = keyword.trim().toLowerCase();
    contentArea.innerHTML = "";

    const fasilitasFiltered = data.fasilitas.filter(
      (f) =>
        f.nama.toLowerCase().includes(q) ||
        f.kategori.toLowerCase().includes(q) ||
        f.deskripsi.toLowerCase().includes(q)
    );

    const guruFiltered = data.guru.filter(
      (g) =>
        g.nama.toLowerCase().includes(q) ||
        g.bidang.toLowerCase().includes(q)
    );

    const prestasiFiltered = data.prestasi.filter(
      (p) =>
        p.judul.toLowerCase().includes(q) ||
        p.tingkat.toLowerCase().includes(q) ||
        p.deskripsi.toLowerCase().includes(q)
    );

    // Bagian Fasilitas
    const fasHeading = document.createElement("h2");
    fasHeading.className = "sub-heading";
    fasHeading.textContent = `Fasilitas Sekolah (${fasilitasFiltered.length})`;
    const fasGrid = document.createElement("div");
    fasGrid.className = "grid-cards";

    fasilitasFiltered.forEach((fas) => {
      fasGrid.appendChild(
        Card({
          id: fas.id,
          title: fas.nama,
          subtitle: fas.kategori,
          description: fas.deskripsi,
          image: fas.gambar,
          imageAlt: `Foto ${fas.nama}`,
          badgeText: "Fasilitas",
          isFavorite: state.favoritIds.includes(fas.id),
          onToggleFavorite: (id) => actions.onToggleFavorite(id)
        })
      );
    });

    // Bagian Guru
    const guruHeading = document.createElement("h2");
    guruHeading.className = "sub-heading";
    guruHeading.textContent = `Tenaga Pendidik (${guruFiltered.length})`;
    const guruGrid = document.createElement("div");
    guruGrid.className = "grid-cards";

    guruFiltered.forEach((g) => {
      guruGrid.appendChild(
        Card({
          id: g.id,
          title: g.nama,
          subtitle: g.bidang,
          description: `Pengalaman: ${g.pengalaman}`,
          image: g.foto,
          imageAlt: `Foto ${g.nama}`,
          badgeText: "Guru"
        })
      );
    });

    // Bagian Prestasi
    const presHeading = document.createElement("h2");
    presHeading.className = "sub-heading";
    presHeading.textContent = `Prestasi Sekolah (${prestasiFiltered.length})`;
    const presGrid = document.createElement("div");
    presGrid.className = "grid-cards";

    prestasiFiltered.forEach((p) => {
      presGrid.appendChild(
        Card({
          id: p.id,
          title: p.judul,
          subtitle: `Tingkat ${p.tingkat} • ${p.tahun}`,
          description: p.deskripsi,
          badgeText: "Prestasi"
        })
      );
    });

    contentArea.append(fasHeading, fasGrid, guruHeading, guruGrid, presHeading, presGrid);
  }

  const inputEl = searchBar.querySelector("#search-akademik");
  inputEl.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderLists(searchQuery);
  });

  renderLists(searchQuery);
  section.append(header, searchBar, contentArea);
  container.appendChild(section);
}
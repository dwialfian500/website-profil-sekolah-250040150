import { Card } from "../components/Card.js";

export function renderGaleri(container, data, state, actions) {
  container.innerHTML = "";

  const section = document.createElement("section");
  section.className = "section-block";

  const categories = ["Semua", "Favorit", ...new Set(data.galeri.map((item) => item.kategori))];

  const header = document.createElement("div");
  header.className = "section-header";
  header.innerHTML = `
    <h1>Galeri Kegiatan & Favorit</h1>
    <p>Filter berdasarkan kategori atau lihat dokumentasi favorit yang tersimpan di browser Anda.</p>
  `;

  const filterGroup = document.createElement("div");
  filterGroup.className = "filter-pills";
  filterGroup.setAttribute("role", "group");
  filterGroup.setAttribute("aria-label", "Filter kategori galeri");

  categories.forEach((kat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill-btn${state.kategoriGaleri === kat ? " is-active" : ""}`;
    btn.textContent = kat;
    btn.addEventListener("click", () => {
      actions.onChangeKategori(kat);
    });
    filterGroup.appendChild(btn);
  });

  const grid = document.createElement("div");
  grid.className = "grid-cards";

  const filteredItems = data.galeri.filter((item) => {
    if (state.kategoriGaleri === "Semua") return true;
    if (state.kategoriGaleri === "Favorit") return state.favoritIds.includes(item.id);
    return item.kategori === state.kategoriGaleri;
  });

  if (filteredItems.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "empty-state";
    emptyMsg.textContent = "Belum ada item galeri pada kategori ini.";
    grid.appendChild(emptyMsg);
  } else {
    filteredItems.forEach((item) => {
      grid.appendChild(
        Card({
          id: item.id,
          title: item.judul,
          subtitle: `Kategori: ${item.kategori}`,
          description: item.keterangan,
          image: item.gambar,
          imageAlt: item.judul,
          badgeText: item.kategori,
          isFavorite: state.favoritIds.includes(item.id),
          onToggleFavorite: (id) => actions.onToggleFavorite(id),
          onSelect: () => openDetailModal(item)
        })
      );
    });
  }

  section.append(header, filterGroup, grid);
  container.appendChild(section);
}

function openDetailModal(item) {
  const existing = document.getElementById("galeri-modal");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "galeri-modal";
  overlay.className = "modal-backdrop";
  overlay.innerHTML = `
    <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-header">
        <h2 id="modal-title">${item.judul}</h2>
        <button type="button" class="btn btn-secondary" id="close-modal-btn" aria-label="Tutup detail">Tutup</button>
      </div>
      <img src="${item.gambar}" alt="${item.judul}" class="modal-img" />
      <p class="card-badge">${item.kategori}</p>
      <p>${item.keterangan}</p>
    </div>
  `;

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay || e.target.id === "close-modal-btn") {
      overlay.remove();
    }
  });

  document.body.appendChild(overlay);
}
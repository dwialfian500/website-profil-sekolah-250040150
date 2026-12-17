export function renderProfil(container, data) {
  container.innerHTML = "";

  const misiItems = data.profil.misi
    .map((misi) => `<li>${misi}</li>`)
    .join("");

  const section = document.createElement("section");
  section.className = "section-block";
  section.innerHTML = `
    <div class="section-header">
      <h1>Profil ${data.profil.namaSekolah}</h1>
      <p>${data.profil.tagline}</p>
    </div>

    <div class="info-grid">
      <article class="info-panel">
        <h2>Visi Sekolah</h2>
        <p>${data.profil.visi}</p>
      </article>

      <article class="info-panel">
        <h2>Misi Sekolah</h2>
        <ul class="misi-list">${misiItems}</ul>
      </article>
    </div>
  `;

  container.appendChild(section);
}
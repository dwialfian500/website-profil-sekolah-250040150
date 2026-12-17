import { FormPendaftaran } from "../components/FormPendaftaran.js";

export function renderKontak(container, data, state, actions) {
  container.innerHTML = "";

  const section = document.createElement("section");
  section.className = "section-block";

  const { alamat, email, telepon, jamLayanan } = data.profil.kontak;

  const header = document.createElement("div");
  header.className = "section-header";
  header.innerHTML = `
    <h1>Kontak & Pendaftaran</h1>
    <p>Hubungi ${data.profil.namaSekolah} atau kirim formulir pendaftaran/pertanyaan di bawah ini.</p>
  `;

  const layout = document.createElement("div");
  layout.className = "kontak-layout";

  const infoBox = document.createElement("aside");
  infoBox.className = "info-panel";
  infoBox.innerHTML = `
    <h2>Informasi Sekolah</h2>
    <p><strong>Alamat:</strong> ${alamat}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Telepon:</strong> ${telepon}</p>
    <p><strong>Jam Layanan:</strong> ${jamLayanan}</p>
  `;

  const formWrapper = document.createElement("div");
  formWrapper.appendChild(
    FormPendaftaran({
      onSubmitSuccess: (formData) => actions.onTambahPendaftaran(formData)
    })
  );

  layout.append(infoBox, formWrapper);

  const savedSection = document.createElement("div");
  savedSection.className = "saved-submissions";
  savedSection.innerHTML = `<h2>Riwayat Pendaftaran / Pesan Tersimpan (${state.pendaftaranList.length})</h2>`;

  if (state.pendaftaranList.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Belum ada data pendaftaran atau pesan yang tersimpan di Local Storage.";
    savedSection.appendChild(empty);
  } else {
    const list = document.createElement("div");
    list.className = "submission-list";

    state.pendaftaranList.forEach((item) => {
      const card = document.createElement("article");
      card.className = "submission-item";
      card.innerHTML = `
        <div>
          <h3>${item.nama} <span class="card-badge">${item.kategori}</span></h3>
          <p><strong>Email:</strong> ${item.email} • <strong>Telepon:</strong> ${item.telepon}</p>
          <p>${item.pesan}</p>
        </div>
      `;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-secondary";
      delBtn.textContent = "Hapus";
      delBtn.addEventListener("click", () => actions.onHapusPendaftaran(item.id));

      card.appendChild(delBtn);
      list.appendChild(card);
    });

    savedSection.appendChild(list);
  }

  section.append(header, layout, savedSection);
  container.appendChild(section);
}
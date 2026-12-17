import {
  getState,
  subscribe,
  toggleFavorit,
  setKategoriGaleri,
  tambahPendaftaran,
  hapusPendaftaran
} from "./state.js";
import { registerRoute, setNotFound, initRouter, resolveRoute, getCurrentRoute } from "./router.js";
import { Navbar } from "./components/Navbar.js";
import { renderHome } from "./pages/home.js";
import { renderProfil } from "./pages/profil.js";
import { renderAkademik } from "./pages/akademik.js";
import { renderGaleri } from "./pages/galeri.js";
import { renderKontak } from "./pages/kontak.js";
import { renderNotFound } from "./pages/notFound.js";

const headerEl = document.getElementById("site-header");
const mainEl = document.getElementById("app");
const footerEl = document.getElementById("site-footer");

let sekolahData = null;

const actions = {
  onToggleFavorite: (id) => toggleFavorit(id),
  onChangeKategori: (kat) => setKategoriGaleri(kat),
  onTambahPendaftaran: (payload) => tambahPendaftaran(payload),
  onHapusPendaftaran: (id) => hapusPendaftaran(id)
};

function renderShell(state) {
  if (!sekolahData) return;

  headerEl.innerHTML = "";
  headerEl.appendChild(
    Navbar({
      namaSekolah: sekolahData.profil.namaSekolah,
      currentRoute: getCurrentRoute() || "#/home",
      favoritCount: state.favoritIds.length,
      pendaftarCount: state.pendaftaranList.length
    })
  );

  footerEl.innerHTML = `
    <div class="footer-inner">
      <p><strong>${sekolahData.profil.namaSekolah}</strong> — ${sekolahData.profil.kontak.alamat}</p>
      <p>Email: ${sekolahData.profil.kontak.email} • Telepon: ${sekolahData.profil.kontak.telepon}</p>
    </div>
  `;
}

async function loadSekolahData() {
  const response = await fetch("data/sekolah.json");
  if (!response.ok) {
    throw new Error(`Gagal memuat data/sekolah.json (status ${response.status})`);
  }
  return response.json();
}

function setupRoutes() {
  registerRoute("#/home", () => {
    const state = getState();
    renderShell(state);
    renderHome(mainEl, sekolahData, state);
  });

  registerRoute("#/profil", () => {
    const state = getState();
    renderShell(state);
    renderProfil(mainEl, sekolahData, state);
  });

  registerRoute("#/akademik", () => {
    const state = getState();
    renderShell(state);
    renderAkademik(mainEl, sekolahData, state, actions);
  });

  registerRoute("#/galeri", () => {
    const state = getState();
    renderShell(state);
    renderGaleri(mainEl, sekolahData, state, actions);
  });

  registerRoute("#/kontak", () => {
    const state = getState();
    renderShell(state);
    renderKontak(mainEl, sekolahData, state, actions);
  });

  setNotFound((hash) => {
    const state = getState();
    renderShell(state);
    renderNotFound(mainEl, hash);
  });
}

async function bootstrap() {
  try {
    mainEl.innerHTML = `<p class="loading-text">Memuat data profil sekolah...</p>`;
    sekolahData = await loadSekolahData();

    subscribe(() => {
      resolveRoute();
    });

    setupRoutes();
    await initRouter();
  } catch (error) {
    mainEl.innerHTML = `
      <section class="section-block error-box">
        <h1>Gagal Memuat Aplikasi</h1>
        <p>${error.message}</p>
        <p>Pastikan aplikasi dijalankan melalui server lokal (Live Server) atau GitHub Pages, bukan membuka berkas secara langsung.</p>
      </section>
    `;
  }
}

bootstrap();
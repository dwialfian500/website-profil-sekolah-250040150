const STORAGE_KEY = "profil_sekolah_spa_state_v1";

const defaultState = {
  favoritIds: [],
  pendaftaranList: [],
  kategoriGaleri: "Semua"
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return {
      favoritIds: Array.isArray(parsed.favoritIds) ? parsed.favoritIds : [],
      pendaftaranList: Array.isArray(parsed.pendaftaranList) ? parsed.pendaftaranList : [],
      kategoriGaleri: typeof parsed.kategoriGaleri === "string" ? parsed.kategoriGaleri : "Semua"
    };
  } catch {
    return { ...defaultState };
  }
}

let state = loadState();
const listeners = new Set();

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function notify() {
  listeners.forEach((fn) => fn(getState()));
}

export function getState() {
  return {
    ...state,
    favoritIds: [...state.favoritIds],
    pendaftaranList: [...state.pendaftaranList]
  };
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function toggleFavorit(id) {
  if (!id) return;
  const exists = state.favoritIds.includes(id);
  state = {
    ...state,
    favoritIds: exists
      ? state.favoritIds.filter((item) => item !== id)
      : [...state.favoritIds, id]
  };
  persist();
  notify();
}

export function setKategoriGaleri(kategori) {
  state = {
    ...state,
    kategoriGaleri: kategori || "Semua"
  };
  persist();
  notify();
}

export function tambahPendaftaran(dataBaru) {
  const entri = {
    id: `reg-${Date.now()}`,
    ...dataBaru,
    dibuatPada: new Date().toISOString()
  };
  state = {
    ...state,
    pendaftaranList: [entri, ...state.pendaftaranList]
  };
  persist();
  notify();
}

export function hapusPendaftaran(id) {
  state = {
    ...state,
    pendaftaranList: state.pendaftaranList.filter((item) => item.id !== id)
  };
  persist();
  notify();
}
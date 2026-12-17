export function Navbar({ namaSekolah, currentRoute, favoritCount = 0, pendaftarCount = 0 }) {
  const nav = document.createElement("nav");
  nav.className = "navbar";
  nav.setAttribute("aria-label", "Navigasi Utama");

  const links = [
    { label: "Beranda", path: "#/home" },
    { label: "Profil", path: "#/profil" },
    { label: "Akademik", path: "#/akademik" },
    { label: "Galeri", path: "#/galeri" },
    { label: "Kontak & Daftar", path: "#/kontak" }
  ];

  const brand = document.createElement("a");
  brand.href = "#/home";
  brand.className = "navbar-brand";
  brand.textContent = namaSekolah || "Profil Sekolah";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "nav-toggle";
  toggleBtn.setAttribute("aria-label", "Buka atau tutup menu navigasi");
  toggleBtn.setAttribute("aria-expanded", "false");
  toggleBtn.textContent = "Menu";

  const menuList = document.createElement("ul");
  menuList.className = "nav-menu";

  links.forEach((item) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = item.path;
    a.className = `nav-link${currentRoute === item.path ? " is-active" : ""}`;
    a.textContent = item.label;
    if (currentRoute === item.path) {
      a.setAttribute("aria-current", "page");
    }
    a.addEventListener("click", () => {
      menuList.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
    li.appendChild(a);
    menuList.appendChild(li);
  });

  const statusGroup = document.createElement("div");
  statusGroup.className = "nav-status";

  const favBadge = document.createElement("a");
  favBadge.href = "#/galeri";
  favBadge.className = "status-badge";
  favBadge.textContent = `Favorit: ${favoritCount}`;

  const regBadge = document.createElement("a");
  regBadge.href = "#/kontak";
  regBadge.className = "status-badge";
  regBadge.textContent = `Pendaftar: ${pendaftarCount}`;

  toggleBtn.addEventListener("click", () => {
    const isOpen = menuList.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  statusGroup.append(favBadge, regBadge);
  nav.append(brand, toggleBtn, menuList, statusGroup);

  return nav;
}
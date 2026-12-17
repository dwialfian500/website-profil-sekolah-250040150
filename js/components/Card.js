export function Card({
  id,
  title,
  subtitle = "",
  description = "",
  image = "",
  imageAlt = "",
  badgeText = "",
  isFavorite = false,
  onToggleFavorite = null,
  onSelect = null
}) {
  const article = document.createElement("article");
  article.className = "card";
  if (id) article.dataset.id = id;

  if (image) {
    const img = document.createElement("img");
    img.src = image;
    img.alt = imageAlt || title || "Gambar informasi sekolah";
    img.className = "card-img";
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.alt = `${title || "Item"} (gambar belum tersedia di folder media)`;
      img.classList.add("is-missing");
    });
    article.appendChild(img);
  }

  const body = document.createElement("div");
  body.className = "card-body";

  if (badgeText) {
    const badge = document.createElement("span");
    badge.className = "card-badge";
    badge.textContent = badgeText;
    body.appendChild(badge);
  }

  const heading = document.createElement("h3");
  heading.className = "card-title";
  heading.textContent = title || "Tanpa Judul";
  body.appendChild(heading);

  if (subtitle) {
    const sub = document.createElement("p");
    sub.className = "card-subtitle";
    sub.textContent = subtitle;
    body.appendChild(sub);
  }

  if (description) {
    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = description;
    body.appendChild(desc);
  }

  const actions = document.createElement("div");
  actions.className = "card-actions";

  if (typeof onToggleFavorite === "function") {
    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = `btn btn-secondary${isFavorite ? " is-favorited" : ""}`;
    favBtn.setAttribute("aria-pressed", String(Boolean(isFavorite)));
    favBtn.textContent = isFavorite ? "Tersimpan di Favorit" : "Simpan Favorit";
    favBtn.addEventListener("click", () => onToggleFavorite(id));
    actions.appendChild(favBtn);
  }

  if (typeof onSelect === "function") {
    const detailBtn = document.createElement("button");
    detailBtn.type = "button";
    detailBtn.className = "btn btn-primary";
    detailBtn.textContent = "Lihat Detail";
    detailBtn.addEventListener("click", () => onSelect());
    actions.appendChild(detailBtn);
  }

  if (actions.childElementCount > 0) {
    body.appendChild(actions);
  }

  article.appendChild(body);
  return article;
}
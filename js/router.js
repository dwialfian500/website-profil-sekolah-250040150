const routes = new Map();
let notFoundHandler = null;
let currentRoute = null;

export function registerRoute(path, handler) {
  routes.set(normalizeHash(path), handler);
}

export function setNotFound(handler) {
  notFoundHandler = handler;
}

export function normalizeHash(rawHash) {
  const hash = (rawHash || "#/home").trim();
  if (hash === "" || hash === "#") return "#/home";
  return hash.startsWith("#") ? hash : `#${hash}`;
}

export function navigate(path) {
  const target = normalizeHash(path);
  if (window.location.hash === target) {
    resolveRoute();
  } else {
    window.location.hash = target;
  }
}

export function getCurrentRoute() {
  return currentRoute;
}

export async function resolveRoute() {
  const activeHash = normalizeHash(window.location.hash);
  currentRoute = activeHash;

  const handler = routes.get(activeHash);
  if (typeof handler === "function") {
    await handler(activeHash);
    return;
  }

  if (typeof notFoundHandler === "function") {
    await notFoundHandler(activeHash);
  }
}

export function initRouter() {
  window.addEventListener("hashchange", () => {
    resolveRoute();
  });

  if (!window.location.hash) {
    window.location.replace("#/home");
  }

  return resolveRoute();
}
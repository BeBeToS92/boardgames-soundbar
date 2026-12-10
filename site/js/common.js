// Shared helpers for every page.

// Must match CACHE in sw.js.
export const CACHE = "boardgames-soundbar";

// Small DOM builder: el("a", { href: "x", className: "y" }, "text", childNode)
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null) continue;
    if (key === "style") {
      // setProperty also handles CSS custom properties like "--game-color".
      for (const [name, v] of Object.entries(value)) node.style.setProperty(name, v);
    }
    else if (key in node) node[key] = value;
    else node.setAttribute(key, value);
  }
  node.append(...children.filter((child) => child != null && child !== false));
  return node;
}

export function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

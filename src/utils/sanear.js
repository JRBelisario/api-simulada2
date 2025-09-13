export function sanear(msg) {
  const s = String(msg ?? "").replace(/\r?\n|\r/g, " ");
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

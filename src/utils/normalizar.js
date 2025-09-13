export function normalizar(s) {
  if (s == null) return "";
  const mapa = {
    á: "a", à: "a", â: "a", ã: "a", ä: "a",
    é: "e", è: "e", ê: "e", ë: "e",
    í: "i", ì: "i", î: "i", ï: "i",
    ó: "o", ò: "o", ô: "o", õ: "o", ö: "o",
    ú: "u", ù: "u", û: "u", ü: "u",
    ç: "c"
  };
  return s.toLowerCase().split("").map(ch => mapa[ch] ?? ch).join("");
}
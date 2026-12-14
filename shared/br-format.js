// Utilitários de formatação e parsing no padrão brasileiro (pt-BR)
// Funciona no navegador (window.AoCuboFormat) e em testes Node.js (module.exports)
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.AoCuboFormat = api;
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  function formatBRL(value, decimals = 2) {
    if (!Number.isFinite(value)) return "";
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  }

  function formatNumberBR(value, maxDecimals = 4) {
    if (!Number.isFinite(value)) return "";
    return new Intl.NumberFormat("pt-BR", {
      minimumFractionDigits: 0,
      maximumFractionDigits: maxDecimals
    }).format(value);
  }

  function parseBRNumber(raw) {
    if (typeof raw === "number") return Number.isFinite(raw) ? raw : NaN;
    if (typeof raw !== "string") return NaN;

    const cleaned = raw.replace(/R\$|\s/g, "").trim();
    if (!cleaned) return NaN;

    // Formato BR explícito com vírgula decimal: 1.234,56 ou 12,5
    if (cleaned.includes(",")) {
      const normalized = cleaned.replace(/\./g, "").replace(",", ".");
      const num = Number(normalized);
      return Number.isFinite(num) ? num : NaN;
    }

    // Múltiplos pontos sem vírgula (ex.: 1.234.567) -> separador de milhar BR
    if (/^\d{1,3}(\.\d{3})+$/.test(cleaned)) {
      const num = Number(cleaned.replace(/\./g, ""));
      return Number.isFinite(num) ? num : NaN;
    }

    const num = Number(cleaned);
    return Number.isFinite(num) ? num : NaN;
  }

  function formatDateBR(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "";
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }

  return {
    formatBRL,
    formatNumberBR,
    parseBRNumber,
    formatDateBR
  };
});

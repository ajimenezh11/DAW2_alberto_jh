/* ==========================================================================
   Quejicapp · Tema
   Archivo: front/js/tema.js
   Se carga en el <head> para aplicar el tema antes del primer pintado.
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "qc-theme";
  var stored = null;

  try {
    stored = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    stored = null;
  }

  var prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  var theme =
    stored === "dark" || stored === "light"
      ? stored
      : prefersDark
      ? "dark"
      : "light";

  document.documentElement.setAttribute("data-bs-theme", theme);
  document.documentElement.setAttribute("data-qc-theme", theme);

  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "dark" ? "#0B1020" : "#F5F7FB");
  }
})();

/* =========================================================
   Cercador a dalt del menú de l'esquerra (estil Laravel Docs)
   - Afig un botó "Buscar / Cerca  Ctrl K" sobre l'índex.
   - En prémer-lo (o amb Ctrl+K / Cmd+K) s'obri el cercador
     de MkDocs Material, que mostra els resultats com sempre.
   ========================================================= */
(function () {
  var ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5-1.5 1.5-5-5v-.79l-.27-.27A6.52 6.52 0 0 1 9.5 16 6.5 6.5 0 0 1 3 9.5 6.5 6.5 0 0 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14 14 12 14 9.5 12 5 9.5 5"/></svg>';

  function openSearch() {
    var toggle = document.getElementById("__search");
    var input = document.querySelector(".md-search__input");
    if (toggle && !toggle.checked) {
      toggle.checked = true;
      toggle.dispatchEvent(new Event("change"));
    }
    if (input) {
      setTimeout(function () {
        input.focus();
        input.select();
      }, 50);
    }
  }

  function init() {
    var inner = document.querySelector(".md-sidebar--primary .md-sidebar__inner");
    if (!inner || inner.querySelector(".abc-sidebar-search")) return;
    if (!document.querySelector(".md-search__input")) return;

    var lang = (document.documentElement.lang || "es").slice(0, 2);
    var text = lang === "ca" ? "Cerca" : "Buscar";
    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || "");

    var wrap = document.createElement("div");
    wrap.className = "abc-sidebar-search-wrap";
    wrap.innerHTML =
      '<button type="button" class="abc-sidebar-search" aria-label="' + text + '">' +
      ICON +
      '<span class="abc-sidebar-search__text">' + text + "</span>" +
      "<kbd>" + (isMac ? "⌘ K" : "Ctrl K") + "</kbd>" +
      "</button>";
    inner.insertBefore(wrap, inner.firstChild);

    wrap.querySelector("button").addEventListener("click", openSearch);
  }

  // Drecera de teclat Ctrl+K / Cmd+K
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      openSearch();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

(function () {
  const STORAGE_KEY = "qd_theme";

  function applyTheme(theme) {
    const cleanTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", cleanTheme);
    localStorage.setItem(STORAGE_KEY, cleanTheme);

    const meta = document.getElementById("themeColorMeta");
    if (meta) {
      meta.setAttribute("content", cleanTheme === "light" ? "#ffffff" : "#08080a");
    }
  }

  const saved = localStorage.getItem(STORAGE_KEY) || "dark";
  applyTheme(saved);

  window.getQuickDropTheme = function () {
    return document.documentElement.getAttribute("data-theme") || "dark";
  };

  window.toggleQuickDropTheme = function () {
    const next = window.getQuickDropTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    return next;
  };
})();

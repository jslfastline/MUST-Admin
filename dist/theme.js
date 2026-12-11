// Set the theme BEFORE the app loads (prevents a flash and restores choice).
// Moved out of index.html so hosting CSP can use `script-src 'self'`; an
// inline script would open an XSS path even with a CSP.
(function () {
  try {
    var t = localStorage.getItem("must-theme");
    if (
      t === "dark" ||
      (!t && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {}
})();

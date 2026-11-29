// Mobile navigation: accessible overlay menu shown below 600px.
(function () {
  document.documentElement.classList.add("js");

  var panel = document.getElementById("site-menu");
  var openBtn = document.querySelector(".nav-toggle--open");
  var closeBtn = document.querySelector(".nav-toggle--close");
  if (!panel || !openBtn || !closeBtn) return;

  var mobile = window.matchMedia("(max-width: 599px)");

  function setOpen(open) {
    panel.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    openBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      closeBtn.focus();
    } else {
      panel.removeAttribute("role");
      panel.removeAttribute("aria-modal");
    }
  }

  openBtn.addEventListener("click", function () { setOpen(true); });
  closeBtn.addEventListener("click", function () { setOpen(false); openBtn.focus(); });

  // Close after choosing a link (e.g. "Selected works" anchor on the same page)
  panel.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (!panel.classList.contains("is-open")) return;
    if (e.key === "Escape") { setOpen(false); openBtn.focus(); return; }
    if (e.key === "Tab") {
      // Keep focus inside the open menu
      var items = panel.querySelectorAll("a, button");
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Reset if the viewport grows past the mobile breakpoint
  mobile.addEventListener("change", function (e) { if (!e.matches) setOpen(false); });
})();

/* Dr. Rela Institute & Medical Centre – landing page interactions.
   UI only: there is no form validation or submission logic on this page. */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  /* Header shadow once the page is scrolled */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Gentle entrance animation for sections */
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* Accordion */
  function setHeight(panel, open) { panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px"; }
  document.querySelectorAll(".accordion__trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      btn.closest(".accordion__item").classList.toggle("is-open", !open);
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (panel) setHeight(panel, !open);
    });
  });
  function syncOpen() {
    document.querySelectorAll(".accordion__item.is-open .accordion__panel").forEach(function (p) { setHeight(p, true); });
  }
  syncOpen();
  window.addEventListener("resize", syncOpen);
})();

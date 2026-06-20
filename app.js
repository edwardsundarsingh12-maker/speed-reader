/* Speed Reader — shared interactions (vanilla, no deps) */
(function () {
  "use strict";

  /* ---- current year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- sticky nav shadow ---- */
  var nav = document.getElementById("nav");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- mobile menu ---- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- scroll reveal ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- screenshot carousel arrows ---- */
  var carousel = document.getElementById("carousel");
  var prev = document.getElementById("carPrev");
  var next = document.getElementById("carNext");
  if (carousel && prev && next) {
    var step = function () {
      var first = carousel.querySelector(".shot");
      return first ? first.getBoundingClientRect().width + 22 : 280;
    };
    prev.addEventListener("click", function () { carousel.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { carousel.scrollBy({ left: step(), behavior: "smooth" }); });
  }

  /* ---- changelog search (only on What's New page) ---- */
  var search = document.getElementById("changelogSearch");
  if (search) {
    var releases = Array.prototype.slice.call(document.querySelectorAll(".release"));
    var empty = document.getElementById("noResults");
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      releases.forEach(function (r) {
        var match = r.textContent.toLowerCase().indexOf(q) !== -1;
        r.style.display = match ? "" : "none";
        if (match) shown++;
      });
      if (empty) empty.style.display = shown === 0 ? "block" : "none";
    });
  }
})();

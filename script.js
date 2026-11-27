// Shared by every page: mobile menu, header shrink on scroll, footer year.
(function () {
  var header = document.querySelector(".site-header");
  var nav = document.getElementById("nav");
  var btn = document.getElementById("menuBtn");

  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", false);
      }
    });
  }

  window.addEventListener("scroll", function () {
    if (header) header.classList.toggle("shrink", window.scrollY > 50);
  }, { passive: true });

  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();

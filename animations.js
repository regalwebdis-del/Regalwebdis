(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  var elements = document.querySelectorAll("p, h2");
  var lastScrollY = window.scrollY;
  var direction = 1;

  elements.forEach(function (element) {
    element.classList.add("scroll-reveal");
  });

  window.addEventListener("scroll", function () {
    direction = window.scrollY >= lastScrollY ? 1 : -1;
    lastScrollY = window.scrollY;
  }, { passive: true });

  if (!("IntersectionObserver" in window)) {
    elements.forEach(function (element) {
      element.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.setProperty(
          "--reveal-offset",
          direction > 0 ? "28px" : "-28px"
        );
        entry.target.classList.add("is-visible");
      } else {
        entry.target.classList.remove("is-visible");
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -8% 0px"
  });

  elements.forEach(function (element) {
    observer.observe(element);
  });
})();

/* efectos.js - animación de entrada de las tarjetas al hacer scroll.
   Usa IntersectionObserver; si el navegador no lo tiene, todo se muestra normal. */
(function () {
  "use strict";
  var elementos = document.querySelectorAll(".aparece");
  if (!elementos.length) return;
  if (!("IntersectionObserver" in window)) {
    elementos.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add("visible");
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.15 });
  elementos.forEach(function (el, i) {
    el.style.transitionDelay = (i % 3) * 90 + "ms";
    obs.observe(el);
  });
})();

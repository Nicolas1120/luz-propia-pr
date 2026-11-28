/* main.js - comportamiento común a todas las páginas:
   menú móvil, modo oscuro, botón de volver arriba y año del pie. */
(function () {
  "use strict";

  var raiz = document.documentElement;

  /* ---------- Menú móvil ---------- */
  var btnMenu = document.getElementById("btn-menu");
  var menu = document.getElementById("menu-principal");
  if (btnMenu && menu) {
    var cerrar = function () {
      menu.classList.remove("abierto");
      btnMenu.setAttribute("aria-expanded", "false");
      btnMenu.setAttribute("aria-label", "Abrir menú");
    };
    btnMenu.addEventListener("click", function () {
      var abierto = menu.classList.toggle("abierto");
      btnMenu.setAttribute("aria-expanded", String(abierto));
      btnMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });
    // Cerrar con la tecla Escape y devolver el foco al botón
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("abierto")) {
        cerrar();
        btnMenu.focus();
      }
    });
    // Cerrar al elegir un enlace
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) cerrar();
    });
  }

  /* ---------- Modo claro / oscuro ---------- */
  var btnTema = document.getElementById("btn-tema");
  function aplicarTema(tema) {
    raiz.setAttribute("data-tema", tema);
    if (btnTema) {
      var oscuro = tema === "oscuro";
      btnTema.setAttribute("aria-pressed", String(oscuro));
      btnTema.setAttribute("aria-label", oscuro ? "Activar modo claro" : "Activar modo oscuro");
      btnTema.firstElementChild.textContent = oscuro ? "☀️" : "🌙";
    }
  }
  var guardado = null;
  try { guardado = localStorage.getItem("lp-tema"); } catch (e) { /* sin almacenamiento */ }
  if (!guardado && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    guardado = "oscuro";
  }
  aplicarTema(guardado === "oscuro" ? "oscuro" : "claro");
  if (btnTema) {
    btnTema.addEventListener("click", function () {
      var nuevo = raiz.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro";
      aplicarTema(nuevo);
      try { localStorage.setItem("lp-tema", nuevo); } catch (e) { /* ignorar */ }
    });
  }

  /* ---------- Botón volver arriba ---------- */
  var btnArriba = document.getElementById("btn-arriba");
  if (btnArriba) {
    window.addEventListener("scroll", function () {
      btnArriba.classList.toggle("visible", window.scrollY > 500);
    }, { passive: true });
    btnArriba.addEventListener("click", function () {
      window.scrollTo({ top: 0 });
      var salto = document.querySelector(".saltar");
      if (salto) { salto.focus(); salto.blur(); }
    });
  }

  /* ---------- Año del pie de página ---------- */
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();
})();

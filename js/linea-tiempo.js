/* linea-tiempo.js - pestañas accesibles (role="tablist") para la línea de tiempo.
   Funciona con clic y con las flechas del teclado, Inicio y Fin. */
(function () {
  "use strict";
  var contenedor = document.getElementById("tiempo");
  if (!contenedor) return;
  var tabs = Array.prototype.slice.call(contenedor.querySelectorAll('[role="tab"]'));

  function activar(tab, enfocar) {
    tabs.forEach(function (t) {
      var activa = t === tab;
      t.setAttribute("aria-selected", String(activa));
      t.tabIndex = activa ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !activa;
    });
    if (enfocar) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { activar(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var destino = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") destino = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") destino = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") destino = tabs[0];
      if (e.key === "End") destino = tabs[tabs.length - 1];
      if (destino) { e.preventDefault(); activar(destino, true); }
    });
  });
})();

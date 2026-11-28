/* calculadora.js - estimación educativa de consumo y batería para un apagón.
   consumo (kWh) = potencia (W) x horas / 1000 */
(function () {
  "use strict";
  var form = document.getElementById("form-calc");
  if (!form) return;

  var CAPACIDAD_BATERIA_KWH = 5; // valor de ejemplo, no una recomendación comercial
  var ids = ["nevera", "luces", "abanico", "celulares", "tv", "otro"];
  var err = document.getElementById("err-calc");
  var caja = document.getElementById("resultado");

  function numero(id) {
    var v = parseFloat(document.getElementById(id).value);
    return isNaN(v) ? NaN : v;
  }

  function formato(n) {
    return n.toLocaleString("es-PR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    err.textContent = "";
    var dias = numero("dias");
    if (isNaN(dias) || dias < 1 || dias > 14) {
      err.textContent = "Escribe un número de días entre 1 y 14.";
      document.getElementById("dias").setAttribute("aria-invalid", "true");
      document.getElementById("dias").focus();
      caja.hidden = true;
      return;
    }
    document.getElementById("dias").removeAttribute("aria-invalid");

    var wh = 0;
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      if (!document.getElementById("u-" + id).checked) continue;
      var w = numero("w-" + id), h = numero("h-" + id);
      if (isNaN(w) || isNaN(h) || w < 0 || h < 0 || h > 24) {
        err.textContent = "Revisa los valores: la potencia debe ser positiva y las horas deben estar entre 0 y 24.";
        document.getElementById("w-" + id).focus();
        caja.hidden = true;
        return;
      }
      wh += w * h;
    }

    var diario = wh / 1000;
    var total = diario * dias;
    var baterias = Math.ceil(total / CAPACIDAD_BATERIA_KWH);

    document.getElementById("r-diario").textContent = formato(diario);
    document.getElementById("r-total").textContent = formato(total);
    var texto;
    if (total === 0) {
      texto = "Selecciona al menos un equipo con potencia y horas mayores que cero.";
    } else {
      texto = "Como referencia, con baterías de ejemplo de " + CAPACIDAD_BATERIA_KWH + " kWh necesitarías " +
        baterias + (baterias === 1 ? " batería" : " baterías") +
        " sin contar la recarga solar durante el día. Con paneles que recarguen cada día, la batería necesaria podría ser menor.";
    }
    // el medidor muestra cuánto de una batería de 5 kWh por día se usaría (máximo 100 %)
    var porcentaje = Math.min(100, Math.round((diario / CAPACIDAD_BATERIA_KWH) * 100));
    if (total > 0) texto += " Cada día usarías aproximadamente el " + porcentaje + " % de una batería de ejemplo (la barra muestra ese porcentaje).";
    document.getElementById("r-baterias").textContent = texto;
    document.getElementById("r-medidor").style.width = porcentaje + "%";
    caja.hidden = false;
  });
})();

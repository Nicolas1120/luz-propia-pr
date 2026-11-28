/* peticion.js - compromiso (formulario con validación), generador de mensaje
   para legisladores, botón de copiar y compartir.
   Nota: nada se envía a un servidor; el compromiso solo se guarda en el navegador. */
(function () {
  "use strict";

  var URL_PAGINA = location.href.split("#")[0].replace(/actua\.html.*$/, "index.html");
  var TEXTO_COMPARTIR = "Apoyo la energía solar con baterías para que la luz en Puerto Rico no dependa de la suerte. Súmate: ";

  function guardar(clave, valor) { try { localStorage.setItem(clave, valor); } catch (e) { /* ignorar */ } }
  function leer(clave) { try { return localStorage.getItem(clave); } catch (e) { return null; } }

  /* ---------- Formulario de compromiso ---------- */
  var form = document.getElementById("form-compromiso");
  var conf = document.getElementById("confirmacion");
  var nombre = document.getElementById("nombre");
  var correo = document.getElementById("correo");
  var municipio = document.getElementById("municipio");
  var acepto = document.getElementById("acepto");

  function error(campo, idError, mensaje) {
    document.getElementById(idError).textContent = mensaje;
    if (mensaje) campo.setAttribute("aria-invalid", "true");
    else campo.removeAttribute("aria-invalid");
    return !mensaje;
  }

  function validar() {
    var primero = null;
    function chequear(ok, campo) { if (!ok && !primero) primero = campo; }

    var n = nombre.value.trim();
    chequear(error(nombre, "err-nombre", n.length < 2 ? "Escribe tu nombre (mínimo 2 letras)." : ""), nombre);

    var c = correo.value.trim();
    var patron = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var msgC = !c ? "Escribe tu correo electrónico." : (!patron.test(c) ? "Revisa el formato, por ejemplo: nombre@correo.com." : "");
    chequear(error(correo, "err-correo", msgC), correo);

    chequear(error(municipio, "err-municipio", municipio.value ? "" : "Selecciona tu municipio."), municipio);
    chequear(error(acepto, "err-acepto", acepto.checked ? "" : "Marca la casilla para firmar tu compromiso."), acepto);

    if (primero) primero.focus();
    return !primero;
  }

  function mostrarConfirmacion(n, m) {
    document.getElementById("conf-titulo").textContent = "¡Gracias, " + n + "!";
    document.getElementById("conf-texto").textContent =
      "Tu compromiso por una luz más confiable en " + m + " quedó guardado en este navegador. Ahora escríbele a tu representante y comparte la causa.";
    form.hidden = true;
    conf.hidden = false;
    conf.setAttribute("tabindex", "-1");
    conf.focus();
  }

  if (form) {
    ["input", "change"].forEach(function (ev) {
      form.addEventListener(ev, function (e) {
        // al corregir un campo se quita su mensaje de error
        if (e.target.getAttribute("aria-invalid") === "true") {
          e.target.removeAttribute("aria-invalid");
          var span = document.getElementById("err-" + e.target.id);
          if (span) span.textContent = "";
        }
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validar()) return;
      var n = nombre.value.trim(), m = municipio.value;
      guardar("lp-compromiso", JSON.stringify({ nombre: n, municipio: m, fecha: new Date().toISOString() }));
      mostrarConfirmacion(n, m);
      actualizarMensaje();
    });
    // si ya firmó antes en este navegador, mostrar la confirmación
    var previo = leer("lp-compromiso");
    if (previo) {
      try {
        var datos = JSON.parse(previo);
        if (datos && datos.nombre && datos.municipio) {
          nombre.value = datos.nombre;
          municipio.value = datos.municipio;
          mostrarConfirmacion(datos.nombre, datos.municipio);
        }
      } catch (e) { /* datos dañados: se ignoran */ }
    }
  }

  /* ---------- Generador de mensaje ---------- */
  var destino = document.getElementById("destino");
  var texto = document.getElementById("texto-mensaje");
  var estadoCopiar = document.getElementById("estado-copiar");

  function actualizarMensaje() {
    if (!destino || !texto) return;
    var n = (nombre && nombre.value.trim()) || "[tu nombre]";
    var m = (municipio && municipio.value) || "[tu municipio]";
    var para = destino.value;
    var saludo = para.indexOf("Negociado") === 0 ? "Estimados miembros del Negociado de Energía de Puerto Rico:" : "Estimado/a representante o senador/a:";
    texto.value = saludo + "\n\n" +
      "Le escribo como residente de " + m + ". Después de los huracanes María y Fiona, mi comunidad sabe lo que significa quedarse sin luz por mucho tiempo.\n\n" +
      "Le pido que apoye medidas para que la energía solar con baterías sea accesible en hogares y comunidades, sobre todo para las familias de bajos ingresos y las personas que dependen de equipos eléctricos. También le pido que se establezcan metas intermedias claras y un informe público de progreso para cumplir con la meta de 100 % de energía renovable en 2050.\n\n" +
      "Agradezco su atención y espero su respuesta.\n\n" +
      "Atentamente,\n" + n + "\n" + m + ", Puerto Rico";
  }
  if (destino && texto) {
    destino.addEventListener("change", actualizarMensaje);
    document.getElementById("btn-regenerar").addEventListener("click", function () {
      actualizarMensaje();
      estadoCopiar.textContent = "El texto se restableció.";
    });
    document.getElementById("btn-copiar").addEventListener("click", function () {
      var contenido = texto.value;
      function ok() { estadoCopiar.textContent = "¡Copiado! Pégalo en tu correo o mensaje."; }
      function respaldo() {
        texto.focus(); texto.select();
        try { document.execCommand("copy"); ok(); }
        catch (e) { estadoCopiar.textContent = "No se pudo copiar automáticamente. Selecciona el texto y cópialo con Ctrl+C."; }
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(contenido).then(ok, respaldo);
      } else { respaldo(); }
    });
    actualizarMensaje();
  }

  /* ---------- Compartir ---------- */
  var btnCompartir = document.getElementById("btn-compartir");
  var estadoCompartir = document.getElementById("estado-compartir");
  var enlaceWa = document.getElementById("enlace-wa");
  if (enlaceWa) enlaceWa.href = "https://wa.me/?text=" + encodeURIComponent(TEXTO_COMPARTIR + URL_PAGINA);

  function compartir(salida) {
    var datos = { title: "Luz Propia PR", text: TEXTO_COMPARTIR, url: URL_PAGINA };
    if (navigator.share) {
      navigator.share(datos).catch(function () { /* la persona canceló */ });
    } else if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(TEXTO_COMPARTIR + URL_PAGINA).then(function () {
        if (salida) salida.textContent = "Enlace copiado. ¡Pégalo donde quieras compartirlo!";
      });
    } else if (salida) {
      salida.textContent = "Copia este enlace para compartir: " + URL_PAGINA;
    }
  }
  if (btnCompartir) btnCompartir.addEventListener("click", function () { compartir(estadoCompartir); });
  var btnConf = document.getElementById("btn-compartir-conf");
  if (btnConf) btnConf.addEventListener("click", function () { compartir(document.getElementById("conf-texto")); });
})();

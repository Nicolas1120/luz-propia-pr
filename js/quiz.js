/* quiz.js - juego "¿Mito o realidad?".
   Las respuestas se basan en las fuentes listadas en la página de Fuentes. */
(function () {
  "use strict";
  var cont = document.getElementById("quiz");
  if (!cont) return;
  var marcador = document.getElementById("quiz-marcador");
  var btnReiniciar = document.getElementById("quiz-reiniciar");

  var preguntas = [
    {
      texto: "La Ley 17-2019 estableció la meta de llegar a 100 % de energía renovable en Puerto Rico para el año 2050.",
      correcta: true,
      explicacion: "Es realidad. La meta de 2050 se estableció en la Ley 17-2019 y sigue vigente."
    },
    {
      texto: "La Ley 1-2025 eliminó la meta de 100 % de energía renovable para 2050.",
      correcta: false,
      explicacion: "Es un mito. La Ley 1-2025 eliminó las metas intermedias de 2025 y 2040, pero mantuvo la meta de 100 % para 2050."
    },
    {
      texto: "Durante el huracán Fiona (2022), toda la isla perdió el servicio eléctrico.",
      correcta: true,
      explicacion: "Es realidad. El Centro Nacional de Huracanes informó que toda la isla, unos 1.5 millones de clientes, se quedó sin luz."
    },
    {
      texto: "Un sistema solar conectado a la red, pero sin batería, normalmente sigue dando electricidad cuando se cae la red.",
      correcta: false,
      explicacion: "Es un mito. Por seguridad, estos sistemas se apagan durante un apagón. Para tener luz hace falta una batería (o un sistema diseñado para operar aislado de la red)."
    }
  ];

  var aciertos, respondidas;

  function crear() {
    cont.innerHTML = "";
    aciertos = 0;
    respondidas = 0;
    marcador.textContent = "";
    btnReiniciar.hidden = true;

    preguntas.forEach(function (p, i) {
      var bloque = document.createElement("div");
      bloque.className = "quiz__pregunta";
      var enunciado = document.createElement("p");
      enunciado.id = "preg-" + i;
      enunciado.innerHTML = "<strong>" + (i + 1) + ".</strong> ";
      enunciado.appendChild(document.createTextNode(p.texto));
      var grupo = document.createElement("div");
      grupo.className = "quiz__opciones";
      grupo.setAttribute("role", "group");
      grupo.setAttribute("aria-labelledby", "preg-" + i);
      var respuesta = document.createElement("p");
      respuesta.className = "quiz__respuesta";
      respuesta.setAttribute("aria-live", "polite");

      [["Realidad", true], ["Mito", false]].forEach(function (op) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = op[0];
        b.addEventListener("click", function () {
          var acerto = op[1] === p.correcta;
          Array.prototype.forEach.call(grupo.children, function (x) { x.disabled = true; });
          b.classList.add(acerto ? "correcta" : "incorrecta");
          respuesta.textContent = (acerto ? "¡Correcto! " : "No exactamente. ") + p.explicacion;
          if (acerto) aciertos++;
          respondidas++;
          terminar();
        });
        grupo.appendChild(b);
      });
      bloque.appendChild(enunciado);
      bloque.appendChild(grupo);
      bloque.appendChild(respuesta);
      cont.appendChild(bloque);
    });
  }

  function terminar() {
    if (respondidas < preguntas.length) return;
    var msg = aciertos === preguntas.length
      ? "¡Perfecto! Acertaste las " + preguntas.length + " preguntas. Ahora comparte lo que aprendiste."
      : "Acertaste " + aciertos + " de " + preguntas.length + ". Revisa las explicaciones y vuelve a intentarlo.";
    marcador.textContent = msg;
    btnReiniciar.hidden = false;
  }

  btnReiniciar.addEventListener("click", function () {
    crear();
    cont.scrollIntoView({ block: "start" });
  });
  crear();
})();

// Clear Odontologia JF — status de funcionamento, reveal e ano
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* Status aberto/fechado: seg–sex 9h–19h, sáb 9h–13h, dom fechado */
  var status = document.getElementById("status-clinica");
  var statusTexto = document.getElementById("status-texto");

  function atualizarStatus() {
    if (!status || !statusTexto) return;
    var agora = new Date();
    var dia = agora.getDay(); // 0 = domingo
    var minutos = agora.getHours() * 60 + agora.getMinutes();
    var abertura = null;
    var fechamento = null;

    if (dia >= 1 && dia <= 5) { abertura = 9 * 60; fechamento = 19 * 60; }
    else if (dia === 6) { abertura = 9 * 60; fechamento = 13 * 60; }

    status.classList.remove("aberto", "fechado");

    if (abertura !== null && minutos >= abertura && minutos < fechamento) {
      var fechaHora = Math.floor(fechamento / 60);
      status.classList.add("aberto");
      statusTexto.textContent = "Aberto agora · fecha às " + fechaHora + "h";
      return;
    }

    status.classList.add("fechado");
    if (abertura !== null && minutos < abertura) {
      statusTexto.textContent = "Fechado agora · abre hoje às 9h";
    } else if (dia === 5 || dia === 6) {
      statusTexto.textContent = dia === 5
        ? "Fechado agora · abre sábado às 9h"
        : "Fechado agora · abre segunda às 9h";
    } else if (dia === 0) {
      statusTexto.textContent = "Fechado hoje · abre segunda às 9h";
    } else {
      statusTexto.textContent = "Fechado agora · abre amanhã às 9h";
    }
  }

  atualizarStatus();
  setInterval(atualizarStatus, 60000);

  /* Reveal ao rolar, com fallback: sem IntersectionObserver, mostra tudo */
  var elementos = document.querySelectorAll(".reveal");
  var movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (movimentoReduzido || !("IntersectionObserver" in window)) {
    elementos.forEach(function (el) { el.classList.add("visivel"); });
  } else {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    elementos.forEach(function (el) { observador.observe(el); });
  }

  /* Ano do rodapé */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();

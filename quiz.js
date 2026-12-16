// Multiple choice: marca la respuesta al instante y lleva el puntaje de la página.
(function () {
  function score(root) {
    var el = document.querySelector('.mc-score');
    if (!el) return;
    var done = root.querySelectorAll('.mc.respondida').length;
    var ok = root.querySelectorAll('.mc.acierto').length;
    el.textContent = 'Puntaje: ' + ok + ' / ' + done + ' respondidas de ' + el.dataset.total + '.';
  }
  function wire(mc, onAnswer) {
    mc.querySelectorAll('.mc-op').forEach(function (b) {
      b.addEventListener('click', function () {
        if (mc.classList.contains('respondida')) return;
        var c = mc.dataset.c, i = b.dataset.i;
        mc.classList.add('respondida');
        if (i === c) { mc.classList.add('acierto'); b.classList.add('bien'); }
        else { b.classList.add('mal'); mc.querySelector('.mc-op[data-i="' + c + '"]').classList.add('bien'); }
        var ex = mc.querySelector('.mc-ex'); if (ex && ex.textContent.trim()) ex.hidden = false;
        if (onAnswer) onAnswer(); else score(document);
      });
    });
  }
  window.SCQuiz = { wire: wire };
  document.querySelectorAll('.mc').forEach(function (mc) {
    if (mc.closest('#examen')) return;
    var ops = mc.querySelector('.mc-ops'), bs = Array.prototype.slice.call(ops.children);
    if (bs[0] && bs[0].textContent !== 'Verdadero') {           // mezcla el orden de las opciones
      for (var i = bs.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = bs[i]; bs[i] = bs[j]; bs[j] = t; }
      bs.forEach(function (b) { ops.appendChild(b); });
    }
    wire(mc);
  });
})();

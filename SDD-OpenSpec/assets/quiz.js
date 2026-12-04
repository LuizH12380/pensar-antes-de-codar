// Quiz reutilizável: cada .quiz tem data-certa="índice" e data-porque="explicação".
// As opções são embaralhadas ao carregar; o placar soma os acertos de primeira.
(function () {
  const quizzes = document.querySelectorAll('.quiz');
  let acertos = 0, respondidas = 0;
  const placar = document.getElementById('placar');
  function atualiza() { if (placar) placar.textContent = `${acertos} de ${quizzes.length} certas (${respondidas} respondidas)`; }

  quizzes.forEach(function (qz) {
    const certa = Number(qz.dataset.certa);
    const botoes = Array.from(qz.querySelectorAll('button.op'));
    botoes.forEach(function (b, i) { b.dataset.i = i; });
    // embaralha
    const pai = botoes[0].parentNode;
    botoes.sort(function () { return Math.random() - 0.5; }).forEach(function (b) { pai.appendChild(b); });
    const porque = document.createElement('div');
    porque.className = 'porque';
    porque.setAttribute('aria-live', 'polite');
    qz.appendChild(porque);

    botoes.forEach(function (b) {
      b.addEventListener('click', function () {
        const ok = Number(b.dataset.i) === certa;
        botoes.forEach(function (x) {
          x.disabled = true;
          if (Number(x.dataset.i) === certa) x.classList.add('certa');
        });
        if (!ok) b.classList.add('errada');
        porque.innerHTML = (ok ? '<b>Certo.</b> ' : '<b>Não é essa.</b> ') + qz.dataset.porque;
        respondidas++; if (ok) acertos++; atualiza();
      });
    });
  });
  atualiza();
})();

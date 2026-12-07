/* Laboratório de HTML/CSS: editor com pré-visualização ao vivo.
Marcação:
<div class="html-lab" data-titulo="Experimente">
  <textarea><h1>Olá</h1></textarea>
</div>
*/
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.html-lab').forEach((el, n) => {
      const ta = el.querySelector('textarea');
      const inicial = ta.value;
      ta.setAttribute('spellcheck', 'false');
      ta.setAttribute('aria-label', 'Código HTML e CSS');
      const topo = document.createElement('div'); topo.className = 'lab-topo';
      topo.innerHTML = `${el.dataset.titulo || 'Laboratório de HTML'} <button style="float:right;min-height:30px;padding:.15rem .7rem">Recomeçar</button>`;
      const grade = document.createElement('div'); grade.className = 'lab-grade';
      const fr = document.createElement('iframe');
      fr.title = 'Pré-visualização'; fr.setAttribute('sandbox', '');
      grade.append(ta, fr);
      el.append(topo, grade);
      let t;
      const atualiza = () => { fr.srcdoc = ta.value; };
      ta.addEventListener('input', () => { clearTimeout(t); t = setTimeout(atualiza, 250); });
      ta.addEventListener('keydown', ev => { if (ev.key === 'Tab' && !ev.shiftKey) { ev.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); } });
      topo.querySelector('button').onclick = () => { ta.value = inicial; atualiza(); };
      atualiza();
    });
  });
})();

/* Plataforma de estudos: menu lateral, progresso, navegação entre aulas e página inicial.
   Requer _plataforma/catalogo.js carregado antes. O progresso fica no localStorage. */
(function () {
  'use strict';
  try { if (localStorage.getItem('tema') === 'claro') document.documentElement.dataset.tema = 'claro'; } catch (e) { /* ok */ }
  const C = window.CATALOGO;
  if (!C) return;

  // Raiz do site a partir do endereço deste script (funciona em file:// e em servidor)
  const meuSrc = document.currentScript.src;
  const RAIZ = meuSrc.slice(0, meuSrc.lastIndexOf('_plataforma/'));

  const CHAVE = 'plataforma-estudos-v1';
  let E;
  try { E = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { E = {}; }
  E.aulas = E.aulas || {}; E.atividades = E.atividades || {}; E.exercicios = E.exercicios || {};
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch (e) { /* sem armazenamento */ } };

  const ICONES = {
    'python-basico': '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    'git-github': '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    'web-redes': '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z"/>',
    'seguranca-basica': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    'php-web': '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/>',
    'aws-cloud': '<path d="M17.5 19H8a6 6 0 1 1 5.7-7.9A4.5 4.5 0 1 1 17.5 19z"/>',
    'pensar-antes-de-codar': '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  };
  const icone = (id, cls) => `<span class="${cls || 'ico'}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONES[id] || ICONES['python-basico']}</svg></span>`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cursos = C.cursos.slice().sort((a, b) => a.ordem - b.ordem);
  const todas = [];
  cursos.forEach(c => c.aulas.forEach((a, i) => todas.push(Object.assign({}, a, { chave: c.id + '/' + a.id, curso: c, idx: i }))));

  // Qual aula é esta página?
  const caminho = decodeURIComponent(location.href.split('#')[0].split('?')[0]);
  const atual = todas.find(a => caminho.endsWith('/' + a.arquivo) || caminho === RAIZ + a.arquivo);

  const pctCurso = c => { const n = c.aulas.length; const f = c.aulas.filter(a => E.aulas[c.id + '/' + a.id]).length; return { f, n, p: n ? Math.round(100 * f / n) : 0 }; };
  const pctGeral = () => { const f = todas.filter(a => E.aulas[a.chave]).length; return { f, n: todas.length, p: todas.length ? Math.round(100 * f / todas.length) : 0 }; };

  // ---------- Menu lateral ----------
  function montarMenu() {
    const g = pctGeral();
    const niveis = [...new Set(cursos.map(c => c.nivel))];
    const aside = document.createElement('aside');
    aside.className = 'menu-lateral';
    aside.id = 'menu-lateral';
    aside.setAttribute('aria-label', 'Cursos e aulas');
    aside.innerHTML = `
      <a class="marca" href="${RAIZ}index.html"><b>${esc(C.titulo)}</b><small>${esc(C.subtitulo || '')}</small></a>
      <button class="tema-botao" type="button">${document.documentElement.dataset.tema === 'claro' ? '🌙 Usar tema escuro' : '☀️ Usar tema claro'}</button>
      <div class="geral"><small>Seu progresso: ${g.f} de ${g.n} aulas (${g.p}%)</small><div class="barra-m"><span style="width:${g.p}%"></span></div></div>
      <nav>${niveis.map(nv => `<div class="nivel">${esc(nv)}</div>` + cursos.filter(c => c.nivel === nv).map(c => {
        const p = pctCurso(c);
        const aberto = atual && atual.curso.id === c.id;
        return `<details ${aberto ? 'open' : ''} style="--cor:${esc(c.cor)}">
          <summary>${icone(c.id)}<span class="nome">${esc(c.titulo)}</span><span class="pct">${p.f}/${p.n}</span><span class="mini"><span style="width:${p.p}%"></span></span></summary>
          <ol>${c.aulas.map(a => {
            const k = c.id + '/' + a.id; const feita = !!E.aulas[k]; const eAtual = atual && atual.chave === k;
            return `<li><a href="${RAIZ}${esc(a.arquivo)}" class="${feita ? 'feita' : ''} ${eAtual ? 'atual' : ''}" ${eAtual ? 'aria-current="page"' : ''}>
              <span class="ok" aria-hidden="true">${feita ? '✓' : ''}</span><span>${esc(a.titulo)}<small>${a.minutos ? a.minutos + ' min' : ''}${a.tipo === 'projeto' ? ' · projeto' : ''}${feita ? ' · concluída' : ''}</small></span></a></li>`;
          }).join('')}</ol></details>`;
      }).join('')).join('')}</nav>`;
    document.body.prepend(aside);
    aside.querySelector('.tema-botao').onclick = () => {
      const claro = document.documentElement.dataset.tema !== 'claro';
      try { localStorage.setItem('tema', claro ? 'claro' : 'escuro'); } catch (e) { /* ok */ }
      location.reload();
    };

    const botao = document.createElement('button');
    botao.className = 'menu-botao';
    botao.setAttribute('aria-controls', 'menu-lateral');
    botao.setAttribute('aria-expanded', 'false');
    botao.innerHTML = `<i aria-hidden="true"></i> ${atual ? esc(atual.curso.titulo) : 'Menu de cursos'}`;
    botao.addEventListener('click', () => {
      const aberto = document.body.classList.toggle('menu-aberto');
      botao.setAttribute('aria-expanded', String(aberto));
    });
    document.body.prepend(botao);
    document.addEventListener('click', ev => {
      if (document.body.classList.contains('menu-aberto') && !ev.target.closest('.menu-lateral, .menu-botao')) {
        document.body.classList.remove('menu-aberto'); botao.setAttribute('aria-expanded', 'false');
      }
    });
    document.body.classList.add('com-menu');
    const a = aside.querySelector('a.atual');
    if (a) a.scrollIntoView({ block: 'center' });
  }

  // ---------- Rodapé da aula: concluir + anterior/próxima ----------
  function montarRodapeAula() {
    if (!atual) return;
    const lista = atual.curso.aulas;
    const ant = lista[atual.idx - 1], prox = lista[atual.idx + 1];
    const box = document.createElement('section');
    box.className = 'rodape-aula';
    box.setAttribute('aria-label', 'Concluir e navegar');
    const desenha = () => {
      const feita = !!E.aulas[atual.chave];
      const seta = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d === 'e' ? '<polyline points="15 18 9 12 15 6"/>' : '<polyline points="9 18 15 12 9 6"/>'}</svg>`;
      box.style.setProperty('--cor', atual.curso.cor);
      box.innerHTML = `<div class="ra-card">
          <small class="ra-pos">${esc(atual.curso.titulo)} · aula ${atual.idx + 1} de ${lista.length}</small>
          <p class="ra-titulo">${feita ? 'Aula concluída. Bom trabalho!' : 'Terminou a aula?'}</p>
          <button class="concluir ${feita ? 'feita' : ''}" aria-pressed="${feita}">${feita ? '✓ Concluída · clique para desmarcar' : 'Marcar como concluída'}</button>
        </div>
        <nav class="navega" aria-label="Navegação entre aulas">
          ${ant ? `<a class="ant" href="${RAIZ}${esc(ant.arquivo)}">${seta('e')}<span><small>Aula anterior</small>${esc(ant.titulo)}</span></a>` : '<span></span>'}
          ${prox ? `<a class="prox" href="${RAIZ}${esc(prox.arquivo)}"><span><small>Próxima aula</small>${esc(prox.titulo)}</span>${seta('d')}</a>` : `<a class="prox" href="${RAIZ}index.html"><span><small>Fim do curso</small>Voltar ao início</span>${seta('d')}</a>`}
        </nav>`;
      box.querySelector('.concluir').onclick = () => {
        if (E.aulas[atual.chave]) delete E.aulas[atual.chave]; else E.aulas[atual.chave] = Date.now();
        salvar(); desenha(); atualizarMenu();
      };
    };
    desenha();
    const main = document.querySelector('main');
    (main ? main.parentNode : document.body).insertBefore(box, main ? main.nextSibling : null);
  }
  function atualizarMenu() {
    const velho = document.getElementById('menu-lateral');
    const aberto = document.body.classList.contains('menu-aberto');
    if (velho) velho.remove();
    document.querySelector('.menu-botao')?.remove();
    montarMenu();
    if (aberto) document.body.classList.add('menu-aberto');
  }

  // ---------- Atividades práticas marcáveis ----------
  function montarAtividades() {
    document.querySelectorAll('.atividade[data-id]').forEach(el => {
      const id = el.dataset.id;
      const l = document.createElement('label');
      l.className = 'marcar';
      l.innerHTML = `<input type="checkbox" ${E.atividades[id] ? 'checked' : ''}> Fiz esta atividade`;
      l.querySelector('input').onchange = ev => { if (ev.target.checked) E.atividades[id] = Date.now(); else delete E.atividades[id]; salvar(); };
      el.appendChild(l);
    });
  }

  // ---------- Cartão "Abra o projeto no seu computador" ----------
  // Uso: <div class="projeto-repo" data-pasta="topicos/tdd/lab" data-titulo="..."
  //        data-preparar="comandos de instalação (um por linha)" data-rodar="comandos (um por linha)"></div>
  const REPO = 'https://github.com/LuizH12380/pensar-antes-de-codar';
  const NOME_REPO = 'pensar-antes-de-codar';
  function blocoCmd(txt) {
    const linhas = txt.split('\n').map(s => s.trim()).filter(Boolean);
    return `<div class="pr-cmd"><pre><code>${linhas.map(esc).join('\n')}</code></pre><button type="button" class="pr-copiar" data-txt="${esc(linhas.join('\n'))}">Copiar</button></div>`;
  }
  function montarProjetos() {
    document.querySelectorAll('.projeto-repo[data-pasta]').forEach(el => {
      const pasta = el.dataset.pasta.replace(/^\/+|\/+$/g, '');
      const titulo = el.dataset.titulo || pasta.split('/').pop();
      const git = RAIZ + 'cursos/git-github/07-github-remotos-push-pull.html';
      let h = `<div class="pr-topo"><span class="pr-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></span>
        <div><small>Projeto desta aula</small><b>${esc(titulo)}</b><span class="pr-pasta">${esc(pasta)}/</span></div></div>
        <div class="pr-botoes">
          <a class="pr-btn" href="${REPO}/tree/main/${encodeURI(pasta)}" target="_blank" rel="noopener">Ver os arquivos no GitHub</a>
          <a class="pr-btn sec" href="${REPO}/archive/refs/heads/main.zip">Baixar tudo (.zip)</a>
        </div>
        <ol class="pr-passos">
          <li><b>Baixe o projeto</b> com o Git (ou use o botão .zip acima e extraia):${blocoCmd(`git clone ${REPO}.git\ncd ${NOME_REPO}/${pasta}`)}</li>`;
      if (el.dataset.preparar) h += `<li><b>Prepare o ambiente</b> (só na primeira vez):${blocoCmd(el.dataset.preparar)}</li>`;
      if (el.dataset.rodar) h += `<li><b>Rode e confira</b>:${blocoCmd(el.dataset.rodar)}</li>`;
      else h += `<li><b>Abra a pasta</b> no seu editor (por exemplo, <code>code .</code> no VS Code) e acompanhe a aula pelos arquivos.</li>`;
      h += `</ol><p class="pr-ajuda">Nunca usou o Git? Veja a aula <a href="${git}">GitHub: remotos, push e pull</a>. Com o .zip, a pasta fica em <code>${NOME_REPO}-main/${esc(pasta)}</code>.</p>`;
      el.innerHTML = h;
      el.querySelectorAll('.pr-copiar').forEach(b => b.onclick = () => {
        const ok = () => { b.textContent = 'Copiado!'; setTimeout(() => { b.textContent = 'Copiar'; }, 1500); };
        if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.txt).then(ok, () => {});
        else { const t = document.createElement('textarea'); t.value = b.dataset.txt; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) { /* ok */ } t.remove(); }
      });
    });
  }

  // ---------- Página inicial ----------
  function proxima() { return todas.find(a => !E.aulas[a.chave]); }
  function montarInicio(alvo) {
    const g = pctGeral(); const px = proxima();
    const comecou = g.f > 0;
    const niveis = [...new Set(cursos.map(c => c.nivel))];
    alvo.innerHTML = `
      <section class="hero">
        <div class="hero-txt"><span class="selo">Gratuito · em português · no seu ritmo</span><h1>${esc(C.titulo)}</h1><p>${esc(C.descricao || '')}</p>
          <div class="numeros"><span><b>${cursos.length}</b> cursos</span><span><b>${todas.length}</b> aulas</span><span><b>${todas.reduce((s, a) => s + (a.minutos || 0), 0) / 60 | 0} h</b> de conteúdo</span></div></div>
        <div class="anel" aria-live="polite"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" class="trilho"/><circle cx="18" cy="18" r="15.9" class="valor" stroke-dasharray="${g.p} 100"/></svg>
          <div><b>${g.p}%</b><small>${g.f} de ${g.n} aulas</small></div></div>
      </section>
      ${px ? `<div class="continuar-box" style="--cor:${px ? esc(px.curso.cor) : ''}">${px ? icone(px.curso.id, 'ico grande') : ''}<div class="cont-txt"><small>${comecou ? 'Continuar de onde parei' : 'Comece por aqui'}</small><b>${esc(px.titulo)}</b><small>${esc(px.curso.titulo)}</small></div>
        <a class="botao" href="${RAIZ}${esc(px.arquivo)}">${comecou ? 'Continuar' : 'Começar'}</a></div>`
        : '<div class="continuar-box"><div><b>Você concluiu todas as aulas.</b><small>Revise os cursos de tempos em tempos.</small></div></div>'}
      ${!comecou ? `<h2>Como funciona</h2><ol class="passos">
        <li><b>1. Escolha um curso</b>Se está começando do zero, siga a ordem dos cursos para iniciantes.</li>
        <li><b>2. Leia e pratique</b>Cada aula tem explicação, exemplos, exercícios e um quiz.</li>
        <li><b>3. Marque o que concluiu</b>O botão no fim da aula guarda seu progresso neste navegador.</li>
        <li><b>4. Construa projetos</b>Cada curso termina com um projeto prático para o seu portfólio.</li></ol>` : ''}
      ${niveis.map(nv => `<h2>${esc(nv)}</h2><div class="cursos-grade">${cursos.filter(c => c.nivel === nv).map(c => {
        const p = pctCurso(c); const prox = c.aulas.find(a => !E.aulas[c.id + '/' + a.id]) || c.aulas[0];
        const min = c.aulas.reduce((s, a) => s + (a.minutos || 0), 0);
        return `<article class="curso-card" style="--cor:${esc(c.cor)}">
          <div class="cc-topo">${icone(c.id, 'ico grande')}<span class="cc-pct">${p.p}%</span></div>
          <h3>${esc(c.titulo)}</h3><p>${esc(c.descricao)}</p>
          <div class="meta"><span>${c.aulas.length} aulas</span>${min ? `<span>~${Math.round(min / 60)} h</span>` : ''}${c.extra ? `<span>${esc(c.extra)}</span>` : ''}</div>
          <div class="barra-c" role="progressbar" aria-valuenow="${p.p}" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso em ${esc(c.titulo)}"><span style="width:${p.p}%"></span></div>
          <small>${p.f} de ${p.n} aulas concluídas</small>
          <div class="acoes"><a class="botao" href="${RAIZ}${esc(prox.arquivo)}">${p.f === 0 ? 'Começar curso' : p.f === p.n ? 'Rever curso' : 'Continuar'}</a>
          ${c.painel ? ` <a class="botao sec" href="${RAIZ}${esc(c.painel)}">Painel do curso</a>` : ''}</div></article>`;
      }).join('')}</div>`).join('')}
      <div class="ferramentas">O progresso fica salvo só neste navegador.
        <button class="botao sec" id="exportar">Exportar progresso</button>
        <label class="botao sec" for="importar" style="cursor:pointer">Importar progresso</label><input type="file" id="importar" accept="application/json" hidden>
      </div>`;
    alvo.querySelector('#exportar').onclick = () => {
      const blob = new Blob([JSON.stringify(E, null, 2)], { type: 'application/json' });
      const u = URL.createObjectURL(blob); const l = document.createElement('a');
      l.href = u; l.download = 'progresso-plataforma.json'; l.click(); URL.revokeObjectURL(u);
    };
    alvo.querySelector('#importar').onchange = ev => {
      const f = ev.target.files[0]; if (!f) return;
      f.text().then(t => { try { const o = JSON.parse(t); E = { aulas: o.aulas || {}, atividades: o.atividades || {}, exercicios: o.exercicios || {} }; salvar(); location.reload(); } catch (e) { alert('Arquivo inválido.'); } });
    };
  }

  // API usada por outros componentes (ex.: exercícios de Python)
  window.Plataforma = {
    registrarExercicio(id) { E.exercicios[id] = Date.now(); salvar(); },
    exercicioFeito(id) { return !!E.exercicios[id]; },
    raiz: RAIZ,
  };

  // No tema escuro, ajusta blocos que as aulas pintaram com cor clara fixa
  function lum(c) {
    const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    const p = m[1].split(',').map(Number); if (p.length === 4 && p[3] < 0.5) return null;
    const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(p[0]) + 0.7152 * f(p[1]) + 0.0722 * f(p[2]);
  }
  function corrigirContraste() {
    if (document.documentElement.dataset.tema === 'claro') return;
    const main = document.querySelector('main'); if (!main) return;
    const pular = 'figure, figure *, .html-lab, .html-lab *, svg, svg *, img, iframe, pre, pre *, .video-card, .video-card *';
    main.querySelectorAll('*').forEach(el => {
      if (el.matches(pular)) return;
      const l = lum(getComputedStyle(el).backgroundColor);
      if (l !== null && l > 0.55) el.style.backgroundColor = '#1C2944';
    });
    main.querySelectorAll('*').forEach(el => {
      if (el.matches(pular)) return;
      const l = lum(getComputedStyle(el).color);
      if (l !== null && l < 0.18) el.style.color = '#E6EDF3';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    montarMenu();
    corrigirContraste();
    const ini = document.getElementById('inicio');
    if (ini) { document.body.classList.add('inicio'); montarInicio(ini); }
    montarRodapeAula();
    montarAtividades();
    montarProjetos();
    // Link de dúvida já abre a issue com o nome da aula e o endereço da página
    const nomeAula = atual ? atual.titulo : document.title;
    document.querySelectorAll('a.duvida').forEach(a => {
      a.target = '_blank'; a.rel = 'noopener';
      a.href = `${REPO}/issues/new?title=${encodeURIComponent('Dúvida: ' + nomeAula)}&body=${encodeURIComponent('Aula: ' + location.href.split('#')[0] + '\n\nMinha dúvida:\n')}`;
    });
  });
})();

/* Exercícios de Python no navegador (Pyodide, rodando num Web Worker com limite de tempo).

Marcação:
<div class="py" data-id="python-basico/02-ex1" data-titulo="Exercício 1">
  <p class="py-enunciado">Enunciado…</p>
  <textarea class="py-codigo">código inicial</textarea>
  <textarea class="py-entrada">linhas para input(), opcional</textarea>
  <script type="text/x-python" class="py-testes">
assert "Olá" in saida, "Mensagem quando falha"
  </script>
  <details><summary>Ver uma solução</summary><pre><code>…</code></pre></details>
</div>

Nos testes estão disponíveis: `saida` (texto impresso pelo programa) e tudo o que o código do aluno definiu.
*/
(function () {
  'use strict';
  const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.29.5/full/';
  const LIMITE_MS = 6000;

  const HARNESS = `
import sys, io, traceback, json

_DICAS = {
    "NameError": "Um nome foi usado antes de ser criado. Confira se escreveu igual (maiúsculas contam) e se a variável foi definida antes.",
    "SyntaxError": "O Python não entendeu a escrita do código. Confira parênteses, aspas e os dois-pontos (:) no fim de if, for, while e def.",
    "IndentationError": "O recuo (espaços no início da linha) está errado. Blocos dentro de if, for, while e def precisam de 4 espaços.",
    "TypeError": "Uma operação recebeu um tipo de dado errado, por exemplo somar texto com número. Use int(), float() ou str() para converter.",
    "ValueError": "O valor não serve para essa operação, por exemplo int('abc').",
    "ZeroDivisionError": "Houve uma divisão por zero.",
    "IndexError": "Você tentou acessar uma posição que não existe na lista. Lembre que a primeira posição é 0.",
    "KeyError": "Essa chave não existe no dicionário.",
    "EOFError": "O programa pediu mais entradas (input) do que as informadas no campo Entrada.",
    "AttributeError": "Esse tipo de dado não tem esse método ou atributo.",
}

def _rodar(codigo, testes, entrada):
    linhas = iter(entrada.splitlines())
    def _input(msg=""):
        print(msg, end="")
        try:
            v = next(linhas)
        except StopIteration:
            raise EOFError("faltou entrada para o input()")
        print(v)
        return v
    buf = io.StringIO()
    velho = sys.stdout
    sys.stdout = buf
    ns = {"__name__": "__main__", "input": _input}
    erro = None
    try:
        exec(compile(codigo, "seu_codigo.py", "exec"), ns)
    except BaseException as e:
        linha = None
        if isinstance(e, SyntaxError):
            linha = e.lineno
        else:
            for fr in traceback.extract_tb(e.__traceback__):
                if fr.filename == "seu_codigo.py":
                    linha = fr.lineno
        nome = type(e).__name__
        erro = {"tipo": nome, "msg": str(e), "linha": linha, "dica": _DICAS.get(nome, "")}
    finally:
        sys.stdout = velho
    saida = buf.getvalue()
    teste = None
    if testes.strip() and erro is None:
        ns["saida"] = saida
        try:
            exec(compile(testes, "testes.py", "exec"), ns)
            teste = {"ok": True, "msg": ""}
        except AssertionError as a:
            teste = {"ok": False, "msg": str(a) or "Um dos testes não passou."}
        except Exception as e2:
            teste = {"ok": False, "msg": f"Os testes não conseguiram rodar: {type(e2).__name__}: {e2}"}
    return json.dumps({"saida": saida, "erro": erro, "teste": teste})
`;

  const WORKER_SRC = `
let py = null;
async function prepara(url, harness) {
  if (py) return py;
  importScripts(url + 'pyodide.js');
  py = await loadPyodide({ indexURL: url });
  py.runPython(harness);
  return py;
}
onmessage = async (ev) => {
  const { url, harness, codigo, testes, entrada, id } = ev.data;
  try {
    const p = await prepara(url, harness);
    const f = p.globals.get('_rodar');
    const r = f(codigo, testes, entrada);
    f.destroy();
    postMessage({ id, ok: true, r: JSON.parse(r) });
  } catch (e) {
    postMessage({ id, ok: false, erro: String(e) });
  }
};`;

  let worker = null, seq = 0;
  const pendentes = new Map();
  function novoWorker() {
    if (worker) worker.terminate();
    worker = new Worker(URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' })));
    worker.onmessage = ev => { const p = pendentes.get(ev.data.id); if (p) { pendentes.delete(ev.data.id); p.resolve(ev.data); } };
    worker.onerror = ev => { pendentes.forEach(p => p.resolve({ ok: false, erro: ev.message || 'Falha ao carregar o Python.' })); pendentes.clear(); };
  }
  let carregado = false;
  function executar(codigo, testes, entrada) {
    if (!worker) novoWorker();
    const id = ++seq;
    return new Promise(resolve => {
      // Primeira execução baixa o Python: dá mais tempo
      const limite = carregado ? LIMITE_MS : 90000;
      const t = setTimeout(() => {
        pendentes.delete(id); novoWorker(); carregado = false;
        resolve({ ok: true, r: { saida: '', erro: { tipo: 'Tempo esgotado', msg: '', linha: null, dica: 'O programa demorou demais e foi interrompido. Provavelmente há um laço infinito: confira se a condição do while muda em algum momento.' }, teste: null } });
      }, limite);
      pendentes.set(id, { resolve: v => { clearTimeout(t); carregado = true; resolve(v); } });
      worker.postMessage({ url: PYODIDE, harness: HARNESS, codigo, testes, entrada, id });
    });
  }

  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function montar(el, n) {
    const id = el.dataset.id || ('py-' + n);
    const codigoEl = el.querySelector('textarea.py-codigo');
    const entradaEl = el.querySelector('textarea.py-entrada');
    const testesEl = el.querySelector('.py-testes');
    const testes = testesEl ? testesEl.textContent : '';
    const inicial = codigoEl.value;
    const chaveRascunho = 'py-rascunho:' + id;
    try { const r = localStorage.getItem(chaveRascunho); if (r) codigoEl.value = r; } catch (e) { /* ok */ }

    // Reorganiza o bloco
    const corpo = document.createElement('div'); corpo.className = 'py-corpo';
    [...el.childNodes].forEach(nó => corpo.appendChild(nó));
    const topo = document.createElement('div'); topo.className = 'py-topo';
    const feito = window.Plataforma && window.Plataforma.exercicioFeito(id);
    topo.innerHTML = `<b>${esc(el.dataset.titulo || 'Exercício de Python')}</b><span class="py-status ${feito ? 'passou' : ''}">${feito ? '✓ Resolvido' : testes.trim() ? 'Não resolvido' : 'Experimente'}</span>`;
    el.appendChild(topo); el.appendChild(corpo);

    codigoEl.setAttribute('spellcheck', 'false');
    codigoEl.setAttribute('aria-label', 'Seu código Python');
    codigoEl.rows = Math.max(5, inicial.split('\n').length + 1);
    if (entradaEl) {
      entradaEl.setAttribute('spellcheck', 'false');
      const rot = document.createElement('label'); rot.className = 'rot'; rot.textContent = 'Entrada (o que o usuário digitaria no input(), uma resposta por linha):';
      entradaEl.id = entradaEl.id || ('ent-' + n); rot.htmlFor = entradaEl.id;
      entradaEl.before(rot);
    }
    const botoes = document.createElement('div'); botoes.className = 'py-botoes';
    botoes.innerHTML = `<button class="prim" data-acao="rodar">▶ Executar${testes.trim() ? ' e verificar' : ''}</button><button data-acao="limpar">Recomeçar</button>`;
    const saida = document.createElement('pre'); saida.className = 'py-saida'; saida.setAttribute('aria-live', 'polite'); saida.textContent = 'A saída do programa aparece aqui. Atalho: Ctrl+Enter.';
    const res = document.createElement('div'); res.className = 'py-resultado'; res.hidden = true; res.setAttribute('role', 'status');
    const ref = (entradaEl || codigoEl).nextSibling;
    corpo.insertBefore(botoes, ref); corpo.insertBefore(saida, ref); corpo.insertBefore(res, ref);

    codigoEl.addEventListener('keydown', ev => {
      if (ev.key === 'Tab' && !ev.shiftKey) {
        ev.preventDefault();
        const s = codigoEl.selectionStart, f = codigoEl.selectionEnd;
        codigoEl.setRangeText('    ', s, f, 'end');
      }
      if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); rodar(); }
    });
    codigoEl.addEventListener('input', () => { try { localStorage.setItem(chaveRascunho, codigoEl.value); } catch (e) { /* ok */ } });

    const btRodar = botoes.querySelector('[data-acao=rodar]');
    async function rodar() {
      btRodar.disabled = true; btRodar.textContent = carregado ? 'Executando…' : 'Carregando o Python (só na primeira vez)…';
      res.hidden = true;
      const r = await executar(codigoEl.value, testes, entradaEl ? entradaEl.value : '');
      btRodar.disabled = false; btRodar.textContent = '▶ Executar' + (testes.trim() ? ' e verificar' : '');
      if (!r.ok) {
        saida.textContent = '';
        res.hidden = false; res.className = 'py-resultado info';
        res.textContent = 'Não foi possível carregar o Python. Verifique a conexão com a internet e tente de novo.';
        return;
      }
      const { saida: txt, erro, teste } = r.r;
      saida.textContent = txt || (erro ? '' : '(o programa não imprimiu nada)');
      if (erro) {
        res.hidden = false; res.className = 'py-resultado erro';
        res.innerHTML = `<b>${esc(erro.tipo)}${erro.linha ? ' na linha ' + erro.linha : ''}</b>${erro.msg ? ': ' + esc(erro.msg) : ''}${erro.dica ? '<br>' + esc(erro.dica) : ''}`;
      } else if (teste) {
        res.hidden = false;
        if (teste.ok) {
          res.className = 'py-resultado ok'; res.innerHTML = '<b>✓ Correto!</b> Todos os testes passaram.';
          if (window.Plataforma) window.Plataforma.registrarExercicio(id);
          const st = topo.querySelector('.py-status'); st.textContent = '✓ Resolvido'; st.classList.add('passou');
        } else {
          res.className = 'py-resultado erro'; res.innerHTML = '<b>Quase.</b> ' + esc(teste.msg);
        }
      }
    }
    btRodar.onclick = rodar;
    botoes.querySelector('[data-acao=limpar]').onclick = () => {
      codigoEl.value = inicial; try { localStorage.removeItem(chaveRascunho); } catch (e) { /* ok */ }
      saida.textContent = 'A saída do programa aparece aqui. Atalho: Ctrl+Enter.'; res.hidden = true;
    };
  }

  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('.py').forEach(montar));
})();

/* Exercícios de PHP no navegador (php-wasm, PHP 8.0, um interpretador novo por execução, com limite de 3 s).

Marcação:
<div class="php" data-id="php-web/02-ex1" data-titulo="Exercício 1"
     data-get='{"id":"7"}' data-post='{"nome":"Ana"}'>   (opcionais: preenchem $_GET/$_POST)
  <p class="php-enunciado">Enunciado…</p>
  <textarea class="php-codigo"><?php
echo "Olá";</textarea>
  <script type="text/x-php" class="php-testes">
confere(trim($saida) === "Olá", "A saída deveria ser exatamente Olá");
  </script>
  <details><summary>Ver uma solução</summary><pre><code>…</code></pre></details>
</div>

Adicione data-sqlite ao div para ter PDO com SQLite (use new PDO('sqlite::memory:')).
Nos testes há: $saida (o que o código imprimiu), as variáveis e funções do aluno, e confere($condicao, $mensagem).
Usa as mesmas classes visuais dos exercícios de Python (.py-*).
*/
(function () {
  'use strict';
  const PHPWASM = 'https://cdn.jsdelivr.net/npm/php-wasm@0.2.0/PhpWeb.mjs';
  const SQLITE = 'https://cdn.jsdelivr.net/npm/php-wasm-sqlite@0.2.0/index.mjs';
  
  const b64 = s => btoa(unescape(encodeURIComponent(s)));
  const MARCA = '@@RESULTADO@@';

  function montarScript(codigo, testes, get, post) {
    return `<?php
error_reporting(E_ALL);
class __TempoEsgotado extends Error {}
function __instrumenta(string $c): string {
    $t = token_get_all($c); $out = ''; $n = count($t); $bd = 0; $doPilha = []; $doWhile = false;
    $txt = function ($x) { return is_array($x) ? $x[1] : $x; };
    $abre = function ($x) { return $x === '{' || (is_array($x) && in_array($x[0], [T_CURLY_OPEN, T_DOLLAR_OPEN_CURLY_BRACES], true)); };
    for ($i = 0; $i < $n; $i++) {
        $tok = $t[$i]; $s = $txt($tok); $id = is_array($tok) ? $tok[0] : null;
        if ($abre($tok)) { $bd++; $out .= $s; continue; }
        if ($s === '}') { $out .= $s; $bd--; if ($doPilha && end($doPilha) === $bd + 1) { array_pop($doPilha); $doWhile = true; } continue; }
        $out .= $s;
        if (in_array($id, [T_WHILE, T_FOR, T_FOREACH], true)) {
            if ($id === T_WHILE && $doWhile) { $doWhile = false; continue; }
            $d = 0; $i++;
            for (; $i < $n; $i++) { $x = $txt($t[$i]); $out .= $x; if ($x === '(') $d++; elseif ($x === ')') { $d--; if ($d === 0) break; } }
            $j = $i + 1; $ws = '';
            while ($j < $n && is_array($t[$j]) && in_array($t[$j][0], [T_WHITESPACE, T_COMMENT, T_DOC_COMMENT], true)) { $ws .= $t[$j][1]; $j++; }
            $nx = $j < $n ? $txt($t[$j]) : '';
            if ($nx === ';') { $out .= $ws . '{ $__tk = 0; }'; $i = $j; }
            elseif ($nx === '{') { $out .= $ws . '{ $__tk = 0;'; $i = $j; $bd++; }
        } elseif ($id === T_DO) {
            $j = $i + 1; $ws = '';
            while ($j < $n && is_array($t[$j]) && $t[$j][0] === T_WHITESPACE) { $ws .= $t[$j][1]; $j++; }
            if ($j < $n && $t[$j] === '{') { $out .= $ws . '{ $__tk = 0;'; $i = $j; $bd++; $doPilha[] = $bd; }
        } elseif ($s !== '' && trim($s) !== '' && $id !== T_COMMENT) { $doWhile = $doWhile && false; }
    }
    return $out;
}

$__ini = microtime(true);
register_tick_function(function () use ($__ini) { if (microtime(true) - $__ini > 3) { throw new __TempoEsgotado('tempo'); } });
$__avisos = [];
set_error_handler(function ($n, $msg, $arq, $linha) use (&$__avisos) {
    $tipos = [E_WARNING => 'Warning', E_NOTICE => 'Notice', E_DEPRECATED => 'Deprecated', E_USER_WARNING => 'Warning', E_USER_NOTICE => 'Notice'];
    $__avisos[] = ['tipo' => $tipos[$n] ?? 'Aviso', 'msg' => $msg, 'linha' => $linha];
    return true;
});
class __FalhaTeste extends Exception {}
function confere($cond, $msg = 'Um dos testes não passou.') { if (!$cond) { throw new __FalhaTeste($msg); } }
$_GET = json_decode(base64_decode('${b64(JSON.stringify(get || {}))}'), true) ?: [];
$_POST = json_decode(base64_decode('${b64(JSON.stringify(post || {}))}'), true) ?: [];
$_REQUEST = array_merge($_GET, $_POST);
$__codigo = base64_decode('${b64(codigo)}');
$__erro = null;
ob_start();
try {
    eval('declare(ticks=1); ?>' . __instrumenta($__codigo));
} catch (ParseError $e) {
    $__erro = ['tipo' => 'ParseError (erro de sintaxe)', 'msg' => $e->getMessage(), 'linha' => $e->getLine()];
} catch (__TempoEsgotado $e) {
    $__erro = ['tipo' => 'Tempo esgotado', 'msg' => 'o programa rodou por mais de 3 segundos e foi interrompido', 'linha' => null];
} catch (Throwable $e) {
    $__erro = ['tipo' => get_class($e), 'msg' => $e->getMessage(), 'linha' => $e->getLine()];
}
$saida = ob_get_clean();
$__teste = null;
$__testes = base64_decode('${b64(testes || '')}');
if (trim($__testes) !== '' && $__erro === null) {
    try {
        $__ini = microtime(true);
        eval($__testes);
        $__teste = ['ok' => true, 'msg' => ''];
    } catch (__FalhaTeste $f) {
        $__teste = ['ok' => false, 'msg' => $f->getMessage()];
    } catch (Throwable $t) {
        $__teste = ['ok' => false, 'msg' => 'Os testes não conseguiram rodar: ' . get_class($t) . ': ' . $t->getMessage()];
    }
}
restore_error_handler();
echo "\\n${MARCA}" . json_encode(['saida' => $saida, 'erro' => $__erro, 'avisos' => $__avisos, 'teste' => $__teste], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
`;
  }

  const DICAS = {
    'ParseError (erro de sintaxe)': 'O PHP não entendeu a escrita do código. Confira ponto e vírgula no fim das linhas, aspas, parênteses e chaves { }.',
    'Error': 'Erro ao executar: muitas vezes é uma função ou classe que não existe ou foi escrita diferente.',
    'TypeError': 'Uma função recebeu um tipo de dado diferente do esperado (por exemplo texto onde devia ser número).',
    'Tempo esgotado': 'Provavelmente há um laço infinito: confira se a condição do while/for muda em algum momento.',
    'DivisionByZeroError': 'Houve uma divisão por zero.',
    'ArgumentCountError': 'A função foi chamada com a quantidade errada de argumentos.',
    'Undefined variable': 'Uma variável foi usada antes de receber valor. Em PHP toda variável começa com $ e diferencia maiúsculas.',
    'Undefined array key': 'Essa chave não existe no array. Use isset($arr["chave"]) ou ?? para ter um valor padrão.',
  };

  // Cada execução usa um PHP novo (estado limpo, sem "Cannot redeclare"). Roda na página;
  // laços infinitos são interrompidos pela trava de tempo injetada no script.
  let modulo = null, sqlite = null, carregado = false;
  async function executar(script, comBanco) {
    try {
      if (!modulo) modulo = await import(PHPWASM);
      if (comBanco && !sqlite) sqlite = (await import(SQLITE)).default;
      const php = new modulo.PhpWeb(comBanco ? { version: '8.0', sharedLibs: [sqlite] } : { version: '8.0' });
      let saida = '';
      php.addEventListener('output', e => { saida += e.detail.join(''); });
      php.addEventListener('error', e => { saida += e.detail.join(''); });
      await php.binary;
      await php.run(script);
      carregado = true;
      return { ok: true, saida };
    } catch (e) { return { ok: false, erro: String(e) }; }
  }

  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dicaPara = (tipo, msg) => DICAS[tipo] || Object.keys(DICAS).filter(k => msg && msg.includes(k)).map(k => DICAS[k])[0] || '';

  function montar(el, n) {
    el.classList.add('py');
    const id = el.dataset.id || ('php-' + n);
    const codigoEl = el.querySelector('textarea.php-codigo');
    const testesEl = el.querySelector('.php-testes');
    const testes = testesEl ? testesEl.textContent : '';
    let get = {}, post = {};
    try { get = JSON.parse(el.dataset.get || '{}'); post = JSON.parse(el.dataset.post || '{}'); } catch (e) { /* ok */ }
    const inicial = codigoEl.value;
    const chave = 'php-rascunho:' + id;
    try { const r = localStorage.getItem(chave); if (r) codigoEl.value = r; } catch (e) { /* ok */ }

    codigoEl.classList.add('py-codigo');
    el.querySelectorAll('.php-enunciado').forEach(p => p.classList.add('py-enunciado'));
    const corpo = document.createElement('div'); corpo.className = 'py-corpo';
    [...el.childNodes].forEach(no => corpo.appendChild(no));
    const topo = document.createElement('div'); topo.className = 'py-topo';
    const feito = window.Plataforma && window.Plataforma.exercicioFeito(id);
    topo.innerHTML = `<b>${esc(el.dataset.titulo || 'Exercício de PHP')}</b><span class="py-status ${feito ? 'passou' : ''}">${feito ? '✓ Resolvido' : testes.trim() ? 'Não resolvido' : 'Experimente'}</span>`;
    el.append(topo, corpo);
    if (Object.keys(get).length || Object.keys(post).length) {
      const info = document.createElement('p'); info.className = 'rot';
      info.innerHTML = 'Dados simulados da requisição: ' + (Object.keys(get).length ? `<code>$_GET = ${esc(JSON.stringify(get))}</code> ` : '') + (Object.keys(post).length ? `<code>$_POST = ${esc(JSON.stringify(post))}</code>` : '');
      codigoEl.after(info);
    }

    codigoEl.setAttribute('spellcheck', 'false');
    codigoEl.setAttribute('aria-label', 'Seu código PHP');
    codigoEl.rows = Math.max(5, inicial.split('\n').length + 1);
    const botoes = document.createElement('div'); botoes.className = 'py-botoes';
    botoes.innerHTML = `<button class="prim" data-acao="rodar">▶ Executar${testes.trim() ? ' e verificar' : ''}</button><button data-acao="limpar">Recomeçar</button>`;
    const saidaEl = document.createElement('pre'); saidaEl.className = 'py-saida'; saidaEl.setAttribute('aria-live', 'polite'); saidaEl.textContent = 'A saída do programa aparece aqui. Atalho: Ctrl+Enter.';
    const res = document.createElement('div'); res.className = 'py-resultado'; res.hidden = true; res.setAttribute('role', 'status');
    const ref = (el.querySelector('p.rot') || codigoEl).nextSibling;
    corpo.insertBefore(botoes, ref); corpo.insertBefore(saidaEl, ref); corpo.insertBefore(res, ref);

    codigoEl.addEventListener('keydown', ev => {
      if (ev.key === 'Tab' && !ev.shiftKey) { ev.preventDefault(); codigoEl.setRangeText('    ', codigoEl.selectionStart, codigoEl.selectionEnd, 'end'); }
      if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); rodar(); }
    });
    codigoEl.addEventListener('input', () => { try { localStorage.setItem(chave, codigoEl.value); } catch (e) { /* ok */ } });

    const bt = botoes.querySelector('[data-acao=rodar]');
    async function rodar() {
      bt.disabled = true; bt.textContent = carregado ? 'Executando…' : 'Carregando o PHP (só na primeira vez)…';
      res.hidden = true;
      const r = await executar(montarScript(codigoEl.value, testes, get, post), el.hasAttribute('data-sqlite'));
      bt.disabled = false; bt.textContent = '▶ Executar' + (testes.trim() ? ' e verificar' : '');
      if (r.tempo) {
        saidaEl.textContent = '';
        res.hidden = false; res.className = 'py-resultado erro';
        res.innerHTML = '<b>Tempo esgotado</b><br>O programa demorou demais e foi interrompido. Provavelmente há um laço infinito: confira se a condição do while/for muda em algum momento.';
        return;
      }
      if (!r.ok) { saidaEl.textContent = ''; res.hidden = false; res.className = 'py-resultado info'; res.textContent = 'Não foi possível carregar o PHP. Verifique a conexão com a internet e tente de novo.'; return; }
      const i = r.saida.lastIndexOf(MARCA);
      if (i < 0) { saidaEl.textContent = r.saida; res.hidden = false; res.className = 'py-resultado erro'; res.innerHTML = '<b>Erro fatal</b><br>O PHP parou antes de terminar. Confira a mensagem acima.'; return; }
      let d; try { d = JSON.parse(r.saida.slice(i + MARCA.length)); } catch (e) { d = { saida: r.saida.slice(0, i) }; }
      saidaEl.textContent = d.saida || (d.erro ? '' : '(o programa não imprimiu nada)');
      const avisos = (d.avisos || []).map(a => `<div><b>${esc(a.tipo)} na linha ${a.linha}</b>: ${esc(a.msg)}${dicaPara(a.tipo, a.msg) ? '<br>' + esc(dicaPara(a.tipo, a.msg)) : ''}</div>`).join('');
      if (d.erro) {
        res.hidden = false; res.className = 'py-resultado erro';
        res.innerHTML = `<b>${esc(d.erro.tipo)}${d.erro.linha ? ' na linha ' + d.erro.linha : ''}</b>: ${esc(d.erro.msg)}${dicaPara(d.erro.tipo, d.erro.msg) ? '<br>' + esc(dicaPara(d.erro.tipo, d.erro.msg)) : ''}${avisos}`;
      } else if (d.teste) {
        res.hidden = false;
        if (d.teste.ok) {
          res.className = 'py-resultado ok'; res.innerHTML = '<b>✓ Correto!</b> Todos os testes passaram.' + (avisos ? '<br>Mas atenção aos avisos:' + avisos : '');
          if (window.Plataforma) window.Plataforma.registrarExercicio(id);
          const st = topo.querySelector('.py-status'); st.textContent = '✓ Resolvido'; st.classList.add('passou');
        } else { res.className = 'py-resultado erro'; res.innerHTML = '<b>Quase.</b> ' + esc(d.teste.msg) + avisos; }
      } else if (avisos) { res.hidden = false; res.className = 'py-resultado info'; res.innerHTML = avisos; }
    }
    bt.onclick = rodar;
    botoes.querySelector('[data-acao=limpar]').onclick = () => {
      codigoEl.value = inicial; try { localStorage.removeItem(chave); } catch (e) { /* ok */ }
      saidaEl.textContent = 'A saída do programa aparece aqui. Atalho: Ctrl+Enter.'; res.hidden = true;
    };
  }

  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('div.php').forEach(montar));
})();

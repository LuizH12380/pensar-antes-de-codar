# Brief: escrever um curso para iniciantes na plataforma "Do Zero ao Dev"

Público: **pessoas que estão começando do zero** na programação (podem nunca ter programado). Tudo em **português do Brasil**, tom acolhedor e direto, frases curtas, sem jargão sem explicação. Cada termo técnico novo é explicado na primeira vez em que aparece.

## Antes de começar, leia

- Aula modelo (siga a mesma estrutura, tom e componentes): `~/Estudos/cursos/python-basico/01-o-que-e-programar.html`
- Lista de aulas do seu curso (ids, títulos, arquivos, minutos): `~/Estudos/cursos/<curso>/curso.json`. **Não mude ids, arquivos nem a ordem.** Pode ajustar levemente um título se melhorar, mantendo o sentido.
- Componentes disponíveis: `~/Estudos/_plataforma/python.js` (exercício de Python com correção automática), `~/Estudos/_plataforma/html-lab.js` (editor de HTML/CSS ao vivo), `~/Estudos/_plataforma/plataforma.css` (estilos), `~/Estudos/_compartilhado/estilo.css` e `quiz.js`. Leia os comentários no topo de cada JS para a marcação. **Não altere esses arquivos.** Se precisar de estilo novo, use um `<style>` pequeno na própria página.

## Cada aula (arquivo `cursos/<curso>/<id>.html`)

Estrutura fixa (igual ao modelo):
1. `<head>` com `../../_compartilhado/estilo.css` e `../../_plataforma/plataforma.css`.
2. Capa: `<p class="serie">Nome do curso · Aula N de T</p>`, título, lead com o objetivo da aula.
3. Sumário.
4. Seções numeradas, com explicação clara, exemplos concretos do dia a dia, e caixas: `.ideia` (ideia central), `.analogia` (pelo menos uma por aula), `.armadilha` (erros comuns).
5. Pelo menos **1 diagrama ou ilustração** quando ajudar (SVG em `assets/`, gerado com `python3 ~/Estudos/_compartilhado/mermaid_svg.py in.mmd out.svg` usando a primeira linha `%%{init...}%%` de `~/Estudos/SDD-OpenSpec/assets/ciclo-openspec.mmd`, ou SVG escrito à mão). Com `alt` e `figcaption`.
6. **Prática**, que é o mais importante:
   - Curso de Python: em cada aula, **3 a 5 exercícios** `.py` com testes automáticos (`<script type="text/x-python" class="py-testes">`), do mais fácil ao mais difícil, cada um com `<details>` de dica e `<details>` de solução. Use `textarea.py-entrada` quando o exercício usar `input()`. Teste cada solução de verdade rodando o código com o Python do venv antes de publicar (os testes recebem `saida` e as variáveis/funções do aluno).
   - Outros cursos: use `.py` quando fizer sentido (ex.: segurança: hash de senha com `hashlib`, SQL injection com `sqlite3` — ambos funcionam no Pyodide; web: montar/ler JSON, URL), `.html-lab` em HTML/CSS, e **atividades práticas** `<div class="atividade" data-id="<curso>/<id>-atN">` com passo a passo para fazer no próprio computador (terminal, git, navegador, DevTools), dizendo o que a pessoa deve ver como resultado.
   - `data-id` dos exercícios e atividades: `<curso>/<id-da-aula>-exN` / `-atN`, únicos.
7. Seção **Vídeos e leituras**: 1 a 3 vídeos (preferir em português, de canais conhecidos como Curso em Vídeo, Fabio Akita, Rocketseat, Filipe Deschamps, Mozilla, Google, etc.) no formato `.videos-grade` + `.video-card` do modelo, e 1 a 3 leituras (de preferência documentação oficial ou MDN em português). **Todo vídeo verificado** com `curl -s "https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json"` (use título e canal devolvidos; descarte se não responder). Todo link aberto para confirmar. Nunca invente URL, nome, dado ou citação.
8. Quiz de **5 perguntas** (`.quiz` com `data-certa` e `data-porque`; 4 opções com tamanho e estilo parecidos; varie a posição da certa) e `<p>Placar: <span id="placar"></span></p>` antes.
9. Rodapé `<footer class="fim">Dúvidas? <a class="duvida" href="https://github.com/LuizH12380/pensar-antes-de-codar/issues/new">Tirar dúvida ou avisar erro no GitHub</a>.</footer>`. Projeto para baixar e rodar: use o cartão `<div class="projeto-repo" data-pasta="..." data-titulo="..." data-preparar="..." data-rodar="..."></div>` (ver `plataforma.js`).
10. No fim do `<body>`, nesta ordem: `../../_plataforma/catalogo.js`, `../../_plataforma/plataforma.js`, `../../_plataforma/python.js` (se usar `.py`), `../../_plataforma/html-lab.js` (se usar `.html-lab`), `../../_compartilhado/quiz.js`. A plataforma já adiciona o menu lateral, o botão "Concluir aula" e anterior/próxima: **não** crie navegação própria.

Aulas de **projeto** (id com "projeto"): enunciado do projeto, requisitos claros (o que precisa funcionar), passo a passo sugerido em etapas, critérios de "pronto", ideias para ir além, e como publicar no GitHub quando fizer sentido. Para Python, inclua um esqueleto em `.py` e testes parciais.

Tamanho: aulas de 15 a 35 min de leitura + prática. Didática primeiro: um conceito por vez, exemplo antes da regra, progressão do fácil ao difícil, e reforço do que veio na aula anterior.

## Segurança e ética

- Em segurança, ensine ataque **só para entender a defesa**, com exemplos em ambiente próprio (ex.: banco SQLite em memória no navegador). Nada de instruções para atacar sistemas de terceiros. Deixe claro que testar sistemas sem autorização é crime.
- Não use dados reais de pessoas ou empresas.

## Verificação obrigatória antes de terminar

- Rode com Playwright (Python do venv `~/.local/share/estudos-venv/bin/python`, já instalado; **não reinstale nem limpe o Playwright**) cada página do seu curso via `file://`: sem erro de console, imagens carregando, quiz respondendo.
- Para o curso de Python (e qualquer `.py` com testes), rode no navegador headless **a solução de cada exercício** e confirme "Correto!" (o primeiro carregamento do Pyodide demora até ~60 s; depois é rápido). Ver como fazer em: clicar `button.prim` dentro do `.py` e esperar `.py-resultado:not([hidden])`.
- Depois rode `python3 ~/Estudos/_plataforma/gerar_catalogo.py` e confirme que não há aviso de aula faltando do seu curso.

## Resposta final

Só: aulas entregues, número de exercícios/atividades/vídeos por aula, o que verificou e o que não conseguiu verificar. Trabalhe **apenas** dentro de `~/Estudos/cursos/<seu-curso>/`.

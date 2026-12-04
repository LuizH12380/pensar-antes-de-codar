# Brief para criar um tópico de estudo

Você está montando material de estudo em **português do Brasil** para um desenvolvedor de software. Ele já estudou Spec-Driven Development (SDD) e OpenSpec. Os novos tópicos completam essa base de "pensar e organizar antes de codar". Material de referência pronto, para copiar o padrão:

- Aula modelo: `~/Estudos/SDD-OpenSpec/aula-01-sdd.html` (leia inteira antes de começar; siga a mesma estrutura e o mesmo tom)
- CSS e quiz compartilhados: `~/Estudos/_compartilhado/estilo.css` e `quiz.js` (NÃO copie nem altere; referencie com `../../_compartilhado/estilo.css` e `../../_compartilhado/quiz.js`)
- Diagramas: `python3 ~/Estudos/_compartilhado/mermaid_svg.py entrada.mmd saida.svg` gera SVG. Use a primeira linha `%%{init: ...}%%` de `~/Estudos/SDD-OpenSpec/assets/ciclo-openspec.mmd` para manter as cores. Prefira diagramas verticais (TB) ou horizontais curtos; nada com letra minúscula.

## O que entregar por tópico, em `~/Estudos/topicos/<slug>/`

1. **`aula.html`**: aula de 30–50 min de leitura. Estrutura igual à modelo:
   - capa (série "Trilha Pensar antes de codar · <Grupo>"), lead com o objetivo da aula, sumário
   - seções numeradas com: ideia central (`.ideia`), uma analogia (`.analogia`), exemplos concretos de software, armadilhas (`.armadilha`), pelo menos 1 diagrama SVG em `assets/` (com `alt` e `figcaption`)
   - uma seção **"Ligação com SDD/OpenSpec"** explicando como o assunto se encaixa no que ele já estudou
   - seção **"Vídeos"**: cada vídeo como cartão com miniatura `https://img.youtube.com/vi/<ID>/hqdefault.jpg` (imagem com link que abre em nova aba `target="_blank" rel="noopener"`), título, canal, idioma, duração se souber, e 1 frase de por que assistir. NÃO use iframe (não funciona abrindo o arquivo local).
   - seção **"Leituras"**: artigos/livros/docs com autor, link e 1 frase.
   - exercício prático (`.pratica`) com 2 dicas progressivas e uma resposta exemplo em `<details>`
   - quiz com 5 perguntas (formato `.quiz data-certa data-porque` igual à modelo; as 4 opções com tamanho e estilo parecidos; varie a posição da certa)
   - rodapé: "Dúvidas? Pergunte ao Professor no chat." + link `../../painel.html` ("Voltar ao painel")
   - Use CSS inline mínimo só se precisar de algo novo (ex.: grade de cartões de vídeo). Pode adicionar um `<style>` pequeno na página.
2. **`topico.json`** (UTF-8), exatamente neste formato:
```json
{
  "id": "<slug>",
  "titulo": "Nome curto",
  "subtitulo": "frase de 1 linha",
  "grupo": "<Grupo>",
  "ordem": <número dado abaixo>,
  "prioridade": "alta|média|complementar",
  "tempo_min": 45,
  "resumo": "2 frases sobre o que é e por que importa",
  "aula": "topicos/<slug>/aula.html",
  "videos": [{"titulo": "", "canal": "", "url": "https://www.youtube.com/watch?v=ID", "id": "ID", "idioma": "pt|en", "duracao": "12 min", "por_que": ""}],
  "leituras": [{"titulo": "", "autor": "", "url": "", "tipo": "artigo|livro|doc|guia", "por_que": ""}],
  "praticas": [{"titulo": "", "descricao": ""}],
  "cards": [{"frente": "", "verso": ""}]
}
```
   - `cards`: 12–18 flashcards, um fato por cartão, frente com pergunta específica, verso curto (HTML simples permitido: `<b>`, `<code>`, `<br>`).
   - `praticas`: 1–3 atividades (o exercício da aula e, se fizer sentido, aplicar no laboratório `~/Estudos/SDD-OpenSpec/laboratorio/todo-app`, um projeto com OpenSpec já configurado — NÃO altere esse laboratório).

## Regras de qualidade (obrigatórias)

- **Vídeos: 2 a 4 por tópico, todos verificados.** Para cada um, confirme que existe com `curl -s "https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json"` e use o título e o canal que a resposta devolver. Se não responder JSON, descarte. Prefira palestras e canais reconhecidos (conferências, autores dos conceitos). Inclua pelo menos 1 em português quando existir um bom; se não existir, tudo bem só inglês (marque o idioma).
- **Leituras: 3 a 5 por tópico**, priorizando a fonte original (ex.: Dan North para BDD, Michael Nygard para ADR, Martin Fowler, Thoughtworks, documentação oficial, Anthropic). Abra cada link (WebFetch ou curl) para confirmar que existe. Nunca invente URL, autor, livro ou citação.
- Fatos e datas só se você conferiu. Na dúvida, não afirme.
- Texto direto, frases curtas, sem enrolação. Termos técnicos em inglês com explicação em português na primeira vez.
- Não instale nada globalmente. Se o tópico pedir código executável, use Python do venv `~/.local/share/estudos-venv/bin/python` (pode instalar pacotes nele com `VIRTUAL_ENV=~/.local/share/estudos-venv uv pip install <pacote>`), e rode de verdade antes de pôr na aula.
- Antes de terminar, confira com o navegador headless (Playwright já instalado no venv) que cada `aula.html` abre sem erro de console, que as imagens/SVG carregam e que o quiz responde. E valide o `topico.json` com `python3 -m json.tool`.

## Resposta final

Responda só com: tópicos entregues, contagem de vídeos/leituras/cards por tópico, qualquer coisa que não conseguiu verificar e qualquer pacote instalado no venv. Sem colar o conteúdo.

# Pensar antes de codar

Trilha de estudos em português sobre como **pensar, especificar e organizar o trabalho antes de escrever código**, especialmente quando se programa com agentes de IA.

O ponto de partida é o **Spec-Driven Development (SDD)** com **OpenSpec**. Os outros temas completam essa base.

**Abrir o painel:** [luizh12380.github.io/pensar-antes-de-codar](https://luizh12380.github.io/pensar-antes-de-codar/) ou, localmente, `painel.html` no navegador.

## Conteúdo

| # | Tópico | Grupo |
|---|---|---|
| 1 | SDD + OpenSpec | Base do SDD |
| 2 | BDD (Behavior-Driven Development) | Base do SDD |
| 3 | Context engineering para agentes de IA | Decisões e contexto |
| 4 | Engenharia de requisitos | Requisitos e escrita |
| 5 | Fatiamento vertical | Requisitos e escrita |
| 6 | ADR (Architecture Decision Records) | Decisões e contexto |
| 7 | TDD (Test-Driven Development) | Base do SDD |
| 8 | DDD estratégico | Modelagem e organização |
| 9 | Docs as Code | Decisões e contexto |
| 10 | Escrita técnica clara | Requisitos e escrita |
| 11 | Pensamento sistêmico | Modelagem e organização |
| 12 | PARA e Zettelkasten | Modelagem e organização |

Cada tópico tem:

- uma aula em HTML, com diagramas, armadilhas comuns, exercício com dicas e quiz de 5 perguntas
- vídeos e leituras recomendados, com os links conferidos
- flashcards (no campo `cards` de cada `topico.json`)

## Painel de estudos

`painel.html` reúne os tópicos num só lugar:

- mostra o progresso geral e o de cada tópico
- tem o botão "continuar de onde parei", que leva ao próximo item pendente
- reúne vídeos e leituras de todos os tópicos
- tem um campo de anotações por tópico

O progresso fica salvo no `localStorage` do navegador. Para levá-lo a outro navegador, use os botões **Exportar** e **Importar**.

## Laboratórios

| Laboratório | Onde | Como rodar |
|---|---|---|
| OpenSpec | `SDD-OpenSpec/laboratorio/todo-app` | Requer o [OpenSpec](https://github.com/Fission-AI/OpenSpec) (Node 22.20+). Use `openspec list --specs`, `openspec validate`… |
| BDD (behave) | `topicos/bdd/lab` | `pip install behave` e depois `behave` dentro da pasta |
| TDD (pytest) | `topicos/tdd/lab` | `pip install pytest` e depois `python rodar_passos.py` |

As instruções completas estão em cada aula.

## Estrutura

```
painel.html                 painel gerado (não editar à mão)
SDD-OpenSpec/               aulas 1 e 2, folha de cola, mapa mental, laboratório
topicos/<slug>/             aula.html, topico.json, assets/ e, quando existe, lab/
_compartilhado/
  estilo.css, quiz.js       visual e quiz usados por todas as aulas
  gerar_painel.py           regenera painel.html a partir dos topico.json
  gerar_site.py             gera uma versão plana para hospedagem estática
  BRIEF.md                  padrão para criar um tópico novo
```

## Adicionar ou alterar um tópico

1. Crie `topicos/<slug>/aula.html` e `topicos/<slug>/topico.json` seguindo `_compartilhado/BRIEF.md`.
2. Rode `python3 _compartilhado/gerar_painel.py`.
3. Abra um pull request.

## Observações

- Os vídeos e leituras são de terceiros; os direitos são dos respectivos autores. Os links foram conferidos em dezembro de 2026.
- O material foi produzido com apoio de IA e revisado. Se encontrar um erro, abra uma issue.

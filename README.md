# Do Zero ao Dev

Plataforma de estudos gratuita, em português, para quem quer **começar na programação** e para quem quer **programar melhor com IA**.

**Acesse:** [luizh12380.github.io/pensar-antes-de-codar](https://luizh12380.github.io/pensar-antes-de-codar/). Também funciona offline: basta abrir `index.html` no navegador. Os exercícios de Python precisam de internet para carregar o Python na primeira vez.

## Cursos

### Para quem está começando

| Curso | Aulas | Prática |
|---|---|---|
| Lógica e programação com Python | 9 | Exercícios que rodam no navegador e são corrigidos na hora |
| Terminal, Git e GitHub | 9 | Atividades no seu computador e um repositório publicado |
| Web e redes | 8 | Editor de HTML e CSS com resultado ao vivo e uma página publicada |
| Segurança básica | 8 | Ataque e defesa simulados no navegador e uma auditoria de segurança |
| PHP para sistemas web | 15 | Exercícios de PHP 8 no navegador (com banco SQLite) e um CRUD completo |

### Avançado: Pensar antes de codar

SDD com OpenSpec, BDD, TDD, context engineering, engenharia de requisitos, fatiamento vertical, ADR, DDD estratégico, Docs as Code, escrita técnica, pensamento sistêmico e PARA/Zettelkasten. São 13 aulas, com vídeos, leituras, laboratórios e um [painel próprio](painel.html).

## Como funciona

- **Menu lateral:** mostra os cursos e as aulas, e marca o que você já concluiu.
- **Cada aula** tem explicação com exemplos, analogias, erros comuns, exercícios, atividades práticas, vídeos, leituras e um quiz.
- **Progresso:** fica no seu navegador (`localStorage`). Para levá-lo a outro navegador, use **Exportar/Importar** na página inicial.
- **Exercícios de Python:** rodam com [Pyodide](https://pyodide.org/) num Web Worker. Há limite de tempo, então um laço infinito não trava a página.

## Estrutura

```
index.html                  página inicial da plataforma
cursos/<curso>/             curso.json (lista de aulas) e as aulas em HTML
SDD-OpenSpec/, topicos/     trilha avançada (aulas, laboratórios, topico.json)
painel.html                 painel da trilha avançada (gerado)
_plataforma/
  plataforma.js/.css        menu lateral, progresso, navegação, página inicial
  python.js                 exercícios de Python com correção automática
  html-lab.js               editor de HTML e CSS com pré-visualização
  catalogo.js               lista de cursos (gerado)
  gerar_catalogo.py         gera catalogo.js e painel.html
  BRIEF-CURSOS.md           padrão para escrever aulas novas
_compartilhado/             estilo, quiz e scripts da trilha avançada
```

## Contribuir com uma aula ou curso

1. Siga o padrão em `_plataforma/BRIEF-CURSOS.md`. Um curso é uma pasta em `cursos/` com `curso.json` e as aulas.
2. Rode `python3 _plataforma/gerar_catalogo.py`.
3. Abra um pull request.

Encontrou um erro? Abra uma issue.

## Observações

- Vídeos e leituras são de terceiros, e os direitos são dos respectivos autores. Os links foram conferidos em dezembro de 2026.
- O material foi produzido com apoio de IA e revisado.

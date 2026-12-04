# 1. Registrar decisões de arquitetura

Data: 2026-12-04

## Status

Aceito

## Contexto

O todo-app usa OpenSpec para descrever o comportamento do sistema em
`openspec/specs/`. As specs dizem o que o sistema faz, mas não guardam por que
escolhemos uma tecnologia, um formato de dados ou uma forma de organizar o
código. Essas escolhas hoje ficam no histórico do chat com o agente de IA ou na
cabeça de quem decidiu, e somem.

O `design.md` de cada change registra decisões, mas vai para o arquivo morto
junto com a change. Quem chegar daqui a seis meses (uma pessoa ou um agente)
não vai procurar uma decisão de projeto dentro de `changes/archive/`.

## Decisão

Vamos registrar as decisões de arquitetura significativas como Architecture
Decision Records (ADRs), no formato proposto por Michael Nygard, em
`docs/adr/NNNN-titulo-com-hifens.md`.

Uma decisão é significativa quando afeta a estrutura, as características não
funcionais, as dependências, as interfaces ou as técnicas de construção do
sistema, e quando vale para além de uma única change.

Os números são sequenciais e nunca reaproveitados. Um ADR aceito não é
reescrito: se a decisão mudar, escrevemos um novo ADR e marcamos o antigo como
substituído, com link para o novo.

O `AGENTS.md` do projeto vai apontar para `docs/adr/`, e o `design.md` de uma
change vai citar o ADR quando a mudança depender de uma decisão já registrada.

## Consequências

Quem entrar no projeto consegue entender por que as coisas são como são, sem
precisar aceitar ou desfazer decisões às cegas.

O agente de IA ganha uma fonte estável para o "porquê", sem que isso precise
morar no `AGENTS.md`, que continua curto.

Escrever um ADR custa de 15 a 30 minutos. Para evitar burocracia, decisões
pequenas e locais continuam só no `design.md` da change.

Precisamos lembrar de escrever o ADR no momento da decisão. Para ajudar,
o checklist de revisão de proposta passa a perguntar: "esta change toma
alguma decisão que vale para o projeto todo?"

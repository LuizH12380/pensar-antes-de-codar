---
status: aceito
date: 2026-12-04
decision-makers: time do todo-app
consulted: quem mantém o deploy
informed: todas as pessoas do projeto
---

# Persistir as tarefas em SQLite local

> Exemplo didático no formato MADR 4, com os títulos traduzidos. O laboratório todo-app ainda não tem
> código de aplicação; a situação abaixo é hipotética.

## Contexto e problema

O todo-app guarda as tarefas só em memória: ao reiniciar, tudo se perde. A spec
`task-priority` já exige que cada tarefa tenha prioridade e que a lista seja
ordenada de forma estável, e a próxima change (`add-due-date`) vai acrescentar
data de vencimento. Precisamos escolher onde as tarefas ficam guardadas.

Como persistir as tarefas de um app de um único usuário, que roda na máquina
dele, sem criar trabalho de operação?

## Fatores de decisão

* Funcionar offline, sem servidor separado para instalar ou manter
* Ordenação por prioridade e por data feita de forma confiável
* Evolução do esquema quando novas changes acrescentarem campos
* Testes automatizados rápidos e isolados

## Opções consideradas

* SQLite local
* Arquivo JSON único
* PostgreSQL

## Resultado da decisão

Opção escolhida: "SQLite local", porque é a única que funciona offline sem
servidor e ainda oferece consultas com `ORDER BY`, transações e migrações de
esquema.

### Consequências

* Bom, porque a ordenação da spec (prioridade, depois pendente antes de
  concluída, depois ordem de criação) vira uma consulta só, fácil de testar.
* Bom, porque cada teste pode usar um banco em memória (`:memory:`), sem
  arquivos temporários.
* Ruim, porque não serve se um dia o app virar multiusuário pela rede. Nesse
  caso, este ADR deve ser substituído.
* Ruim, porque precisamos de um mecanismo de migração desde o primeiro campo.

### Confirmação

A revisão de cada change confere que o acesso a dados passa pelo módulo de
repositório e que toda alteração de esquema vem com um arquivo de migração.
Um teste de integração cria o banco do zero aplicando todas as migrações.

## Prós e contras das opções

### SQLite local

* Bom, porque é um arquivo só e não exige servidor.
* Bom, porque tem SQL completo, índices e transações.
* Neutro, porque o arquivo do banco precisa de backup como qualquer arquivo.
* Ruim, porque não foi feito para muitos clientes escrevendo pela rede.

### Arquivo JSON único

* Bom, porque é o mais simples de começar e fácil de ler à mão.
* Ruim, porque ordenar e filtrar fica todo no código da aplicação.
* Ruim, porque uma falha no meio da escrita pode corromper o arquivo inteiro.
* Ruim, porque mudar o formato exige script de conversão feito à mão.

### PostgreSQL

* Bom, porque escala para vários usuários e tem recursos avançados.
* Ruim, porque exige instalar e manter um servidor, o que contradiz o uso
  offline de um único usuário.
* Ruim, porque deixa os testes mais lentos ou exige containers.

## Mais informações

* Spec relacionada: `openspec/specs/task-priority/spec.md`
* Decisão anterior que motivou este registro: ADR-0001 (registrar decisões de
  arquitetura)
* Reavaliar se surgir o requisito de sincronizar tarefas entre dispositivos.

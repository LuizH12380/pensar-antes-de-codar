# Proposal

## Why

Hoje todas as tarefas do app aparecem com o mesmo peso, e o usuário não consegue distinguir o urgente do que pode esperar. Precisamos de prioridade para que a lista reflita o que fazer primeiro.

## What Changes

- Cada tarefa passa a ter uma prioridade: alta, média ou baixa (padrão: média).
- A lista de tarefas pode ser ordenada por prioridade.

## Capabilities

### New Capabilities
- `task-priority`: atribuição de prioridade a tarefas e ordenação da lista por prioridade.

### Modified Capabilities
<!-- nenhuma -->

## Impact

- Modelo de dados de tarefa (novo campo `priority`).
- Tela de listagem (ordenação e indicador visual).

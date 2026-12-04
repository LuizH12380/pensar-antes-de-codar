# Design

## Context

O app guarda tarefas numa lista simples, sem campo de urgência. Ver proposal.md (Why).

## Goals / Non-Goals

**Goals:**
- Campo de prioridade com valor padrão e ordenação estável.

**Non-Goals:**
- Prioridades personalizadas pelo usuário ou datas de vencimento.

## Decisions

- Guardar a prioridade como enum (`high`, `medium`, `low`) em vez de número livre: evita valores inválidos. Alternativa considerada: inteiro 1–5, descartada por ser mais do que o pedido.
- Ordenação estável (mantém a ordem de criação no empate), conforme a spec.

## Risks / Trade-offs

- [Tarefas antigas sem o campo] → migração preenche `medium`.

# Spec Delta

## Purpose

Permite que o usuário indique a urgência de cada tarefa e veja a lista organizada pelo que deve ser feito primeiro.

## ADDED Requirements

### Requirement: Tarefa tem prioridade
O sistema SHALL armazenar para cada tarefa uma prioridade entre alta, média e baixa, usando média quando nenhuma for informada.

#### Scenario: Criar tarefa sem informar prioridade
- **WHEN** o usuário cria a tarefa "Pagar boleto" sem escolher prioridade
- **THEN** a tarefa é salva com prioridade média

#### Scenario: Criar tarefa com prioridade alta
- **WHEN** o usuário cria a tarefa "Enviar relatório" com prioridade alta
- **THEN** a tarefa é salva com prioridade alta

### Requirement: Ordenar lista por prioridade
O sistema MUST permitir ordenar a lista de tarefas da maior para a menor prioridade, mantendo a ordem de criação entre tarefas de mesma prioridade.

#### Scenario: Ordenação com prioridades diferentes
- **GIVEN** as tarefas A (baixa), B (alta) e C (média)
- **WHEN** o usuário escolhe "ordenar por prioridade"
- **THEN** a lista exibe B, C, A

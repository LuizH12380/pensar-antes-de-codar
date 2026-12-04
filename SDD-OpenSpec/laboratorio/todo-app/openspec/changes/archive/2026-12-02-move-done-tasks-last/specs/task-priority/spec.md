# Spec Delta

## MODIFIED Requirements

### Requirement: Ordenar lista por prioridade
O sistema SHALL permitir ordenar a lista de tarefas da maior para a menor prioridade, mostrando as tarefas pendentes antes das concluídas e mantendo a ordem de criação entre tarefas equivalentes.

#### Scenario: Ordenação com prioridades diferentes
- **GIVEN** as tarefas pendentes A (baixa), B (alta) e C (média)
- **WHEN** o usuário escolhe "ordenar por prioridade"
- **THEN** a lista exibe B, C, A

#### Scenario: Tarefa concluída vai para o fim
- **GIVEN** a tarefa D (alta, concluída) e a tarefa E (baixa, pendente)
- **WHEN** o usuário escolhe "ordenar por prioridade"
- **THEN** a lista exibe E, D

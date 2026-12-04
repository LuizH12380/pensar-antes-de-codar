# language: pt
# Cenários tirados da spec task-priority do laboratório todo-app,
# reescritos em Gherkin para serem executados pelo behave.

Funcionalidade: Prioridade das tarefas
  Para fazer primeiro o que é mais urgente
  Como usuário do todo-app
  Quero dar prioridade às tarefas e ver a lista ordenada por ela

  Regra: Toda tarefa tem prioridade alta, média ou baixa, e média é o padrão

    Cenário: Criar tarefa sem informar prioridade
      Quando eu crio a tarefa "Pagar boleto" sem escolher prioridade
      Então a tarefa "Pagar boleto" fica com prioridade média

    Esquema do Cenário: Criar tarefa com prioridade escolhida
      Quando eu crio a tarefa "<tarefa>" com prioridade <prioridade>
      Então a tarefa "<tarefa>" fica com prioridade <prioridade>

      Exemplos:
        | tarefa           | prioridade |
        | Enviar relatório | alta       |
        | Regar plantas    | baixa      |

    Cenário: Prioridade fora da lista é recusada
      Quando eu tento criar a tarefa "Ler livro" com prioridade urgentíssima
      Então o sistema recusa a tarefa
      E a lista continua vazia

  Regra: A lista ordenada mostra pendentes primeiro, da maior para a menor prioridade

    Cenário: Prioridades diferentes
      Dado as tarefas pendentes:
        | tarefa | prioridade |
        | A      | baixa      |
        | B      | alta       |
        | C      | média      |
      Quando eu ordeno a lista por prioridade
      Então vejo as tarefas na ordem "B, C, A"

    Cenário: Tarefa concluída vai para o fim
      Dado a tarefa "D" com prioridade alta, já concluída
      E a tarefa "E" com prioridade baixa, pendente
      Quando eu ordeno a lista por prioridade
      Então vejo as tarefas na ordem "E, D"

    Cenário: Empate mantém a ordem de criação
      Dado as tarefas pendentes:
        | tarefa | prioridade |
        | F      | média      |
        | G      | alta       |
        | H      | média      |
      Quando eu ordeno a lista por prioridade
      Então vejo as tarefas na ordem "G, F, H"

  # Rascunho saído do Example Mapping: a frase do "Quando" ainda não tem
  # step definition. Rode `behave --tags=wip` para ver o behave sugerir o código.
  Regra: O usuário pode mudar a prioridade de uma tarefa existente

    @wip
    Cenário: Subir a prioridade de uma tarefa
      Dado a tarefa "Pagar boleto" com prioridade baixa, pendente
      Quando eu mudo a prioridade de "Pagar boleto" para alta
      Então a tarefa "Pagar boleto" fica com prioridade alta

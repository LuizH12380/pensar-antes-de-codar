# Kata: ordenar tarefas por prioridade (spec task-priority do todo-app).
#
# Lista de testes (Kent Beck, "Canon TDD": comece pela lista, não pelo código)
#   [ ] lista vazia continua vazia
#   [ ] prioridades diferentes: A(baixa) B(alta) C(média) -> B, C, A
#   [ ] concluída vai para o fim: D(alta, concluída) E(baixa) -> E, D
#   [ ] empate mantém a ordem de criação: F(média) G(alta) H(média) -> G, F, H

from ordenacao import ordenar_por_prioridade


def test_lista_vazia_continua_vazia():
    assert ordenar_por_prioridade([]) == []

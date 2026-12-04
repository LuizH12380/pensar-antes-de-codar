# Kata: ordenar tarefas por prioridade (spec task-priority do todo-app).
#
# Lista de testes (Kent Beck, "Canon TDD": comece pela lista, não pelo código)
#   [ ] lista vazia continua vazia
#   [ ] prioridades diferentes: A(baixa) B(alta) C(média) -> B, C, A
#   [ ] concluída vai para o fim: D(alta, concluída) E(baixa) -> E, D
#   [ ] empate mantém a ordem de criação: F(média) G(alta) H(média) -> G, F, H

from ordenacao import Tarefa, ordenar_por_prioridade


def test_lista_vazia_continua_vazia():
    assert ordenar_por_prioridade([]) == []


def test_prioridades_diferentes_da_maior_para_a_menor():
    a = Tarefa("A", "baixa")
    b = Tarefa("B", "alta")
    c = Tarefa("C", "média")
    resultado = ordenar_por_prioridade([a, b, c])
    assert [t.titulo for t in resultado] == ["B", "C", "A"]


def test_tarefa_concluida_vai_para_o_fim():
    d = Tarefa("D", "alta", concluida=True)
    e = Tarefa("E", "baixa")
    resultado = ordenar_por_prioridade([d, e])
    assert [t.titulo for t in resultado] == ["E", "D"]

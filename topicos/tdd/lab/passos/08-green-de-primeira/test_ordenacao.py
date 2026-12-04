# Kata: ordenar tarefas por prioridade (spec task-priority do todo-app).
#
# Lista de testes (Kent Beck, "Canon TDD": comece pela lista, não pelo código)
#   [x] lista vazia continua vazia
#   [x] prioridades diferentes: A(baixa) B(alta) C(média) -> B, C, A
#   [x] concluída vai para o fim: D(alta, concluída) E(baixa) -> E, D
#   [x] empate mantém a ordem de criação: F(média) G(alta) H(média) -> G, F, H
#
# Passo 08: o teste de empate passou de primeira, sem mudar o código.
# Isso acontece. Antes de comemorar, prove que ele PODE falhar: troque
# temporariamente o retorno por  sorted(reversed(tarefas), key=_chave_de_ordenacao)
# em ordenacao.py, rode e veja o vermelho. Depois desfaça.

from ordenacao import Tarefa, ordenar_por_prioridade


def titulos(tarefas):
    return [t.titulo for t in tarefas]


def test_lista_vazia_continua_vazia():
    assert ordenar_por_prioridade([]) == []


def test_prioridades_diferentes_da_maior_para_a_menor():
    # GIVEN as tarefas pendentes A (baixa), B (alta) e C (média)
    tarefas = [Tarefa("A", "baixa"), Tarefa("B", "alta"), Tarefa("C", "média")]
    # WHEN o usuário escolhe "ordenar por prioridade"
    resultado = ordenar_por_prioridade(tarefas)
    # THEN a lista exibe B, C, A
    assert titulos(resultado) == ["B", "C", "A"]


def test_tarefa_concluida_vai_para_o_fim():
    # GIVEN a tarefa D (alta, concluída) e a tarefa E (baixa, pendente)
    tarefas = [Tarefa("D", "alta", concluida=True), Tarefa("E", "baixa")]
    # WHEN o usuário escolhe "ordenar por prioridade"
    resultado = ordenar_por_prioridade(tarefas)
    # THEN a lista exibe E, D
    assert titulos(resultado) == ["E", "D"]


def test_empate_mantem_a_ordem_de_criacao():
    # GIVEN F (média), G (alta) e H (média), criadas nessa ordem
    tarefas = [Tarefa("F", "média"), Tarefa("G", "alta"), Tarefa("H", "média")]
    # WHEN o usuário escolhe "ordenar por prioridade"
    resultado = ordenar_por_prioridade(tarefas)
    # THEN F continua antes de H, porque foi criada antes
    assert titulos(resultado) == ["G", "F", "H"]

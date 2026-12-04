# RED: o teste novo precisa de Tarefa. Criamos só a estrutura de dados,
# sem mexer na lógica, e o teste falha pelo motivo certo: a ordem.
from dataclasses import dataclass


@dataclass
class Tarefa:
    titulo: str
    prioridade: str = "média"
    concluida: bool = False


def ordenar_por_prioridade(tarefas):
    return []

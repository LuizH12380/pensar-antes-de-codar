# GREEN: uma mudança pequena na chave. False < True, então pendentes vêm antes.
from dataclasses import dataclass


@dataclass
class Tarefa:
    titulo: str
    prioridade: str = "média"
    concluida: bool = False


def ordenar_por_prioridade(tarefas):
    peso = {"alta": 0, "média": 1, "baixa": 2}
    return sorted(tarefas, key=lambda t: (t.concluida, peso[t.prioridade]))

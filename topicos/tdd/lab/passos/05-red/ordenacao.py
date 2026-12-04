# Código igual ao passo 04. Só o teste mudou.
from dataclasses import dataclass


@dataclass
class Tarefa:
    titulo: str
    prioridade: str = "média"
    concluida: bool = False


def ordenar_por_prioridade(tarefas):
    peso = {"alta": 0, "média": 1, "baixa": 2}
    return sorted(tarefas, key=lambda t: peso[t.prioridade])

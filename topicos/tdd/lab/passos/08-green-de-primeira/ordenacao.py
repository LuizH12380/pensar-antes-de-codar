# Código igual ao passo 07. Nenhuma linha de produção mudou neste passo.
from dataclasses import dataclass

ORDEM_DE_PRIORIDADE = ("alta", "média", "baixa")  # da maior para a menor


@dataclass
class Tarefa:
    titulo: str
    prioridade: str = "média"
    concluida: bool = False


def _chave_de_ordenacao(tarefa):
    """Pendentes antes de concluídas; dentro de cada grupo, maior prioridade primeiro."""
    return (tarefa.concluida, ORDEM_DE_PRIORIDADE.index(tarefa.prioridade))


def ordenar_por_prioridade(tarefas):
    # sorted() é estável: no empate, preserva a ordem original (de criação).
    return sorted(tarefas, key=_chave_de_ordenacao)

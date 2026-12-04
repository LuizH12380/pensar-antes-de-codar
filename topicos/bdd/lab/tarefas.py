"""Domínio mínimo do todo-app, só o necessário para os cenários de BDD.

Os nomes (tarefa, prioridade, concluída, ordenar por prioridade) são os mesmos
da spec `task-priority`: é a linguagem ubíqua chegando até o código.
"""
from dataclasses import dataclass

PRIORIDADES = ("alta", "média", "baixa")  # da maior para a menor
PRIORIDADE_PADRAO = "média"


class PrioridadeInvalida(ValueError):
    pass


@dataclass
class Tarefa:
    titulo: str
    prioridade: str = PRIORIDADE_PADRAO
    concluida: bool = False


class ListaDeTarefas:
    def __init__(self):
        self._tarefas = []

    def criar(self, titulo, prioridade=None):
        prioridade = prioridade or PRIORIDADE_PADRAO
        if prioridade not in PRIORIDADES:
            raise PrioridadeInvalida(f"prioridade desconhecida: {prioridade}")
        tarefa = Tarefa(titulo, prioridade)
        self._tarefas.append(tarefa)
        return tarefa

    def buscar(self, titulo):
        return next(t for t in self._tarefas if t.titulo == titulo)

    def concluir(self, titulo):
        self.buscar(titulo).concluida = True

    def ordenar_por_prioridade(self):
        # sorted() é estável: no empate, mantém a ordem de criação (exigido pela spec).
        return sorted(
            self._tarefas,
            key=lambda t: (t.concluida, PRIORIDADES.index(t.prioridade)),
        )

"""Step definitions: a "cola" entre as frases do Gherkin e o código.

Cada decorador casa com uma frase do .feature. O texto entre {chaves}
vira parâmetro da função. Os decoradores em inglês (given/when/then) valem
para as palavras em português (Dado/Quando/Então).
"""
from behave import given, when, then

from tarefas import ListaDeTarefas, PrioridadeInvalida


def lista(context):
    # Uma lista nova por cenário: cenários não podem depender uns dos outros.
    if not hasattr(context, "lista"):
        context.lista = ListaDeTarefas()
    return context.lista


# ---------- Dado (contexto) ----------

@given("as tarefas pendentes:")
def passo_tarefas_pendentes(context):
    for linha in context.table:
        lista(context).criar(linha["tarefa"], linha["prioridade"])


@given('a tarefa "{titulo}" com prioridade {prioridade}, já concluída')
def passo_tarefa_concluida(context, titulo, prioridade):
    lista(context).criar(titulo, prioridade)
    lista(context).concluir(titulo)


@given('a tarefa "{titulo}" com prioridade {prioridade}, pendente')
def passo_tarefa_pendente(context, titulo, prioridade):
    lista(context).criar(titulo, prioridade)


# ---------- Quando (ação) ----------

@when('eu crio a tarefa "{titulo}" sem escolher prioridade')
def passo_criar_sem_prioridade(context, titulo):
    lista(context).criar(titulo)


@when('eu crio a tarefa "{titulo}" com prioridade {prioridade}')
def passo_criar_com_prioridade(context, titulo, prioridade):
    lista(context).criar(titulo, prioridade)


@when('eu tento criar a tarefa "{titulo}" com prioridade {prioridade}')
def passo_tentar_criar(context, titulo, prioridade):
    try:
        lista(context).criar(titulo, prioridade)
        context.erro = None
    except PrioridadeInvalida as erro:
        context.erro = erro


@when("eu ordeno a lista por prioridade")
def passo_ordenar(context):
    context.resultado = lista(context).ordenar_por_prioridade()


# ---------- Então (resultado observável) ----------

@then('a tarefa "{titulo}" fica com prioridade {prioridade}')
def passo_conferir_prioridade(context, titulo, prioridade):
    assert lista(context).buscar(titulo).prioridade == prioridade


@then("o sistema recusa a tarefa")
def passo_recusa(context):
    assert context.erro is not None, "esperava recusa, mas a tarefa foi criada"


@then("a lista continua vazia")
def passo_lista_vazia(context):
    assert lista(context).ordenar_por_prioridade() == []


@then('vejo as tarefas na ordem "{ordem}"')
def passo_conferir_ordem(context, ordem):
    esperado = [t.strip() for t in ordem.split(",")]
    obtido = [t.titulo for t in context.resultado]
    assert obtido == esperado, f"esperado {esperado}, obtido {obtido}"

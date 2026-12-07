"""Testes da API de tarefas. Rode com:  python -m pytest -v"""
import app
from conftest import corpo, evento


def criar(titulo):
    return app.handler(evento("POST", "/tarefas", {"titulo": titulo}), None)


# ---------- criar ----------

def test_criar_tarefa_devolve_201_com_id(tabela):
    r = criar("  Estudar DynamoDB  ")
    assert r["statusCode"] == 201
    t = corpo(r)
    assert t["titulo"] == "Estudar DynamoDB"  # espaços das pontas removidos
    assert t["feita"] is False
    assert t["id"]
    # e ficou gravada de verdade na tabela
    assert tabela.get_item(Key={"id": t["id"]})["Item"]["titulo"] == "Estudar DynamoDB"


def test_criar_sem_titulo_da_400(tabela):
    r = app.handler(evento("POST", "/tarefas", {}), None)
    assert r["statusCode"] == 400
    assert "titulo" in corpo(r)["erro"]


def test_criar_com_titulo_longo_demais_da_400(tabela):
    r = criar("x" * 101)
    assert r["statusCode"] == 400


def test_corpo_que_nao_e_json_da_400(tabela):
    r = app.handler(evento("POST", "/tarefas", "isto não é json"), None)
    assert r["statusCode"] == 400
    assert "JSON" in corpo(r)["erro"]


# ---------- listar ----------

def test_listar_comeca_vazia(tabela):
    r = app.handler(evento("GET", "/tarefas"), None)
    assert r["statusCode"] == 200
    assert corpo(r) == []


def test_listar_mostra_as_tarefas_criadas(tabela):
    criar("Primeira")
    criar("Segunda")
    r = app.handler(evento("GET", "/tarefas"), None)
    titulos = {t["titulo"] for t in corpo(r)}
    assert titulos == {"Primeira", "Segunda"}


# ---------- alterar ----------

def test_marcar_como_feita(tabela):
    id_ = corpo(criar("Lavar a louça"))["id"]
    r = app.handler(evento("PATCH", f"/tarefas/{id_}", {"feita": True}, id=id_), None)
    assert r["statusCode"] == 200
    assert corpo(r)["feita"] is True
    assert tabela.get_item(Key={"id": id_})["Item"]["feita"] is True


def test_alterar_tarefa_que_nao_existe_da_404(tabela):
    r = app.handler(evento("PATCH", "/tarefas/nao-existe", {"feita": True}, id="nao-existe"), None)
    assert r["statusCode"] == 404


def test_feita_precisa_ser_booleano(tabela):
    id_ = corpo(criar("Tarefa"))["id"]
    r = app.handler(evento("PATCH", f"/tarefas/{id_}", {"feita": "sim"}, id=id_), None)
    assert r["statusCode"] == 400


# ---------- apagar ----------

def test_apagar_tarefa(tabela):
    id_ = corpo(criar("Apagar depois"))["id"]
    r = app.handler(evento("DELETE", f"/tarefas/{id_}", id=id_), None)
    assert r["statusCode"] == 204
    assert "Item" not in tabela.get_item(Key={"id": id_})


def test_apagar_tarefa_que_nao_existe_da_404(tabela):
    r = app.handler(evento("DELETE", "/tarefas/nao-existe", id="nao-existe"), None)
    assert r["statusCode"] == 404


# ---------- rotas ----------

def test_rota_desconhecida_da_404(tabela):
    r = app.handler(evento("PUT", "/tarefas"), None)
    assert r["statusCode"] == 404


def test_respostas_sao_json(tabela):
    r = criar("Conferir cabeçalho")
    assert r["headers"]["Content-Type"] == "application/json"

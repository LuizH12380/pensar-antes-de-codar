"""API de lista de tarefas: AWS Lambda + API Gateway (HTTP API) + DynamoDB.

A função recebe eventos do API Gateway no formato de proxy 2.0 (HTTP API)
e devolve um dicionário com statusCode, headers e body (texto JSON).

Rotas:
    GET    /tarefas        lista todas as tarefas
    POST   /tarefas        cria uma tarefa   corpo: {"titulo": "Estudar AWS"}
    PATCH  /tarefas/{id}   altera uma tarefa corpo: {"feita": true} e/ou {"titulo": "..."}
    DELETE /tarefas/{id}   apaga uma tarefa
"""
import base64
import json
import os
import traceback
import uuid
from datetime import datetime, timezone

import boto3

TAMANHO_MAXIMO_TITULO = 100

# O cliente do DynamoDB é criado uma vez só e reaproveitado entre invocações
# (fica fora do handler). Criamos "sob demanda" para os testes conseguirem
# trocar a AWS de verdade pelo Moto antes do primeiro uso.
_tabela = None


def tabela():
    global _tabela
    if _tabela is None:
        dynamodb = boto3.resource("dynamodb")
        _tabela = dynamodb.Table(os.environ["TABELA_TAREFAS"])
    return _tabela


# ---------- respostas ----------

def resposta(status, corpo=None):
    """Monta a resposta no formato que o API Gateway espera."""
    r = {"statusCode": status, "headers": {"Content-Type": "application/json"}}
    if corpo is not None:
        r["body"] = json.dumps(corpo, ensure_ascii=False)
    return r


def erro(status, mensagem):
    return resposta(status, {"erro": mensagem})


class ErroDeEntrada(Exception):
    """Pedido com dados errados. Vira uma resposta 400."""


# ---------- leitura do pedido ----------

def ler_corpo(event):
    """Transforma o body (texto) em dicionário. Corpo vazio vira {}."""
    texto = event.get("body") or ""
    if event.get("isBase64Encoded"):
        texto = base64.b64decode(texto).decode("utf-8")
    if not texto.strip():
        return {}
    try:
        dados = json.loads(texto)
    except json.JSONDecodeError:
        raise ErroDeEntrada("O corpo precisa ser um JSON válido.")
    if not isinstance(dados, dict):
        raise ErroDeEntrada("O corpo precisa ser um objeto JSON, como {\"titulo\": \"...\"}.")
    return dados


def validar_titulo(valor):
    if not isinstance(valor, str) or not valor.strip():
        raise ErroDeEntrada("O campo 'titulo' é obrigatório.")
    titulo = valor.strip()
    if len(titulo) > TAMANHO_MAXIMO_TITULO:
        raise ErroDeEntrada(f"O título pode ter no máximo {TAMANHO_MAXIMO_TITULO} caracteres.")
    return titulo


# ---------- ações ----------

def listar(event):
    itens = tabela().scan().get("Items", [])
    itens.sort(key=lambda t: t["criada_em"])
    return resposta(200, itens)


def criar(event):
    dados = ler_corpo(event)
    tarefa = {
        "id": str(uuid.uuid4()),
        "titulo": validar_titulo(dados.get("titulo")),
        "feita": False,
        "criada_em": datetime.now(timezone.utc).isoformat(timespec="seconds"),
    }
    tabela().put_item(Item=tarefa)
    return resposta(201, tarefa)


def alterar(event):
    id_tarefa = event["pathParameters"]["id"]
    dados = ler_corpo(event)
    mudancas = {}
    if "titulo" in dados:
        mudancas["titulo"] = validar_titulo(dados["titulo"])
    if "feita" in dados:
        if not isinstance(dados["feita"], bool):
            raise ErroDeEntrada("O campo 'feita' precisa ser true ou false.")
        mudancas["feita"] = dados["feita"]
    if not mudancas:
        raise ErroDeEntrada("Envie 'titulo' e/ou 'feita' para alterar.")

    atual = tabela().get_item(Key={"id": id_tarefa}).get("Item")
    if atual is None:
        return erro(404, "Tarefa não encontrada.")
    atual.update(mudancas)
    tabela().put_item(Item=atual)
    return resposta(200, atual)


def apagar(event):
    id_tarefa = event["pathParameters"]["id"]
    antigo = tabela().delete_item(Key={"id": id_tarefa}, ReturnValues="ALL_OLD")
    if "Attributes" not in antigo:
        return erro(404, "Tarefa não encontrada.")
    return resposta(204)


ROTAS = {
    "GET /tarefas": listar,
    "POST /tarefas": criar,
    "PATCH /tarefas/{id}": alterar,
    "DELETE /tarefas/{id}": apagar,
}


def handler(event, context):
    """Ponto de entrada da Lambda (configurado como app.handler no template)."""
    acao = ROTAS.get(event.get("routeKey"))
    if acao is None:
        return erro(404, "Rota não encontrada.")
    try:
        return acao(event)
    except ErroDeEntrada as e:
        return erro(400, str(e))
    except Exception:
        # O detalhe vai para o log (CloudWatch); quem chamou recebe uma mensagem genérica.
        traceback.print_exc()
        return erro(500, "Erro interno. Tente de novo mais tarde.")

"""Preparação dos testes: tudo roda no seu computador, sem conta AWS.

O Moto (mock_aws) imita o DynamoDB dentro do próprio processo do Python.
As chaves abaixo são de mentira: nada sai do seu computador.
"""
import json
import os
import sys

import boto3
import pytest
from moto import mock_aws

# Deixa o "import app" encontrar src/app.py
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src"))

os.environ["AWS_ACCESS_KEY_ID"] = "teste"
os.environ["AWS_SECRET_ACCESS_KEY"] = "teste"
os.environ["AWS_DEFAULT_REGION"] = "us-east-1"
os.environ["TABELA_TAREFAS"] = "tarefas-teste"

import app  # noqa: E402


@pytest.fixture
def tabela():
    """Cria uma tabela nova e vazia (no Moto) para cada teste."""
    with mock_aws():
        dynamodb = boto3.resource("dynamodb")
        t = dynamodb.create_table(
            TableName="tarefas-teste",
            KeySchema=[{"AttributeName": "id", "KeyType": "HASH"}],
            AttributeDefinitions=[{"AttributeName": "id", "AttributeType": "S"}],
            BillingMode="PAY_PER_REQUEST",
        )
        app._tabela = None  # força o app a pegar a tabela do Moto
        yield t
        app._tabela = None


def evento(metodo, caminho, corpo=None, id=None):
    """Monta um evento parecido com o que o API Gateway (HTTP API, payload 2.0) envia."""
    rota = caminho.replace(id, "{id}") if id else caminho
    return {
        "version": "2.0",
        "routeKey": f"{metodo} {rota}",
        "rawPath": caminho,
        "requestContext": {"http": {"method": metodo, "path": caminho}},
        "pathParameters": {"id": id} if id else None,
        "body": json.dumps(corpo) if isinstance(corpo, (dict, list)) else corpo,
        "isBase64Encoded": False,
    }


def corpo(resposta):
    return json.loads(resposta["body"])

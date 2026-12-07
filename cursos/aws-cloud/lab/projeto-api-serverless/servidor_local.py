"""Roda a API e o site no seu computador, sem conta AWS e sem gastar nada.

    python servidor_local.py
    (abra http://localhost:8000 no navegador)

Como funciona:
- O Moto (mock_aws) imita o DynamoDB na memória. Ao parar o servidor, as tarefas somem.
- Para cada pedido em /tarefas, este arquivo monta um evento igual ao do
  API Gateway (HTTP API, payload 2.0) e chama app.handler(event, context),
  exatamente como a Lambda faria na AWS.
- Os outros caminhos servem os arquivos da pasta site/.

Isto é só para treinar e testar. Na AWS de verdade, quem faz esse papel
é o API Gateway, e quem guarda os dados é o DynamoDB.
"""
import json
import os
import re
import sys
from http.server import HTTPServer, SimpleHTTPRequestHandler

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "src"))

os.environ.setdefault("AWS_ACCESS_KEY_ID", "teste")
os.environ.setdefault("AWS_SECRET_ACCESS_KEY", "teste")
os.environ.setdefault("AWS_DEFAULT_REGION", "us-east-1")
os.environ.setdefault("TABELA_TAREFAS", "tarefas-local")

import boto3  # noqa: E402
from moto import mock_aws  # noqa: E402

import app  # noqa: E402

PORTA = int(os.environ.get("PORTA", "8000"))


def montar_evento(metodo, caminho, corpo):
    """Traduz o pedido HTTP para o formato de evento do API Gateway."""
    m = re.fullmatch(r"/tarefas/([^/]+)", caminho)
    if m:
        rota, params = "/tarefas/{id}", {"id": m.group(1)}
    else:
        rota, params = caminho, None
    return {
        "version": "2.0",
        "routeKey": f"{metodo} {rota}",
        "rawPath": caminho,
        "requestContext": {"http": {"method": metodo, "path": caminho}},
        "pathParameters": params,
        "body": corpo or None,
        "isBase64Encoded": False,
    }


class Tratador(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=os.path.join(AQUI, "site"), **kwargs)

    def _api(self, metodo):
        caminho = self.path.split("?")[0]
        tamanho = int(self.headers.get("Content-Length") or 0)
        corpo = self.rfile.read(tamanho).decode("utf-8") if tamanho else None
        r = app.handler(montar_evento(metodo, caminho, corpo), None)
        self.send_response(r["statusCode"])
        for nome, valor in r.get("headers", {}).items():
            self.send_header(nome, valor)
        dados = r.get("body", "").encode("utf-8")
        self.send_header("Content-Length", str(len(dados)))
        self.end_headers()
        self.wfile.write(dados)

    def do_GET(self):
        if self.path.startswith("/tarefas"):
            self._api("GET")
        else:
            super().do_GET()

    def do_POST(self):
        self._api("POST")

    def do_PATCH(self):
        self._api("PATCH")

    def do_DELETE(self):
        self._api("DELETE")


def main():
    with mock_aws():
        boto3.resource("dynamodb").create_table(
            TableName=os.environ["TABELA_TAREFAS"],
            KeySchema=[{"AttributeName": "id", "KeyType": "HASH"}],
            AttributeDefinitions=[{"AttributeName": "id", "AttributeType": "S"}],
            BillingMode="PAY_PER_REQUEST",
        )
        print(f"Abra http://localhost:{PORTA} no navegador (Ctrl+C para parar).", flush=True)
        try:
            HTTPServer(("127.0.0.1", PORTA), Tratador).serve_forever()
        except KeyboardInterrupt:
            print("\nServidor parado. As tarefas de teste foram apagadas.")


if __name__ == "__main__":
    main()

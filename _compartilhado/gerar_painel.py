"""Gera painel.html na raiz do repositório juntando todos os topico.json.

Uso: python3 _compartilhado/gerar_painel.py
Rode de novo sempre que um tópico for adicionado ou alterado.
"""
import datetime
import json
import pathlib
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
TEMPLATE = RAIZ / "_compartilhado" / "painel-template.html"
SAIDA = RAIZ / "painel.html"

arquivos = sorted(list(RAIZ.glob("*/topico.json")) + list(RAIZ.glob("topicos/*/topico.json")))
topicos, erros = [], []
for f in arquivos:
    try:
        t = json.loads(f.read_text(encoding="utf-8"))
    except Exception as e:  # noqa: BLE001
        erros.append(f"{f}: {e}")
        continue
    for campo in ("id", "titulo", "grupo", "ordem"):
        if campo not in t:
            erros.append(f"{f}: falta o campo {campo}")
    caminhos = [a["arquivo"] for a in t.get("aulas", [])] or [t.get("aula")]
    for c in caminhos:
        if c and not (RAIZ / c).exists():
            erros.append(f"{f}: arquivo de aula não existe: {c}")
    topicos.append(t)

ids = [t.get("id") for t in topicos]
if len(ids) != len(set(ids)):
    erros.append("ids de tópico repetidos")

dados = {"topicos": topicos, "gerado_em": datetime.datetime.now().strftime("%d/%m/%Y %H:%M")}
js = json.dumps(dados, ensure_ascii=False).replace("</", "<\\/")
SAIDA.write_text(TEMPLATE.read_text(encoding="utf-8").replace("/*DADOS*/", js), encoding="utf-8")

print(f"{len(topicos)} tópicos -> {SAIDA}")
for e in erros:
    print("AVISO:", e)
sys.exit(1 if erros else 0)

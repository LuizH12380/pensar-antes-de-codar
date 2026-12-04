"""Monta a versão publicável do painel (pasta plana, SVGs embutidos, sem dados pessoais).

Uso: python3 ~/Estudos/_compartilhado/gerar_site.py <pasta-de-saida>
"""
import base64
import datetime
import json
import pathlib
import re
import shutil
import sys

RAIZ = pathlib.Path.home() / "Estudos"
COMP = RAIZ / "_compartilhado"
OUT = pathlib.Path(sys.argv[1]).expanduser()
if OUT.exists():
    shutil.rmtree(OUT)
OUT.mkdir(parents=True)

shutil.copy(COMP / "estilo.css", OUT / "estilo.css")
shutil.copy(COMP / "quiz.js", OUT / "quiz.js")

NOMES = {  # caminho original (relativo a ~/Estudos) -> nome no site
    "SDD-OpenSpec/aula-01-sdd.html": "sdd-aula-1.html",
    "SDD-OpenSpec/aula-02-openspec.html": "sdd-aula-2.html",
    "SDD-OpenSpec/referencia/cola-sdd-openspec.html": "sdd-cola.html",
    "SDD-OpenSpec/mapa-mental.html": "sdd-mapa-mental.html",
}
for d in sorted((RAIZ / "topicos").glob("*/aula.html")):
    NOMES[f"topicos/{d.parent.name}/aula.html"] = f"{d.parent.name}.html"


def embutir_svgs(html: str, base: pathlib.Path) -> str:
    def troca(m):
        arq = (base / m.group(2)).resolve()
        if arq.suffix == ".svg" and arq.exists():
            dado = base64.b64encode(arq.read_bytes()).decode()
            return f'{m.group(1)}="data:image/svg+xml;base64,{dado}"'
        return m.group(0)
    return re.sub(r'(src)="(?!https?:|data:)([^"]+)"', troca, html)


def ajustar_links(html: str, origem: str) -> str:
    html = re.sub(r'href="[^"]*_compartilhado/estilo\.css"', 'href="estilo.css"', html)
    html = re.sub(r'href="[^"]*assets/estilo\.css"', 'href="estilo.css"', html)
    html = re.sub(r'src="[^"]*_compartilhado/quiz\.js"', 'src="quiz.js"', html)
    html = re.sub(r'src="[^"]*assets/quiz\.js"', 'src="quiz.js"', html)
    html = re.sub(r'href="(\.\./)+painel\.html"', 'href="index.html"', html)
    pasta = pathlib.PurePosixPath(origem).parent
    for orig, novo in NOMES.items():
        rel = pathlib.PurePosixPath(orig)
        # links relativos escritos a partir da pasta da página
        try:
            relativo = str(rel.relative_to(pasta))
        except ValueError:
            continue
        html = html.replace(f'href="{relativo}"', f'href="{novo}"')
    html = html.replace('href="cola-sdd-openspec.pdf"', 'href="sdd-cola.html"')
    return html


for orig, novo in NOMES.items():
    src = RAIZ / orig
    html = src.read_text(encoding="utf-8")
    html = embutir_svgs(html, src.parent)
    html = ajustar_links(html, orig)
    (OUT / novo).write_text(html, encoding="utf-8")

# Painel: dados sem caminhos locais nem baralhos pessoais do Anki
topicos = []
for f in sorted(list(RAIZ.glob("*/topico.json")) + list(RAIZ.glob("topicos/*/topico.json"))):
    t = json.loads(f.read_text(encoding="utf-8"))
    t.pop("anki_deck", None)
    if "aulas" in t:
        t["aulas"] = [
            {**a, "arquivo": NOMES.get(a["arquivo"].replace("cola-sdd-openspec.pdf", "cola-sdd-openspec.html"), a["arquivo"])}
            for a in t["aulas"]
        ]
    else:
        t["aula"] = NOMES[t["aula"]]
    t["praticas"] = [p for p in t.get("praticas", []) if "~/" not in p.get("descricao", "") and "laborat" not in p.get("descricao", "").lower()] or t.get("praticas", [])[:1]
    topicos.append(t)

dados = {"topicos": topicos, "gerado_em": datetime.datetime.now().strftime("%d/%m/%Y")}
js = json.dumps(dados, ensure_ascii=False).replace("</", "<\\/")
html = (COMP / "painel-template.html").read_text(encoding="utf-8").replace("/*DADOS*/", js)
aviso = ('<div style="background:#FFF4E0;border-bottom:1px solid #E8C98F;padding:.6rem 1.25rem;text-align:center;font-size:.92rem">'
         'Material de estudo compartilhado. Seu progresso e suas anotações ficam salvos só no seu navegador. '
         'Os laboratórios executáveis (BDD, TDD e OpenSpec) não estão nesta versão web.</div>')
html = html.replace('<nav class="abas">', aviso + '<nav class="abas">', 1)
(OUT / "index.html").write_text(html, encoding="utf-8")

arquivos = sorted(p for p in OUT.iterdir())
total = sum(p.stat().st_size for p in arquivos)
print(f"{len(arquivos)} arquivos, {total/1024:.0f} KB, maior {max(p.stat().st_size for p in arquivos)/1024:.0f} KB")
for p in arquivos:
    print(f"  {p.name} {p.stat().st_size/1024:.0f} KB")

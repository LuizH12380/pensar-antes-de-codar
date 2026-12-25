"""Gera _plataforma/catalogo.js (menu e progresso da plataforma) e o painel da trilha avançada.

Uso: python3 _plataforma/gerar_catalogo.py
Fontes: cursos/*/curso.json (cursos para iniciantes) e os topico.json da trilha avançada.
"""
import json
import pathlib
import subprocess
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
avisos = []

cursos = []
for f in sorted(RAIZ.glob("cursos/*/curso.json")):
    c = json.loads(f.read_text(encoding="utf-8"))
    for a in c["aulas"]:
        if not (RAIZ / a["arquivo"]).exists():
            avisos.append(f"aula ainda não existe: {a['arquivo']}")
    cursos.append(c)

# Trilha avançada a partir dos topico.json
topicos = [json.loads(f.read_text(encoding="utf-8")) for f in list(RAIZ.glob("SDD-OpenSpec/topico.json")) + list(RAIZ.glob("topicos/*/topico.json"))]
topicos.sort(key=lambda t: t["ordem"])
aulas_av = []
for t in topicos:
    if "aulas" in t:
        for a in t["aulas"]:
            if a["arquivo"].endswith(".html") and "aula" in a["arquivo"]:
                aulas_av.append({"id": pathlib.Path(a["arquivo"]).stem, "titulo": {"Aula 1 · SDD": "O que é SDD", "Aula 2 · OpenSpec na prática": "OpenSpec na prática"}.get(a["titulo"], a["titulo"]), "arquivo": a["arquivo"], "minutos": 45})
    else:
        aulas_av.append({"id": t["id"], "titulo": t["titulo"], "arquivo": t["aula"], "minutos": t.get("tempo_min", 45)})
cursos.append({
    "id": "pensar-antes-de-codar", "titulo": "Pensar antes de codar", "nivel": "Avançado", "ordem": 100, "cor": "#F472B6",
    "descricao": "SDD com OpenSpec, BDD, TDD, requisitos, ADR, DDD e organização para programar bem com IA.",
    "extra": "vídeos e leituras", "painel": "painel.html", "aulas": aulas_av,
})

catalogo = {
    "titulo": "Do Zero ao Dev",
    "subtitulo": "Plataforma de estudos",
    "descricao": "Cursos gratuitos em português para começar na programação: lógica com Python, terminal e Git, web e redes, segurança, PHP, AWS e uma trilha avançada para programar com IA.",
    "cursos": cursos,
}
saida = RAIZ / "_plataforma" / "catalogo.js"
saida.write_text("window.CATALOGO = " + json.dumps(catalogo, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print(f"{len(cursos)} cursos, {sum(len(c['aulas']) for c in cursos)} aulas -> {saida}")

painel = subprocess.run([sys.executable, str(RAIZ / "_compartilhado" / "gerar_painel.py")], check=False)
for a in avisos:
    print("AVISO:", a)
sys.exit(painel.returncode)

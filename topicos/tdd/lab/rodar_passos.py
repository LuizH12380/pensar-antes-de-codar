"""Roda o pytest em cada passo do kata e mostra se ficou vermelho ou verde.

Uso (de dentro de topicos/tdd/lab):
    ~/.local/share/estudos-venv/bin/python rodar_passos.py          # todos os passos
    ~/.local/share/estudos-venv/bin/python rodar_passos.py 03-red   # um passo, com a saída completa
"""
import os
import subprocess
import sys
from pathlib import Path

PASSOS = Path(__file__).parent / "passos"


def rodar(pasta, detalhado):
    env = dict(os.environ, PYTHONDONTWRITEBYTECODE="1")
    args = [sys.executable, "-m", "pytest", "-p", "no:cacheprovider"]
    args += ["-v"] if detalhado else ["-q", "--tb=line"]
    r = subprocess.run(args, cwd=pasta, env=env, capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


def main():
    escolhidos = sys.argv[1:]
    pastas = sorted(p for p in PASSOS.iterdir() if p.is_dir())
    if escolhidos:
        pastas = [p for p in pastas if p.name in escolhidos]
    for pasta in pastas:
        codigo, saida = rodar(pasta, detalhado=bool(escolhidos))
        cor = "VERDE   " if codigo == 0 else "VERMELHO"
        esperado = "VERMELHO" if pasta.name.endswith("-red") else "VERDE   "
        aviso = "" if cor == esperado else "   <-- inesperado!"
        resumo = saida.strip().splitlines()[-1] if saida.strip() else ""
        print(f"{pasta.name:22} {cor}  {resumo}{aviso}")
        if escolhidos:
            print(saida)


if __name__ == "__main__":
    main()

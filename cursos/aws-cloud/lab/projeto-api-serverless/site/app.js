// Site estático que conversa com a API de tarefas usando fetch().
const API = (window.API_URL || "").replace(/\/$/, "");
const lista = document.getElementById("lista");
const statusEl = document.getElementById("status");

async function chamar(metodo, caminho, corpo) {
  const opcoes = { method: metodo, headers: {} };
  if (corpo !== undefined) {
    opcoes.headers["Content-Type"] = "application/json";
    opcoes.body = JSON.stringify(corpo);
  }
  const r = await fetch(API + caminho, opcoes);
  if (r.status === 204) return null;
  const dados = await r.json();
  if (!r.ok) throw new Error(dados.erro || "Erro " + r.status);
  return dados;
}

function desenhar(tarefas) {
  lista.innerHTML = "";
  for (const t of tarefas) {
    const li = document.createElement("li");
    if (t.feita) li.className = "feita";

    const caixa = document.createElement("input");
    caixa.type = "checkbox";
    caixa.checked = t.feita;
    caixa.setAttribute("aria-label", "Marcar como feita");
    caixa.onchange = () => agir(() => chamar("PATCH", "/tarefas/" + t.id, { feita: caixa.checked }));

    const texto = document.createElement("span");
    texto.textContent = t.titulo; // textContent: o título nunca vira HTML (evita XSS)

    const apagar = document.createElement("button");
    apagar.textContent = "Apagar";
    apagar.onclick = () => agir(() => chamar("DELETE", "/tarefas/" + t.id));

    li.append(caixa, texto, apagar);
    lista.append(li);
  }
}

async function carregar() {
  desenhar(await chamar("GET", "/tarefas"));
}

async function agir(acao) {
  statusEl.textContent = "";
  try {
    await acao();
    await carregar();
  } catch (e) {
    statusEl.textContent = e.message;
  }
}

document.getElementById("nova").onsubmit = (ev) => {
  ev.preventDefault();
  const campo = document.getElementById("titulo");
  agir(async () => {
    await chamar("POST", "/tarefas", { titulo: campo.value });
    campo.value = "";
  });
};

agir(async () => {});

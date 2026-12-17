export function celula(texto, classe) {
  const td = document.createElement("td");
  td.textContent = texto;
  if (classe) {
    td.className = classe;
  }
  return td;
}

export function botao(texto, classe, aoClicar) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = texto;
  b.className = classe;
  b.addEventListener("click", aoClicar);
  return b;
}

function comoIcone(elemento, icone, rotulo, opcoes) {
  elemento.classList.add("botao-icone", "icone", "icone-" + icone);
  if (opcoes.classe) {
    elemento.classList.add(opcoes.classe);
  }
  elemento.setAttribute("aria-label", opcoes.descricao || rotulo);
  elemento.dataset.tooltip = rotulo;
  return elemento;
}

export function botaoIcone(icone, rotulo, aoClicar, opcoes = {}) {
  const b = document.createElement("button");
  b.type = "button";
  b.addEventListener("click", aoClicar);
  return comoIcone(b, icone, rotulo, opcoes);
}

export function linkIcone(icone, rotulo, href, opcoes = {}) {
  const a = document.createElement("a");
  a.href = href;
  return comoIcone(a, icone, rotulo, opcoes);
}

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

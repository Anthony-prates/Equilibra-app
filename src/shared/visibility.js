const CLASSE_OCULTO = "oculto";

export function alternarVisibilidade(elemento, visivel) {
  elemento.classList.toggle(CLASSE_OCULTO, !visivel);
}

export function ocultar(elemento) {
  elemento.classList.add(CLASSE_OCULTO);
}

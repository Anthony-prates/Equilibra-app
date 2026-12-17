export function mostrarMensagem(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.className = "mensagem " + (tipo || "erro");
}

export function limparMensagem(elemento) {
  elemento.textContent = "";
  elemento.className = "mensagem oculto";
}

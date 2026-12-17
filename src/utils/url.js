export function parametro(nome) {
  return new URLSearchParams(window.location.search).get(nome);
}

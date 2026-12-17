export function validarCarteira(nome) {
  if (!nome.trim()) {
    return "Informe o nome da carteira.";
  }
  return null;
}

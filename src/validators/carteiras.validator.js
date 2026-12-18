export function validarCarteira(nome) {
  if (!nome.trim()) {
    return "Informe o nome da carteira.";
  }
  if (nome.trim().length > 100) {
    return "O nome da carteira deve ter no máximo 100 caracteres.";
  }
  return null;
}

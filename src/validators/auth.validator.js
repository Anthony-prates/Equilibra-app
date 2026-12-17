export function validarLogin(identificador, senha) {
  if (!identificador.trim() || !senha) {
    return "Preencha todos os campos.";
  }
  return null;
}

export function validarCadastro(nome, email, senha, confirmacao) {
  if (!nome.trim() || !email.trim() || !senha || !confirmacao) {
    return "Preencha todos os campos.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return "Informe um e-mail válido.";
  }
  if (senha.length < 6) {
    return "A senha deve ter pelo menos 6 caracteres.";
  }
  if (senha !== confirmacao) {
    return "As senhas não conferem.";
  }
  return null;
}

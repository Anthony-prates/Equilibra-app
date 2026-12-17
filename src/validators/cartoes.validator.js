function diaValido(dia) {
  return Number.isInteger(dia) && dia >= 1 && dia <= 31;
}

export function validarCartao(dados) {
  if (!dados.nome.trim()) {
    return "Informe o nome do cartão.";
  }
  if (!dados.tipo) {
    return "Informe o tipo do cartão.";
  }
  if (dados.limite === null || dados.limite <= 0) {
    return "Limite deve ser maior que zero.";
  }
  if (!diaValido(dados.vencimentoFatura)) {
    return "O vencimento da fatura deve ser um dia entre 1 e 31.";
  }
  if (!diaValido(dados.melhorDiaCompra)) {
    return "O melhor dia de compra deve ser um dia entre 1 e 31.";
  }
  return null;
}

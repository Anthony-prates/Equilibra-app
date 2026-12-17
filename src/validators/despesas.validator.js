export function validarDespesa(dados) {
  if (!dados.descricao.trim()) {
    return "Preencha a descrição.";
  }
  if (dados.valor === null || dados.valor <= 0) {
    return "Valor deve ser maior que zero.";
  }
  if (!dados.categoria) {
    return "Selecione uma categoria.";
  }
  if (dados.parcelada && (!Number.isInteger(dados.parcelas) || dados.parcelas <= 0)) {
    return "Quantidade de parcelas inválida.";
  }
  return null;
}

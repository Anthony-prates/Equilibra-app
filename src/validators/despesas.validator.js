const VALOR_MAXIMO = 9999999999.99;

export function validarDespesa(dados) {
  if (!dados.descricao.trim()) {
    return "Preencha a descrição.";
  }
  if (dados.descricao.trim().length > 255) {
    return "A descrição deve ter no máximo 255 caracteres.";
  }
  if (dados.valor === null || dados.valor <= 0) {
    return "Valor deve ser maior que zero.";
  }
  if (dados.valor > VALOR_MAXIMO) {
    return "Valor muito alto. O máximo é R$ 9.999.999.999,99.";
  }
  if (!dados.categoria) {
    return "Selecione uma categoria.";
  }
  if (dados.parcelada && (!Number.isInteger(dados.parcelas) || dados.parcelas <= 0 || dados.parcelas > 99)) {
    return "Quantidade de parcelas inválida.";
  }
  return null;
}

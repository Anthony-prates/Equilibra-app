export function valorParcela(valor, parcelas) {
  if (!Number.isInteger(parcelas) || parcelas <= 0) {
    throw new Error("Quantidade de parcelas inválida.");
  }
  return Math.round((valor * 100) / parcelas) / 100;
}

export function valorParcela(valor, parcelas) {
  if (!Number.isInteger(parcelas) || parcelas <= 0) {
    throw new Error("Quantidade de parcelas inválida.");
  }
  return Math.round((valor * 100) / parcelas) / 100;
}

export function limiteDisponivel(limite, utilizado) {
  return Math.round((limite - utilizado) * 100) / 100;
}

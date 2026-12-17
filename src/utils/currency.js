export function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatarParaCampo(valor) {
  return valor.toFixed(2).replace(".", ",");
}

export function converterMoeda(texto) {
  let limpo = String(texto).replace(/R\$|\s/g, "");
  if (limpo === "") {
    return null;
  }
  if (!limpo.includes(",") && /^\d+\.\d{1,2}$/.test(limpo)) {
    return Number(limpo);
  }
  limpo = limpo.replace(/\./g, "").replace(",", ".");
  const numero = Number(limpo);
  return Number.isFinite(numero) ? Math.round(numero * 100) / 100 : null;
}

export function somarValores(valores) {
  const centavos = valores.reduce((total, v) => total + Math.round(v * 100), 0);
  return centavos / 100;
}

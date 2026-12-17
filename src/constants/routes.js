export const ROTAS = {
  login: "login.html",
  carteiras: "carteiras.html",
  cartoes: "cartoes.html",
  despesas: "despesas.html",
};

export const PARAMETROS = {
  carteira: "carteira",
  cartao: "cartao",
};

export function urlCartoes(idCarteira) {
  return `${ROTAS.cartoes}?${PARAMETROS.carteira}=${idCarteira}`;
}

export function urlDespesas(idCartao) {
  return `${ROTAS.despesas}?${PARAMETROS.cartao}=${idCartao}`;
}

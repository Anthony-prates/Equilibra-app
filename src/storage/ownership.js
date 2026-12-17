import { idUsuarioLogado } from "../contexts/session.js";

export function carteiraDoUsuario(dados, id) {
  const carteira = dados.carteiras.find((c) => c.id === Number(id) && c.usuarioId === idUsuarioLogado());
  if (!carteira) {
    throw new Error("Carteira não encontrada.");
  }
  return carteira;
}

export function cartaoDoUsuario(dados, id) {
  const cartao = dados.cartoes.find((c) => c.id === Number(id));
  if (!cartao) {
    throw new Error("Cartão não encontrado.");
  }
  carteiraDoUsuario(dados, cartao.carteiraId);
  return cartao;
}

export function despesaDoUsuario(dados, id) {
  const despesa = dados.despesas.find((d) => d.id === Number(id));
  if (!despesa) {
    throw new Error("Despesa não encontrada.");
  }
  cartaoDoUsuario(dados, despesa.cartaoId);
  return despesa;
}

import { requisitar } from "./http.js";

export function listarCartoes(carteiraId) {
  return requisitar("GET", `/carteiras/${carteiraId}/cartoes`);
}

export function obterCartao(id) {
  return requisitar("GET", `/cartoes/${id}`);
}

export async function criarCartao(carteiraId, cartao) {
  await requisitar("POST", `/carteiras/${carteiraId}/cartoes`, cartao);
}

export async function atualizarCartao(id, cartao) {
  await requisitar("PUT", `/cartoes/${id}`, cartao);
}

export async function excluirCartao(id) {
  await requisitar("DELETE", `/cartoes/${id}`);
}

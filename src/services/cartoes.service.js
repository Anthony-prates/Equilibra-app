import { carregar, salvar, proximoId } from "../storage/storage.js";
import { carteiraDoUsuario, cartaoDoUsuario } from "../storage/ownership.js";

export async function listarCartoes(carteiraId) {
  const dados = carregar();
  carteiraDoUsuario(dados, carteiraId);
  return dados.cartoes.filter((c) => c.carteiraId === Number(carteiraId)).map((c) => ({ ...c }));
}

export async function obterCartao(id) {
  const dados = carregar();
  return { ...cartaoDoUsuario(dados, id) };
}

export async function criarCartao(carteiraId, cartao) {
  const dados = carregar();
  carteiraDoUsuario(dados, carteiraId);
  dados.cartoes.push({ ...cartao, id: proximoId(dados.cartoes), carteiraId: Number(carteiraId) });
  salvar(dados);
}

export async function atualizarCartao(id, cartao) {
  const dados = carregar();
  Object.assign(cartaoDoUsuario(dados, id), cartao);
  salvar(dados);
}

export async function excluirCartao(id) {
  const dados = carregar();
  const cartao = cartaoDoUsuario(dados, id);
  dados.despesas = dados.despesas.filter((d) => d.cartaoId !== cartao.id);
  dados.cartoes = dados.cartoes.filter((c) => c.id !== cartao.id);
  salvar(dados);
}

import { carregar, salvar, proximoId } from "../storage/storage.js";
import { carteiraDoUsuario } from "../storage/ownership.js";
import { idUsuarioLogado } from "../contexts/session.js";

export async function listarCarteiras() {
  const dados = carregar();
  return dados.carteiras
    .filter((c) => c.usuarioId === idUsuarioLogado())
    .map((c) => ({ ...c, totalCartoes: dados.cartoes.filter((k) => k.carteiraId === c.id).length }));
}

export async function obterCarteira(id) {
  return { ...carteiraDoUsuario(carregar(), id) };
}

export async function criarCarteira(nome) {
  const dados = carregar();
  dados.carteiras.push({ id: proximoId(dados.carteiras), usuarioId: idUsuarioLogado(), nome: nome.trim() });
  salvar(dados);
}

export async function renomearCarteira(id, nome) {
  const dados = carregar();
  carteiraDoUsuario(dados, id).nome = nome.trim();
  salvar(dados);
}

export async function excluirCarteira(id) {
  const dados = carregar();
  const carteira = carteiraDoUsuario(dados, id);
  const idsCartoes = dados.cartoes.filter((c) => c.carteiraId === carteira.id).map((c) => c.id);
  dados.despesas = dados.despesas.filter((d) => !idsCartoes.includes(d.cartaoId));
  dados.cartoes = dados.cartoes.filter((c) => c.carteiraId !== carteira.id);
  dados.carteiras = dados.carteiras.filter((c) => c.id !== carteira.id);
  salvar(dados);
}

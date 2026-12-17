import { CHAVE_DADOS } from "../constants/storage-keys.js";
import { dadosIniciais } from "./seed.js";

export function carregar() {
  let dados = JSON.parse(localStorage.getItem(CHAVE_DADOS));
  if (!dados) {
    dados = dadosIniciais();
    salvar(dados);
  }
  return dados;
}

export function salvar(dados) {
  localStorage.setItem(CHAVE_DADOS, JSON.stringify(dados));
}

export function proximoId(lista) {
  return lista.reduce((maior, item) => Math.max(maior, item.id), 0) + 1;
}

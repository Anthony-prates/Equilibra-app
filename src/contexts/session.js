import { CHAVE_SESSAO } from "../constants/storage-keys.js";

export function idUsuarioLogado() {
  return Number(sessionStorage.getItem(CHAVE_SESSAO));
}

export function iniciarSessao(idUsuario) {
  sessionStorage.setItem(CHAVE_SESSAO, idUsuario);
}

export function encerrarSessao() {
  sessionStorage.removeItem(CHAVE_SESSAO);
}

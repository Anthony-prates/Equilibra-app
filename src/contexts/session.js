import { CHAVE_SESSAO } from "../constants/storage-keys.js";

function ler() {
  try {
    return JSON.parse(sessionStorage.getItem(CHAVE_SESSAO));
  } catch (e) {
    return null;
  }
}

export function tokenDaSessao() {
  const sessao = ler();
  return sessao ? sessao.token : null;
}

export function usuarioDaSessao() {
  const sessao = ler();
  return sessao ? sessao.usuario : null;
}

export function iniciarSessao(token, usuario) {
  sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify({ token, usuario }));
}

export function encerrarSessao() {
  sessionStorage.removeItem(CHAVE_SESSAO);
}

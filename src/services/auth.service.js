import { requisitar } from "./http.js";
import { usuarioDaSessao, iniciarSessao, encerrarSessao } from "../contexts/session.js";

export function usuarioLogado() {
  return usuarioDaSessao();
}

export async function sair() {
  try {
    await requisitar("POST", "/auth/logout");
  } catch (e) {
    // sem conexão ou sessão já expirada: encerra só no navegador
  }
  encerrarSessao();
}

export async function login(identificador, senha) {
  const resposta = await requisitar("POST", "/auth/login", { login: identificador.trim(), senha }, { publico: true });
  iniciarSessao(resposta.token, resposta.usuario);
}

export async function cadastrar(nome, email, senha) {
  await requisitar(
    "POST",
    "/auth/cadastro",
    { nome: nome.trim(), email: email.trim(), senha },
    { publico: true }
  );
}

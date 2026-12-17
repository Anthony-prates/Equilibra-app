import { carregar, salvar, proximoId } from "../storage/storage.js";
import { idUsuarioLogado, iniciarSessao, encerrarSessao } from "../contexts/session.js";

export function usuarioLogado() {
  const dados = carregar();
  const usuario = dados.usuarios.find((u) => u.id === idUsuarioLogado());
  return usuario ? { id: usuario.id, nome: usuario.nome, email: usuario.email } : null;
}

export function sair() {
  encerrarSessao();
}

export async function login(identificador, senha) {
  const dados = carregar();
  const alvo = identificador.trim().toLowerCase();
  const usuario = dados.usuarios.find(
    (u) => (u.email.toLowerCase() === alvo || u.nome.toLowerCase() === alvo) && u.senha === senha
  );
  if (!usuario) {
    throw new Error("Usuário ou senha inválidos.");
  }
  iniciarSessao(usuario.id);
}

export async function cadastrar(nome, email, senha) {
  const dados = carregar();
  const jaExiste = dados.usuarios.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (jaExiste) {
    throw new Error("Já existe um usuário com este e-mail.");
  }
  dados.usuarios.push({ id: proximoId(dados.usuarios), nome: nome.trim(), email: email.trim(), senha });
  salvar(dados);
}

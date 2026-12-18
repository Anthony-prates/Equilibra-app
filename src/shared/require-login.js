import { usuarioLogado, sair } from "../services/auth.service.js";
import { ROTAS } from "../constants/routes.js";

export function exigirLogin() {
  const usuario = usuarioLogado();
  if (!usuario) {
    window.location.href = ROTAS.login;
    return null;
  }
  document.getElementById("nome-usuario").textContent = "Olá, " + usuario.nome;
  document.getElementById("btn-sair").addEventListener("click", async () => {
    await sair();
    window.location.href = ROTAS.login;
  });
  return usuario;
}

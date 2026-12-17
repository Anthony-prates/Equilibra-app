import { cadastrar } from "../services/auth.service.js";
import { validarCadastro } from "../validators/auth.validator.js";
import { mostrarMensagem, limparMensagem } from "../shared/message.js";
import { ROTAS } from "../constants/routes.js";

const elementos = {
  form: document.getElementById("form-cadastro"),
  mensagem: document.getElementById("mensagem"),
  nome: document.getElementById("nome"),
  email: document.getElementById("email"),
  senha: document.getElementById("senha"),
  confirmacao: document.getElementById("confirmacao"),
};

elementos.form.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  limparMensagem(elementos.mensagem);

  const nome = elementos.nome.value;
  const email = elementos.email.value;
  const senha = elementos.senha.value;
  const confirmacao = elementos.confirmacao.value;

  const erro = validarCadastro(nome, email, senha, confirmacao);
  if (erro) {
    mostrarMensagem(elementos.mensagem, erro);
    return;
  }

  try {
    await cadastrar(nome, email, senha);
    mostrarMensagem(elementos.mensagem, "Cadastro realizado. Redirecionando para o login...", "sucesso");
    setTimeout(() => {
      window.location.href = ROTAS.login;
    }, 1200);
  } catch (e) {
    mostrarMensagem(elementos.mensagem, e.message);
  }
});

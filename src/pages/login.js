import { usuarioLogado, login } from "../services/auth.service.js";
import { validarLogin } from "../validators/auth.validator.js";
import { mostrarMensagem, limparMensagem } from "../shared/message.js";
import { ROTAS } from "../constants/routes.js";

const elementos = {
  form: document.getElementById("form-login"),
  mensagem: document.getElementById("mensagem"),
  identificador: document.getElementById("identificador"),
  senha: document.getElementById("senha"),
};

if (usuarioLogado()) {
  window.location.href = ROTAS.carteiras;
}

elementos.form.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  limparMensagem(elementos.mensagem);

  const identificador = elementos.identificador.value;
  const senha = elementos.senha.value;

  const erro = validarLogin(identificador, senha);
  if (erro) {
    mostrarMensagem(elementos.mensagem, erro);
    return;
  }

  try {
    await login(identificador, senha);
    window.location.href = ROTAS.carteiras;
  } catch (e) {
    mostrarMensagem(elementos.mensagem, e.message);
  }
});

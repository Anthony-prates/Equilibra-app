import { botao } from "./elements.js";

export function confirmar(mensagem) {
  return new Promise((resolve) => {
    const dialogo = document.createElement("dialog");
    const texto = document.createElement("p");
    texto.textContent = mensagem;
    const botoes = document.createElement("div");
    botoes.className = "botoes-dialogo";
    const fechar = (resposta) => {
      dialogo.close();
      dialogo.remove();
      resolve(resposta);
    };
    botoes.append(
      botao("Cancelar", "botao botao-secundario", () => fechar(false)),
      botao("Excluir", "botao botao-perigo", () => fechar(true))
    );
    dialogo.append(texto, botoes);
    dialogo.addEventListener("cancel", () => fechar(false));
    document.body.append(dialogo);
    dialogo.showModal();
  });
}

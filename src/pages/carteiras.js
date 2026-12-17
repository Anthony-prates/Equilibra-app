import { listarCarteiras, criarCarteira, renomearCarteira, excluirCarteira } from "../services/carteiras.service.js";
import { validarCarteira } from "../validators/carteiras.validator.js";
import { exigirLogin } from "../shared/require-login.js";
import { botaoIcone } from "../shared/elements.js";
import { confirmar } from "../shared/confirm.js";
import { mostrarMensagem, limparMensagem } from "../shared/message.js";
import { alternarVisibilidade } from "../shared/visibility.js";
import { urlCartoes } from "../constants/routes.js";

const elementos = {
  lista: document.getElementById("lista"),
  vazio: document.getElementById("vazio"),
  mensagem: document.getElementById("mensagem"),
  btnNova: document.getElementById("btn-nova"),
  btnCancelar: document.getElementById("btn-cancelar"),
  dialogo: document.getElementById("dlg-carteira"),
  form: document.getElementById("form-carteira"),
  tituloDialogo: document.getElementById("titulo-dlg"),
  msgDialogo: document.getElementById("msg-dlg"),
  campoNome: document.getElementById("nome-carteira"),
};
let idEmEdicao = null;

async function carregarCarteiras() {
  const carteiras = await listarCarteiras();
  elementos.lista.replaceChildren();
  alternarVisibilidade(elementos.vazio, carteiras.length === 0);
  carteiras.forEach((carteira) => elementos.lista.append(criarCartaoCarteira(carteira)));
}

function criarCartaoCarteira(carteira) {
  const item = document.createElement("article");
  item.className = "cartao-item";

  const titulo = document.createElement("h2");
  titulo.textContent = carteira.nome;

  const total = document.createElement("p");
  total.textContent = carteira.totalCartoes === 1 ? "1 cartão" : carteira.totalCartoes + " cartões";

  const abrir = document.createElement("a");
  abrir.className = "botao botao-pequeno";
  abrir.href = urlCartoes(carteira.id);
  abrir.textContent = "Abrir";

  const acoes = document.createElement("div");
  acoes.className = "acoes";
  acoes.append(
    abrir,
    botaoIcone("editar", "Renomear", () => abrirDialogo(carteira), {
      descricao: "Renomear a carteira " + carteira.nome,
    }),
    botaoIcone("excluir", "Excluir", () => excluir(carteira), {
      classe: "botao-icone-perigo",
      descricao: "Excluir a carteira " + carteira.nome,
    })
  );

  item.append(titulo, total, acoes);
  return item;
}

function abrirDialogo(carteira) {
  idEmEdicao = carteira ? carteira.id : null;
  elementos.tituloDialogo.textContent = carteira ? "Renomear carteira" : "Nova carteira";
  elementos.campoNome.value = carteira ? carteira.nome : "";
  limparMensagem(elementos.msgDialogo);
  elementos.dialogo.showModal();
  elementos.campoNome.focus();
}

async function excluir(carteira) {
  const confirmado = await confirmar(
    'Excluir a carteira "' + carteira.nome + '"? Os cartões e as despesas dela também serão excluídos.'
  );
  if (!confirmado) {
    return;
  }
  try {
    await excluirCarteira(carteira.id);
    mostrarMensagem(elementos.mensagem, "Carteira excluída.", "sucesso");
    await carregarCarteiras();
  } catch (e) {
    mostrarMensagem(elementos.mensagem, e.message);
  }
}

elementos.form.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const erro = validarCarteira(elementos.campoNome.value);
  if (erro) {
    mostrarMensagem(elementos.msgDialogo, erro);
    return;
  }
  try {
    if (idEmEdicao === null) {
      await criarCarteira(elementos.campoNome.value);
    } else {
      await renomearCarteira(idEmEdicao, elementos.campoNome.value);
    }
    elementos.dialogo.close();
    limparMensagem(elementos.mensagem);
    await carregarCarteiras();
  } catch (e) {
    mostrarMensagem(elementos.msgDialogo, e.message);
  }
});

elementos.btnNova.addEventListener("click", () => abrirDialogo(null));
elementos.btnCancelar.addEventListener("click", () => elementos.dialogo.close());

if (exigirLogin()) {
  carregarCarteiras();
}

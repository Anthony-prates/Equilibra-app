import { listarCartoes, criarCartao, atualizarCartao, excluirCartao } from "../services/cartoes.service.js";
import { validarCartao } from "../validators/cartoes.validator.js";
import { obterCarteira } from "../services/carteiras.service.js";
import { exigirLogin } from "../shared/require-login.js";
import { botaoIcone, linkIcone, celula } from "../shared/elements.js";
import { confirmar } from "../shared/confirm.js";
import { mostrarMensagem, limparMensagem } from "../shared/message.js";
import { alternarVisibilidade, ocultar } from "../shared/visibility.js";
import { PARAMETROS, urlDespesas } from "../constants/routes.js";
import { formatarMoeda, formatarParaCampo, converterMoeda } from "../utils/currency.js";
import { parametro } from "../utils/url.js";

const idCarteira = parametro(PARAMETROS.carteira);
const elementos = {
  titulo: document.getElementById("titulo"),
  corpo: document.getElementById("corpo"),
  areaTabela: document.getElementById("area-tabela"),
  vazio: document.getElementById("vazio"),
  mensagem: document.getElementById("mensagem"),
  btnNovo: document.getElementById("btn-novo"),
  btnCancelar: document.getElementById("btn-cancelar"),
  dialogo: document.getElementById("dlg-cartao"),
  form: document.getElementById("form-cartao"),
  tituloDialogo: document.getElementById("titulo-dlg"),
  msgDialogo: document.getElementById("msg-dlg"),
  campos: {
    nome: document.getElementById("nome-cartao"),
    tipo: document.getElementById("tipo"),
    limite: document.getElementById("limite"),
    vencimento: document.getElementById("vencimento"),
    melhorDia: document.getElementById("melhor-dia"),
  },
};
let idEmEdicao = null;

async function carregarCartoes() {
  try {
    const carteira = await obterCarteira(idCarteira);
    elementos.titulo.textContent = "Carteira: " + carteira.nome;
    const cartoes = await listarCartoes(idCarteira);
    elementos.corpo.replaceChildren();
    alternarVisibilidade(elementos.areaTabela, cartoes.length > 0);
    alternarVisibilidade(elementos.vazio, cartoes.length === 0);
    cartoes.forEach((cartao) => elementos.corpo.append(criarLinha(cartao)));
  } catch (e) {
    mostrarMensagem(elementos.mensagem, e.message);
    ocultar(elementos.areaTabela);
    ocultar(elementos.btnNovo);
  }
}

function criarLinha(cartao) {
  const linha = document.createElement("tr");

  const acoes = document.createElement("td");
  const grupo = document.createElement("div");
  grupo.className = "acoes";
  grupo.append(
    linkIcone("fatura", "Ver fatura", urlDespesas(cartao.id), {
      descricao: "Ver a fatura do cartão " + cartao.nome,
    }),
    botaoIcone("editar", "Editar", () => abrirDialogo(cartao), {
      descricao: "Editar o cartão " + cartao.nome,
    }),
    botaoIcone("excluir", "Excluir", () => excluir(cartao), {
      classe: "botao-icone-perigo",
      descricao: "Excluir o cartão " + cartao.nome,
    })
  );
  acoes.append(grupo);

  linha.append(
    celula(cartao.nome),
    celula(cartao.tipo),
    celula(formatarMoeda(cartao.limite), "numero"),
    celula("dia " + cartao.vencimentoFatura, "numero"),
    celula("dia " + cartao.melhorDiaCompra, "numero"),
    acoes
  );
  return linha;
}

function abrirDialogo(cartao) {
  const { campos } = elementos;
  idEmEdicao = cartao ? cartao.id : null;
  elementos.tituloDialogo.textContent = cartao ? "Editar cartão" : "Novo cartão";
  campos.nome.value = cartao ? cartao.nome : "";
  campos.tipo.value = cartao ? cartao.tipo : "";
  campos.limite.value = cartao ? formatarParaCampo(cartao.limite) : "";
  campos.vencimento.value = cartao ? cartao.vencimentoFatura : "";
  campos.melhorDia.value = cartao ? cartao.melhorDiaCompra : "";
  limparMensagem(elementos.msgDialogo);
  elementos.dialogo.showModal();
  campos.nome.focus();
}

async function excluir(cartao) {
  const confirmado = await confirmar(
    'Excluir o cartão "' + cartao.nome + '"? As despesas dele também serão excluídas.'
  );
  if (!confirmado) {
    return;
  }
  try {
    await excluirCartao(cartao.id);
    mostrarMensagem(elementos.mensagem, "Cartão excluído.", "sucesso");
    await carregarCartoes();
  } catch (e) {
    mostrarMensagem(elementos.mensagem, e.message);
  }
}

elementos.form.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const { campos } = elementos;
  const dados = {
    nome: campos.nome.value,
    tipo: campos.tipo.value,
    limite: converterMoeda(campos.limite.value),
    vencimentoFatura: Number(campos.vencimento.value),
    melhorDiaCompra: Number(campos.melhorDia.value),
  };
  const erro = validarCartao(dados);
  if (erro) {
    mostrarMensagem(elementos.msgDialogo, erro);
    return;
  }
  dados.nome = dados.nome.trim();
  try {
    if (idEmEdicao === null) {
      await criarCartao(idCarteira, dados);
    } else {
      await atualizarCartao(idEmEdicao, dados);
    }
    elementos.dialogo.close();
    limparMensagem(elementos.mensagem);
    await carregarCartoes();
  } catch (e) {
    mostrarMensagem(elementos.msgDialogo, e.message);
  }
});

elementos.btnNovo.addEventListener("click", () => abrirDialogo(null));
elementos.btnCancelar.addEventListener("click", () => elementos.dialogo.close());

if (exigirLogin()) {
  carregarCartoes();
}

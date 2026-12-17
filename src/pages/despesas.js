import {
  listarDespesas,
  criarDespesa,
  atualizarDespesa,
  excluirDespesa,
  resumoCartao,
} from "../services/despesas.service.js";
import { validarDespesa } from "../validators/despesas.validator.js";
import { valorParcela } from "../utils/calculations.js";
import { obterCartao } from "../services/cartoes.service.js";
import { exigirLogin } from "../shared/require-login.js";
import { botaoIcone, celula } from "../shared/elements.js";
import { confirmar } from "../shared/confirm.js";
import { mostrarMensagem, limparMensagem } from "../shared/message.js";
import { alternarVisibilidade, ocultar } from "../shared/visibility.js";
import { PARAMETROS, urlCartoes } from "../constants/routes.js";
import { formatarMoeda, formatarParaCampo, converterMoeda } from "../utils/currency.js";
import { formatarData } from "../utils/date.js";
import { parametro } from "../utils/url.js";

const idCartao = parametro(PARAMETROS.cartao);
const elementos = {
  titulo: document.getElementById("titulo"),
  voltar: document.getElementById("voltar"),
  corpo: document.getElementById("corpo"),
  areaTabela: document.getElementById("area-tabela"),
  vazio: document.getElementById("vazio"),
  mensagem: document.getElementById("mensagem"),
  busca: document.getElementById("busca"),
  btnNova: document.getElementById("btn-nova"),
  btnCancelar: document.getElementById("btn-cancelar"),
  dialogo: document.getElementById("dlg-despesa"),
  form: document.getElementById("form-despesa"),
  tituloDialogo: document.getElementById("titulo-dlg"),
  msgDialogo: document.getElementById("msg-dlg"),
  previa: document.getElementById("previa"),
  areaParcelas: document.getElementById("area-parcelas"),
  campos: {
    descricao: document.getElementById("descricao"),
    valor: document.getElementById("valor"),
    categoria: document.getElementById("categoria"),
    parcelada: document.getElementById("parcelada"),
    parcelas: document.getElementById("parcelas"),
  },
  resumo: {
    limite: document.getElementById("res-limite"),
    utilizado: document.getElementById("res-utilizado"),
    disponivel: document.getElementById("res-disponivel"),
    percentual: document.getElementById("res-percentual"),
    barra: document.getElementById("res-barra"),
  },
};
let idEmEdicao = null;

async function carregarTudo() {
  try {
    const cartao = await obterCartao(idCartao);
    elementos.titulo.textContent = "Cartão: " + cartao.nome;
    elementos.voltar.href = urlCartoes(cartao.carteiraId);
    await carregarResumo();
    await carregarDespesas();
  } catch (e) {
    mostrarMensagem(elementos.mensagem, e.message);
    ocultar(elementos.areaTabela);
    ocultar(elementos.btnNova);
  }
}

async function carregarResumo() {
  const resumo = await resumoCartao(idCartao);
  const { limite, utilizado, disponivel, percentual, barra } = elementos.resumo;
  limite.textContent = formatarMoeda(resumo.limite);
  utilizado.textContent = formatarMoeda(resumo.utilizado);
  disponivel.textContent = formatarMoeda(resumo.disponivel);
  percentual.textContent = resumo.percentual + "%";
  barra.style.width = resumo.percentual + "%";
  barra.className = resumo.percentual >= 90 ? "limite" : resumo.percentual >= 70 ? "atencao" : "";
}

async function carregarDespesas() {
  const despesas = await listarDespesas(idCartao, elementos.busca.value);
  elementos.corpo.replaceChildren();
  alternarVisibilidade(elementos.areaTabela, despesas.length > 0);
  alternarVisibilidade(elementos.vazio, despesas.length === 0);
  despesas.forEach((despesa) => elementos.corpo.append(criarLinha(despesa)));
}

function criarLinha(despesa) {
  const acoes = document.createElement("td");
  const grupo = document.createElement("div");
  grupo.className = "acoes";
  grupo.append(
    botaoIcone("editar", "Editar", () => abrirDialogo(despesa), {
      descricao: "Editar a despesa " + despesa.descricao,
    }),
    botaoIcone("excluir", "Excluir", () => excluir(despesa), {
      classe: "botao-icone-perigo",
      descricao: "Excluir a despesa " + despesa.descricao,
    })
  );
  acoes.append(grupo);

  const linha = document.createElement("tr");
  linha.append(
    celula(formatarData(despesa.data)),
    celula(despesa.descricao),
    celula(despesa.categoria),
    celula(despesa.parcelas + "x", "numero"),
    celula(formatarMoeda(despesa.valor), "numero"),
    celula(formatarMoeda(despesa.valorParcela), "numero"),
    acoes
  );
  return linha;
}

function atualizarPrevia() {
  const { campos, previa } = elementos;
  const valor = converterMoeda(campos.valor.value);
  const parcelas = Number(campos.parcelas.value);
  const mostrar = campos.parcelada.checked && valor > 0 && Number.isInteger(parcelas) && parcelas > 0;
  alternarVisibilidade(previa, mostrar);
  if (mostrar) {
    previa.textContent = "Prévia: " + parcelas + "x de " + formatarMoeda(valorParcela(valor, parcelas));
  }
}

function alternarParcelas() {
  alternarVisibilidade(elementos.areaParcelas, elementos.campos.parcelada.checked);
  atualizarPrevia();
}

function abrirDialogo(despesa) {
  const { campos } = elementos;
  idEmEdicao = despesa ? despesa.id : null;
  elementos.tituloDialogo.textContent = despesa ? "Editar despesa" : "Nova despesa";
  campos.descricao.value = despesa ? despesa.descricao : "";
  campos.valor.value = despesa ? formatarParaCampo(despesa.valor) : "";
  campos.categoria.value = despesa ? despesa.categoria : "";
  campos.parcelada.checked = despesa ? despesa.parcelas > 1 : false;
  campos.parcelas.value = despesa && despesa.parcelas > 1 ? despesa.parcelas : 2;
  limparMensagem(elementos.msgDialogo);
  alternarParcelas();
  elementos.dialogo.showModal();
  campos.descricao.focus();
}

async function excluir(despesa) {
  const confirmado = await confirmar('Excluir a despesa "' + despesa.descricao + '"?');
  if (!confirmado) {
    return;
  }
  try {
    await excluirDespesa(despesa.id);
    mostrarMensagem(elementos.mensagem, "Despesa excluída.", "sucesso");
    await carregarResumo();
    await carregarDespesas();
  } catch (e) {
    mostrarMensagem(elementos.mensagem, e.message);
  }
}

elementos.form.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const { campos } = elementos;
  const dados = {
    descricao: campos.descricao.value,
    valor: converterMoeda(campos.valor.value),
    categoria: campos.categoria.value,
    parcelada: campos.parcelada.checked,
    parcelas: Number(campos.parcelas.value),
  };
  const erro = validarDespesa(dados);
  if (erro) {
    mostrarMensagem(elementos.msgDialogo, erro);
    return;
  }
  const despesa = {
    descricao: dados.descricao.trim(),
    valor: dados.valor,
    categoria: dados.categoria,
    parcelas: dados.parcelada ? dados.parcelas : 1,
  };
  try {
    if (idEmEdicao === null) {
      await criarDespesa(idCartao, despesa);
    } else {
      await atualizarDespesa(idEmEdicao, despesa);
    }
    elementos.dialogo.close();
    limparMensagem(elementos.mensagem);
    await carregarResumo();
    await carregarDespesas();
  } catch (e) {
    mostrarMensagem(elementos.msgDialogo, e.message);
  }
});

elementos.busca.addEventListener("input", carregarDespesas);
elementos.campos.parcelada.addEventListener("change", alternarParcelas);
elementos.campos.valor.addEventListener("input", atualizarPrevia);
elementos.campos.parcelas.addEventListener("input", atualizarPrevia);
elementos.btnNova.addEventListener("click", () => abrirDialogo(null));
elementos.btnCancelar.addEventListener("click", () => elementos.dialogo.close());

if (exigirLogin()) {
  carregarTudo();
}

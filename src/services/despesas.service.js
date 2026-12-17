import { carregar, salvar, proximoId } from "../storage/storage.js";
import { cartaoDoUsuario, despesaDoUsuario } from "../storage/ownership.js";
import { normalizar } from "../utils/text.js";
import { hoje } from "../utils/date.js";
import { somarValores } from "../utils/currency.js";
import { limiteDisponivel, valorParcela } from "../utils/calculations.js";

export async function listarDespesas(cartaoId, busca) {
  const dados = carregar();
  cartaoDoUsuario(dados, cartaoId);
  const termo = normalizar(busca || "").trim();
  return dados.despesas
    .filter((d) => d.cartaoId === Number(cartaoId))
    .filter((d) => !termo || normalizar(d.descricao).includes(termo) || normalizar(d.categoria).includes(termo))
    .sort((a, b) => b.data.localeCompare(a.data) || b.id - a.id);
}

export async function obterDespesa(id) {
  return { ...despesaDoUsuario(carregar(), id) };
}

export async function criarDespesa(cartaoId, despesa) {
  const dados = carregar();
  cartaoDoUsuario(dados, cartaoId);
  dados.despesas.push({
    ...despesa,
    id: proximoId(dados.despesas),
    cartaoId: Number(cartaoId),
    valorParcela: valorParcela(despesa.valor, despesa.parcelas),
    data: hoje(),
  });
  salvar(dados);
}

export async function atualizarDespesa(id, despesa) {
  const dados = carregar();
  const atual = despesaDoUsuario(dados, id);
  Object.assign(atual, despesa, { valorParcela: valorParcela(despesa.valor, despesa.parcelas) });
  salvar(dados);
}

export async function excluirDespesa(id) {
  const dados = carregar();
  const despesa = despesaDoUsuario(dados, id);
  dados.despesas = dados.despesas.filter((d) => d.id !== despesa.id);
  salvar(dados);
}

export async function resumoCartao(cartaoId) {
  const dados = carregar();
  const cartao = cartaoDoUsuario(dados, cartaoId);
  const utilizado = somarValores(dados.despesas.filter((d) => d.cartaoId === cartao.id).map((d) => d.valor));
  return {
    limite: cartao.limite,
    utilizado,
    disponivel: limiteDisponivel(cartao.limite, utilizado),
    percentual: Math.min(100, Math.round((utilizado / cartao.limite) * 100)),
  };
}

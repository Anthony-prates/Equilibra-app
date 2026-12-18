import { requisitar } from "./http.js";

// A tela informa só a quantidade de parcelas; a API também quer saber se é parcelada.
function paraApi(despesa) {
  return { ...despesa, parcelada: despesa.parcelas > 1 };
}

export function listarDespesas(cartaoId, busca) {
  const termo = (busca || "").trim();
  const consulta = termo ? `?busca=${encodeURIComponent(termo)}` : "";
  return requisitar("GET", `/cartoes/${cartaoId}/despesas${consulta}`);
}

export function obterDespesa(id) {
  return requisitar("GET", `/despesas/${id}`);
}

export async function criarDespesa(cartaoId, despesa) {
  await requisitar("POST", `/cartoes/${cartaoId}/despesas`, paraApi(despesa));
}

export async function atualizarDespesa(id, despesa) {
  await requisitar("PUT", `/despesas/${id}`, paraApi(despesa));
}

export async function excluirDespesa(id) {
  await requisitar("DELETE", `/despesas/${id}`);
}

export function resumoCartao(cartaoId) {
  return requisitar("GET", `/cartoes/${cartaoId}/resumo`);
}

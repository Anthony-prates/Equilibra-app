import { requisitar } from "./http.js";

export function listarCarteiras() {
  return requisitar("GET", "/carteiras");
}

export function obterCarteira(id) {
  return requisitar("GET", `/carteiras/${id}`);
}

export async function criarCarteira(nome) {
  await requisitar("POST", "/carteiras", { nome: nome.trim() });
}

export async function renomearCarteira(id, nome) {
  await requisitar("PUT", `/carteiras/${id}`, { nome: nome.trim() });
}

export async function excluirCarteira(id) {
  await requisitar("DELETE", `/carteiras/${id}`);
}

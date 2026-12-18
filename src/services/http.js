import { API_URL } from "../constants/api.js";
import { ROTAS } from "../constants/routes.js";
import { tokenDaSessao, encerrarSessao } from "../contexts/session.js";

// Chama a API e devolve o JSON da resposta (ou null quando não há corpo).
// Erros viram Error com a mensagem enviada pela API, para as páginas mostrarem ao usuário.
export async function requisitar(metodo, caminho, corpo, { publico = false } = {}) {
  if (!API_URL) {
    throw new Error("Endereço da API não configurado. Copie .env.example para .env.");
  }
  const cabecalhos = { Accept: "application/json" };
  if (corpo !== undefined) {
    cabecalhos["Content-Type"] = "application/json";
  }
  const token = tokenDaSessao();
  if (token && !publico) {
    cabecalhos.Authorization = "Bearer " + token;
  }

  let resposta;
  try {
    resposta = await fetch(API_URL + caminho, {
      method: metodo,
      headers: cabecalhos,
      body: corpo === undefined ? undefined : JSON.stringify(corpo),
    });
  } catch (e) {
    throw new Error("Não foi possível conectar ao servidor. Verifique se a API está em execução.");
  }

  const texto = await resposta.text();
  const dados = texto ? JSON.parse(texto) : null;

  if (resposta.status === 401 && !publico) {
    encerrarSessao();
    window.location.href = ROTAS.login;
    throw new Error((dados && dados.mensagem) || "Sessão expirada. Faça login novamente.");
  }
  if (!resposta.ok) {
    throw new Error((dados && dados.mensagem) || "Erro inesperado no servidor.");
  }
  return dados;
}

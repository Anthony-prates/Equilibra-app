// Endereço da API vem do arquivo .env na raiz do projeto (copie de .env.example).
// O projeto não tem etapa de build, então o navegador busca o .env pelo servidor local e lê as linhas CHAVE=valor.
// Tudo que está no .env fica visível para quem abrir o site: não coloque segredos nele.

// Transforma o texto do .env em um objeto. Ignora linhas em branco e comentários (#),
// aceita "export CHAVE=valor" e valores entre aspas simples ou duplas.
function lerEnv(texto) {
  const env = {};
  for (const linha of texto.split(/\r?\n/)) {
    const partes = linha.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!partes) continue;
    // Com aspas, vale o que está dentro delas (um comentário depois da aspa final é ignorado).
    const entreAspas = partes[2].match(/^(["'])(.*?)\1\s*(?:#.*)?$/);
    env[partes[1]] = entreAspas ? entreAspas[2] : partes[2].replace(/\s+#.*$/, "");
  }
  return env;
}

async function carregarEnv() {
  try {
    // Relativo a este arquivo, então funciona de qualquer página dentro de app/.
    const resposta = await fetch(new URL("../../.env", import.meta.url), { cache: "no-cache" });
    return resposta.ok ? lerEnv(await resposta.text()) : {};
  } catch (e) {
    return {};
  }
}

const env = await carregarEnv();

export const API_URL = (env.API_URL || "").replace(/\/+$/, "");

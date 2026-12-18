# Equilibra - Front-end

Telas web do Equilibra, o sistema de controle financeiro pessoal (carteiras, cartões e despesas de fatura) que começou como aplicação desktop em Java. Esta é a parte de front-end do projeto web, feita só com HTML, CSS e JavaScript.

Back-end: a API Spring Boot do repositório `Equilibra`. As páginas conversam com ela por `fetch`, então os dois projetos precisam estar rodando ao mesmo tempo.

## Páginas

| Página | O que faz |
|---|---|
| `app/login.html` | entrar com nome ou e-mail e senha |
| `app/cadastro.html` | criar uma conta |
| `app/carteiras.html` | listar, criar, renomear e excluir carteiras |
| `app/cartoes.html` | cartões de uma carteira: cadastrar, editar e excluir |
| `app/despesas.html` | despesas de um cartão: registrar (com parcelamento), editar, excluir, buscar e ver o limite |

## Estrutura

```
index.html    ponto de entrada, leva para o login
app/          as páginas (login, cadastro, carteiras, cartoes, despesas)
  css/        base.css, componentes.css, paginas.css
src/
  pages/        um controlador por página (é o <script type="module"> do HTML)
  services/     chamadas à API de cada assunto (listar, criar, editar, excluir); http.js faz o fetch
  validators/   regras de validação dos formulários
  contexts/     estado global: a sessão (token e usuário logado, no sessionStorage)
  shared/       peças de interface reaproveitadas: mensagens, confirmação, botões, visibilidade, exigir login
  constants/    endereço da API, rotas, parâmetros de URL e chave da sessão
  utils/        funções puras: moeda, data, url e cálculo da parcela
```

Cada arquivo de `pages/`, `services/` e `validators/` leva o nome do assunto: `carteiras.js`, `carteiras.service.js`, `carteiras.validator.js`.

- `services/` devolvem `Promise` e mostram na tela a mensagem de erro que a API enviar. Se a API responder 401 (sessão expirada), `http.js` limpa a sessão e volta para o login.
- `validators/` tem as mesmas regras e mensagens do desktop.
- Quem pode importar quem:

| Pasta | Pode importar |
|---|---|
| `constants/`, `utils/`, `validators/` | nada do projeto |
| `contexts/` | `constants/` |
| `services/` | `contexts/`, `constants/` |
| `shared/` | `constants/`; só `require-login.js` usa `services/` |
| `pages/` | todas as pastas acima, mas nunca outra página |

## Como executar

1. Suba a API e o banco, como explica o README do repositório `Equilibra` (`docker compose up -d` e `mvn spring-boot:run`). A API fica em `http://localhost:8080`.
2. Crie o arquivo de configuração a partir do exemplo: `cp .env.example .env`. Nele fica o `API_URL` (padrão `http://localhost:8080/api`); o `.env` não vai para o Git. Como o projeto não tem build, o navegador lê o `.env` direto do servidor local, então ele é público para quem acessar o site: não guarde segredos nele.
3. O JavaScript usa módulos (`import`/`export`), que alguns navegadores bloqueiam quando a página é aberta direto do disco. Por isso, rode um servidor local pela pasta deste projeto:

```
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

Usuário de teste: `admin@equilibra.com` / `123456`.

Para usar a API em outro endereço, mude `API_URL` no `.env`. A API só aceita chamadas de `localhost` e `127.0.0.1` por padrão.

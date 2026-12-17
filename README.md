# Equilibra - Front-end

Telas web do Equilibra, o sistema de controle financeiro pessoal (carteiras, cartões e despesas de fatura) que começou como aplicação desktop em Java. Esta é a parte de front-end do projeto web, feita só com HTML, CSS e JavaScript.

Back-end: será um projeto Spring em repositório próprio, que as páginas vão consumir. Por enquanto os dados são simulados no navegador.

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
  services/     operações de dados de cada assunto (listar, criar, editar, excluir)
  validators/   regras de validação dos formulários
  contexts/     estado global: a sessão do usuário logado
  storage/      persistência no localStorage e regra de "isto é do usuário logado?"
  shared/       peças de interface reaproveitadas: mensagens, confirmação, botões, visibilidade, exigir login
  constants/    rotas, parâmetros de URL e chaves do armazenamento
  utils/        funções puras: moeda, data, texto, url e cálculos (parcela, limite disponível)
```

Cada arquivo de `pages/`, `services/` e `validators/` leva o nome do assunto: `carteiras.js`, `carteiras.service.js`, `carteiras.validator.js`.

- `storage/` guarda os dados no `localStorage` do navegador, no lugar do back-end. Os `services/` devolvem `Promise`, então depois basta trocá-los por chamadas `fetch` à API, sem mexer nas páginas.
- `validators/` tem as mesmas regras e mensagens do desktop.
- Quem pode importar quem:

| Pasta | Pode importar |
|---|---|
| `constants/`, `utils/`, `validators/` | nada do projeto |
| `contexts/` | `constants/` |
| `storage/` | `contexts/`, `constants/` |
| `services/` | `storage/`, `contexts/`, `utils/` |
| `shared/` | `constants/`; só `require-login.js` usa `services/` |
| `pages/` | todas as pastas acima, mas nunca outra página |

## Como executar

O JavaScript usa módulos (`import`/`export`), que alguns navegadores bloqueiam quando a página é aberta direto do disco. Por isso, rode um servidor local pela pasta do projeto:

```
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

Usuário de teste: `admin@equilibra.com` / `123456`. Para voltar aos dados iniciais, limpar o armazenamento do site no navegador.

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

O JavaScript usa módulos (`import`/`export`). O Chrome e o Edge não carregam módulos quando a página é aberta direto do disco (clicando duas vezes em `index.html`), então é preciso servir a pasta do projeto por um servidor local. Escolha uma das opções.

### Opção 1: VS Code com Live Server

1. No VS Code, instale a extensão **Live Server** (de Ritwick Dey).
2. Abra a **pasta raiz do projeto**, a que contém o `index.html`. Não abra só a pasta `app/`, porque as páginas carregam scripts de `src/`, que fica fora dela.
3. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

O navegador abre em `http://127.0.0.1:5500`. Para parar, clique em **Port: 5500** na barra inferior do VS Code.

### Opção 2: Python

Com o [Python](https://www.python.org/downloads/) instalado, abra o terminal dentro da pasta do projeto e rode:

```
py -m http.server 8000 --bind 127.0.0.1
```

Depois acesse `http://127.0.0.1:8000`. Para parar, `Ctrl+C`. O `--bind 127.0.0.1` impede que outros computadores da rede acessem o projeto.

No Linux e no macOS o comando é o mesmo, trocando `py` por `python3`.

Se o navegador reclamar de "MIME type" ao carregar os scripts, use a Opção 1.

Usuário de teste: `admin@equilibra.com` / `123456`. Para voltar aos dados iniciais, limpar o armazenamento do site no navegador.

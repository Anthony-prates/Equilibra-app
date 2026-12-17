export function dadosIniciais() {
  return {
    usuarios: [{ id: 1, nome: "admin", email: "admin@equilibra.com", senha: "123456" }],
    carteiras: [
      { id: 1, usuarioId: 1, nome: "Pessoal" },
      { id: 2, usuarioId: 1, nome: "Viagem" },
    ],
    cartoes: [
      { id: 1, carteiraId: 1, nome: "Nubank", tipo: "Crédito", limite: 5000, vencimentoFatura: 10, melhorDiaCompra: 3 },
      { id: 2, carteiraId: 1, nome: "Inter", tipo: "Débito", limite: 1500, vencimentoFatura: 20, melhorDiaCompra: 13 },
    ],
    despesas: [
      { id: 1, cartaoId: 1, descricao: "Notebook", valor: 1000, valorParcela: 100, parcelas: 10, categoria: "Compra", data: "2026-12-10" },
      { id: 2, cartaoId: 1, descricao: "Mercado", valor: 250.5, valorParcela: 250.5, parcelas: 1, categoria: "Alimentação", data: "2026-12-05" },
      { id: 3, cartaoId: 1, descricao: "Aluguel", valor: 900, valorParcela: 900, parcelas: 1, categoria: "Moradia", data: "2026-11-28" },
      { id: 4, cartaoId: 2, descricao: "Cinema", valor: 80, valorParcela: 80, parcelas: 1, categoria: "Lazer", data: "2026-12-12" },
    ],
  };
}

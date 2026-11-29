// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 04: Índice composto
// Arquivo: bd2-treino/01-indices/q04-indice-composto.js
// ------------------------------------------------------------
// Melhore a consulta `db.produtos.find({ categoria: "livro", marca: "Acme" })`. Escreva o índice e diga se é simples ou composto.
// ============================================================

// Sua resposta:

//composto
db.produtos.createIndex({categoria: 1, marca: 1});
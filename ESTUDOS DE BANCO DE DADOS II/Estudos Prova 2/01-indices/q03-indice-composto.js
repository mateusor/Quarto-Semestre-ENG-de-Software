// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 03: Índice composto
// Arquivo: bd2-treino/01-indices/q03-indice-composto.js
// ------------------------------------------------------------
// Melhore a consulta `db.pedidos.find({ status: "pago", cliente: "C1" })`. Escreva o índice e diga se é simples ou composto.
// ============================================================

// Sua resposta:

db.pedidos.createIndex({status: 1, cliente:1});
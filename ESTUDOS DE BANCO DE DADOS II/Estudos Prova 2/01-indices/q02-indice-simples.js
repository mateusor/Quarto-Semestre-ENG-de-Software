// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 02: Índice simples
// Arquivo: bd2-treino/01-indices/q02-indice-simples.js
// ------------------------------------------------------------
// A consulta `db.produtos.find({ categoria: "livro" })` faz COLLSCAN. Escreva o comando que cria o índice que resolve.
// ============================================================

// Sua resposta:

db.produtos.createIndex({categoria: 1});
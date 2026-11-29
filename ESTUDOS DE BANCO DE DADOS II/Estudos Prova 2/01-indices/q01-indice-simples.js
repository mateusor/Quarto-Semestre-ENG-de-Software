// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 01: Índice simples
// Arquivo: bd2-treino/01-indices/q01-indice-simples.js
// ------------------------------------------------------------
// A consulta `db.alunos.find({ curso: "ES" })` faz COLLSCAN. Escreva o comando que cria o índice que resolve.
// ============================================================

// Sua resposta:

db.alunos.createIndex({curso: 1});
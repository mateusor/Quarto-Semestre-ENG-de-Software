// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 07: Índice único
// Arquivo: bd2-treino/01-indices/q07-indice-unico.js
// ------------------------------------------------------------
// Escreva o índice que impede alunos com o mesmo RA na coleção `alunos`.
// ============================================================

// Sua resposta:

db.alunos.createIndex({ra: 1}, {unique: true});
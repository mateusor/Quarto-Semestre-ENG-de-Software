// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 13: Explain
// Arquivo: bd2-treino/01-indices/q13-explain.js
// ------------------------------------------------------------
// Escreva o comando que mostra o plano e as estatísticas de execução de `db.alunos.find({ curso: "ES" })`.
// ============================================================

// Sua resposta:

db.alunos.find({curso: "ES"}).explain("executionStats");
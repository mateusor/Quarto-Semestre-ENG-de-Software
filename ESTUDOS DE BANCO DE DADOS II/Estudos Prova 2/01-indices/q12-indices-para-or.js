// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 12: Índices para $or
// Arquivo: bd2-treino/01-indices/q12-indices-para-or.js
// ------------------------------------------------------------
// Quais índices fazem esta consulta não usar COLLSCAN? `db.alunos.find({ $or: [ { cidade: "Campinas" }, { periodo: { $gt: 4 } } ] })`
// ============================================================

// Sua resposta:

db.alunos.createIndex({cidade: 1});
db.alunos.createIndex({ periodo: 1 });
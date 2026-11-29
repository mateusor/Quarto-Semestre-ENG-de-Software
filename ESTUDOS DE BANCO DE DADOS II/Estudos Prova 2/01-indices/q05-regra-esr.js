// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 05: Regra ESR
// Arquivo: bd2-treino/01-indices/q05-regra-esr.js
// ------------------------------------------------------------
// Crie o melhor índice para: `db.alunos.find({ curso: "ES", periodo: { $gte: 4 } }).sort({ nome: -1 })`
// ============================================================

// Sua resposta:

db.alunos.createIndex({curso: 1, nome: 1, periodo: -1});
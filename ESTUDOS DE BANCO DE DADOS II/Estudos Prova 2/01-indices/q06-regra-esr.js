// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 06: Regra ESR
// Arquivo: bd2-treino/01-indices/q06-regra-esr.js
// ------------------------------------------------------------
// Crie o melhor índice para: `db.pedidos.find({ status: "pago", valor: { $gte: 100 } }).sort({ data: -1 })`
// ============================================================

// Sua resposta:

db.pedidos.createIndex({status: 1, data: -1, valor: 1 });
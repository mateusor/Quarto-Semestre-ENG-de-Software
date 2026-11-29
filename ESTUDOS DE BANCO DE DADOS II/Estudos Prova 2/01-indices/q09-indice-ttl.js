// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 09: Índice TTL
// Arquivo: bd2-treino/01-indices/q09-indice-ttl.js
// ------------------------------------------------------------
// Faça os documentos de `logs` serem apagados automaticamente 7 dias depois do campo `data`.
// ============================================================

// Sua resposta:

db.logs.createIndex({data: 1}, {expireAfterSeconds: 604800});
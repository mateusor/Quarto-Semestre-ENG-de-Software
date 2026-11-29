// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 08: Índice TTL
// Arquivo: bd2-treino/01-indices/q08-indice-ttl.js
// ------------------------------------------------------------
// Faça os documentos de `sessoes` serem apagados automaticamente 30 minutos depois do campo `criadoEm`.
// ============================================================

// Sua resposta:

db.sessoes.createIndex({quando:1}, {expireAfterSeconds: 1800});
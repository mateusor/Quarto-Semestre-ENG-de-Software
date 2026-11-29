// ============================================================
// BD 2 · Treino essencial · MongoDB · Índices
// Questão 16: Gerenciar índices
// Arquivo: bd2-treino/01-indices/q16-gerenciar-indices.js
// ------------------------------------------------------------
// Qual o nome padrão do índice `{ curso: 1 }`? Escreva o comando que o apaga da coleção `alunos`.
// ============================================================

// Sua resposta:

//nome: curso_1
db.alunos.dropIndex("curso_1")
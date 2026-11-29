
// ================================================================
// BD 2 · MongoDB · Índices
// Exercício 03: Controle de Frequência: índices das chamadas
// Arquivo: bd2-prova/01-mongodb-indices/ex03-frequencia-chamadas.js
// ================================================================

db = db.getSiblingDB("frequencia");


// ================================================================
// 1) igualdade (disciplina, turma) + ordenação e intervalo
//    no mesmo campo (data)
// ================================================================

// CONSULTA

db.chamadas.find({
    "codigoDisciplina": "12490-P",
    "codigoTurma": "0101",
    data: { $gte: "2026-08-01" }
}).sort({
    data: -1
});


// CREATE INDEX

db.chamadas.createIndex({
    "codigoDisciplina": 1,
    "codigoTurma": 1,
    data: -1
});

// Esperamos IXSCAN + FETCH, sem uma etapa SORT adicional.


// ================================================================
// 2) Listar chamadas dadas pelo docente de RP 4567890
// ================================================================

// CONSULTA

db.chamadas.find({ "docente.RP": "4567890" });

// CREATE INDEX

db.chamadas.createIndex({ "docente.RP": 1 });


// Índice simples, pois a consulta utiliza apenas um campo.


// ================================================================
// 3) Listar chamadas que têm o aluno de RA 1236
// ================================================================

// CONSULTA

db.chamadas.find({ "alunos.RA": "1236" });


// CREATE INDEX

db.chamadas.createIndex({ "alunos.RA": 1 });


// Índice MULTIKEY, pois o campo RA pertence a um array
// de alunos. O MongoDB cria automaticamente esse tipo
// de índice quando o campo indexado contém arrays.


// ================================================================
// 4) EXPLAIN DA CONSULTA 1
// ================================================================

db.chamadas.find({
    "codigoDisciplina": "12490-P",
    "codigoTurma": "0101",
    data: { $gte: "2026-08-01" }
}).sort({
    data: -1
}).explain("executionStats");

// CONFERIR 3 COISAS:
//
// 1. winningPlan:
// Verificar se aparece IXSCAN, indicando utilização do índice.
//
// 2. totalDocsExamined:
// Verificar quantos documentos foram examinados.
//
// 3. SORT:
// Verificar se não existe uma etapa SORT adicional,
// indicando que o índice conseguiu atender à ordenação.


// ================================================================
// 5) LISTAR OS ÍNDICES E APAGAR O ÍNDICE DO ITEM 2
// ================================================================


// LISTAR ÍNDICES

db.chamadas.getIndexes();

// APAGAR ÍNDICE DO ITEM 2 PELO NOME PADRÃO


// O nome padrão é RP_1, pois o índice foi criado
// utilizando o campo RP com direção 1.

db.chamadas.dropIndex("docente.RP_1");



// ================================================================
// FIM DO EXERCÍCIO
// ==============================================================

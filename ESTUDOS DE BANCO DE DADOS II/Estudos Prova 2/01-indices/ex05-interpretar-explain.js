// ================================================================
// BD 2 · MongoDB · Índices
// Exercício 05: Interpretar o explain
// Arquivo: bd2-prova/01-mongodb-indices/ex05-interpretar-explain.js
// ----------------------------------------------------------------
// Para cada resultado de `explain("executionStats")` abaixo, diga o que está acontecendo e o
//    que você faria. Responda em comentários.
//
// A) stage: COLLSCAN · nReturned: 2 · totalKeysExamined: 0 · totalDocsExamined: 50000
// B) stage: FETCH <- IXSCAN · nReturned: 120 · totalKeysExamined: 120 · totalDocsExamined: 120
// C) stage: PROJECTION_COVERED <- IXSCAN · nReturned: 15 · totalKeysExamined: 15 ·
//    totalDocsExamined: 0
// D) stage: SORT <- FETCH <- IXSCAN · nReturned: 300 · totalKeysExamined: 300 ·
//    totalDocsExamined: 300
// E) stage: FETCH <- IXSCAN · nReturned: 30 · totalKeysExamined: 40000 · totalDocsExamined:
//    40000
//
// Responda também: qual campo do explain mostra o tempo total, e qual a diferença entre
//    `totalKeysExamined` e `totalDocsExamined`?
// ================================================================

// Sua resposta:


// ================================================================
// BD 2 · MongoDB · Índices
// Exercício 05: Interpretar o explain
// Arquivo: bd2-prova/01-mongodb-indices/ex05-interpretar-explain.js
// ================================================================


// A) stage: COLLSCAN
//    nReturned: 2
//    totalKeysExamined: 0
//    totalDocsExamined: 50000

// O MongoDB realizou uma varredura completa na coleção (COLLSCAN).
// Examinou 50.000 documentos para encontrar apenas 2 resultados.
// Não utilizou nenhum índice, por isso totalKeysExamined é 0.
//
// O que eu faria:
// Criaria um índice no campo utilizado no filtro da consulta,
// para evitar examinar todos os documentos.


// ================================================================


// B) stage: FETCH <- IXSCAN
//    nReturned: 120
//    totalKeysExamined: 120
//    totalDocsExamined: 120

// O MongoDB utilizou um índice (IXSCAN) para localizar os resultados.
// Depois, utilizou FETCH para buscar os documentos completos
// na coleção.
//
// Foram examinadas 120 chaves e 120 documentos, retornando 120.
// O índice está funcionando de maneira eficiente.
//
// O que eu faria:
// Manteria o índice, pois ele está examinando somente
// as chaves e os documentos necessários.


// ================================================================


// C) stage: PROJECTION_COVERED <- IXSCAN
//    nReturned: 15
//    totalKeysExamined: 15
//    totalDocsExamined: 0

// O MongoDB utilizou o índice para responder à consulta inteira.
// Não precisou buscar documentos na coleção.
//
// PROJECTION_COVERED indica uma projeção coberta pelo índice.
// totalDocsExamined: 0 confirma que nenhum documento precisou
// ser examinado.
//
// O que eu faria:
// Manteria o índice, pois a consulta está coberta e eficiente.


// ================================================================


// D) stage: SORT <- FETCH <- IXSCAN
//    nReturned: 300
//    totalKeysExamined: 300
//    totalDocsExamined: 300

// O MongoDB utilizou o índice para encontrar os documentos (IXSCAN),
// buscou os documentos completos (FETCH) e depois realizou
// uma ordenação adicional (SORT).
//
// Isso significa que o índice não conseguiu atender à ordenação.
//
// O que eu faria:
// Ajustaria o índice composto para incluir o campo utilizado
// no sort, respeitando a ordem e a direção da ordenação.


// ================================================================


// E) stage: FETCH <- IXSCAN
//    nReturned: 30
//    totalKeysExamined: 40000
//    totalDocsExamined: 40000

// O MongoDB utilizou um índice, mas examinou 40.000 chaves
// e 40.000 documentos para retornar apenas 30 resultados.
//
// Isso indica baixa seletividade do índice ou um filtro pouco
// eficiente, pois muitos documentos foram examinados e poucos
// atenderam à consulta.
//
// O que eu faria:
// Analisaria o filtro e criaria ou ajustaria um índice,
// colocando os campos de igualdade antes dos campos de intervalo,
// seguindo a regra ESR quando aplicável.


// ================================================================
// PERGUNTAS FINAIS
// ================================================================

// 1) Qual campo mostra o tempo total?

// executionStats.executionTimeMillis
//
// Mostra o tempo total de execução da consulta, em milissegundos.


// 2) Diferença entre totalKeysExamined e totalDocsExamined:

// totalKeysExamined:
// Quantidade de entradas (chaves) do índice que o MongoDB examinou.
//
// totalDocsExamined:
// Quantidade de documentos da coleção que o MongoDB examinou.
//
// Exemplo:
// totalKeysExamined: 100
// totalDocsExamined: 20
//
// Significa que o MongoDB examinou 100 chaves do índice
// e precisou buscar 20 documentos na coleção.


// ================================================================
// FIM DO EXERCÍCIO
// ================================================================

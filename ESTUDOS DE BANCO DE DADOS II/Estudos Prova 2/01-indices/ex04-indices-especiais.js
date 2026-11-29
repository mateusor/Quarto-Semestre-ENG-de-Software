
// ================================================================
// BD 2 · MongoDB · Índices
// Exercício 04: Índices único, parcial, TTL, texto e consulta coberta
// Arquivo: bd2-prova/01-mongodb-indices/ex04-indices-especiais.js
// ----------------------------------------------------------------
// Banco: frequencia
// ================================================================

db = db.getSiblingDB("frequencia");


// ================================================================
// 1) Impedir dois estudantes com o mesmo RA e dois professores
//    com o mesmo RP. Demonstrar uma inserção duplicada.
// ================================================================

// CREATE INDEX

db.estudantes.createIndex(
    { RA: 1 },
    { unique: true }
);

db.professores.createIndex(
    { RP: 1 },
    { unique: true }
);


// INSERT ORIGINAL

db.estudantes.insertOne({
    RA: "999999",
    nome: "Original"
});


// INSERT DUPLICADO (FALHA)

// A segunda inserção falha porque o RA já existe.
// Código do erro: 11000 (E11000 duplicate key error).

db.estudantes.insertOne({
    RA: "999999",
    nome: "Clone"
});


// ================================================================
// 2) Índice único parcial para e-mails
//    Impedir e-mails repetidos, mas permitir estudantes sem e-mail.
// ================================================================

// CREATE INDEX

db.estudantes.createIndex(
    { email: 1 },
    {
        unique: true,
        partialFilterExpression: {
            email: { $type: "string" }
        }
    }
);

// O índice único comum também indexa documentos sem email.
// Isso pode impedir que vários documentos não tenham esse campo.
//
// O índice único parcial considera somente documentos cujo
// email seja uma string, permitindo vários estudantes sem email.


// ================================================================
// 3) Criar coleção sessoes com índice TTL
//    Excluir sessões 45 minutos depois de criadoEm.
// ================================================================

// CREATE COLLECTION

db.createCollection("sessoes");


// CREATE TTL INDEX

db.sessoes.createIndex(
    { criadoEm: 1 },
    { expireAfterSeconds: 2700 }
);

// 2700 segundos = 45 minutos.
//
// O campo criadoEm deve armazenar uma data BSON (Date).
// A exclusão é automática, mas não acontece necessariamente
// no segundo exato em que os 45 minutos terminam.


// EXEMPLO DE INSERT

db.sessoes.insertOne({
    usuario: "Joao",
    criadoEm: new Date()
});


// ================================================================
// 4) Índice de texto em aula.conteudo
//    Buscar chamadas cujo conteúdo fala de "modelagem".
// ================================================================

// CREATE TEXT INDEX

db.chamadas.createIndex({
    "aula.conteudo": "text"
});


// CONSULTA

db.chamadas.find({
    $text: {
        $search: "modelagem"
    }
});

// $text: operador de pesquisa textual.
// $search: termo que será pesquisado.


// ================================================================
// 5) Consulta coberta (Covered Query)
//    Listar somente as datas das chamadas da turma 0101.
// ================================================================

// CREATE INDEX

db.chamadas.createIndex({
    "turma.codigo": 1,
    data: 1
});


// CONSULTA

db.chamadas.find(
    {
        "turma.codigo": "0101"
    },
    {
        _id: 0,
        data: 1
    }
);

// A consulta utiliza turma.codigo para filtrar e data para
// retornar o resultado. Ambos estão presentes no índice.
// _id: 0 exclui o identificador, que não está nesse índice.


// EXPLAIN

db.chamadas.find(
    {
        "turma.codigo": "0101"
    },
    {
        _id: 0,
        data: 1
    }
).explain("executionStats");

// Conferir:
//
// 1. winningPlan: deve apresentar IXSCAN.
// 2. totalDocsExamined: deve ser 0.
// 3. Não deve existir etapa FETCH.
//
// totalDocsExamined: 0 comprova que nenhum documento da
// coleção precisou ser examinado para responder à consulta.


// ================================================================
// FIM DO EXERCÍCIO
// ================================================================

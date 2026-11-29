
// ================================================================
// BD 2 · MongoDB · Índices
// Exercício 02: Lista do professor: questões 5 a 8
// Arquivo: bd2-prova/01-mongodb-indices/ex02-lista-professor-5a8.js
// ================================================================


// ================================================================
// 5. sample_mflix.movies
// ================================================================

db = db.getSiblingDB("sample_mflix");

// Consulta:

db.movies.find({
    title: { $exists: true },
    $expr: {
        $gt: [
            { $strLenCP: "$title" },
            100
        ]
    }
});

// 1. EXPLAIN ANTES:

db.movies.find({
    title: { $exists: true },
    $expr: {
        $gt: [
            { $strLenCP: "$title" },
            100
        ]
    }
}).explain("executionStats");

// 2. ÍNDICE:
// Nenhum índice convencional resolve bem essa consulta,
// pois utiliza um cálculo sobre o conteúdo da string.

// 3. SIMPLES OU COMPOSTO?
// Nenhum dos dois resolve adequadamente a operação de cálculo
// realizada pelo $strLenCP.

// 4. O QUE ESPERAMOS DEPOIS?
// A consulta continuará precisando calcular o tamanho das strings.
// O MongoDB não consegue utilizar um índice B-tree convencional
// para executar diretamente o cálculo do $strLenCP.

// SOLUÇÃO PELA MODELAGEM:
// Criar um campo adicional armazenando o tamanho do título.

db.movies.createIndex({
    titleLength: 1
});

// Consulta utilizando o novo campo:

db.movies.find({
    title: { $exists: true },
    titleLength: { $gt: 100 }
});


// ================================================================
// 6. sample_mflix.movies
// { "imdb.rating": 5.5, "awards.wins": 4 }
// ================================================================

// Consulta:

db.movies.find({
    "imdb.rating": 5.5,
    "awards.wins": 4
});

// 1. EXPLAIN ANTES:

db.movies.find({
    "imdb.rating": 5.5,
    "awards.wins": 4
}).explain("executionStats");

// 2. ÍNDICE:

db.movies.createIndex({
    "imdb.rating": 1,
    "awards.wins": 1
});

// 3. SIMPLES OU COMPOSTO?
// Composto, pois utiliza dois campos diferentes na consulta.

// 4. O QUE ESPERAMOS DEPOIS?
// Esperamos IXSCAN + FETCH.
// O MongoDB utiliza o índice para localizar os documentos
// e depois recupera os documentos correspondentes.
// totalDocsExamined pode se aproximar de nReturned,
// dependendo da seletividade da consulta.


// ================================================================
// 7. sample_restaurants.restaurants
// { "grades.score": 60, cuisine: "American" }
// ================================================================

db = db.getSiblingDB("sample_restaurants");

// Consulta:

db.restaurants.find({
    "grades.score": 60,
    cuisine: "American"
});

// 1. EXPLAIN ANTES:

db.restaurants.find({
    "grades.score": 60,
    cuisine: "American"
}).explain("executionStats");

// 2. ÍNDICE:

db.restaurants.createIndex({
    "grades.score": 1,
    cuisine: 1
});

// 3. SIMPLES OU COMPOSTO?
// Composto e multikey, pois utiliza dois campos e um deles
// pertence a um array de documentos (grades).

// 4. O QUE ESPERAMOS DEPOIS?
// Esperamos IXSCAN + FETCH.
// O MongoDB utiliza o índice composto para localizar
// os documentos que atendem às duas condições.
// totalDocsExamined pode se aproximar de nReturned,
// dependendo da seletividade da consulta.


// ================================================================
// 8. sample_restaurants.restaurants
// { "grades.score": { $gt: 130 } }
// ================================================================

// Consulta:

db.restaurants.find({
    "grades.score": { $gt: 130 }
});

// 1. EXPLAIN ANTES:

db.restaurants.find({
    "grades.score": { $gt: 130 }
}).explain("executionStats");

// 2. ÍNDICE:
// Reutilizar o índice criado na questão 7:
//
// { "grades.score": 1, cuisine: 1 }

// 3. SIMPLES OU COMPOSTO?
// Composto e multikey, pois utiliza o índice com dois campos
// e grades.score pertence a um array de documentos.

// 4. O QUE ESPERAMOS DEPOIS?
// Esperamos IXSCAN + FETCH, pois o MongoDB consegue utilizar
// o primeiro campo do índice (grades.score) para realizar
// a busca por valores maiores que 130.
// totalDocsExamined pode ser maior que nReturned,
// dependendo da quantidade de documentos encontrados.


// ================================================================
// PERGUNTAS ADICIONAIS
// ================================================================

// 1. Na questão 5, por que nenhum índice resolve bem?
//
// Porque o $strLenCP realiza um cálculo sobre o conteúdo
// da string durante a consulta. Um índice convencional não
// armazena automaticamente o resultado desse cálculo.
//
// Como mudar a modelagem?
//
// Criar um campo adicional (titleLength), armazenando
// previamente o tamanho do título, e criar um índice
// sobre esse campo.
//
// Assim, podemos consultar diretamente titleLength,
// sem precisar calcular o tamanho durante a busca.


// 2. Nas questões 7 e 8, que ordem de campos escolher
// para a questão 8 usar o mesmo índice?
//
// Escolher:
// { "grades.score": 1, cuisine: 1 }
//
// O campo grades.score deve ficar primeiro porque aparece
// nas duas consultas. Assim, a questão 8 consegue utilizar
// o prefixo inicial do índice, mesmo sem consultar cuisine.


// 3. Que tipo especial de índice é esse, e por quê?
//
// É um índice MULTIKEY, porque grades.score está dentro
// do array grades, que contém documentos.
//
// O MongoDB identifica automaticamente que o campo pertence
// a um array e cria o índice multikey, sem precisar
// especificar esse tipo manualmente.
// ==============================================================

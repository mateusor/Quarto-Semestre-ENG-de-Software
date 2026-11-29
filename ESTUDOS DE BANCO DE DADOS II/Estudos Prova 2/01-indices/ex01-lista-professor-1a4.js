// ================================================================
// BD 2 · MongoDB · Índices
// Exercício 01: Lista do professor: questões 1 a 4
// Arquivo: bd2-prova/01-mongodb-indices/ex01-lista-professor-1a4.js
// ----------------------------------------------------------------
// Refaça as questões 1 a 4 da lista Exercícios de Índices do professor. Para cada consulta,
//    escreva:
// - o comando que mostra o tempo e o plano antes do índice;
// - o `createIndex` que você criaria;
// - se o índice é simples ou composto;
// - o que você espera ver no explain depois (estágio e números).
//
// Consultas:
// 1. `sample_restaurants.restaurants`: `{ borough: "Manhattan", cuisine: "Steak" }`
// 2. `sample_analytics.customers`: `{ email: "cooperalexis@hotmail.com" }`
// 3. `sample_analytics.customers`: `{ email: { $regex: "gmail.com" } }`
// 4. `sample_airbnb.listingsAndReviews`: `{ $or: [ { price: { $gt: 20000 } }, { beds: 14 } ]
//    }`
// ================================================================

// Sua resposta:

// 1) restaurants: dois campos de igualdade
db = db.getSiblingDB("sample_restaurants");
db.restaurants.find({ borough: "Manhattan", cuisine: "Steak" }).explain("executionStats");
db.restaurants.createIndex({ borough: 1, cuisine: 1 });   // COMPOSTO
// depois: IXSCAN + FETCH; totalDocsExamined = nReturned

// 2) customers por email
db = db.getSiblingDB("sample_analytics");
db.customers.find({ email: "cooperalexis@hotmail.com" }).explain("executionStats");
db.customers.createIndex({ email: 1 });                   // SIMPLES
// depois: IXSCAN; 1 chave, 1 documento examinado

// 3) regex sem âncora
db.customers.find({ email: { $regex: "gmail.com" } }).explain("executionStats");
// reaproveita o índice { email: 1 } (SIMPLES), mas o ganho é pequeno:
// sem ^ no começo, o MongoDB percorre TODAS as chaves do índice (totalKeysExamined = total de clientes).
// Só regex com prefixo fixo (ex.: /^coop/) limita o trecho lido.

// 4) $or
db = db.getSiblingDB("sample_airbnb");
db.listingsAndReviews.find({ $or: [{ price: { $gt: 20000 } }, { beds: 14 }] }).explain("executionStats");
db.listingsAndReviews.createIndex({ price: 1 });          // SIMPLES
db.listingsAndReviews.createIndex({ beds: 1 });           // SIMPLES
// no $or cada cláusula precisa do próprio índice; com só um deles continua COLLSCAN.
// depois: estágio OR com dois IXSCAN

// ================================================================
// BD 2 · MongoDB · Schema Validation
// Exercício 04: Passa ou não passa?
// Arquivo: bd2-prova/02-mongodb-schema-validation/ex04-passa-ou-nao.js
// ----------------------------------------------------------------
// Use o esquema de `estudantes_v` do exercício 1. Para cada insert, diga se é aceito ou
//    rejeitado e, se rejeitado, qual regra quebrou. Responda em comentários.
//
// // a
// { RA: "3002", nome: "Ana", curso: "ES", periodo: NumberInt(4) }
// // b
// { RA: "3003", nome: "Bia", curso: "ES" }
// // c
// { RA: "3004", nome: "Caio", curso: "ES", periodo: 4 }
// // d
// { RA: "3005", nome: "Davi", curso: "ES", periodo: NumberInt(12) }
// // e
// { RA: "3006", nome: "Eva", curso: "ES", periodo: NumberInt(2), matriculas: [ {
//    disciplinaCodigo: "12490-P", turmaCodigo: "101", situacao: "matriculado" } ] }
// // f
// { RA: "3007", nome: "Fred", curso: "ES", periodo: NumberInt(2), matriculas: [ {
//    disciplinaCodigo: "12490-P", turmaCodigo: "0101", situacao: "aprovado" } ] }
// // g
// { RA: "3008", nome: "Gabi", curso: "ES", periodo: NumberInt(3), cidade: "Campinas" }
// // h
// { RA: "3009", nome: "Hu", curso: "ES", periodo: NumberInt(3) }
//
// Depois: qual código de erro aparece quando é rejeitado? E o que mudaria se a coleção usasse
//    `validationAction: "warn"`?
// ================================================================

// Sua resposta:


// ================================================================
// BD 2 · MongoDB · Schema Validation
// Exercício 04: Passa ou não passa?
// Arquivo: bd2-prova/02-mongodb-schema-validation/ex04-passa-ou-nao.js
// ================================================================

// a
// ACEITO.
// RA é texto numérico, nome tem pelo menos 3 caracteres,
// curso é texto e periodo é um inteiro dentro do intervalo de 1 a 10.

// b
// REJEITADO.
// Falta o campo obrigatório "periodo".

// c
// REJEITADO.
// periodo foi informado como número comum (double), e o esquema
// exige bsonType: "int".

// d
// REJEITADO.
// periodo = 12, mas o máximo permitido é 10.

// e
// REJEITADO.
// turmaCodigo = "101" possui apenas 3 dígitos.
// O esquema exige exatamente 4 dígitos.

// f
// REJEITADO.
// "aprovado" não está entre os valores permitidos para situacao.
// Valores aceitos: matriculado, trancado, desistente e transferido.

// g
// ACEITO.
// O campo "cidade" não está definido no esquema, mas propriedades
// adicionais são permitidas por padrão.

// h
// REJEITADO.
// nome = "Hu" possui apenas 2 caracteres.
// O esquema exige minLength: 3.


// PERGUNTAS FINAIS:

// Código de erro:
// 121 - DocumentValidationFailure.

// Se validationAction fosse "warn":
// As operações inválidas não seriam rejeitadas.
// O MongoDB permitiria a escrita, mas registraria um aviso no log.

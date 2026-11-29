
// ================================================================
// BD 2 · MongoDB · Schema Validation
// Exercício 03: Validar uma coleção que já tem dados
// Arquivo: bd2-prova/02-mongodb-schema-validation/ex03-collmod-professores.js
// ================================================================

db = db.getSiblingDB("frequencia");

// 1. FASE DE MIGRAÇÃO
// Documentos antigos podem continuar sendo atualizados.
// Escritas inválidas são permitidas, mas geram aviso no log.

db.runCommand({
    collMod: "professores",
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["RP", "nome"],
            properties: {
                RP: {
                    bsonType: "string",
                    pattern: "^[0-9]{7}$"
                },
                nome: {
                    bsonType: "string"
                }
            }
        }
    },
    validationLevel: "moderate",
    validationAction: "warn"
});


// 2. CONSULTAR PROFESSORES QUE NÃO ATENDEM À REGRA

db.professores.find({
    $or: [
        { RP: { $exists: false } },
        { RP: { $not: { $type: "string" } } },
        { RP: { $not: /^[0-9]{7}$/ } },
        { nome: { $exists: false } },
        { nome: { $not: { $type: "string" } } }
    ]
});


// 3. CORRIGIR PROFESSORES COM UM ÚNICO COMANDO
// RP inválido recebe um valor provisório de 7 dígitos.
// Nome ausente ou inválido recebe "A DEFINIR".

db.professores.updateMany(
    {},
    [
        {
            $set: {
                RP: {
                    $cond: [
                        {
                            $and: [
                                { $eq: [{ $type: "$RP" }, "string"] },
                                { $regexMatch: { input: "$RP", regex: /^[0-9]{7}$/ } }
                            ]
                        },
                        "$RP",
                        "0000000"
                    ]
                },
                nome: {
                    $cond: [
                        { $eq: [{ $type: "$nome" }, "string"] },
                        "$nome",
                        "A DEFINIR"
                    ]
                }
            }
        }
    ]
);


// 4. FASE FINAL
// Todos os documentos devem obedecer à regra.
// Escritas inválidas serão rejeitadas.

db.runCommand({
    collMod: "professores",
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["RP", "nome"],
            properties: {
                RP: {
                    bsonType: "string",
                    pattern: "^[0-9]{7}$"
                },
                nome: {
                    bsonType: "string"
                }
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
});


// 5. MOSTRAR O VALIDADOR E AS OPÇÕES ATUAIS DA COLEÇÃO

db.getCollectionInfos({ name: "professores" });

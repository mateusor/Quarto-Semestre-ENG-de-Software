// ============================================================
// BD 2 · Treino essencial · MongoDB · Schema Validation
// Questão 01: Regra de um campo
// Arquivo: bd2-treino/02-schema-validation/q01-regra-de-um-campo.js
// ------------------------------------------------------------
// Escreva só a regra de `ra` dentro de `properties`: texto com exatamente 8 caracteres.
// ============================================================

// Sua resposta:

db.createCollection("alunos",{
    validator:{
        $jsonSchema: {
            bsonType: "object",
            properties: {
                ra: {bsonType: "string", minLength: 8, maxLength: 8}
            }
        }
    }
})
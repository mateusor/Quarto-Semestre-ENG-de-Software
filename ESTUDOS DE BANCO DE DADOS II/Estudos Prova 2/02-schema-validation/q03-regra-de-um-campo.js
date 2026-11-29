// ============================================================
// BD 2 · Treino essencial · MongoDB · Schema Validation
// Questão 03: Regra de um campo
// Arquivo: bd2-treino/02-schema-validation/q03-regra-de-um-campo.js
// ------------------------------------------------------------
// Escreva só a regra de `idade` dentro de `properties`: número inteiro de 16 a 100.
// ============================================================

// Sua resposta:

db.createCollection("alunos", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            properties: {
                idade: {
                    bsonType: "int",
                    minimum: 16,
                    maximum: 100
                }
            }
        }
    }
});
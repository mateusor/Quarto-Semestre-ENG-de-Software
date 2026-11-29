// ============================================================
// BD 2 · Treino essencial · MongoDB · Schema Validation
// Questão 04: Regra de um campo
// Arquivo: bd2-treino/02-schema-validation/q04-regra-de-um-campo.js
// ------------------------------------------------------------
// Escreva só a regra de `notas` dentro de `properties`: lista de 1 a 4 números.
// ============================================================

// Sua resposta:

db.createCollection("alunos", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            properties: {
                notas: {
                    bsonType: "array",
                    minItems: 1,
                    maxItems: 4,
                    items: {
                        bsonType: ["int", "double"]
                    }
                }
            }
        }
    }
});


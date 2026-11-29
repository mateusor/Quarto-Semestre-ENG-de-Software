// ============================================================
// BD 2 · Treino essencial · MongoDB · Schema Validation
// Questão 02: Regra de um campo
// Arquivo: bd2-treino/02-schema-validation/q02-regra-de-um-campo.js
// ------------------------------------------------------------
// Escreva só a regra de `curso` dentro de `properties`: somente "ES", "CC" ou "EC".
// ============================================================

// Sua resposta:

db.createCollection("matricula", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            properties: {
                curso: {
                    enum: ["ES", "CC", "EC"]
                }
            }
        }
    }
});
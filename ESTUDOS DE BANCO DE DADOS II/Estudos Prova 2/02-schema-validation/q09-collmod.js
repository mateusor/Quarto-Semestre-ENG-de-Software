// ============================================================
// BD 2 · Treino essencial · MongoDB · Schema Validation
// Questão 09: collMod
// Arquivo: bd2-treino/02-schema-validation/q09-collmod.js
// ------------------------------------------------------------
// A coleção `funcionarios` já existe. Passe a exigir o campo `nome`
//  de forma a não checar documentos antigos que já estavam inválidos, e rejeitar os novos inválidos.
// ============================================================

// Sua resposta:

db.runCommand({
    collMod: "funcionarios",
    validator:{
        $jsonSchema:{
            bsonType:{
                required:["nome"]
            }
        }
    },
    verificationLevel:"moderate",
    verificationAction:"error"
})

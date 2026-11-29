// ============================================================
// BD 2 · Treino essencial · MongoDB · Schema Validation
// Questão 08: collMod
// Arquivo: bd2-treino/02-schema-validation/q08-collmod.js
// ------------------------------------------------------------
// A coleção `alunos` já existe. Passe a exigir o campo `nome` de forma a rejeitar qualquer escrita inválida.
// ============================================================

// Sua resposta:

db.runCommand({
    collMod: "alunos",
    validator:{
        $jsonSchema:{
            bsonType:{
                required:["nome"]
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
})
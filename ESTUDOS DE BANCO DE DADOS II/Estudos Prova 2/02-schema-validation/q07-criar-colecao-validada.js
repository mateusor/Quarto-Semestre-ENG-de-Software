// ============================================================
// BD 2 · Treino essencial · MongoDB · Schema Validation
// Questão 07: Criar coleção validada
// Arquivo: bd2-treino/02-schema-validation/q07-criar-colecao-validada.js
// ------------------------------------------------------------
// Crie a coleção `pedidos` com `$jsonSchema`: cliente (texto), status (aberto, pago ou cancelado)
// e itens (lista com pelo menos 1 item), todos obrigatórios.
// ============================================================

// Sua resposta:

db.createCollection("pedidos",{
    validator:{
        $jsonSchema:{
            bsonType:"object",
            required:["cliente","status","itens"],
            properties:{
                cliente:{bsonType:"string"},
                status:{enum:["aberto", "pago", "cancelado"]},
                itens:{bsonType:"array", minItems:1 }
            }
        }
    }
})

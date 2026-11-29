// ============================================================
// BD 2 · Treino essencial · MongoDB · Schema Validation
// Questão 06: Criar coleção validada
// Arquivo: bd2-treino/02-schema-validation/q06-criar-colecao-validada.js
// ------------------------------------------------------------
// Crie a coleção `produtos` com `$jsonSchema`: nome (texto) e preco (número ≥ 0) obrigatórios; 
// categoria opcional (livro, jogo ou filme).
// ============================================================

// Sua resposta:

db .createCollection("produtos", {
    validator:{
        $jsonSchema:{
            bsonType:"object",
            required:["nome", "preco"],
            properties:{
                nome:{bsonType: "string"},
                preco:{bsonType: ["int", "long", "double", "decimal"], minimum: 0},
                categoria:{enum:["livro", "jogo", "filme"]}
            }
        }
    }
});
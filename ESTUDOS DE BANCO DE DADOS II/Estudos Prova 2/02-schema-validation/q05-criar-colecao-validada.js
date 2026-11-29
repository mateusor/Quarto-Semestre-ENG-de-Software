// ============================================================
// BD 2 · Treino essencial · MongoDB · Schema Validation
// Questão 05: Criar coleção validada
// Arquivo: bd2-treino/02-schema-validation/q05-criar-colecao-validada.js
// ------------------------------------------------------------
// Crie a coleção `alunos` com `$jsonSchema`: nome (texto), ra (texto de 8 caracteres) e curso (ES, CC ou EC), todos obrigatórios.
// ============================================================

// Sua resposta:

db.createcollection("alunos", {
    validator:{
        $jsonSchema:{
            bsonType: "object",
            required:["nome", "ra", "curso"],
            properties:{
                nome:{bsonType:"string"},
                ra:{bsonType: "string",
                     minLength: 8,
                     maxLength: 8},
                curso:{enum:["ES", "CC", "EC"]}
            }
        }
    }
});
// ================================================================
// BD 2 · MongoDB · Schema Validation
// Exercício 02: Validar a coleção de chamadas
// Arquivo: bd2-prova/02-mongodb-schema-validation/ex02-chamadas.js
// ----------------------------------------------------------------
// Crie a coleção `chamadas_v` seguindo o formato de `chamadas.json`:
// - obrigatórios: `data`, `disciplina`, `turma`, `docente`, `alunos`, `resumo`
// - `data`: texto no formato `AAAA-MM-DD`
// - `disciplina`: objeto com `codigo` obrigatório; `turma`: objeto com `codigo` obrigatório;
//    `docente`: objeto com `RP` obrigatório
// - `alunos`: lista com pelo menos 1 objeto; cada um com `RA` (texto) e `presente` (booleano)
//    obrigatórios
// - `resumo`: objeto com `totalAlunos`, `presentes` e `ausentes`, inteiros ≥ 0
// - regra extra: `presentes + ausentes` tem que ser igual a `totalAlunos`
//
// Dica: junte `$jsonSchema` e `$expr` dentro de um `$and`.
// ================================================================

// Sua resposta:



// ================================================================
// BD 2 · MongoDB · Schema Validation
// Exercício 02: Validar a coleção de chamadas
// ================================================================

db = db.getSiblingDB("frequencia");

db.createCollection("chamadas_v", {
    validator: {
        $and: [

            // ====================================================
            // 1) JSON SCHEMA
            // ====================================================

            {
                $jsonSchema: {
                    bsonType: "object",

                    required: [
                        "data",
                        "disciplina",
                        "turma",
                        "docente",
                        "alunos",
                        "resumo"
                    ],

                    properties: {

                        data: {
                            bsonType: "string",
                            pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}$"
                        },

                        disciplina: {
                            bsonType: "object",
                            required: ["codigo"],
                            properties: {
                                codigo: {
                                    bsonType: "string"
                                }
                            }
                        },

                        turma: {
                            bsonType: "object",
                            required: ["codigo"],
                            properties: {
                                codigo: {
                                    bsonType: "string"
                                }
                            }
                        },

                        docente: {
                            bsonType: "object",
                            required: ["RP"],
                            properties: {
                                RP: {
                                    bsonType: "string"
                                }
                            }
                        },

                        alunos: {
                            bsonType: "array",
                            minItems: 1,
                            items: {
                                bsonType: "object",
                                required: ["RA", "presente"],
                                properties: {
                                    RA: {
                                        bsonType: "string"
                                    },
                                    presente: {
                                        bsonType: "bool"
                                    }
                                }
                            }
                        },

                        resumo: {
                            bsonType: "object",
                            required: [
                                "totalAlunos",
                                "presentes",
                                "ausentes"
                            ],
                            properties: {
                                totalAlunos: {
                                    bsonType: "int",
                                    minimum: 0
                                },
                                presentes: {
                                    bsonType: "int",
                                    minimum: 0
                                },
                                ausentes: {
                                    bsonType: "int",
                                    minimum: 0
                                }
                            }
                        }
                    }
                }
            },

            // ====================================================
            // 2) EXPRESSÃO PARA COMPARAR OS CAMPOS
            // ====================================================

            {
                $expr: {
                    $eq: [
                        {
                            $add: [
                                "$resumo.presentes",
                                "$resumo.ausentes"
                            ]
                        },
                        "$resumo.totalAlunos"
                    ]
                }
            }
        ]
    },

    validationLevel: "strict",
    validationAction: "error"
});

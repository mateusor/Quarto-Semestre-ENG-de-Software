
// ================================================================
// BD 2 · MongoDB · Schema Validation
// Exercício 01: Validar a coleção de estudantes
// ================================================================

db = db.getSiblingDB("frequencia");

db.createCollection("estudantes_v", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["RA", "nome", "curso", "periodo"],

            properties: {
                RA: {
                    bsonType: "string",
                    pattern: "^[0-9]+$"
                },

                nome: {
                    bsonType: "string",
                    minLength: 3
                },

                curso: {
                    bsonType: "string"
                },

                periodo: {
                    bsonType: "int",
                    minimum: 1,
                    maximum: 10
                },

                matriculas: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        required: [
                            "disciplinaCodigo",
                            "turmaCodigo",
                            "situacao"
                        ],

                        properties: {
                            disciplinaCodigo: {
                                bsonType: "string"
                            },

                            turmaCodigo: {
                                bsonType: "string",
                                pattern: "^[0-9]{4}$"
                            },

                            situacao: {
                                enum: [
                                    "matriculado",
                                    "trancado",
                                    "desistente",
                                    "transferido"
                                ]
                            },

                            semestreCalendario: {
                                bsonType: "int",
                                enum: [1, 2]
                            }
                        }
                    }
                }
            }
        }
    },

    validationLevel: "strict",
    validationAction: "error"
});

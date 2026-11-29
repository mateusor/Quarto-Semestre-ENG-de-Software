//Crie a coleção produtos exigindo sku (string) 
// e preco (número ≥ 0), com categoria
//limitada a "eletronico", "livro" ou "roupa".

db.createCollection("produtos", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["sku", "preco"],
    properties: {
      sku:       { bsonType: "string" },
      preco:     { bsonType: ["int", "long", "double", "decimal"], minimum: 0 },
      categoria: { enum: ["eletronico", "livro", "roupa"] }
    }
  } }
})

//A coleção clientes já existe com dados antigos sujos.
//  Adicione a regra "email obrigatório" sem bloquear updates
//  nos documentos antigos e sem rejeitar nada por enquanto, só registrando.

db.runCommand({
    collMod:"clientes",
    validator: { $jsonSchema: {bsonType: "object",
        required: ["email"]
    }},
    validationLevel: "moderate",
    validationAction: "warn"
})






//Escreva uma regra que garanta dataFim maior que
//dataInicio na coleção eventos

db.createCollection("eventos", {
    validator:{
        $expr:{
            $gt: ["$dataFim", "$dataInicio"]
        }
    }
});
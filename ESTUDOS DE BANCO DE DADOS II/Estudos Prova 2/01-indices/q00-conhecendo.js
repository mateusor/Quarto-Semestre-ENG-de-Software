//Crie um índice que impeça dois alunos com o mesmo RA na coleção
//alunos

db.alunos.createIndex({ ra: 1 }, { unique: true });

//A consulta
//db.vendas.find({ loja: 3, valor: { $gte: 100 } }).sort({ data: -1 })
//está lenta. Qual índice você cria?

db.vendas.createIndex({ loja: 1, data: -1, valor: 1 });

//Faça os logs da coleção logs sumirem
//7 dias depois do campo quando

db.logs.createIndex({ quando: 1 }, { expireAfterSeconds: 604800 }) ; // 7 × 24 × 3600

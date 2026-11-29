// ================================================================
// BD 2 · Neo4j · Cypher
// Exercício 01: Modelar o Controle de Frequência como grafo
// Arquivo: bd2-prova/03-neo4j-cypher/ex01-modelar-frequencia.cypher
// ----------------------------------------------------------------
// Transforme os dados do laboratório (uma chamada, seus alunos, o docente, a disciplina e a
//    turma) num grafo.
// 1. Em comentário, liste as labels e as propriedades de cada tipo de nó. Use: `Estudante`,
//    `Professor`, `Disciplina`, `Turma`, `Aula`.
// 2. Em comentário, liste os relacionamentos com direção e propriedades: quem leciona a turma,
//     de qual disciplina é a turma, quem está matriculado na turma (com a situação), de qual
//    turma é a aula e a presença do estudante na aula (presente sim/não e justificativa).

// 3. Crie constraints de unicidade para `RA`, `RP` e o código da disciplina.

// 4. Crie com MERGE (para poder rodar de novo sem duplicar): o professor Steve Jobs (RP
//    4567890), a disciplina 12490-P, a turma 0101, os estudantes 1234 Ayrton Senna, 1235 Ana
//    Clara Souza e 1236 Bruno Henrique Lima, todos matriculados, e a aula de 2026-08-01 em que
//     o 1236 faltou sem justificativa.
// ================================================================

// Sua resposta:

// 1) Nós
// (:Estudante {RA, nome, curso, periodo})
// (:Professor {RP, nome})
// (:Disciplina {codigo, nome, cargaHorariaTotal})
// (:Turma {codigo})
// (:Aula {data, conteudo, qtdeHorasAula})
//
// 2) Relacionamentos
// (Professor)-[:LECIONA]->(Turma)
// (Turma)-[:DA_DISCIPLINA]->(Disciplina)
// (Estudante)-[:MATRICULADO_EM {situacao}]->(Turma)
// (Aula)-[:DA_TURMA]->(Turma)
// (Estudante)-[:PRESENCA {presente, justificativa}]->(Aula)

//3)

CREATE CONSTRAIN est_ra IF NOT EXISTS FOR (e:Estudantes) REQUIRE e.RA IS UNIQUE;
CREATE CONSTRAIN prof_rp IF NOT EXISTS FOR (p:Professor) REQUIRE p.RP IS UNIQUE;
CREATE CONSTRAIN disc_cod IF NOT EXISTS FOR (d:Disciplina) REQUIRE d.codigo IS UNIQUE;

//4)

MERGE (p:Professor {RP: 4567890} SET p.nome "Steve Jobs");
MERGE (d:Disciplina {codigo: 12490-P} SET d.nome "Estudos de Bancos de Dados 2 - Prática");
MERGE (t:Turma {codigo: "0101"});
MERGE (a:Aula {data: "2026-08-01"} SET a.conteudo = "Apresentação da disciplina);
MERGE (:Estudantes{RA: 1234, nome: "Ayrton Senna"});
MERGE (:Estudantes{RA: 1235, nome:"Ana Clara Souza"});
MERGE (:Estudante {RA: "1236", nome: "Bruno Henrique Lima"});

MATCH (p:Professor {RP: 4567890}), (t:Turma {Codigo: "0101"}), (d:Disciplina {codigo: 12490-P}), (a:Aula {data: "2026-08-01"})
MERGE (p)-[:LECIONA]->(t)
MERGE (t)-[:DA_DISCIPLINA]->(d)
MERGE (a)-[:DA_TURMA]->(t)

WHERE
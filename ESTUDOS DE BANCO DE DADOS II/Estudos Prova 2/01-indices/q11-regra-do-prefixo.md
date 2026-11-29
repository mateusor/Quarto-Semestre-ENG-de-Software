# Questão 11 · Regra do prefixo

Assunto: MongoDB · Índices  
Arquivo: `bd2-treino/01-indices/q11-regra-do-prefixo.md`

> Existe o índice `{ curso: 1, cidade: 1, ra: 1 }` em `alunos`. A consulta `find({ curso: "ES" })` consegue usar esse índice?

## Resposta

> Sim

> O filtro tem curso, que é o primeiro campo (prefixo). A ordem dos campos no filtro não importa.

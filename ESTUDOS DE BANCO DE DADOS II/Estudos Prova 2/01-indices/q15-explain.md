# Questão 15 · Explain

Assunto: MongoDB · Índices  
Arquivo: `bd2-treino/01-indices/q15-explain.md`

> `nReturned: 3` e `totalDocsExamined: 25000`. O diagnóstico é:

## Resposta

> Se totalDocsExamined for muito maior que nReturned, falta índice (ou o índice é pouco seletivo).
> que é oq acontece nesse caso
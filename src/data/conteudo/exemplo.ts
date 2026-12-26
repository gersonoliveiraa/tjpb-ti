import { licao, missao, type TrilhaEscrita } from '../construtor'

/** Modelo de formato. Não entra no app. */
const trilha: TrilhaEscrita = {
  id: 'ex',
  modulos: [{
    titulo: 'Consultas em SQL', tituloCurto: 'Consultas',
    fases: [
      licao({
        titulo: 'Agrupamento com GROUP BY e HAVING', rotulo: 'GROUP BY e HAVING', incidencia: 'alta', edital: ['BD7', 'FT24'],
        dicas: ['O filtro vem antes ou depois do agrupamento?', 'Repare em quem enxerga a função de agregação.'],
        resumo: `
**GROUP BY** junta linhas com o mesmo valor. Cada grupo vira **uma linha** no resultado.

## A ordem lógica
1. \`FROM\` e \`JOIN\` montam as linhas.
2. \`WHERE\` descarta linhas.
3. \`GROUP BY\` forma os grupos.
4. \`HAVING\` descarta grupos.
5. \`SELECT\` e \`ORDER BY\` montam a saída.

| Cláusula | Filtra | Aceita SUM, COUNT… |
| WHERE | linhas | não |
| HAVING | grupos | sim |

\`\`\`sql
SELECT vara, COUNT(*) AS total
FROM processo
WHERE ativo = TRUE
GROUP BY vara
HAVING COUNT(*) > 100;
\`\`\`

- \`COUNT(*)\` conta linhas; \`COUNT(coluna)\` ignora nulos.

> Pegadinha FGV: usar função de agregação no WHERE. O comando falha, porque o grupo ainda não existe nessa etapa.
`,
        lacunas: [
          ['A cláusula [[HAVING]] filtra grupos, enquanto a cláusula [[WHERE]] filtra linhas antes do agrupamento.', ['ORDER BY', 'DISTINCT', 'LIMIT']],
          ['SELECT vara, COUNT(*) FROM processo\n[[GROUP BY]] vara\n[[HAVING]] COUNT(*) > 100;', ['ORDER BY', 'WHERE', 'PARTITION BY'], { codigo: true }],
        ],
      }),
      missao({
        titulo: 'Agrupamento', rotulo: 'GROUP BY na prática', nivel: 'Médio', dicas: ['Monte a ordem lógica antes de olhar as alternativas.'],
        questoes: [
          {
            licoes: [1],
            enunciado: 'A analista Helena precisa listar as varas com mais de 100 processos ativos na tabela processo(id, vara, ativo) e escreveu a consulta a seguir.',
            codigo: 'SELECT vara, COUNT(*)\nFROM processo\nWHERE ativo = TRUE AND COUNT(*) > 100\nGROUP BY vara;',
            comando: 'Ao executá-la, o SGBD retornou erro. Para obter o resultado desejado, Helena deve',
            alternativas: [
              'trocar COUNT(*) por SUM(*) na cláusula WHERE.',
              'mover a condição sobre COUNT(*) para uma cláusula HAVING.',
              'mover a condição sobre ativo para uma cláusula HAVING.',
              'retirar a coluna vara da cláusula GROUP BY.',
              'incluir COUNT(*) na cláusula GROUP BY.',
            ],
            certa: 'B',
            porque: 'O WHERE é avaliado antes do agrupamento, quando COUNT(*) ainda não existe. A condição sobre o grupo vai para o HAVING. A condição sobre ativo continua no WHERE, porque filtra linhas. Agrupar por COUNT(*) também é inválido.',
          },
        ],
      }),
    ],
  }],
}
export default trilha

import { licao, missao, type TrilhaEscrita } from '../construtor'

const trilha: TrilhaEscrita = {
  id: 'bd',
  modulos: [
    {
      titulo: 'Modelo relacional e normalização', tituloCurto: 'Modelo relacional',
      fases: [
        licao({
          titulo: 'Modelo relacional, chaves e integridade', rotulo: 'Chaves e integridade', incidencia: 'alta', edital: ['BD1', 'FT4', 'FT23'],
          dicas: ['Pergunte se dá para tirar alguma coluna da chave.', 'Nulo e repetição são problemas diferentes.'],
          resumo: `
No modelo relacional, os dados ficam em **relações** (tabelas). Cada linha é uma **tupla** e cada coluna é um **atributo**, com valores de um **domínio**. O **grau** é o número de colunas. A **cardinalidade** é o número de linhas.

## Tipos de chave
| Chave | O que é |
| Superchave | conjunto de colunas que identifica a linha, mesmo com sobra |
| Candidata | superchave mínima: sem nenhuma coluna, deixa de identificar |
| Primária | a candidata escolhida para identificar a tabela |
| Alternativa | candidata que não foi escolhida |
| Estrangeira | aponta para uma chave de outra tabela ou da mesma |
| Substituta | valor artificial, sem significado no negócio (surrogate) |

Se a única chave candidata é A e a tabela tem 4 colunas, toda superchave contém A. As outras 3 colunas podem entrar ou não: 2³ = 8 superchaves.

A chave substituta não impede duplicidade de negócio. Se \`id\` é gerado pelo banco, dois registros podem repetir o mesmo número de processo. Por isso a chave natural continua com \`UNIQUE\`.

## Regras de integridade
- **Domínio**: o valor respeita o tipo e as restrições da coluna.
- **Entidade**: nenhuma coluna da chave primária aceita nulo.
- **Referencial**: a chave estrangeira tem um valor existente na tabela referenciada ou é nula.

A chave estrangeira pode referenciar a chave primária ou uma coluna com \`UNIQUE\`. Ela aceita nulo e valores repetidos, salvo restrição em contrário. Também pode apontar para a própria tabela, como \`chefe_id\` em \`servidor\`.

## Do modelo ER para tabelas
- **1:N**: a chave estrangeira fica no lado N.
- **N:N**: vira uma tabela associativa, em geral com chave primária composta pelas duas estrangeiras.
- **1:1**: chave estrangeira com \`UNIQUE\`.

> Pegadinha FGV: dizer que a chave estrangeira nunca pode ser nula. Só não pode se a coluna for NOT NULL ou fizer parte da chave primária.
`,
          lacunas: [
            ['A superchave da qual não se pode retirar nenhuma coluna, sob pena de deixar de identificar a linha, é a chave [[candidata]].', ['estrangeira', 'composta', 'substituta', 'secundária']],
            ['A integridade de [[entidade]] proíbe nulos na chave primária. A integridade [[referencial]] exige que o valor da chave estrangeira exista na tabela apontada ou seja nulo.', ['domínio', 'transação', 'semântica']],
            ['O número de colunas de uma relação é o seu [[grau]], e o número de linhas é a sua [[cardinalidade]].', ['domínio', 'esquema', 'índice']],
            ['Um relacionamento [[N:N]] vira uma tabela associativa. No relacionamento [[1:N]], basta uma chave estrangeira na tabela do lado “muitos”.', ['1:1', '0:1', '0:0']],
            ['A chave [[substituta]] é um valor artificial gerado pelo banco. Para evitar que o número do processo se repita, a chave [[natural]] ainda precisa da restrição UNIQUE.', ['estrangeira', 'parcial', 'nula']],
            ['Uma chave estrangeira pode referenciar uma chave primária ou uma coluna com a restrição [[UNIQUE]].', ['CHECK', 'DEFAULT', 'NOT NULL']],
          ],
        }),
        licao({
          titulo: 'Álgebra relacional', rotulo: 'Álgebra relacional', incidencia: 'média', edital: ['BD2'],
          dicas: ['Um operador corta linhas, outro corta colunas.', 'Relação é conjunto: pense no que acontece com repetidos.'],
          resumo: `
A álgebra relacional é a base teórica do SQL. Cada operador recebe relações e devolve uma relação. Como relação é **conjunto**, o resultado não tem linhas repetidas.

| Operador | Símbolo | Faz | Em SQL |
| Seleção | σ | escolhe linhas | WHERE |
| Projeção | π | escolhe colunas e tira repetidos | SELECT DISTINCT |
| Renomeação | ρ | troca o nome | AS |
| Produto cartesiano | × | combina tudo com tudo | CROSS JOIN |
| Junção | ⋈ | produto seguido de seleção | JOIN … ON |
| União | ∪ | linhas de uma ou de outra | UNION |
| Interseção | ∩ | linhas das duas | INTERSECT |
| Diferença | − | linhas só da primeira | EXCEPT |
| Divisão | ÷ | quem se relaciona com todos | duplo NOT EXISTS |

União, interseção e diferença exigem **relações compatíveis**: mesmo número de colunas e domínios correspondentes. A diferença não é comutativa.

## Junção natural
Casa as colunas de **mesmo nome** e mostra cada uma só uma vez. Linhas sem par somem. Com R(a, b) e S(b, c):

\`\`\`
R: (1,x) (2,y) (3,x)
S: (x,10) (x,20) (w,40)
R ⋈ S: (1,x,10) (1,x,20) (3,x,10) (3,x,20)
\`\`\`

Se as tabelas não têm coluna em comum, a junção natural vira produto cartesiano. O produto de tabelas com m e n linhas tem m × n linhas.

## Divisão
\`Fez(servidor, curso) ÷ Obrigatório(curso)\` devolve os servidores que fizeram **todos** os cursos obrigatórios. Cursos a mais não atrapalham.

## Leia de dentro para fora
π nome (σ vara = 'Cível' (Servidor)) primeiro filtra as linhas da vara Cível e depois fica com a coluna nome, sem repetição:

\`\`\`sql
SELECT DISTINCT nome FROM servidor WHERE vara = 'Cível';
\`\`\`

> Pegadinha FGV: a seleção da álgebra (σ) não é o SELECT do SQL. A lista de colunas do SELECT corresponde à projeção (π).
`,
          lacunas: [
            ['Na álgebra, a [[projeção]] escolhe colunas e a [[seleção]] escolhe linhas.', ['divisão', 'união', 'renomeação']],
            ['Para saber quais servidores fizeram todos os cursos obrigatórios, usa-se o operador de [[divisão]].', ['união', 'interseção', 'projeção', 'renomeação']],
            ['O produto cartesiano de uma relação com 5 linhas por outra com 8 linhas tem [[40]] linhas.', ['13', '8', '5', '3']],
            ['O operador σ corresponde à cláusula [[WHERE]] do SQL, e o operador π corresponde a [[SELECT DISTINCT]].', ['ORDER BY', 'GROUP BY', 'CROSS JOIN']],
            ['A junção [[natural]] compara as colunas de mesmo nome e mostra cada uma delas só uma vez.', ['cruzada', 'externa', 'reflexiva']],
            ['União, interseção e diferença exigem relações [[compatíveis]], com o mesmo número de colunas e domínios correspondentes.', ['ordenadas', 'indexadas', 'normalizadas', 'vazias']],
          ],
        }),
        missao({
          titulo: 'Chaves e álgebra relacional', rotulo: 'Chaves e operadores', nivel: 'Fácil',
          dicas: ['Escreva as linhas do resultado antes de contar.', 'Teste cada chave: ela identifica? Sobra coluna?'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'Na tabela servidor(matricula, cpf, nome, setor_id), do TJPB, matricula e cpf são obrigatórios e não se repetem. Nomes podem se repetir. A analista Lívia definiu matricula como chave primária.',
              comando: 'Nesse contexto, é correto afirmar que cpf é uma chave',
              alternativas: ['estrangeira, pois identifica a pessoa fora da tabela servidor.', 'substituta, pois pode ocupar o lugar da matrícula.', 'candidata que não foi escolhida como primária, também chamada de alternativa.', 'composta, pois divide com matricula a identificação da linha.', 'parcial, pois só identifica o servidor quando somada ao nome.'],
              certa: 'C',
              porque: 'Sozinha, a coluna cpf identifica cada servidor e não tem coluna sobrando. Ela é, portanto, uma chave candidata. Como matricula foi escolhida, cpf fica como chave alternativa e deve receber UNIQUE. Chave substituta é um valor artificial gerado pelo sistema, o que não é o caso do CPF.',
            },
            {
              licoes: [1],
              enunciado: 'Uma relação R(A, B, C, D) tem A como única chave candidata.',
              comando: 'O número total de superchaves de R, contando a própria chave candidata, é',
              alternativas: ['1.', '4.', '7.', '8.', '15.'],
              certa: 'D',
              porque: 'Toda superchave de R precisa conter A. As outras três colunas podem estar presentes ou não, o que dá 2 × 2 × 2 = 8 conjuntos. O valor 7 esquece a própria chave A. O valor 15 conta todos os conjuntos não vazios de colunas, inclusive os que não têm A.',
            },
            {
              licoes: [1],
              enunciado: ['Sobre as regras de integridade do modelo relacional, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.', '( ) Nenhuma coluna que compõe a chave primária pode receber valor nulo.', '( ) A chave estrangeira deve apontar para uma tabela diferente daquela em que está definida.', '( ) A chave estrangeira pode ficar nula, desde que a coluna aceite nulos.'],
              comando: 'A sequência correta é',
              alternativas: ['V – F – V.', 'V – V – F.', 'F – F – V.', 'V – F – F.', 'F – V – V.'],
              certa: 'A',
              porque: 'A integridade de entidade proíbe nulos em qualquer parte da chave primária. A chave estrangeira pode apontar para a própria tabela, como a coluna chefe_id que referencia servidor. Ela também pode ficar nula quando o relacionamento é opcional e a coluna permite.',
            },
            {
              licoes: [1],
              enunciado: 'A tabela processo tem a coluna id, gerada pelo banco e definida como chave primária, e a coluna numero_cnj, obrigatória e sem outra restrição. O analista Caio encontrou dois registros com id diferente e o mesmo numero_cnj.',
              comando: 'Para impedir novos casos sem alterar as chaves estrangeiras que já apontam para id, depois de corrigir os dados Caio deve',
              alternativas: ['criar um índice comum, sem unicidade, na coluna numero_cnj.', 'trocar a chave primária para o par formado por id e numero_cnj.', 'declarar numero_cnj como chave estrangeira da própria tabela.', 'definir numero_cnj com valor padrão gerado por sequência.', 'incluir a restrição UNIQUE na coluna numero_cnj.'],
              certa: 'E',
              porque: 'A chave substituta id garante linhas distintas, mas não evita a repetição da chave natural. A restrição UNIQUE em numero_cnj resolve isso e mantém id como alvo das chaves estrangeiras. A chave composta por id e numero_cnj aceitaria o mesmo número com outro id. Um índice comum acelera a busca, mas não rejeita repetidos.',
            },
            {
              licoes: [2],
              enunciado: 'Considere a tabela servidor(id, nome, vara) e a expressão de álgebra relacional a seguir.',
              codigo: "π nome (σ vara = 'Cível' (servidor))",
              comando: 'O comando SQL equivalente a essa expressão, para quaisquer dados da tabela, é',
              alternativas: ["SELECT nome FROM servidor WHERE vara = 'Cível';", "SELECT DISTINCT nome FROM servidor WHERE vara = 'Cível';", "SELECT DISTINCT nome, vara FROM servidor WHERE vara = 'Cível';", "SELECT DISTINCT nome FROM servidor WHERE vara <> 'Cível';", "SELECT vara FROM servidor WHERE nome = 'Cível';"],
              certa: 'B',
              porque: 'A seleção σ vira WHERE e a projeção π vira a lista de colunas. Como a álgebra trabalha com conjuntos, a projeção elimina repetidos, daí o DISTINCT. Sem ele, dois servidores de mesmo nome na vara Cível gerariam duas linhas. Incluir a coluna vara muda o esquema do resultado.',
            },
            {
              licoes: [2],
              enunciado: 'Considere as relações R(a, b) e S(b, c) com o conteúdo a seguir.',
              codigo: 'R            S\na | b        b | c\n1 | x        x | 10\n2 | y        x | 20\n3 | x        y | 30\n4 | z        w | 40',
              comando: 'O número de tuplas de π a (R ⋈ S), em que ⋈ é a junção natural, é',
              alternativas: ['1.', '3.', '4.', '5.', '16.'],
              certa: 'B',
              porque: 'A junção natural casa os valores iguais de b e gera 5 tuplas: a = 1 e a = 3 aparecem duas vezes cada, e a = 2 aparece uma vez. A projeção em a elimina os repetidos e deixa 1, 2 e 3. A resposta 5 conta a junção antes da projeção, e 16 é o tamanho do produto cartesiano.',
            },
            {
              licoes: [2],
              enunciado: 'A Escola Judicial registra os cursos feitos em fez(servidor, curso) e os cursos exigidos em obrig(curso).',
              codigo: 'fez                    obrig\nservidor | curso       curso\nAna      | LGPD        LGPD\nAna      | PJe         PJe\nAna      | SQL\nBeto     | LGPD\nBeto     | SQL\nCaio     | PJe\nCaio     | LGPD\nDuda     | PJe',
              comando: 'O resultado de fez ÷ obrig contém',
              alternativas: ['apenas Caio.', 'apenas Ana, Beto e Caio.', 'Ana, Beto, Caio e Duda.', 'apenas Ana e Caio.', 'apenas Beto e Duda.'],
              certa: 'D',
              porque: 'A divisão devolve quem está ligado a todos os valores de obrig, isto é, LGPD e PJe. Ana e Caio fizeram os dois. O curso extra de Ana não a exclui, erro de quem responde só Caio. Beto não fez PJe e Duda não fez LGPD.',
            },
          ],
        }),
        licao({
          titulo: 'Dependência funcional e formas normais', rotulo: 'Normalização: 1FN, 2FN e 3FN', incidencia: 'alta', edital: ['BD3', 'FT23'],
          dicas: ['Descubra a chave candidata antes de julgar a forma normal.', 'Pergunte de quem cada coluna depende.'],
          resumo: `
**X → Y** (X determina Y) quer dizer: se duas linhas têm o mesmo X, têm o mesmo Y. Os dados de exemplo podem **negar** uma dependência, mas não provam que ela vale sempre.

## Axiomas úteis
- **Reflexividade**: se Y está contido em X, então X → Y.
- **Aumento**: se X → Y, então XZ → YZ.
- **Transitividade**: se X → Y e Y → Z, então X → Z.

## Como achar a chave
Calcule o **fecho**: tudo o que o conjunto determina. Em R(A, B, C, D, E) com A → B, BC → D e D → E, o fecho de {A, C} ganha B, depois D, depois E. Chegou a todas as colunas, então AC é chave. Nem A nem C aparecem do lado direito, logo ambas estão em toda chave.

## Formas normais
| Forma | Exige |
| 1FN | valores atômicos, sem lista nem grupo repetitivo |
| 2FN | 1FN e nenhuma coluna não chave dependendo de só parte da chave |
| 3FN | 2FN e nenhuma coluna não chave dependendo de outra não chave |
| FNBC | em toda DF não trivial X → Y, X é superchave |

- **Dependência parcial** fere a 2FN. Só existe se houver chave candidata composta.
- **Dependência transitiva** fere a 3FN: \`matricula → comarca_id → comarca_nome\`.

Cada forma inclui a anterior. Toda tabela na FNBC está na 3FN, mas o contrário nem sempre vale. A diferença aparece quando uma coluna que não é superchave determina parte de uma chave candidata.

## Decompor sem perda
Ao dividir a tabela em duas, a coluna comum deve ser superchave de pelo menos uma delas. Com A → B, separar R(A, B, C) em (A, B) e (A, C) permite reconstruir R pela junção.

Normalizar reduz redundância e **anomalias** de inserção, atualização e exclusão. Bases analíticas costumam **desnormalizar** de propósito, para ler com menos junções.

> Pegadinha FGV: tabela na 1FN com chave candidata de uma só coluna já está na 2FN. Não há “parte da chave” de que depender.
`,
          lacunas: [
            ['A dependência [[parcial]] fere a segunda forma normal, e a dependência [[transitiva]] fere a terceira.', ['trivial', 'total', 'reflexiva']],
            ['Se X → Y e Y → Z, então X → Z. Esse é o axioma da [[transitividade]].', ['reflexividade', 'atomicidade', 'comutatividade']],
            ['Uma coluna telefones com o texto “3216-1400; 3216-1500” desrespeita a [[1FN]], porque o valor não é atômico.', ['2FN', '3FN', 'FNBC']],
            ['Na tabela de itens, com chave formada por pedido e produto, guardar o nome do produto fere a [[2FN]], porque esse nome depende de só uma [[parte]] da chave.', ['1FN', 'cópia', 'linha']],
            ['Na FNBC, em toda dependência funcional não trivial o lado esquerdo é [[superchave]].', ['chave estrangeira', 'coluna não chave', 'atributo derivado', 'valor atômico']],
            ['Com a única dependência A → B, dividir R(A, B, C) em (A, B) e ([[A, C]]) permite reconstruir R pela junção natural.', ['B, C', 'C', 'B']],
          ],
        }),
        missao({
          titulo: 'Normalização', rotulo: 'Formas normais na prática', nivel: 'Médio',
          dicas: ['Marque a chave e desenhe as setas.', 'Dependência parcial pede chave composta.'],
          questoes: [
            {
              licoes: [3],
              enunciado: 'Uma relação R(A, B, C, D, E) tem as dependências funcionais A → B, BC → D e D → E.',
              comando: 'A única chave candidata de R é',
              alternativas: ['A.', 'BC.', 'AD.', 'ABC.', 'AC.'],
              certa: 'E',
              porque: 'O fecho de {A, C} inclui B por A → B, depois D por BC → D e E por D → E. Alcança, assim, todas as colunas. ABC também determina tudo, mas B sobra, então é só superchave. BC não alcança A, e AD não alcança C.',
            },
            {
              licoes: [3],
              enunciado: 'A tabela habilitacao tem chave primária composta por processo_id e advogado_id. O nome do advogado depende apenas de advogado_id. Todos os valores são atômicos.',
              codigo: 'habilitacao(processo_id, advogado_id, data_habilitacao, nome_advogado)',
              comando: 'É correto afirmar que a tabela',
              alternativas: ['está na 1FN, mas não na 2FN, por causa de uma dependência parcial.', 'está na 2FN, mas não na 3FN, por causa de uma dependência transitiva.', 'não está na 1FN, pois a chave primária tem mais de uma coluna.', 'está na 3FN, pois todas as colunas dependem da chave.', 'está na 3FN, mas não na FNBC, pois há duas chaves estrangeiras.'],
              certa: 'A',
              porque: 'A coluna nome_advogado depende só de advogado_id, que é parte da chave. Isso é dependência parcial e fere a 2FN. Chave composta não fere a 1FN, que trata de valores atômicos. A dependência transitiva passaria por uma coluna que não faz parte da chave, o que não ocorre aqui.',
            },
            {
              licoes: [3, 1],
              enunciado: 'A tabela a seguir tem chave primária matricula. Cada comarca tem um só nome, mas comarcas diferentes podem ter nomes iguais. O servidor trabalha em uma só comarca.',
              codigo: 'servidor(matricula, nome, comarca_id, comarca_nome)',
              comando: 'Para levar o esquema à 3FN sem perda de informação, o analista deve adotar',
              alternativas: ['servidor(matricula, nome) e comarca(comarca_id, comarca_nome).', 'servidor(matricula, nome, comarca_nome) e comarca(comarca_id, comarca_nome).', 'servidor(matricula, nome, comarca_id) e comarca(comarca_id, comarca_nome).', 'servidor(matricula, comarca_id) e comarca(comarca_id, nome, comarca_nome).', 'servidor(matricula, nome, comarca_id, comarca_nome) e comarca(comarca_id).'],
              certa: 'C',
              porque: 'A dependência transitiva é matricula → comarca_id → comarca_nome. O nome da comarca vai para uma tabela própria, e comarca_id fica em servidor como chave estrangeira. Sem comarca_id em servidor, perde-se a ligação entre os dois. Ligar pelo nome não serve, porque ele pode se repetir entre comarcas.',
            },
            {
              licoes: [3],
              enunciado: ['Sobre formas normais, analise as afirmativas a seguir.', 'I. Uma tabela na 1FN cujas chaves candidatas têm, todas, uma única coluna está na 2FN.', 'II. Toda tabela que está na 3FN também está na FNBC.', 'III. Toda tabela que está na FNBC também está na 3FN.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'I, II e III.'],
              certa: 'D',
              porque: 'Sem chave composta não existe dependência de parte da chave, então a afirmativa I é verdadeira. A FNBC é mais exigente que a 3FN, o que torna a III verdadeira e a II falsa. A 3FN tolera uma DF cujo lado esquerdo não é superchave, desde que o lado direito faça parte de alguma chave candidata.',
            },
            {
              licoes: [3],
              enunciado: 'No cadastro de partes de um sistema do tribunal, a coluna contatos guarda textos como “83 9999-0001; ana@exemplo.org; 83 3216-0002”. As buscas por telefone ficaram lentas e imprecisas.',
              comando: 'A mudança que corrige a violação de forma normal é',
              alternativas: ['criar uma visão que separe o texto por ponto e vírgula.', 'criar a tabela contato(parte_id, tipo, valor), com uma linha por contato.', 'incluir a coluna contatos na chave primária da tabela de partes.', 'repetir a linha da parte, trocando só o texto da coluna contatos.', 'criar as colunas contato1, contato2 e contato3 na tabela de partes.'],
              certa: 'B',
              porque: 'A coluna guarda uma lista, o que fere a 1FN. A saída é uma tabela com uma linha por contato, ligada à parte por chave estrangeira. Criar contato1, contato2 e contato3 mantém o grupo repetitivo e limita a quantidade. A visão só esconde o problema, e repetir a linha da parte duplica os demais dados.',
            },
            {
              licoes: [3],
              enunciado: 'Um analista recebeu a instância a seguir da relação T(A, B, C) e quer saber quais dependências funcionais os dados já contradizem.',
              codigo: 'A | B | C\n1 | x | 10\n2 | x | 10\n3 | y | 10\n1 | x | 20',
              comando: 'A única dependência que NÃO é contrariada por essa instância é',
              alternativas: ['A → B.', 'A → C.', 'B → A.', 'B → C.', 'C → B.'],
              certa: 'A',
              porque: 'O valor A = 1 aparece duas vezes, sempre com B = x, e os demais valores de A aparecem uma vez. Logo, A → B não é contrariada. A = 1 aparece com C = 10 e C = 20, o que nega A → C. B = x aparece com dois valores de A e dois de C, e C = 10 aparece com x e com y.',
            },
            {
              licoes: [3],
              enunciado: 'Em um tribunal, cada vara tem um só gestor para cada sistema. Cada gestor cuida de um único sistema, mas pode atender várias varas. Na relação G(vara, sistema, gestor), valem apenas as dependências (vara, sistema) → gestor e gestor → sistema.',
              comando: 'A forma normal mais alta em que G se encontra, entre 1FN, 2FN, 3FN e FNBC, é a',
              alternativas: ['1FN, pois há dependência de parte da chave.', '2FN, pois há dependência transitiva entre colunas não chave.', 'FNBC, pois todas as colunas fazem parte de alguma chave.', '3FN, pois sistema pertence a uma chave candidata e gestor não é superchave.', 'FNBC, pois não existe coluna fora da chave primária.'],
              certa: 'D',
              porque: 'As chaves candidatas são (vara, sistema) e (vara, gestor), então todas as colunas pertencem a alguma chave. Isso basta para a 3FN. Em gestor → sistema, porém, o lado esquerdo não é superchave, o que fere a FNBC. O fato de todas as colunas estarem em chaves não garante a FNBC.',
            },
            {
              licoes: [3],
              enunciado: 'A relação R(A, B, C) tem uma única dependência funcional não trivial, A → B, além das que decorrem dela. A analista Rute vai dividi-la em duas e quer poder reconstruir R, sem linhas a mais nem a menos, pela junção natural.',
              comando: 'Rute deve dividir R em',
              alternativas: ['R1(A, B) e R2(B, C).', 'R1(A, C) e R2(B, C).', 'R1(A, B) e R2(C).', 'R1(A) e R2(B, C).', 'R1(A, B) e R2(A, C).'],
              certa: 'E',
              porque: 'A coluna comum deve ser superchave de uma das partes. Em R1(A, B) e R2(A, C), a coluna comum é A, que determina B e é chave de R1. Se a coluna comum for B ou C, nada garante que ela identifique linhas, e a junção pode criar combinações falsas. Sem coluna comum, a junção vira produto cartesiano.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'SQL: criar, alterar e consultar', tituloCurto: 'SQL essencial',
      fases: [
        licao({
          titulo: 'DDL e restrições de integridade', rotulo: 'DDL e constraints', incidencia: 'alta', edital: ['BD5', 'FT24'],
          dicas: ['Pergunte o que cada restrição faz quando o valor é nulo.', 'Siga as chaves estrangeiras uma a uma.'],
          resumo: `
A **DDL** define a estrutura: \`CREATE\`, \`ALTER\`, \`DROP\` e, na classificação mais comum, \`TRUNCATE\`.

\`\`\`sql
CREATE TABLE processo (
  id INT PRIMARY KEY,
  numero VARCHAR(25) NOT NULL UNIQUE,
  valor NUMERIC(12,2) CHECK (valor > 0),
  situacao VARCHAR(20) DEFAULT 'ativo',
  vara_id INT REFERENCES vara(id) ON DELETE SET NULL
);
\`\`\`

## Restrições
| Restrição | Efeito | E o nulo? |
| PRIMARY KEY | única e obrigatória; uma por tabela | rejeita |
| UNIQUE | não repete; pode haver várias | depende do SGBD |
| NOT NULL | obriga valor | rejeita |
| CHECK | condição por linha | aceita |
| FOREIGN KEY | valor existe na outra tabela | aceita |

- O CHECK só rejeita quando a condição é **falsa**. Com nulo ela é desconhecida, e a linha entra.
- Em UNIQUE de uma coluna, PostgreSQL, MySQL e Oracle aceitam vários nulos. O **SQL Server aceita um só**. No PostgreSQL 15 ou superior, \`NULLS NOT DISTINCT\` faz os nulos contarem como iguais.
- \`DEFAULT\` vale quando a coluna é omitida no INSERT. Quem informa NULL grava NULL.

## Ao excluir a linha referenciada
| Ação | Linhas filhas |
| NO ACTION (padrão) ou RESTRICT | impedem a exclusão |
| CASCADE | são excluídas junto |
| SET NULL | ficam com a coluna nula |
| SET DEFAULT | recebem o valor padrão |

O CASCADE continua pelas tabelas seguintes, conforme a regra de cada chave estrangeira.

## DELETE, TRUNCATE e DROP
- \`DELETE\` apaga linhas e aceita WHERE.
- \`TRUNCATE\` esvazia a tabela inteira, sem WHERE, e a estrutura fica.
- \`DROP\` remove a tabela, com estrutura e dados.

Para criar uma coluna NOT NULL em tabela que já tem linhas, informe um DEFAULT. Sem ele, as linhas antigas ficariam nulas e o PostgreSQL recusa o comando.

> Pegadinha FGV: CHECK (valor > 0) não impede nulo. Para obrigar o preenchimento, some NOT NULL.
`,
          lacunas: [
            ['A ação [[CASCADE]] exclui as linhas filhas. A ação [[SET NULL]] mantém as filhas e limpa a chave estrangeira.', ['RESTRICT', 'NO ACTION', 'DROP']],
            ['Na coluna com CHECK (valor > 0), a inserção de NULL é [[aceita]], porque a condição resulta em [[desconhecido]].', ['rejeitada', 'falso', 'adiada']],
            ['O comando [[TRUNCATE]] esvazia a tabela inteira e não admite WHERE. O comando [[DROP]] elimina também a estrutura.', ['DELETE', 'ALTER', 'UPDATE']],
            ['ALTER TABLE processo\n[[ADD COLUMN]] prioridade INT NOT NULL [[DEFAULT]] 0;', ['UPDATE', 'CHECK', 'INSERT', 'UNIQUE'], { codigo: true }],
            ['Em uma coluna UNIQUE que aceita nulos, o [[SQL Server]] permite uma única linha com NULL.', ['PostgreSQL', 'MySQL', 'Oracle']],
            ['Uma tabela pode ter várias restrições UNIQUE, mas só uma [[PRIMARY KEY]].', ['FOREIGN KEY', 'CHECK', 'NOT NULL']],
          ],
        }),
        licao({
          titulo: 'DML e junções', rotulo: 'DML e JOIN', incidencia: 'alta', edital: ['BD4', 'FT24'],
          dicas: ['Escreva os pares um a um e depois trate quem ficou sem par.', 'Filtro no ON e filtro no WHERE agem em momentos diferentes.'],
          resumo: `
A **DML** trabalha com os dados: \`INSERT\`, \`UPDATE\`, \`DELETE\` e, em várias classificações, \`SELECT\` (que alguns autores chamam de DQL). \`UPDATE\` e \`DELETE\` sem WHERE atingem a tabela toda.

## Tipos de junção
| Junção | Mantém |
| INNER JOIN | só os pares que casam |
| LEFT JOIN | os pares e as linhas da esquerda sem par |
| RIGHT JOIN | os pares e as linhas da direita sem par |
| FULL JOIN | os pares e as sobras dos dois lados |
| CROSS JOIN | todas as combinações, sem condição |

Quem fica sem par recebe **NULL** nas colunas da outra tabela. Cada linha aparece tantas vezes quantos forem os seus pares.

## Exemplo
\`\`\`
processo(id): 1, 2, 3
audiencia(id, processo_id): (10,1) (11,1) (12,3)
INNER: (1,10) (1,11) (3,12)
LEFT:  (1,10) (1,11) (2,NULL) (3,12)
\`\`\`

Nulo não casa com nada, **nem com outro nulo**: \`NULL = NULL\` não é verdadeiro. Uma linha com chave nula some no INNER e vira sobra no FULL.

## ON ou WHERE?
No LEFT JOIN, a condição no **ON** decide quem casa. A linha da esquerda aparece mesmo assim. A condição no **WHERE** age depois e descarta as linhas com nulo do lado direito, o que transforma o LEFT em INNER.

\`\`\`sql
-- processos sem audiência
SELECT p.id
FROM processo p
LEFT JOIN audiencia a ON a.processo_id = p.id
WHERE a.id IS NULL;
\`\`\`

## Autojunção
A tabela participa duas vezes, com apelidos. Serve para hierarquia, como servidor e chefe:

\`\`\`sql
SELECT s.nome, c.nome AS chefe
FROM servidor s
JOIN servidor c ON s.chefe_id = c.id;
\`\`\`

Quem não tem chefe fica fora. Para mantê-lo, use LEFT JOIN.

> Pegadinha FGV: LEFT JOIN com WHERE a.situacao = 'marcada'. Os processos sem audiência desaparecem, porque nulo não é igual a 'marcada'.
`,
          lacunas: [
            ['O [[INNER JOIN]] devolve só os pares que casam. O [[LEFT JOIN]] devolve os pares e, como sobra, só as linhas da primeira tabela.', ['CROSS JOIN', 'FULL JOIN', 'RIGHT JOIN']],
            ['SELECT p.id\nFROM processo p\nLEFT JOIN audiencia a [[ON]] a.processo_id = p.id\nWHERE a.id [[IS NULL]];  -- processos sem audiência', ['HAVING', '= NULL', 'IS NOT NULL', 'IN'], { codigo: true, titulo: 'Consulta de ausência' }],
            ['A junção de uma tabela com ela mesma, por meio de apelidos, chama-se [[autojunção]].', ['junção cruzada', 'junção natural', 'união', 'projeção']],
            ['Em um LEFT JOIN, a condição sobre a tabela da direita escrita no [[WHERE]] elimina as linhas sem par. Escrita no [[ON]], ela só define quem casa.', ['SELECT', 'ORDER BY', 'FROM']],
            ['Tabelas de 4 e 6 linhas unidas por CROSS JOIN produzem [[24]] linhas.', ['10', '6', '4', '12']],
            ['Duas linhas com chave nula, uma em cada tabela, [[não casam]] em uma junção por igualdade.', ['casam uma vez', 'casam duas vezes', 'geram erro']],
          ],
        }),
        missao({
          titulo: 'DDL e junções', rotulo: 'Restrições e JOIN', nivel: 'Médio',
          dicas: ['Execute os comandos no papel, um por vez.', 'Conte os pares e depois as sobras de cada lado.'],
          questoes: [
            {
              licoes: [4],
              enunciado: 'A analista Marta executou o script a seguir em um banco PostgreSQL vazio.',
              codigo: 'CREATE TABLE unidade (id INT PRIMARY KEY);\nCREATE TABLE setor (\n  id INT PRIMARY KEY,\n  unidade_id INT REFERENCES unidade(id) ON DELETE CASCADE);\nCREATE TABLE servidor (\n  id INT PRIMARY KEY,\n  setor_id INT REFERENCES setor(id) ON DELETE SET NULL);\n\nINSERT INTO unidade VALUES (1), (2);\nINSERT INTO setor VALUES (10, 1), (11, 1), (20, 2);\nINSERT INTO servidor VALUES (100, 10), (101, 11), (102, 20), (103, 10);\n\nDELETE FROM unidade WHERE id = 1;\nSELECT COUNT(*), COUNT(setor_id) FROM servidor;',
              comando: 'O resultado do último comando é',
              alternativas: ['1 e 1.', '4 e 4.', '4 e 1.', '3 e 1.', '4 e 3.'],
              certa: 'C',
              porque: 'A exclusão da unidade 1 leva junto os setores 10 e 11, por causa do CASCADE. Os servidores desses setores continuam na tabela, com setor_id nulo, por causa do SET NULL. Restam 4 servidores, e só o 102 tem setor. COUNT(setor_id) ignora nulos. O resultado 1 e 1 seria o de um CASCADE também na segunda chave estrangeira.',
            },
            {
              licoes: [4],
              enunciado: 'No PostgreSQL, com confirmação automática, cada INSERT a seguir foi executado como comando separado. O script não para quando um deles falha.',
              codigo: 'CREATE TABLE custas (\n  id INT PRIMARY KEY,\n  valor NUMERIC CHECK (valor > 0));\n\nINSERT INTO custas VALUES (1, 50);\nINSERT INTO custas VALUES (2, 0);\nINSERT INTO custas VALUES (3, NULL);\nINSERT INTO custas VALUES (4, -5);\nINSERT INTO custas (id) VALUES (5);',
              comando: 'Ao final, a quantidade de linhas na tabela custas é',
              alternativas: ['1.', '2.', '3.', '4.', '5.'],
              certa: 'C',
              porque: 'O CHECK rejeita apenas a condição falsa, o que ocorre com 0 e com -5. Nas linhas 3 e 5 o valor é nulo, a condição fica desconhecida e a inserção é aceita. Entram, assim, as linhas 1, 3 e 5. Quem responde 1 supõe que o CHECK também proíbe nulos, papel que cabe ao NOT NULL.',
            },
            {
              licoes: [4, 1],
              enunciado: 'O mesmo script foi executado no PostgreSQL e no SQL Server, com configuração padrão e cada comando confirmado separadamente. Comandos com erro foram ignorados.',
              codigo: "CREATE TABLE advogado (\n  id INT PRIMARY KEY,\n  oab VARCHAR(20) UNIQUE);\n\nINSERT INTO advogado VALUES (1, 'PB100');\nINSERT INTO advogado VALUES (2, NULL);\nINSERT INTO advogado VALUES (3, NULL);\nINSERT INTO advogado VALUES (4, 'PB100');",
              comando: 'O número de linhas gravadas no PostgreSQL e no SQL Server é, respectivamente,',
              alternativas: ['3 e 2.', '2 e 3.', '3 e 3.', '1 e 1.', '4 e 3.'],
              certa: 'A',
              porque: 'Nos dois SGBDs a quarta inserção falha, porque PB100 já existe. No PostgreSQL, por padrão, os nulos contam como distintos, e as linhas 2 e 3 entram. No SQL Server, a restrição UNIQUE aceita um único nulo, então a linha 3 é rejeitada.',
            },
            {
              licoes: [5],
              enunciado: 'Considere as tabelas processo e audiencia com os dados a seguir.',
              codigo: "processo      audiencia\nid | vara     id | processo_id | situacao\n1  | A        10 | 1           | marcada\n2  | A        11 | 1           | marcada\n3  | B        12 | 2           | cancelada\n4  | B        13 | 3           | marcada\n\nSELECT p.id, a.id\nFROM processo p\nLEFT JOIN audiencia a\n  ON a.processo_id = p.id AND a.situacao = 'marcada';",
              comando: 'O número de linhas retornadas é',
              alternativas: ['2.', '3.', '4.', '5.', '6.'],
              certa: 'D',
              porque: 'Os pares com audiência marcada são (1, 10), (1, 11) e (3, 13). Os processos 2 e 4 ficam sem par e aparecem com nulo, o que dá 5 linhas. A condição está no ON, por isso não elimina linhas de processo. Se estivesse no WHERE, seriam 3 linhas.',
            },
            {
              licoes: [5],
              enunciado: 'As tabelas t1(x) e t2(y), sem restrições, têm o conteúdo a seguir.',
              codigo: 't1.x: 1, 2, 2, NULL\nt2.y: 2, 3, NULL\n\nSELECT COUNT(*)\nFROM t1 FULL JOIN t2 ON t1.x = t2.y;',
              comando: 'No PostgreSQL, o valor retornado é',
              alternativas: ['2.', '4.', '5.', '7.', '6.'],
              certa: 'E',
              porque: 'O valor 2 aparece duas vezes em t1 e uma em t2, o que gera 2 pares. Sobram 1 e NULL em t1, e 3 e NULL em t2, ou seja, 4 linhas sem par. O total é 6. Quem responde 5 casou NULL com NULL, mas essa comparação não é verdadeira.',
            },
            {
              licoes: [5],
              enunciado: 'A tabela servidor guarda o chefe imediato de cada pessoa na coluna chefe_id.',
              codigo: 'id | nome | salario | chefe_id\n1  | Ivo  | 9000    | NULL\n2  | Bia  | 9500    | 1\n3  | Leo  | 7000    | 1\n4  | Gil  | 7200    | 3\n5  | Mel  | 7000    | 3\n\nSELECT s.nome\nFROM servidor s\nJOIN servidor c ON s.chefe_id = c.id\nWHERE s.salario > c.salario;',
              comando: 'A consulta retorna',
              alternativas: ['Ivo e Leo.', 'Bia e Gil.', 'Bia, Gil e Mel.', 'Ivo, Bia e Gil.', 'apenas Bia.'],
              certa: 'B',
              porque: 'O apelido s representa o servidor e c representa o chefe dele. Bia ganha 9500 e o chefe Ivo ganha 9000. Gil ganha 7200 e o chefe Leo ganha 7000. Mel ganha o mesmo que Leo, e a comparação exige valor maior. Ivo não tem chefe e some na junção interna.',
            },
            {
              licoes: [4, 5],
              enunciado: ['Associe cada comando SQL à sua descrição.', '1. DELETE', '2. TRUNCATE', '3. DROP', '4. ALTER', '( ) Muda a estrutura de uma tabela que já existe.', '( ) Esvazia a tabela inteira, sem admitir condição.', '( ) Apaga as linhas que atendem a uma condição.', '( ) Remove a tabela, com estrutura e dados.'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['4 – 1 – 2 – 3.', '3 – 2 – 1 – 4.', '4 – 3 – 1 – 2.', '4 – 2 – 1 – 3.', '1 – 2 – 4 – 3.'],
              certa: 'D',
              porque: 'ALTER muda a estrutura, por exemplo ao incluir uma coluna. TRUNCATE esvazia a tabela sem aceitar WHERE. DELETE apaga linhas e pode ter condição. DROP remove o objeto do banco. A troca mais comum é entre TRUNCATE e DROP: o primeiro preserva a estrutura.',
            },
            {
              licoes: [4],
              enunciado: 'A tabela processo, no PostgreSQL, já tem milhares de linhas. O analista Téo executou o comando a seguir e recebeu a mensagem de que a coluna contém valores nulos.',
              codigo: 'ALTER TABLE processo ADD COLUMN prioridade INT NOT NULL;',
              comando: 'Para criar a coluna obrigatória em um único comando, com valor 0 nas linhas atuais, Téo deve',
              alternativas: ['trocar NOT NULL por CHECK (prioridade = 0).', 'trocar NOT NULL por UNIQUE.', 'acrescentar DEFAULT 0 à definição da coluna.', 'trocar ADD COLUMN por ALTER COLUMN.', 'acrescentar ON DELETE SET DEFAULT à coluna.'],
              certa: 'C',
              porque: 'Sem valor padrão, as linhas existentes receberiam nulo, o que viola o NOT NULL. Com DEFAULT 0, elas recebem 0 e a restrição é satisfeita. O CHECK deixaria as linhas antigas com nulo e não tornaria a coluna obrigatória. ALTER COLUMN só altera coluna que já existe.',
            },
          ],
        }),
        licao({
          titulo: 'Nulos, subconsultas e operações de conjunto', rotulo: 'Subconsultas e conjuntos', incidencia: 'alta', edital: ['BD7', 'BD4', 'FT24'],
          dicas: ['Procure um nulo escondido na lista.', 'A subconsulta depende da linha de fora? Então resolva linha por linha.'],
          resumo: `
## Lógica de três valores
Comparar com NULL dá **desconhecido**, e o WHERE só mantém o que é **verdadeiro**. Assim, \`situacao <> 'arquivado'\` descarta as linhas com situação nula. Para testar nulo, use \`IS NULL\` ou \`IS NOT NULL\`. \`COALESCE(a, b)\` devolve o primeiro valor não nulo.

- desconhecido **OR** verdadeiro = verdadeiro
- desconhecido **AND** falso = falso
- **NOT** desconhecido = desconhecido

## Tipos de subconsulta
- **Escalar**: devolve um valor. Se vier mais de uma linha, o comando falha.
- **De lista**: usada com IN, ANY ou ALL. \`> ALL\` é maior que todos; \`> ANY\` é maior que pelo menos um.
- **Correlacionada**: cita a linha da consulta externa e é avaliada, em tese, para cada uma.

## IN, EXISTS e o nulo
\`EXISTS\` só verifica se a subconsulta devolve alguma linha. O conteúdo do SELECT interno não importa.

\`x NOT IN (1, NULL)\` equivale a \`x <> 1 AND x <> NULL\`. O resultado nunca é verdadeiro. Se a subconsulta do NOT IN trouxer **um único nulo**, a consulta não devolve nada. O \`NOT EXISTS\` não sofre com isso:

\`\`\`sql
SELECT p.numero FROM processo p
WHERE NOT EXISTS (
  SELECT 1 FROM movimentacao m
  WHERE m.processo_id = p.id);
\`\`\`

## “Todos” com dupla negação
SQL não tem operador de divisão. “Quem acessa todos os sistemas críticos” vira “quem não tem sistema crítico sem acesso”: um NOT EXISTS dentro de outro.

## Conjuntos
| Operador | Resultado | Repetidos |
| UNION | linhas de A ou de B | remove |
| UNION ALL | linhas de A e de B somadas | mantém |
| INTERSECT | linhas em A e em B | remove |
| EXCEPT | linhas de A que não estão em B | remove |

As consultas precisam do mesmo número de colunas, com tipos compatíveis. No Oracle, o nome tradicional do EXCEPT é \`MINUS\`.

> Pegadinha FGV: NOT IN com nulo na lista devolve zero linhas, e não um erro.
`,
          lacunas: [
            ['Se a subconsulta de um [[NOT IN]] devolver algum nulo, nenhuma linha é selecionada. O operador [[NOT EXISTS]] não tem esse problema.', ['UNION ALL', 'INTERSECT', 'IS NULL']],
            ['O operador [[UNION ALL]] mantém as linhas repetidas, e o [[EXCEPT]] devolve as linhas da primeira consulta que não estão na segunda.', ['UNION', 'INTERSECT', 'EXISTS']],
            ['A subconsulta que cita colunas da consulta externa é chamada de [[correlacionada]].', ['escalar', 'recursiva', 'materializada', 'derivada']],
            ['O WHERE só mantém as linhas em que a condição é [[verdadeira]]. A comparação valor = NULL tem sempre resultado [[desconhecido]].', ['falsa', 'zero', 'anulada', 'invertido']],
            ['SELECT nome FROM servidor\nWHERE salario > [[ALL]] (SELECT salario FROM servidor WHERE setor = 3);\n-- ganha mais que cada pessoa do setor 3', ['ANY', 'IN', 'EXISTS', 'SOME'], { codigo: true }],
            ['A função [[COALESCE]] devolve o primeiro argumento não nulo.', ['COUNT', 'CAST', 'NULLIF', 'EXISTS']],
          ],
        }),
        missao({
          titulo: 'Subconsultas, nulos e conjuntos', rotulo: 'Subconsultas a fundo', nivel: 'Difícil',
          dicas: ['Troque a subconsulta pela lista que ela devolve.', 'Verdadeiro, falso ou desconhecido? Só um deles passa no WHERE.'],
          questoes: [
            {
              licoes: [6],
              enunciado: 'O analista Bruno quer contar as varas sem juiz designado e escreveu a consulta a seguir.',
              codigo: 'vara.id: 1, 2, 3, 4\n\njuiz\nid | vara_id\n7  | 1\n8  | 3\n9  | NULL\n\nSELECT COUNT(*)\nFROM vara\nWHERE id NOT IN (SELECT vara_id FROM juiz);',
              comando: 'O valor retornado é',
              alternativas: ['0.', '1.', '2.', '3.', '4.'],
              certa: 'A',
              porque: 'A lista da subconsulta é (1, 3, NULL). Para as varas 2 e 4, a comparação com NULL deixa a condição desconhecida, e a linha é descartada. Para 1 e 3 a condição é falsa. O resultado é 0. O valor 2, que Bruno esperava, viria com NOT EXISTS ou com um filtro IS NOT NULL na subconsulta.',
            },
            {
              licoes: [6],
              enunciado: 'Considere a tabela processo e a consulta a seguir.',
              codigo: 'id | vara | valor\n1  | A    | 500\n2  | A    | 800\n3  | B    | 300\n4  | B    | 300\n5  | C    | 900\n6  | A    | 800\n\nSELECT p.id\nFROM processo p\nWHERE NOT EXISTS (\n  SELECT 1 FROM processo q\n  WHERE q.vara = p.vara AND q.valor > p.valor);',
              comando: 'Os valores de id retornados são',
              alternativas: ['apenas 5.', '2, 3 e 5.', '2, 5 e 6.', '1, 3 e 4.', '2, 3, 4, 5 e 6.'],
              certa: 'E',
              porque: 'A consulta mantém o processo quando não há outro de maior valor na mesma vara, isto é, os de maior valor de cada vara. Na vara A empatam 2 e 6; na B empatam 3 e 4; na C só existe o 5. Os empates aparecem, porque a comparação é estrita. Trazer só 5 seria comparar com todas as varas.',
            },
            {
              licoes: [6],
              enunciado: 'As tabelas a, b e c têm uma coluna n, com os valores a seguir.',
              codigo: 'a: 1, 2, 2, 3\nb: 2, 3, 4, 4\nc: 3, 5\n\nSELECT n FROM a\nUNION ALL\nSELECT n FROM b\nEXCEPT\nSELECT n FROM c;',
              comando: 'No PostgreSQL, o resultado contém os valores',
              alternativas: ['1, 2, 2, 2, 4 e 4.', '1, 2 e 4.', '1, 2, 2 e 3.', '1, 2, 4 e 5.', '1, 2, 3 e 4.'],
              certa: 'B',
              porque: 'UNION ALL e EXCEPT têm a mesma precedência e são avaliados na ordem escrita. A união traz 1, 2, 2, 3, 2, 3, 4, 4. O EXCEPT retira o 3 e, como não tem ALL, elimina os repetidos do resultado final. Sobram 1, 2 e 4. O 5 só existe em c e não poderia aparecer.',
            },
            {
              licoes: [6],
              enunciado: 'A tabela processo tem os dados a seguir. A analista Sílvia quer contar os processos que não estão arquivados, inclusive os de situação não informada.',
              codigo: "id | situacao\n1  | ativo\n2  | arquivado\n3  | NULL\n4  | suspenso\n5  | NULL\n\nSELECT COUNT(*)\nFROM processo\nWHERE situacao <> 'arquivado' OR situacao = NULL;",
              comando: 'Sobre a consulta, é correto afirmar que ela retorna',
              alternativas: ['4, como Sílvia deseja.', '0, pois a comparação com NULL anula todo o WHERE.', '2, e o desejado viria com IS NULL no lugar de = NULL.', '3, pois os nulos são contados uma única vez.', '5, pois a condição com OR é verdadeira em toda linha.'],
              certa: 'C',
              porque: 'A comparação situacao = NULL é sempre desconhecida. Nas linhas 3 e 5, as duas partes do OR são desconhecidas, e a linha cai. Restam as linhas 1 e 4. Com situacao IS NULL, o resultado seria 4. O OR com uma parte verdadeira continua verdadeiro, por isso a consulta não retorna 0.',
            },
            {
              licoes: [6, 5],
              enunciado: 'A coluna processo_id da tabela movimentacao(id, processo_id) aceita nulos e há linhas nessa condição. O analista Igor precisa listar o número dos processos que não têm movimentação alguma.',
              comando: 'A consulta que atende a Igor para quaisquer dados é',
              alternativas: [
                'SELECT p.numero FROM processo p WHERE p.id NOT IN (SELECT m.processo_id FROM movimentacao m);',
                'SELECT p.numero FROM processo p LEFT JOIN movimentacao m ON m.processo_id = p.id WHERE m.id IS NOT NULL;',
                'SELECT p.numero FROM processo p JOIN movimentacao m ON m.processo_id <> p.id;',
                'SELECT p.numero FROM processo p WHERE NOT EXISTS (SELECT 1 FROM movimentacao m WHERE m.processo_id = p.id);',
                'SELECT p.numero FROM processo p WHERE NOT EXISTS (SELECT 1 FROM movimentacao m);',
              ],
              certa: 'D',
              porque: 'O NOT EXISTS correlacionado verifica, para cada processo, se há movimentação ligada a ele, e ignora os nulos. O NOT IN devolve zero linhas quando a subconsulta traz nulo. O LEFT JOIN com IS NOT NULL traz justamente quem tem movimentação. Sem a correlação, basta existir uma movimentação qualquer para nada ser listado.',
            },
            {
              licoes: [6],
              enunciado: 'Há duas varas na comarca de Patos. No PostgreSQL, a consulta a seguir falhou com a mensagem de que a subconsulta usada como expressão retornou mais de uma linha.',
              codigo: "SELECT id\nFROM processo\nWHERE vara_id = (SELECT id FROM vara WHERE comarca = 'Patos');",
              comando: 'Para listar os processos de todas as varas de Patos, deve-se',
              alternativas: ['trocar o operador = por IN.', 'trocar o operador = por EXISTS.', 'incluir LIMIT 1 na subconsulta.', 'trocar id por MAX(id) na subconsulta.', 'trocar o operador = por = ALL.'],
              certa: 'A',
              porque: 'O operador = exige um só valor do outro lado. O IN aceita uma lista e mantém os processos de qualquer das duas varas. LIMIT 1 e MAX(id) eliminam o erro, mas trazem só uma das varas. Com = ALL, a vara teria de ser igual às duas ao mesmo tempo. EXISTS não compara a coluna vara_id com a lista.',
            },
            {
              licoes: [6],
              enunciado: 'A tabela lote registra remessas de processos de duas turmas.',
              codigo: "id | qtd | turma\n1  | 10  | X\n2  | 30  | X\n3  | 20  | Y\n4  | 35  | Y\n5  | 8   | Y\n6  | 30  | Y\n\nConsulta 1\nSELECT id FROM lote WHERE turma = 'Y'\n  AND qtd > ALL (SELECT qtd FROM lote WHERE turma = 'X');\n\nConsulta 2\nSELECT id FROM lote WHERE turma = 'Y'\n  AND qtd > ANY (SELECT qtd FROM lote WHERE turma = 'X');",
              comando: 'As consultas 1 e 2 retornam, respectivamente, os lotes',
              alternativas: ['4 e 6; 3, 4 e 6.', '4; 4 e 6.', '4; 3, 4, 5 e 6.', '3, 4 e 6; 4.', '4; 3, 4 e 6.'],
              certa: 'E',
              porque: 'Os valores da turma X são 10 e 30. Maior que ALL significa maior que 30, o que só vale para o lote 4, com 35. Maior que ANY significa maior que pelo menos um deles, ou seja, maior que 10: lotes 3, 4 e 6. O lote 6 tem exatamente 30 e não passa na primeira consulta.',
            },
            {
              licoes: [6, 2],
              enunciado: 'Considere os dados e a consulta a seguir.',
              codigo: 'sistema         acesso\nid | critico    login | sistema_id\n1  | 1          ana   | 1\n2  | 0          ana   | 2\n3  | 1          beto  | 1\n                beto  | 3\nusuario         caio  | 1\nana, beto,      caio  | 2\ncaio, davi      caio  | 3\n\nSELECT u.login FROM usuario u\nWHERE NOT EXISTS (\n  SELECT 1 FROM sistema s\n  WHERE s.critico = 1 AND NOT EXISTS (\n    SELECT 1 FROM acesso a\n    WHERE a.login = u.login AND a.sistema_id = s.id));',
              comando: 'A consulta retorna',
              alternativas: ['apenas caio.', 'ana e davi.', 'apenas davi.', 'beto e caio.', 'ana, beto e caio.'],
              certa: 'D',
              porque: 'A dupla negação procura usuários para os quais não existe sistema crítico sem acesso. Os críticos são 1 e 3. Beto e Caio acessam os dois. Ana não acessa o 3, e Davi não acessa nenhum. Responder só Caio é exigir também o sistema 2, que não é crítico.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Agregação, janelas e transações', tituloCurto: 'Agregação e transações',
      fases: [
        licao({
          titulo: 'Agregação e agrupamento', rotulo: 'Agregação, GROUP BY e HAVING', incidencia: 'alta', edital: ['BD7', 'FT24'],
          dicas: ['Decida primeiro quais linhas sobram, depois forme os grupos.', 'Contar linhas é diferente de contar valores.'],
          resumo: `
As funções \`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\` e \`MAX\` resumem várias linhas em um valor. Com \`GROUP BY\`, há um resultado por grupo.

## Ordem lógica
1. \`FROM\` e \`JOIN\` montam as linhas.
2. \`WHERE\` filtra linhas.
3. \`GROUP BY\` forma grupos.
4. \`HAVING\` filtra grupos.
5. \`SELECT\` calcula a saída, \`DISTINCT\` tira repetidos.
6. \`ORDER BY\` ordena, \`LIMIT\` ou \`FETCH\` corta.

## Nulos na agregação
Com as notas 10, NULL, 4, NULL:

| Expressão | Resultado |
| COUNT(*) | 4 |
| COUNT(nota) | 2 |
| SUM(nota) | 14 |
| AVG(nota) | 7 |
| AVG(COALESCE(nota, 0)) | 3,5 |

As funções ignoram nulos. Só \`COUNT(*)\` conta a linha de qualquer jeito. Sem linha alguma, \`COUNT\` devolve 0 e \`SUM\` devolve NULL. No GROUP BY, os nulos formam **um único grupo**.

## Regra da lista do SELECT
Toda coluna fora de função de agregação deve estar no GROUP BY. PostgreSQL, Oracle e SQL Server recusam o comando que descumpre isso. O PostgreSQL abre exceção quando se agrupa pela chave primária da tabela.

## Junção antes da soma
A junção 1:N **repete** a linha do lado 1. Um processo com custas de 100 e três partes entra três vezes na soma e vira 300. Para evitar, some antes de juntar ou troque a junção por EXISTS.

## Grupo vazio
\`\`\`sql
SELECT v.nome, COUNT(p.id) AS total
FROM vara v
LEFT JOIN processo p ON p.vara_id = v.id
GROUP BY v.id, v.nome;
\`\`\`

A vara sem processo aparece com 0, porque \`COUNT(p.id)\` ignora o nulo. Com \`COUNT(*)\` apareceria 1, já que a linha existe.

> Pegadinha FGV: SUM(DISTINCT valor) não corrige a duplicação da junção. Ele também elimina valores iguais de processos diferentes.
`,
          lacunas: [
            ['Com os valores 8, NULL e 4 na coluna nota, AVG(nota) devolve [[6]] e COUNT(*) devolve [[3]].', ['4', '2', '12', '0']],
            ['A cláusula [[HAVING]] filtra grupos já formados. A cláusula [[WHERE]] filtra linhas antes disso.', ['ORDER BY', 'DISTINCT', 'LIMIT']],
            ['No GROUP BY, as linhas com valor nulo na coluna agrupada formam [[um único grupo]].', ['um grupo por linha', 'grupo nenhum', 'um erro de execução']],
            ['Sobre um conjunto sem linhas, SUM(valor) devolve [[NULL]] e COUNT(valor) devolve [[0]].', ['1', 'vazio', 'erro']],
            ['SELECT v.nome, COUNT([[p.id]])  -- vara sem processo mostra zero\nFROM vara v\n[[LEFT JOIN]] processo p ON p.vara_id = v.id\nGROUP BY v.id, v.nome;', ['*', 'INNER JOIN', 'v.id', 'CROSS JOIN'], { codigo: true }],
            ['Juntar processo com as suas partes antes de somar as custas faz cada valor de custas entrar na soma [[uma vez por parte]].', ['uma vez só', 'uma vez por vara', 'nenhuma vez']],
          ],
        }),
        licao({
          titulo: 'Funções de janela', rotulo: 'OVER, PARTITION BY e ranking', incidencia: 'média', edital: ['BD7', 'FT24'],
          dicas: ['A janela calcula sem juntar as linhas.', 'O que acontece com o próximo colocado depois de um empate?'],
          resumo: `
A função de janela calcula sobre um conjunto de linhas relacionadas, mas **mantém cada linha** no resultado. O GROUP BY, ao contrário, reduz o grupo a uma linha.

\`\`\`sql
SELECT nome, vara, pontos,
       AVG(pontos) OVER (PARTITION BY vara) AS media_vara,
       RANK() OVER (ORDER BY pontos DESC) AS posicao
FROM produtividade;
\`\`\`

- \`PARTITION BY\` divide as linhas em partes. O cálculo recomeça em cada uma.
- \`ORDER BY\` dentro do OVER define a ordem do cálculo, não a da saída.

## Classificação com empate
Pontos 95, 88, 88, 70:

| Função | Resultado |
| ROW_NUMBER() | 1, 2, 3, 4 |
| RANK() | 1, 2, 2, 4 |
| DENSE_RANK() | 1, 2, 2, 3 |

O \`ROW_NUMBER\` nunca repete. O \`RANK\` pula posições depois do empate. O \`DENSE_RANK\` não pula.

## Outras funções
- \`LAG(x)\` traz o valor da linha anterior; \`LEAD(x)\`, o da seguinte.
- \`NTILE(4)\` divide em 4 faixas.
- \`SUM(x) OVER (ORDER BY dia)\` calcula o total acumulado.

## A moldura padrão
Com ORDER BY e sem moldura escrita, vale \`RANGE\` do início da partição até a linha atual, **incluindo os empates**. Linhas do mesmo dia recebem o mesmo acumulado. Para somar linha a linha, escreva \`ROWS UNBOUNDED PRECEDING\`.

## Onde pode aparecer
As janelas são calculadas depois do HAVING e antes do ORDER BY final. Por isso só cabem no \`SELECT\` e no \`ORDER BY\`. Para filtrar pelo resultado, use subconsulta ou \`WITH\`:

\`\`\`sql
WITH m AS (
  SELECT id, processo_id,
         ROW_NUMBER() OVER (PARTITION BY processo_id
                            ORDER BY data DESC) AS n
  FROM movimentacao)
SELECT id FROM m WHERE n = 1;
\`\`\`

> Pegadinha FGV: escrever WHERE ROW_NUMBER() OVER (…) = 1. O comando dá erro, porque o WHERE é avaliado antes da janela.
`,
          lacunas: [
            ['As duas funções dão o mesmo número aos empatados. A [[RANK]] pula posições depois do empate, e a [[DENSE_RANK]] segue sem pular.', ['ROW_NUMBER', 'NTILE', 'COUNT']],
            ['A cláusula [[PARTITION BY]] divide as linhas em partes, e o cálculo da janela recomeça em cada uma.', ['GROUP BY', 'ORDER BY', 'HAVING', 'DISTINCT']],
            ['A função [[LAG]] traz o valor da linha anterior, e a função [[LEAD]] traz o da linha seguinte.', ['RANK', 'NTILE', 'MAX']],
            ['A função de janela [[mantém]] cada linha no resultado, enquanto o GROUP BY [[reduz]] cada grupo a uma só linha.', ['ordena', 'exclui', 'numera']],
            ['SELECT dia, SUM(qtd) OVER (ORDER BY dia\n  [[ROWS]] UNBOUNDED PRECEDING)  -- soma linha a linha, mesmo com dias repetidos\nFROM entrada;', ['RANGE', 'GROUPS', 'PARTITION'], { codigo: true }],
            ['Para ficar só com a movimentação mais recente de cada processo, numera-se com [[ROW_NUMBER]] em uma subconsulta e filtra-se o número 1 na consulta [[externa]].', ['SUM', 'LEAD', 'interna', 'recursiva']],
          ],
        }),
        missao({
          titulo: 'Agregação e janelas', rotulo: 'Totais e classificações', nivel: 'Médio',
          dicas: ['Escreva a tabela intermediária antes de agregar.', 'Confira se a junção multiplicou linhas.'],
          questoes: [
            {
              licoes: [7],
              enunciado: 'Observe a tabela processo e a consulta a seguir.',
              codigo: 'id | relator\n1  | Nair\n2  | Otto\n3  | NULL\n4  | Nair\n5  | NULL\n6  | Nair\n\nSELECT COUNT(*), COUNT(relator), COUNT(DISTINCT relator)\nFROM processo;',
              comando: 'Os valores retornados são, respectivamente,',
              alternativas: ['6, 6 e 3.', '6, 4 e 2.', '4, 4 e 2.', '6, 4 e 3.', '6, 6 e 2.'],
              certa: 'B',
              porque: 'COUNT(*) conta as 6 linhas. COUNT(relator) ignora os 2 nulos e devolve 4. COUNT(DISTINCT relator) conta os valores diferentes e não nulos, que são Nair e Otto. Quem responde 3 tratou o nulo como mais um valor distinto.',
            },
            {
              licoes: [7],
              enunciado: 'A tabela avaliacao tem seis linhas, com a coluna nota igual a 10, NULL, 4, NULL, 7 e 3.',
              codigo: 'SELECT AVG(nota), AVG(COALESCE(nota, 0))\nFROM avaliacao;',
              comando: 'Os valores calculados são, respectivamente, iguais a',
              alternativas: ['4 e 4.', '4 e 6.', 'NULL e 4.', '6 e 6.', '6 e 4.'],
              certa: 'E',
              porque: 'AVG ignora os nulos: a soma 24 é dividida por 4 notas e dá 6. Com COALESCE, os nulos viram zero e entram na conta: 24 dividido por 6 dá 4. A média só seria NULL se todas as notas fossem nulas.',
            },
            {
              licoes: [7],
              enunciado: 'Considere os dados e a consulta a seguir.',
              codigo: 'id | vara | ativo | valor\n1  | A    | 1     | 100\n2  | A    | 1     | 300\n3  | A    | 0     | 900\n4  | B    | 1     | 500\n5  | C    | 1     | 200\n6  | C    | 1     | 200\n7  | C    | 1     | 50\n8  | D    | 0     | 700\n9  | D    | 1     | 600\n\nSELECT vara, SUM(valor) AS total\nFROM processo\nWHERE ativo = 1\nGROUP BY vara\nHAVING COUNT(*) >= 2\nORDER BY total DESC;',
              comando: 'O resultado da consulta é',
              alternativas: ['A, 1300; D, 1300; C, 450.', 'D, 600; B, 500; C, 450; A, 400.', 'A, 1300; C, 450.', 'C, 450; A, 400.', 'A, 400; C, 450.'],
              certa: 'D',
              porque: 'O WHERE retira os inativos 3 e 8. Sobram duas linhas em A, uma em B, três em C e uma em D. O HAVING mantém os grupos com pelo menos duas linhas: A soma 400 e C soma 450. A ordem é decrescente. A vara D tem duas linhas na tabela, mas uma já caiu no WHERE.',
            },
            {
              licoes: [7, 5],
              enunciado: 'A analista Paula quer somar as custas dos processos que têm parte cadastrada e executou a consulta a seguir.',
              codigo: 'processo         parte\nid | custas      id | processo_id\n1  | 100         1  | 1\n2  | 200         2  | 1\n3  | 500         3  | 1\n                 4  | 2\n                 5  | 2\n\nSELECT SUM(p.custas)\nFROM processo p\nJOIN parte t ON t.processo_id = p.id;',
              comando: 'O valor retornado e o valor que Paula desejava são, respectivamente,',
              alternativas: ['300 e 300.', '700 e 300.', '800 e 300.', '700 e 800.', '1200 e 800.'],
              certa: 'B',
              porque: 'A junção repete o processo 1 três vezes e o processo 2 duas vezes: 3 × 100 + 2 × 200 = 700. O desejado é 100 + 200 = 300, que se obtém com EXISTS no lugar da junção. O processo 3 não tem parte e sai na junção interna. O valor 1200 viria de um LEFT JOIN.',
            },
            {
              licoes: [7, 5],
              enunciado: 'O tribunal tem três varas. A Cível tem 2 processos, a Penal tem 1 e a de Família não tem nenhum.',
              codigo: 'SELECT v.nome, COUNT(*) AS x, COUNT(p.id) AS y\nFROM vara v\nLEFT JOIN processo p ON p.vara_id = v.id\nGROUP BY v.id, v.nome;',
              comando: 'Na linha da vara de Família, os valores de x e y são, respectivamente,',
              alternativas: ['0 e 0.', '0 e NULL.', '1 e 0.', '1 e 1.', 'NULL e 0.'],
              certa: 'C',
              porque: 'O LEFT JOIN mantém a vara de Família em uma linha com p.id nulo. COUNT(*) conta essa linha e devolve 1. COUNT(p.id) ignora o nulo e devolve 0. COUNT nunca devolve NULL. Para mostrar o total correto de processos, a coluna a usar é y.',
            },
            {
              licoes: [8],
              enunciado: 'A tabela prod tem as linhas (Ana, 90), (Beto, 80), (Caio, 80), (Davi, 70) e (Eva, 60).',
              codigo: 'SELECT servidor,\n  RANK()       OVER (ORDER BY pontos DESC) AS r,\n  DENSE_RANK() OVER (ORDER BY pontos DESC) AS d,\n  ROW_NUMBER() OVER (ORDER BY pontos DESC, servidor) AS n\nFROM prod;',
              comando: 'Na linha de Davi, os valores de r, d e n são, respectivamente,',
              alternativas: ['4, 3 e 4.', '3, 3 e 4.', '4, 4 e 4.', '3, 4 e 4.', '4, 3 e 3.'],
              certa: 'A',
              porque: 'Beto e Caio empatam na posição 2. O RANK pula a posição 3 e dá 4 a Davi. O DENSE_RANK não pula e dá 3. O ROW_NUMBER numera as linhas sem repetir, e Davi é a quarta. A troca entre RANK e DENSE_RANK é o erro mais comum.',
            },
            {
              licoes: [8],
              enunciado: 'A tabela entrada guarda a quantidade de processos recebidos.',
              codigo: 'id | dia | qtd\n1  | 1   | 5\n2  | 2   | 3\n3  | 2   | 4\n4  | 3   | 1\n\nSELECT id, SUM(qtd) OVER (ORDER BY dia) AS s\nFROM entrada\nORDER BY id;',
              comando: 'Os valores da coluna s, na ordem de id, são',
              alternativas: ['5, 8, 12 e 13.', '13, 13, 13 e 13.', '5, 7, 7 e 1.', '5, 3, 4 e 1.', '5, 12, 12 e 13.'],
              certa: 'E',
              porque: 'Sem moldura escrita, a janela com ORDER BY vai do início até a linha atual e inclui os empates. As duas linhas do dia 2 recebem 5 + 3 + 4 = 12. A sequência 5, 8, 12 e 13 exigiria ROWS UNBOUNDED PRECEDING. O total 13 em todas as linhas viria de um OVER vazio.',
            },
            {
              licoes: [8],
              enunciado: 'Na tabela mov(id, processo_id, data), sem datas repetidas no mesmo processo, a analista Olga precisa obter o id da movimentação mais recente de cada processo, em PostgreSQL.',
              comando: 'A consulta que atende a Olga é',
              alternativas: [
                'SELECT id FROM mov WHERE ROW_NUMBER() OVER (PARTITION BY processo_id ORDER BY data DESC) = 1;',
                'SELECT id FROM mov GROUP BY processo_id HAVING data = MAX(data);',
                'SELECT id FROM (SELECT id, ROW_NUMBER() OVER (PARTITION BY processo_id ORDER BY data DESC) AS n FROM mov) t WHERE n = 1;',
                'SELECT id FROM (SELECT id, ROW_NUMBER() OVER (ORDER BY processo_id, data DESC) AS n FROM mov) t WHERE n = 1;',
                'SELECT id FROM (SELECT id, ROW_NUMBER() OVER (PARTITION BY processo_id ORDER BY data) AS n FROM mov) t WHERE n = 1;',
              ],
              certa: 'C',
              porque: 'A numeração recomeça em cada processo com PARTITION BY, começa pela data mais recente e é filtrada na consulta externa. Função de janela não é aceita no WHERE. A versão com GROUP BY usa id e data fora da agregação, o que o PostgreSQL recusa. Sem a partição, só uma linha recebe o número 1. Sem DESC, vem a mais antiga.',
            },
          ],
        }),
        licao({
          titulo: 'Permissões, transações e isolamento', rotulo: 'DCL, TCL, ACID e isolamento', incidencia: 'média', edital: ['BD6', 'FT4'],
          dicas: ['Imagine duas sessões lado a lado, com uma linha do tempo.', 'O que já foi confirmado pode ser desfeito?'],
          resumo: `
## DCL: quem pode o quê
\`GRANT\` concede e \`REVOKE\` retira permissões. Com \`WITH GRANT OPTION\`, quem recebe pode repassar. No PostgreSQL, \`REVOKE … CASCADE\` retira também o que foi repassado. Sem CASCADE, o comando falha se houver repasse.

## TCL: controle da transação
\`BEGIN\` (ou \`START TRANSACTION\`) abre, \`COMMIT\` confirma e \`ROLLBACK\` desfaz. \`SAVEPOINT s\` marca um ponto, e \`ROLLBACK TO SAVEPOINT s\` desfaz só o que veio depois dele, sem encerrar a transação.

No Oracle, cada comando DDL faz COMMIT implícito. No PostgreSQL, CREATE TABLE pode ser desfeito com ROLLBACK.

## ACID
- **Atomicidade**: tudo ou nada.
- **Consistência**: a transação leva de um estado válido a outro.
- **Isolamento**: uma transação não vê o meio do caminho da outra.
- **Durabilidade**: o que foi confirmado resiste a queda.

## Fenômenos
- **Leitura suja**: ler dado ainda não confirmado.
- **Leitura não repetível**: reler a mesma linha e achar valor diferente ou não achá-la.
- **Leitura fantasma**: repetir a busca e encontrar linhas novas que atendem ao filtro.

| Nível (padrão SQL) | Suja | Não repetível | Fantasma |
| READ UNCOMMITTED | possível | possível | possível |
| READ COMMITTED | não | possível | possível |
| REPEATABLE READ | não | não | possível |
| SERIALIZABLE | não | não | não |

O PostgreSQL vai além do padrão: não tem leitura suja em nível algum, e o seu REPEATABLE READ também evita fantasmas. O nível padrão é READ COMMITTED no PostgreSQL, no Oracle e no SQL Server, e **REPEATABLE READ** no MySQL (InnoDB).

## Atualização perdida
Duas sessões leem saldo 100, calculam no programa e gravam. A segunda apaga o efeito da primeira. Saídas: \`UPDATE conta SET saldo = saldo - 30\`, bloquear na leitura com \`SELECT … FOR UPDATE\` ou conferir uma coluna de versão.

**Deadlock** ocorre quando uma transação espera a outra em círculo. O SGBD cancela uma delas.

> Pegadinha FGV: trocar leitura não repetível por fantasma. A primeira trata de uma linha já lida que mudou; a segunda, de linhas que surgiram no filtro.
`,
          lacunas: [
            ['A [[atomicidade]] garante que a transação ocorra por inteiro ou não ocorra. A [[durabilidade]] garante que o confirmado sobreviva a uma queda do servidor.', ['consistência', 'disponibilidade', 'integridade']],
            ['Ler um dado que outra transação ainda não confirmou é uma leitura [[suja]]. Repetir a busca e encontrar linhas novas é uma leitura [[fantasma]].', ['não repetível', 'perdida', 'serializada']],
            ['No padrão SQL, o nível [[REPEATABLE READ]] evita a leitura não repetível, mas ainda admite fantasmas.', ['READ COMMITTED', 'READ UNCOMMITTED', 'SERIALIZABLE']],
            ['O nível padrão do PostgreSQL é [[READ COMMITTED]], e o do MySQL com InnoDB é [[REPEATABLE READ]].', ['SERIALIZABLE', 'READ UNCOMMITTED', 'SNAPSHOT']],
            ['BEGIN;\nINSERT INTO lote VALUES (1);\n[[SAVEPOINT]] p;\nINSERT INTO lote VALUES (2);\n[[ROLLBACK TO]] p;  -- desfaz só a segunda inserção\nCOMMIT;', ['REVOKE', 'GRANT', 'RELEASE', 'COMMIT'], { codigo: true }],
            ['O comando [[GRANT]] concede permissões e o comando [[REVOKE]] as retira. Os dois formam a DCL.', ['COMMIT', 'ROLLBACK', 'ALTER']],
          ],
        }),
        missao({
          titulo: 'Transações e isolamento', rotulo: 'ACID, isolamento e permissões', nivel: 'Difícil',
          dicas: ['Desenhe a linha do tempo das duas sessões.', 'Marque o ponto exato a que o ROLLBACK volta.'],
          questoes: [
            {
              licoes: [9],
              enunciado: 'A tabela t(n) está vazia. O script a seguir foi executado no PostgreSQL.',
              codigo: 'BEGIN;\nINSERT INTO t VALUES (1);\nSAVEPOINT a;\nINSERT INTO t VALUES (2);\nSAVEPOINT b;\nINSERT INTO t VALUES (3);\nROLLBACK TO SAVEPOINT a;\nINSERT INTO t VALUES (4);\nCOMMIT;',
              comando: 'Ao final, a tabela contém os valores',
              alternativas: ['1, 2 e 4.', '1, 2, 3 e 4.', 'apenas 4.', '1 e 4.', 'apenas 1.'],
              certa: 'D',
              porque: 'Voltar ao ponto a desfaz tudo o que veio depois dele, ou seja, as inserções de 2 e de 3. O ponto b deixa de existir. A transação continua aberta, insere 4 e confirma. O valor 2 só ficaria se o retorno fosse ao ponto b.',
            },
            {
              licoes: [9],
              enunciado: 'No PostgreSQL, a tabela custas tem duas linhas, com valores 100 e 50. As sessões 1 e 2 executam os comandos na ordem do tempo indicada.',
              codigo: 'Tempo | Sessão 1                     | Sessão 2\nt1    | BEGIN;                       |\nt2    | SELECT SUM(valor) ...;       |\nt3    |                              | BEGIN;\nt4    |                              | UPDATE: 100 vira 150\nt5    | SELECT SUM(valor) ...;       |\nt6    |                              | INSERT: nova linha de 30\nt7    |                              | COMMIT;\nt8    | SELECT SUM(valor) ...;       |',
              comando: 'Se a sessão 1 usar READ COMMITTED, as somas lidas em t2, t5 e t8 serão, respectivamente,',
              alternativas: ['150, 200 e 230.', '150, 150 e 230.', '150, 150 e 150.', '150, 200 e 200.', '150, 150 e 180.'],
              certa: 'B',
              porque: 'Em READ COMMITTED, cada comando vê o que estava confirmado quando ele começou. Em t5 a sessão 2 ainda não confirmou, e a soma continua 150. Em t8 já valem a alteração e a nova linha: 150 + 50 + 30 = 230. Ler 200 em t5 seria leitura suja. Em REPEATABLE READ, as três somas seriam 150.',
            },
            {
              licoes: [9],
              enunciado: ['Associe cada fenômeno à situação descrita.', '1. Leitura suja', '2. Leitura não repetível', '3. Leitura fantasma', '( ) T1 lê a situação do processo 7. T2 altera essa situação e confirma. T1 lê de novo o processo 7 e vê outro valor.', '( ) T1 lê o valor gravado por T2, e T2 depois executa ROLLBACK.', '( ) T1 conta os processos da vara 3. T2 insere um processo nessa vara e confirma. T1 conta de novo e obtém um a mais.'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['2 – 1 – 3.', '3 – 1 – 2.', '1 – 2 – 3.', '2 – 3 – 1.', '3 – 2 – 1.'],
              certa: 'A',
              porque: 'Na primeira situação, uma linha já lida mudou: leitura não repetível. Na segunda, T1 usou um dado que nunca foi confirmado: leitura suja. Na terceira, surgiu uma linha nova que atende ao filtro: leitura fantasma. A confusão comum é entre a primeira e a terceira.',
            },
            {
              licoes: [9],
              enunciado: ['Durante o pagamento de custas, dois eventos ocorreram em momentos diferentes.', 'Evento 1: o servidor caiu depois do débito e antes do crédito, sem COMMIT. Ao voltar, o débito não constava.', 'Evento 2: o servidor caiu logo após o COMMIT de outro pagamento. Ao voltar, débito e crédito constavam.'],
              comando: 'As propriedades ACID evidenciadas nos eventos 1 e 2 são, respectivamente,',
              alternativas: ['consistência e isolamento.', 'durabilidade e atomicidade.', 'isolamento e durabilidade.', 'atomicidade e consistência.', 'atomicidade e durabilidade.'],
              certa: 'E',
              porque: 'No evento 1, a transação incompleta foi desfeita por inteiro, o que caracteriza a atomicidade. No evento 2, o que estava confirmado resistiu à queda, o que caracteriza a durabilidade. O isolamento trata de transações simultâneas, que não aparecem nos relatos.',
            },
            {
              licoes: [9],
              enunciado: 'No PostgreSQL, Ana é dona da tabela processo. Bruno e Carla não têm outra forma de acesso a ela.',
              codigo: '-- sessão de Ana\nGRANT SELECT ON processo TO bruno WITH GRANT OPTION;\n-- sessão de Bruno\nGRANT SELECT ON processo TO carla;\n-- sessão de Ana\nREVOKE SELECT ON processo FROM bruno CASCADE;',
              comando: 'Após esses comandos, é correto afirmar que',
              alternativas: ['Bruno perde o acesso e Carla o mantém.', 'Bruno mantém o acesso e perde só o direito de repassar.', 'Bruno e Carla perdem o acesso.', 'o REVOKE falha, pois Bruno repassou a permissão.', 'Carla perde o acesso e Bruno o mantém.'],
              certa: 'C',
              porque: 'A permissão de Carla depende da que Bruno recebeu com WITH GRANT OPTION. O CASCADE retira a de Bruno e as que derivam dela. Sem o CASCADE, aí sim o PostgreSQL recusaria o comando, por haver permissão dependente. Para tirar só o direito de repassar, o comando seria REVOKE GRANT OPTION FOR.',
            },
            {
              licoes: [9],
              enunciado: 'Duas sessões do sistema de custas, em READ COMMITTED no PostgreSQL, leem saldo 100. O programa da sessão 1 calcula 70 e grava. O da sessão 2 calcula 80 e grava depois. Cada uma executa SELECT, cálculo no programa e UPDATE na mesma transação. O saldo final é 80, quando deveria ser 50.',
              comando: 'Mantido o cálculo no programa, a alteração que evita o problema é',
              alternativas: ['trocar o nível das duas sessões para READ UNCOMMITTED.', 'ler o saldo com SELECT … FOR UPDATE nas duas sessões.', 'executar COMMIT logo depois do SELECT nas duas sessões.', 'criar um SAVEPOINT antes do UPDATE nas duas sessões.', 'criar um índice na coluna saldo para acelerar o UPDATE.'],
              certa: 'B',
              porque: 'O caso é de atualização perdida. Com FOR UPDATE, a sessão 2 espera a primeira terminar e só então lê o saldo 70, calculando 50. No PostgreSQL, READ UNCOMMITTED se comporta como READ COMMITTED e não ajuda. Confirmar após a leitura deixa a janela de conflito aberta. SAVEPOINT não bloqueia linhas.',
            },
            {
              licoes: [9],
              enunciado: 'A criação da tabela t(n), ainda vazia, já foi confirmada. O roteiro a seguir foi executado em uma transação, uma vez no Oracle e outra no PostgreSQL.',
              codigo: 'INSERT INTO t VALUES (1);\nCREATE TABLE aux (x INT);\nROLLBACK;',
              comando: 'Ao final, é correto afirmar que',
              alternativas: ['nos dois SGBDs, t fica vazia e aux não existe.', 'no Oracle, t fica vazia e aux existe; no PostgreSQL, t tem uma linha.', 'nos dois SGBDs, t tem uma linha e aux existe.', 'no Oracle, t tem uma linha e aux existe; no PostgreSQL, t fica vazia e aux não existe.', 'no Oracle, t fica vazia e aux não existe; no PostgreSQL, t tem uma linha e aux existe.'],
              certa: 'D',
              porque: 'No Oracle, o comando DDL faz COMMIT implícito antes e depois de executar. O INSERT é confirmado junto, e o ROLLBACK não encontra nada para desfazer. No PostgreSQL, CREATE TABLE participa da transação, e o ROLLBACK desfaz os dois comandos.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Programação no banco, desempenho e SGBDs', tituloCurto: 'Desempenho e SGBDs',
      fases: [
        licao({
          titulo: 'Views, triggers e procedures', rotulo: 'Views, triggers e procedures', incidencia: 'alta', edital: ['BD8'],
          dicas: ['Pergunte se o objeto guarda dados ou só a consulta.', 'Quem dispara: uma pessoa ou um evento?'],
          resumo: `
## View comum
É uma consulta com nome. **Não guarda dados**: a cada uso, o SGBD executa a definição sobre as tabelas atuais. Serve para simplificar consultas e limitar o que cada perfil enxerga. Views simples, sobre uma só tabela e sem agregação, em geral aceitam UPDATE. \`WITH CHECK OPTION\` rejeita gravação que deixaria a linha fora do filtro da view.

## View materializada
**Guarda o resultado** em disco. A leitura é rápida, mas os dados envelhecem até a próxima atualização. No PostgreSQL:

\`\`\`sql
CREATE MATERIALIZED VIEW total_vara AS
  SELECT vara_id, COUNT(*) AS n
  FROM processo GROUP BY vara_id
WITH NO DATA;

REFRESH MATERIALIZED VIEW total_vara;
\`\`\`

- \`WITH NO DATA\` cria só a estrutura. Ela só pode ser lida depois do primeiro REFRESH.
- \`REFRESH\` refaz todo o conteúdo e, sem opção extra, bloqueia as leituras enquanto roda.
- \`REFRESH … CONCURRENTLY\` libera as leituras, mas exige índice único na view, e ela já deve ter dados.

A view materializada aceita índices próprios.

## Trigger
Código disparado por um **evento** (INSERT, UPDATE ou DELETE) em uma tabela. Ninguém o chama diretamente.

- \`BEFORE\` roda antes e pode ajustar os valores da linha.
- \`AFTER\` roda depois; é bom para auditoria.
- \`INSTEAD OF\` substitui a operação; é usado em views.
- \`FOR EACH ROW\` dispara uma vez por linha afetada. \`FOR EACH STATEMENT\`, uma vez por comando.

\`OLD\` traz os valores antigos e \`NEW\` os novos. No INSERT não há valores antigos; no DELETE não há novos.

## Procedure e function
| Aspecto | Procedure | Function |
| Chamada | CALL (EXEC no SQL Server) | dentro de expressão ou SELECT |
| Retorno | não obrigatório; usa parâmetros OUT | devolve valor |
| COMMIT interno | pode, com limites | em regra, não |

No PL/SQL, o cursor tem os atributos \`%FOUND\`, \`%NOTFOUND\`, \`%ISOPEN\` e \`%ROWCOUNT\`.

> Pegadinha FGV: afirmar que a view comum guarda uma cópia dos dados. Só a materializada guarda.
`,
          lacunas: [
            ['A view [[materializada]] guarda o resultado da consulta e precisa ser atualizada. A view [[comum]] guarda só a definição.', ['temporária', 'recursiva', 'particionada']],
            ['No PostgreSQL, o comando [[REFRESH]] MATERIALIZED VIEW refaz o conteúdo. A opção [[CONCURRENTLY]] permite leituras durante a atualização.', ['ALTER', 'WITH NO DATA', 'CASCADE', 'UPDATE']],
            ['O trigger declarado com FOR EACH [[ROW]] dispara uma vez por linha afetada. Com FOR EACH [[STATEMENT]], dispara uma vez por comando.', ['TABLE', 'VIEW', 'COLUMN']],
            ['Em um trigger de UPDATE, [[OLD]] traz os valores anteriores da linha e [[NEW]] traz os que serão gravados.', ['BEFORE', 'AFTER', 'ROW']],
            ['O trigger [[INSTEAD OF]] é usado em views para substituir a operação original pelo código do trigger.', ['BEFORE', 'AFTER', 'FOR EACH']],
            ['Uma [[function]] pode ser usada dentro de um SELECT. Uma [[procedure]] é executada com CALL.', ['view', 'sequence', 'constraint'], { titulo: 'Rotinas armazenadas' }],
          ],
        }),
        licao({
          titulo: 'Índices e planos de execução', rotulo: 'EXPLAIN e índices', incidencia: 'média', edital: ['BD9'],
          dicas: ['Pense no índice composto como uma lista telefônica.', 'O índice ajuda a ler. E a gravar?'],
          resumo: `
O **otimizador** compara planos possíveis e escolhe o de menor custo estimado. \`EXPLAIN\` mostra o plano sem executar. No PostgreSQL, \`EXPLAIN ANALYZE\` **executa de verdade** e mostra tempos e linhas reais, inclusive em um DELETE.

## Acesso à tabela
| Nó no PostgreSQL | Significa |
| Seq Scan | lê a tabela toda |
| Index Scan | busca no índice e vai à tabela |
| Index Only Scan | responde só com o índice |
| Bitmap Heap Scan | junta posições do índice e lê as páginas em bloco |

Seq Scan não é sempre ruim. Em tabela pequena, ou quando a maior parte das linhas interessa, costuma ser o melhor.

## Algoritmos de junção
- **Nested Loop**: para cada linha de fora, procura na de dentro. Bom com poucas linhas e índice.
- **Hash Join**: monta tabela hash da menor. Bom para volume grande com igualdade.
- **Merge Join**: percorre as duas entradas ordenadas.

## Tipos de índice
- **B-tree**: o padrão. Serve para igualdade, faixa (\`<\`, \`>\`, \`BETWEEN\`), ordenação e prefixo de texto (\`LIKE 'abc%'\`, conforme a ordenação do texto).
- **Hash**: só igualdade.
- **GIN** (PostgreSQL): valores com vários elementos, como arrays, JSONB e busca textual.

## Índice composto
Em \`(comarca_id, situacao, data)\`, as entradas são ordenadas por comarca, depois situação, depois data. Vale o **prefixo à esquerda**: o índice rende mais com igualdade nas primeiras colunas e faixa na seguinte. Filtro só em \`data\` não delimita um trecho contínuo. Alguns SGBDs reduzem esse problema com skip scan (PostgreSQL 18 ou superior, por exemplo), mas só quando a primeira coluna tem poucos valores distintos.

## Índice de cobertura
Contém todas as colunas que a consulta usa e pode dispensar a ida à tabela. PostgreSQL e SQL Server permitem anexar colunas com \`INCLUDE\`.

## O custo
Cada índice ocupa espaço e deixa INSERT, UPDATE e DELETE mais lentos. No PostgreSQL, a chave estrangeira **não** ganha índice automático.

> Pegadinha FGV: índice hash em consulta por faixa. A função hash destrói a ordem, então ele não atende a maior, menor ou BETWEEN.
`,
          lacunas: [
            ['O índice [[hash]] atende só à comparação por igualdade. O índice [[B-tree]] atende também a faixas de valores e à ordenação.', ['GIN', 'invertido', 'geoespacial']],
            ['No PostgreSQL, o EXPLAIN [[ANALYZE]] executa o comando e mostra tempos e linhas reais.', ['VERBOSE', 'COSTS', 'FORMAT', 'SETTINGS']],
            ['O índice que contém todas as colunas usadas pela consulta é chamado de índice [[de cobertura]].', ['parcial', 'esparso', 'reverso', 'único']],
            ['Com um índice em (vara_id, data), o filtro que não aproveita o prefixo à esquerda é [[data = 10]].', ['vara_id = 3', 'vara_id = 3 AND data = 10', 'vara_id IN (3, 4)']],
            ['O nó [[Seq Scan]] indica a leitura da tabela inteira. O nó [[Index Only Scan]] indica resposta obtida só do índice.', ['Hash Join', 'Nested Loop', 'Sort'], { titulo: 'Leitura do EXPLAIN' }],
            ['Criar muitos índices torna as gravações mais [[lentas]] e ocupa mais [[espaço]].', ['rápidas', 'seguras', 'memória volátil']],
          ],
        }),
        licao({
          titulo: 'Estatísticas, filtros e particionamento', rotulo: 'Tuning e particionamento', incidencia: 'média', edital: ['BD9'],
          dicas: ['Compare as linhas estimadas com as reais.', 'A coluna indexada está sozinha de um lado da comparação?'],
          resumo: `
## Estatísticas
O otimizador não conhece os dados. Ele estima quantas linhas virão com base em **estatísticas**: total de linhas, valores distintos, valores mais comuns e histograma. Depois de uma carga grande, elas podem estar velhas. O sinal clássico no plano é a diferença enorme entre linhas **estimadas** e **reais**.

- PostgreSQL: \`ANALYZE tabela\` (o autovacuum também coleta).
- Oracle: pacote \`DBMS_STATS\`.
- SQL Server: \`UPDATE STATISTICS\`.
- MySQL: \`ANALYZE TABLE\`.

## Filtro que usa o índice
O predicado é **SARGable** quando permite buscar direto no índice. Função, conta ou conversão sobre a coluna atrapalha, porque o índice guarda o valor original.

| Evite | Prefira |
| EXTRACT(YEAR FROM criado_em) = 2026 | criado_em >= '2026-01-01' AND criado_em < '2027-01-01' |
| valor * 2 > 100 | valor > 50 |
| nome LIKE '%silva' | nome LIKE 'silva%' |

Com data e hora, \`BETWEEN '2026-01-01' AND '2026-12-31'\` perde quase todo o dia 31, porque o limite vale meia-noite. Use a faixa com menor que o dia seguinte.

Se a função for inevitável, crie um índice sobre a **expressão**, como \`(lower(nome))\`.

## Particionamento
Divide uma tabela lógica em partes físicas, dentro do mesmo banco.

- **RANGE**: por faixa, como o ano da data.
- **LIST**: por lista de valores, como a comarca.
- **HASH**: espalha por resto de divisão.

Com filtro na chave de partição, o SGBD lê só as partes necessárias (**partition pruning**). Sem esse filtro, lê todas. Descartar dados antigos fica barato: remove-se a partição em vez de apagar milhões de linhas.

No PostgreSQL, o limite inferior da faixa é incluído e o superior é excluído. Chave primária e UNIQUE da tabela particionada precisam conter as colunas da chave de partição.

Particionar não é o mesmo que fazer **sharding**, que espalha os dados por servidores diferentes.

> Pegadinha FGV: supor que particionar acelera qualquer consulta. Sem filtro na chave de partição, o ganho pode sumir.
`,
          lacunas: [
            ['Se o plano estima 1 linha e a execução encontra 40 mil, o primeiro suspeito são as [[estatísticas]] desatualizadas. No PostgreSQL, o comando [[ANALYZE]] as recalcula.', ['VACUUM FULL', 'REINDEX', 'permissões', 'transações'], { titulo: 'Diagnóstico de plano' }],
            ['O descarte das partes que não interessam à consulta chama-se partition [[pruning]] e depende de filtro na chave de [[partição]].', ['sharding', 'locking', 'ordenação']],
            ['SELECT id FROM processo\nWHERE criado_em [[>=]] \'2026-01-01\'\n  AND criado_em [[<]] \'2027-01-01\';  -- todo o ano de 2026, com hora', ['<=', '=', '<>'], { codigo: true }],
            ['Particionar por [[RANGE]] separa por faixas, como os anos. Particionar por [[LIST]] separa por valores enumerados, como as comarcas.', ['HASH', 'INDEX', 'ORDER']],
            ['O filtro LIKE [[\'silva%\']] pode usar um índice B-tree. O filtro que começa com curinga não pode.', ["'%silva'", "'%silva%'", "'_silva'"]],
            ['Espalhar as linhas de uma tabela por servidores diferentes é fazer [[sharding]].', ['pruning', 'clustering de índice', 'desnormalização', 'materialização']],
          ],
        }),
        licao({
          titulo: 'Diferenças entre os principais SGBDs', rotulo: 'SGBDs lado a lado', incidencia: 'média', edital: ['BD10'],
          dicas: ['O enunciado diz qual é o SGBD. Sublinhe.', 'Ordenar antes ou depois de limitar muda o resultado.'],
          resumo: `
## Limitar linhas
| SGBD | Sintaxe |
| PostgreSQL | LIMIT 10 OFFSET 20, ou FETCH FIRST |
| MySQL e MariaDB | LIMIT 10 OFFSET 20 |
| SQL Server | TOP (10), ou OFFSET … FETCH com ORDER BY |
| Oracle | FETCH FIRST 10 ROWS ONLY (12c ou superior), ou ROWNUM |

No Oracle, \`ROWNUM\` é atribuído **antes** do ORDER BY. \`WHERE ROWNUM <= 5 ORDER BY data DESC\` pega cinco linhas quaisquer e só depois ordena. Para os cinco mais recentes, use FETCH FIRST ou ordene em uma subconsulta e filtre ROWNUM por fora.

## Numeração automática
| SGBD | Recurso |
| PostgreSQL | GENERATED … AS IDENTITY, SERIAL, sequências |
| Oracle | IDENTITY (12c ou superior), sequências com .NEXTVAL |
| SQL Server | IDENTITY(1,1), sequências com NEXT VALUE FOR |
| MySQL | AUTO_INCREMENT; não tem sequências |
| MariaDB | AUTO_INCREMENT e sequências |

Sequências não voltam atrás no ROLLBACK. Por isso podem surgir buracos na numeração.

## Texto e nulo
O Oracle trata o texto vazio \`''\` como **NULL**. Nos outros, \`''\` é um texto de tamanho zero. A concatenação padrão é \`||\`; no SQL Server o usual é \`+\` e no MySQL é \`CONCAT\`.

## Linguagem procedural
PL/pgSQL no PostgreSQL, **PL/SQL** no Oracle, **T-SQL** no SQL Server.

## Concorrência
No **MVCC**, o banco guarda versões das linhas: quem lê não bloqueia quem grava, e vice-versa.

- **PostgreSQL**: versões antigas ficam na própria tabela, e o \`VACUUM\` limpa.
- **Oracle e InnoDB**: versões antigas ficam na área de undo.
- **SQL Server**: por padrão, a leitura em READ COMMITTED usa bloqueios. O versionamento é ligado com \`READ_COMMITTED_SNAPSHOT\`.

## Outras diferenças
- O MySQL não tem FULL JOIN. Simula-se com LEFT e RIGHT JOIN unidos por UNION.
- Inserir ou atualizar: \`ON CONFLICT\` (PostgreSQL), \`ON DUPLICATE KEY UPDATE\` (MySQL e MariaDB), \`MERGE\` (Oracle, SQL Server e PostgreSQL 15 ou superior).

> Pegadinha FGV: usar TOP no PostgreSQL ou no MySQL. TOP é do SQL Server.
`,
          lacunas: [
            ['A cláusula [[TOP]] limita linhas no SQL Server, enquanto [[LIMIT]] é usada no PostgreSQL e no MySQL.', ['ROWNUM', 'SAMPLE', 'FIRST_VALUE']],
            ['O [[Oracle]] trata o texto de tamanho zero como NULL.', ['PostgreSQL', 'MySQL', 'SQL Server', 'MariaDB']],
            ['O [[VACUUM]] do PostgreSQL limpa as versões antigas de linhas deixadas pelo [[MVCC]].', ['ROLLBACK', 'WAL', 'PL/pgSQL', 'REINDEX']],
            ['A linguagem procedural do Oracle é a [[PL/SQL]] e a do SQL Server é a [[T-SQL]].', ['PL/pgSQL', 'PL/Python', 'HQL']],
            ['No MySQL, a numeração automática usa [[AUTO_INCREMENT]]. No SQL Server, usa [[IDENTITY]].', ['SERIAL', 'NEXTVAL', 'ROWNUM']],
            ['No Oracle, o valor de [[ROWNUM]] é atribuído antes do ORDER BY, por isso limitar por ele na mesma consulta não traz os maiores valores.', ['NEXTVAL', 'ROW_NUMBER', 'FETCH FIRST', 'SYSDATE']],
          ],
        }),
        missao({
          titulo: 'Programação no banco e desempenho', rotulo: 'Views, índices e SGBDs', nivel: 'Difícil',
          dicas: ['Leia no plano as linhas estimadas e as reais.', 'O nome do SGBD no enunciado costuma decidir a questão.'],
          questoes: [
            {
              licoes: [10],
              enunciado: 'A tabela processo tem três linhas no PostgreSQL: (1, A), (2, A) e (3, B). O analista executou o roteiro a seguir.',
              codigo: "CREATE VIEW v AS\n  SELECT COUNT(*) AS n FROM processo WHERE vara = 'A';\nCREATE MATERIALIZED VIEW mv AS\n  SELECT COUNT(*) AS n FROM processo WHERE vara = 'A';\n\nINSERT INTO processo VALUES (4, 'A'), (5, 'A');\nDELETE FROM processo WHERE id = 3;",
              comando: 'Logo depois, o valor de n consultado em v e em mv é, respectivamente,',
              alternativas: ['4 e 4.', '4 e 2.', '2 e 2.', '2 e 4.', '4 e NULL.'],
              certa: 'B',
              porque: 'A view comum executa a consulta na hora e vê os processos 1, 2, 4 e 5. A view materializada guarda o resultado da criação, que era 2, até alguém executar REFRESH MATERIALIZED VIEW. O PostgreSQL não a atualiza sozinho. A exclusão do processo 3 não interfere, pois ele é da vara B.',
            },
            {
              licoes: [10, 6],
              enunciado: 'No PostgreSQL, a função registra() insere uma linha na tabela historico, que está vazia. A tabela processo tem as situações: 1 ativo, 2 suspenso, 3 arquivado, 4 NULL e 5 ativo.',
              codigo: "CREATE TRIGGER trg AFTER UPDATE ON processo\nFOR EACH ROW\nWHEN (OLD.situacao IS DISTINCT FROM NEW.situacao)\nEXECUTE FUNCTION registra();\n\nUPDATE processo SET situacao = 'arquivado' WHERE id >= 2;",
              comando: 'Após o UPDATE, o número de linhas em historico é',
              alternativas: ['1.', '2.', '5.', '4.', '3.'],
              certa: 'E',
              porque: 'O UPDATE atinge as linhas 2, 3, 4 e 5. O trigger é por linha, mas a cláusula WHEN só o deixa rodar quando a situação muda. A linha 3 já estava arquivada e fica de fora. IS DISTINCT FROM trata nulo como valor comparável, então a linha 4 conta como mudança. São 3 registros. Um trigger por comando geraria 1.',
            },
            {
              licoes: [11],
              enunciado: 'A tabela distribuicao tem milhões de linhas, muitos valores distintos em cada coluna e um único índice B-tree, nas colunas (comarca_id, situacao, data_dist), nessa ordem.',
              comando: 'O filtro que mais aproveita a ordem do índice para delimitar o trecho a ser lido é',
              alternativas: ["comarca_id = 7 AND situacao = 'ativo' AND data_dist >= '2026-01-01'.", "situacao = 'ativo' AND data_dist >= '2026-01-01'.", "comarca_id > 7 AND data_dist = '2026-01-01'.", "data_dist = '2026-01-01'.", "comarca_id + 0 = 7 AND situacao = 'ativo'."],
              certa: 'A',
              porque: 'Com igualdade nas duas primeiras colunas e faixa na terceira, as linhas procuradas ficam em um trecho contínuo do índice. Sem comarca_id, falta o prefixo à esquerda. Com faixa já na primeira coluna, a condição sobre data_dist não reduz o trecho lido da mesma forma. A conta comarca_id + 0 impede a busca direta pela coluna.',
            },
            {
              licoes: [12, 11],
              enunciado: 'A coluna criado_em, do tipo TIMESTAMP, tem índice B-tree. A consulta a seguir lê a tabela inteira.',
              codigo: 'SELECT id FROM peticao\nWHERE EXTRACT(YEAR FROM criado_em) = 2026;',
              comando: 'O filtro que devolve sempre as mesmas linhas e permite busca direta nesse índice é',
              alternativas: ["criado_em BETWEEN '2026-01-01' AND '2026-12-31'.", "CAST(criado_em AS TEXT) LIKE '2026%'.", "criado_em BETWEEN '2026-01-01' AND '2027-01-01'.", "criado_em >= '2026-01-01' AND criado_em < '2027-01-01'.", "TO_CHAR(criado_em, 'YYYY') = '2026'."],
              certa: 'D',
              porque: 'A faixa com início incluído e fim excluído cobre todo o ano e deixa a coluna livre de funções. BETWEEN até 2026-12-31 para à meia-noite do dia 31 e perde o resto desse dia. BETWEEN até 2027-01-01 inclui a meia-noite do ano seguinte. CAST e TO_CHAR transformam a coluna e não aproveitam o índice comum.',
            },
            {
              licoes: [12, 11],
              enunciado: 'Depois de uma carga noturna, uma consulta ficou lenta. O analista Hugo obteve o plano a seguir com EXPLAIN ANALYZE no PostgreSQL (trecho).',
              codigo: "Nested Loop (cost=0.00..690.00 rows=1)\n            (actual rows=40000 loops=1)\n  Join Filter: (p.vara_id = v.id)\n  -> Seq Scan on processo p (cost=0.00..684.50 rows=1)\n                            (actual rows=40000 loops=1)\n       Filter: (situacao = 'urgente')\n  -> Seq Scan on vara v (cost=0.00..3.00 rows=200)\n                        (actual rows=100 loops=40000)",
              comando: 'A causa mais provável da má escolha e a primeira providência são, respectivamente,',
              alternativas: ['falta de memória no servidor; aumentar a cache de dados.', 'fragmentação do índice de vara; executar REINDEX em vara.', 'estatísticas desatualizadas de processo; executar ANALYZE em processo.', 'bloqueio de linhas em vara; executar COMMIT na outra sessão.', 'excesso de partições em vara; unir as partições em uma tabela.'],
              certa: 'C',
              porque: 'O otimizador esperava 1 linha com situação urgente e vieram 40 mil. Com essa estimativa, o Nested Loop parecia barato, mas a tabela vara foi lida 40 mil vezes. O ANALYZE atualiza as estatísticas e tende a levar a um Hash Join. O plano não usa índice de vara nem mostra partições, e nada nele indica bloqueio.',
            },
            {
              licoes: [13],
              enunciado: 'No Oracle, a desenvolvedora Rosa quer os cinco processos de distribuição mais recente. Não há datas repetidas nem nulas. A consulta a seguir trouxe processos antigos.',
              codigo: 'SELECT id, data_dist\nFROM processo\nWHERE ROWNUM <= 5\nORDER BY data_dist DESC;',
              comando: 'A correção adequada, no Oracle 19c, é',
              alternativas: ['trocar WHERE ROWNUM <= 5 por HAVING ROWNUM <= 5.', 'retirar o WHERE e acrescentar LIMIT 5 ao final.', 'retirar o WHERE e escrever SELECT TOP (5) id, data_dist.', 'trocar ROWNUM <= 5 por ROWNUM = 5.', 'retirar o WHERE e acrescentar FETCH FIRST 5 ROWS ONLY ao final.'],
              certa: 'E',
              porque: 'O ROWNUM é atribuído antes da ordenação. A consulta pega cinco linhas quaisquer e só então as ordena. FETCH FIRST, disponível desde o 12c, limita depois do ORDER BY. LIMIT é do PostgreSQL e do MySQL, e TOP é do SQL Server. ROWNUM = 5 não devolve linha alguma, porque a primeira linha sempre recebe 1.',
            },
            {
              licoes: [13, 6],
              enunciado: 'Os comandos a seguir foram executados no Oracle e no PostgreSQL, com o tipo de texto variável próprio de cada um.',
              codigo: "INSERT INTO endereco (id, complemento) VALUES (1, '');\nINSERT INTO endereco (id, complemento) VALUES (2, NULL);\nINSERT INTO endereco (id, complemento) VALUES (3, 'Sala 2');\n\nSELECT COUNT(*) FROM endereco WHERE complemento IS NULL;",
              comando: 'Com a tabela antes vazia, a consulta retorna no Oracle e no PostgreSQL, respectivamente,',
              alternativas: ['1 e 1.', '2 e 1.', '1 e 2.', '2 e 2.', '0 e 1.'],
              certa: 'B',
              porque: 'O Oracle grava o texto vazio como NULL, e as linhas 1 e 2 atendem ao IS NULL. No PostgreSQL, o texto vazio é um valor de tamanho zero, diferente de NULL, e só a linha 2 atende. Essa diferença costuma causar erro em migração entre os dois.',
            },
            {
              licoes: [12],
              enunciado: ['A tabela movimentacao do PostgreSQL é particionada por RANGE na coluna data, com uma partição por ano. Analise as afirmativas a seguir.', 'I. A chave primária da tabela particionada pode ser formada só pela coluna id.', 'II. Remover a partição de 2015 tende a ser mais rápido que apagar as linhas de 2015 com DELETE.', 'III. Uma consulta que filtra apenas por texto da movimentação lê uma única partição.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'III, apenas.', 'I e II, apenas.', 'II, apenas.', 'II e III, apenas.'],
              certa: 'D',
              porque: 'A afirmativa II é correta: remover a partição dispensa apagar linha por linha. A I é falsa, porque a chave primária precisa conter a coluna de partição, como em (id, data). A III é falsa, porque sem filtro em data o SGBD não sabe qual partição descartar e lê todas.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'NoSQL e bancos vetoriais', tituloCurto: 'NoSQL e vetores',
      fases: [
        licao({
          titulo: 'NoSQL: os quatro modelos', rotulo: 'NoSQL, MongoDB e grafos', incidencia: 'alta', edital: ['BD11'],
          dicas: ['Olhe para a pergunta que o sistema faz aos dados.', 'Duas condições no mesmo vetor podem ser atendidas por elementos diferentes.'],
          resumo: `
NoSQL reúne bancos que não seguem o modelo relacional. Em geral têm **esquema flexível** e escalam bem na horizontal.

| Modelo | Guarda | Exemplo | Bom para |
| Chave-valor | valor opaco buscado pela chave | Redis | sessão, cache |
| Documentos | JSON ou BSON aninhado | MongoDB | cadastro de formato variável |
| Colunar largo | linhas com famílias de colunas | Cassandra, HBase | muita escrita, séries no tempo |
| Grafos | nós, arestas e propriedades | Neo4j | relações em vários níveis |

NoSQL não é sinônimo de “sem transação”. No MongoDB, a operação em **um documento** é atômica, e há transações com vários documentos.

## MongoDB
Coleções guardam documentos. O que é lido junto costuma ficar **aninhado**; o que cresce sem limite ou é compartilhado fica por **referência**.

\`\`\`
db.processo.find({ valor: { $gte: 1000 } }, { numero: 1 })

db.processo.aggregate([
  { $match: { situacao: "ativo" } },
  { $group: { _id: "$vara", total: { $sum: "$valor" } } },
  { $sort: { total: -1 } }
])
\`\`\`

\`$match\` faz o papel do WHERE, \`$group\` o do GROUP BY e \`$lookup\` o de um LEFT JOIN. Outro \`$match\` depois do \`$group\` age como HAVING.

Em vetor de subdocumentos, \`{"partes.tipo": "autor", "partes.uf": "PB"}\` aceita que **elementos diferentes** atendam a cada condição. Para exigir o mesmo elemento, use \`$elemMatch\`.

## Colunar largo
No Cassandra, a tabela nasce da **consulta**. A chave de partição define em qual nó o dado fica, e as colunas de clustering definem a ordem dentro da partição. Consulta sem a chave de partição tende a percorrer o cluster. Não confunda com o armazenamento colunar analítico, que grava cada coluna junta para acelerar somas.

## Grafos e Cypher
\`\`\`
MATCH (a:Advogado {nome: "Rui"})-[:ATUA_EM]->(p:Processo)
RETURN p.numero
\`\`\`

Nós ficam entre parênteses; relacionamentos, entre colchetes com seta. No mesmo padrão, um relacionamento não é usado duas vezes.

> Pegadinha FGV: dizer que documento é só um par chave-valor. No banco de documentos, o conteúdo é conhecido e pode ser consultado por campos internos.
`,
          lacunas: [
            ['Sessões de usuário buscadas só pelo identificador combinam com o modelo [[chave-valor]]. Conexões em vários níveis entre pessoas combinam com o modelo de [[grafos]].', ['documentos', 'colunar largo', 'relacional']],
            ['db.processo.aggregate([\n  { [[$match]]: { ativo: true } },          // filtra documentos\n  { [[$group]]: { _id: "$vara", n: { $sum: 1 } } }\n])', ['$lookup', '$sort', '$project', '$unwind'], { codigo: true }],
            ['No MongoDB, o operador [[$elemMatch]] exige que um mesmo elemento do vetor atenda a todas as condições.', ['$in', '$all', '$exists', '$or']],
            ['No Cassandra, a chave de [[partição]] define em qual nó a linha é gravada, e as colunas de [[clustering]] definem a ordem dentro dela.', ['índice', 'documento', 'réplica']],
            ['MATCH (a:Advogado)[[-[:ATUA_EM]->]](p:Processo)\n[[RETURN]] a.nome, p.numero', ['SELECT', '{:ATUA_EM}', '(:ATUA_EM)', 'FROM'], { codigo: true, titulo: 'Consulta em Cypher' }],
            ['Um banco de [[documentos]] conhece a estrutura interna do que guarda e permite consultar por campos aninhados.', ['chave-valor', 'cache', 'filas']],
          ],
        }),
        licao({
          titulo: 'Bancos vetoriais e busca por similaridade', rotulo: 'Busca vetorial e pgvector', incidencia: 'baixa', edital: ['BD12', 'BD13'],
          dicas: ['Distância menor ou similaridade maior? Leia com calma.', 'O índice precisa falar a mesma medida da consulta.'],
          resumo: `
Um **embedding** é um vetor de números que representa o sentido de um texto, imagem ou som. Conteúdos parecidos ficam próximos. O banco vetorial guarda esses vetores e responde: “quais são os **k mais próximos** deste?”. A busca encontra “demissão” quando se pergunta por “dispensa”, algo que a busca por palavra exata não faz.

## Medidas
| Medida | Olha para | Mais parecido |
| Cosseno | ângulo entre os vetores | similaridade maior |
| Produto interno | ângulo e tamanho | valor maior |
| L2 (euclidiana) | distância em linha reta | distância menor |

Com q = (3, 4) e d = (4, 3): o produto interno é 12 + 12 = 24. Cada vetor tem tamanho 5. O cosseno é 24 / 25 = 0,96. Se os vetores têm **tamanho 1**, as três medidas dão a mesma ordem.

## Busca exata ou aproximada
Comparar com todos os vetores é exato e lento. Os índices **ANN** (vizinhos mais próximos aproximados) trocam um pouco de **revocação** por velocidade.

- **HNSW**: grafo em camadas. A busca parte do topo, com poucos pontos, e desce refinando. Consulta rápida e boa revocação; gasta mais memória e demora mais para construir.
- **IVF**: agrupa os vetores em listas e pesquisa só as mais próximas. Constrói rápido e gasta menos memória. Pesquisar mais listas (\`probes\`) melhora a revocação e deixa mais lento.

## pgvector
Extensão do PostgreSQL que cria o tipo \`vector\`.

\`\`\`sql
CREATE TABLE trecho (id BIGINT PRIMARY KEY, texto TEXT, emb vector(768));
CREATE INDEX ON trecho USING hnsw (emb vector_cosine_ops);
SELECT id FROM trecho ORDER BY emb <=> :consulta LIMIT 5;
\`\`\`

| Operador | Medida | Classe do índice |
| <-> | distância L2 | vector_l2_ops |
| <=> | distância de cosseno | vector_cosine_ops |
| <#> | produto interno negativo | vector_ip_ops |

Todos devolvem “menor é mais próximo”, por isso a ordem é crescente. O índice só ajuda se a classe corresponder ao operador da consulta. Os vetores comparados devem vir do **mesmo modelo** e ter a mesma dimensão.

Dá para combinar com filtro comum no WHERE, como a vara ou o sigilo.

> Pegadinha FGV: distância de cosseno não é similaridade de cosseno. A distância é 1 menos a similaridade.
`,
          fonte: { nome: 'Documentação do pgvector', url: 'https://github.com/pgvector/pgvector' },
          lacunas: [
            ['O índice [[HNSW]] organiza os vetores em um grafo com camadas. O índice [[IVF]] os agrupa em listas e pesquisa só as mais próximas.', ['B-tree', 'GIN', 'hash']],
            ['A similaridade de [[cosseno]] considera só o ângulo entre os vetores. O [[produto interno]] também é afetado pelo tamanho deles.', ['Jaccard', 'desvio padrão', 'histograma']],
            ['No pgvector, o operador [[<=>]] calcula a distância de cosseno e o operador [[<->]] calcula a distância euclidiana.', ['<#>', '<+>', '->>']],
            ['O índice aproximado ganha velocidade e, em troca, pode perder um pouco de [[revocação]].', ['normalização', 'atomicidade', 'dimensão', 'durabilidade']],
            ['Com os vetores (1, 2) e (3, 4), o produto interno é igual a [[11]].', ['10', '14', '24', '7']],
            ['Se a distância de cosseno entre dois vetores é 0,2, a similaridade de cosseno é [[0,8]].', ['1,2', '0,4', '-0,2', '5']],
          ],
        }),
        missao({
          titulo: 'NoSQL e busca vetorial', rotulo: 'Documentos, grafos e vetores', nivel: 'Médio',
          dicas: ['Teste cada documento contra o filtro, um por um.', 'Calcule cada medida em separado.'],
          questoes: [
            {
              licoes: [14],
              enunciado: ['Associe cada modelo de banco NoSQL à necessidade a que melhor atende.', '1. Chave-valor', '2. Documentos', '3. Colunar largo', '4. Grafos', '( ) Descobrir ligações indiretas entre empresas, sócios e procuradores, em vários níveis.', '( ) Guardar formulários com campos diferentes por tipo de ação e pesquisar por esses campos.', '( ) Recuperar a sessão do usuário a partir de um identificador, sem consultar o conteúdo.', '( ) Gravar milhões de eventos por hora, lidos sempre por equipamento e intervalo de tempo.'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['4 – 2 – 1 – 3.', '4 – 1 – 2 – 3.', '3 – 2 – 1 – 4.', '2 – 4 – 1 – 3.', '4 – 3 – 1 – 2.'],
              certa: 'A',
              porque: 'Ligações em vários níveis são percursos em grafo. Formulários de formato variável, pesquisados por campos internos, pedem documentos. A busca só pela chave, com valor opaco, é chave-valor. Escrita intensa com leitura por chave de partição e ordem de tempo é o caso típico do colunar largo, como o Cassandra.',
            },
            {
              licoes: [14],
              enunciado: 'A coleção processo do MongoDB tem os quatro documentos a seguir.',
              codigo: '{ _id: 1, valor: 1500, partes: [ {tipo: "autor", uf: "PB"},\n                                 {tipo: "réu", uf: "PE"} ] }\n{ _id: 2, valor: 2000, partes: [ {tipo: "autor", uf: "PE"},\n                                 {tipo: "réu", uf: "PB"} ] }\n{ _id: 3, valor: 800,  partes: [ {tipo: "autor", uf: "PB"} ] }\n{ _id: 4, valor: 1000, partes: [ {tipo: "réu", uf: "PB"} ] }\n\ndb.processo.find({\n  "partes.tipo": "autor",\n  "partes.uf": "PB",\n  valor: { $gte: 1000 }\n})',
              comando: 'A consulta retorna os documentos com _id',
              alternativas: ['apenas 1.', '1, 2 e 4.', '1 e 2.', '1 e 3.', '1, 2, 3 e 4.'],
              certa: 'C',
              porque: 'As condições sobre partes podem ser atendidas por elementos diferentes do vetor. No documento 2, o autor é de PE, mas o réu é da PB, e o filtro aceita. O 3 cai pelo valor e o 4 por não ter autor. Para trazer só o documento 1, com autor da PB, seria preciso usar $elemMatch.',
            },
            {
              licoes: [14, 7],
              enunciado: 'A coleção processo tem seis documentos, resumidos na tabela. O analista executou a agregação a seguir no MongoDB.',
              codigo: 'vara | situacao | valor\nA    | ativo    | 100\nA    | ativo    | 300\nB    | ativo    | 500\nA    | baixado  | 900\nB    | ativo    | 50\nC    | ativo    | 300\n\ndb.processo.aggregate([\n  { $match: { situacao: "ativo" } },\n  { $group: { _id: "$vara", total: { $sum: "$valor" }, n: { $sum: 1 } } },\n  { $match: { n: { $gte: 2 } } },\n  { $sort: { total: -1 } }\n])',
              comando: 'Os valores de _id e total, na ordem de saída, são',
              alternativas: ['A, 1300; B, 550.', 'A, 400; B, 550.', 'B, 550; A, 400; C, 300.', 'A, 1300; B, 550; C, 300.', 'B, 550; A, 400.'],
              certa: 'E',
              porque: 'O primeiro $match retira o processo baixado. O $group soma 400 em A, 550 em B e 300 em C, com contagens 2, 2 e 1. O segundo $match age como HAVING e retira C. O $sort com -1 ordena do maior para o menor. O total 1300 para A incluiria o processo baixado.',
            },
            {
              licoes: [14],
              enunciado: 'Em um grafo no Neo4j, há um relacionamento ATUA_EM para cada par: Rui–P1, Lia–P1, Rui–P2, Lia–P2, Nei–P2, Nei–P3 e Bia–P3.',
              codigo: 'MATCH (a:Advogado {nome: "Rui"})-[:ATUA_EM]->(p:Processo)\n      <-[:ATUA_EM]-(b:Advogado)\nRETURN DISTINCT b.nome',
              comando: 'A consulta em Cypher retorna',
              alternativas: ['Rui, Lia e Nei.', 'Lia, Nei e Bia.', 'apenas Lia.', 'Lia e Nei.', 'apenas Nei e Bia.'],
              certa: 'D',
              porque: 'O padrão vai de Rui a um processo e volta por outro relacionamento até outro advogado. Em P1 está Lia; em P2 estão Lia e Nei. O DISTINCT mostra Lia uma vez. Rui não aparece, porque o mesmo relacionamento não é usado duas vezes no padrão. Bia só divide processo com Nei, o que exigiria mais um passo.',
            },
            {
              licoes: [14],
              enunciado: 'A tabela evento do Cassandra tem chave de partição equipamento_id e coluna de clustering instante. A equipe passou a precisar, com frequência, dos eventos de um tipo em certo dia, qualquer que seja o equipamento.',
              comando: 'Seguindo a modelagem recomendada para esse tipo de banco, a equipe deve',
              alternativas: ['normalizar evento até a 3FN e juntar as tabelas na consulta.', 'criar outra tabela com os mesmos dados, particionada por tipo e dia.', 'manter a tabela e permitir a varredura com ALLOW FILTERING.', 'trocar a coluna de clustering por uma chave estrangeira para tipo.', 'usar uma única partição para que os dados fiquem no mesmo nó.'],
              certa: 'B',
              porque: 'No Cassandra, cada tabela é desenhada para uma consulta, e a repetição de dados é aceita. Com tipo e dia na chave de partição, a leitura vai direto aos nós certos. ALLOW FILTERING percorre muitas partições e não escala. O Cassandra não faz junção nem tem chave estrangeira. Uma partição única concentraria toda a carga em poucos nós.',
            },
            {
              licoes: [15],
              enunciado: 'Um protótipo compara a consulta q = (1, 1) com três vetores: D1 = (1, 0), D2 = (5, 3) e D3 = (3, 3).',
              comando: 'O vetor mais próximo segundo a similaridade de cosseno, o produto interno e a distância L2 é, respectivamente,',
              alternativas: ['D3, D3 e D1.', 'D2, D2 e D3.', 'D3, D2 e D1.', 'D1, D2 e D3.', 'D3, D2 e D3.'],
              certa: 'C',
              porque: 'D3 tem a mesma direção de q, então o cosseno é 1, o máximo. Os produtos internos são 1, 8 e 6, e o maior é o de D2. As distâncias L2 são 1, cerca de 4,47 e cerca de 2,83, e a menor é a de D1. As medidas discordam porque os vetores não têm o mesmo tamanho.',
            },
            {
              licoes: [15],
              enunciado: ['Sobre índices para busca vetorial aproximada, analise as afirmativas a seguir.', 'I. O HNSW organiza os vetores em um grafo de várias camadas, percorrido do topo para a base.', 'II. No IVF, pesquisar um número maior de listas tende a aumentar a revocação e o tempo de resposta.', 'III. HNSW e IVF garantem, com qualquer configuração, os mesmos vizinhos da comparação com todos os vetores.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I e II, apenas.'],
              certa: 'E',
              porque: 'As afirmativas I e II descrevem o funcionamento dos dois índices. A III é falsa: eles são aproximados e podem deixar de trazer algum vizinho verdadeiro. A comparação com todos os vetores é que garante o resultado exato, a um custo maior.',
            },
            {
              licoes: [15, 11],
              enunciado: 'A equipe do TJPB criou o índice e a consulta a seguir com o pgvector. O plano mostra leitura completa da tabela, que tem milhões de linhas. O critério de busca desejado é a distância de cosseno.',
              codigo: 'CREATE INDEX ON trecho USING hnsw (emb vector_l2_ops);\n\nSELECT id FROM trecho\nORDER BY emb <=> :consulta\nLIMIT 10;',
              comando: 'Para que a consulta possa usar um índice sem mudar o critério, a equipe deve',
              alternativas: ['criar o índice HNSW com a classe vector_cosine_ops.', 'trocar o operador <=> por <-> na consulta.', 'acrescentar DESC ao ORDER BY.', 'trocar o índice HNSW por um IVFFlat com vector_l2_ops.', 'criar um índice B-tree na coluna emb.'],
              certa: 'A',
              porque: 'O operador <=> calcula a distância de cosseno, e o índice existente foi montado para L2. A classe do índice precisa corresponder ao operador. Trocar o operador por <-> usaria o índice, mas mudaria o critério para L2. DESC traria os mais distantes. B-tree não atende a busca por proximidade de vetores.',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha

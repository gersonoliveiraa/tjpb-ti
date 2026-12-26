import type { TreinoEscrito } from '../construtor'

const treino: TreinoEscrito[] = [
  {
    nivel: 'Fácil', licoes: [1],
    enunciado: 'No sistema do TJPB, um advogado atua em vários processos, e um processo pode ter vários advogados. De cada atuação é preciso guardar a data de início. O mesmo advogado entra uma só vez em cada processo.',
    comando: 'Além das tabelas advogado e processo, com chave primária id, o modelo relacional que representa essas regras contém a tabela',
    alternativas: [
      'atuacao(advogado_id, processo_id, data_inicio), com chave primária advogado_id.',
      'atuacao(advogado_id, processo_id, data_inicio), com chave primária processo_id.',
      'atuacao(advogado_id, processo_id, data_inicio), com chave primária data_inicio.',
      'atuacao(advogado_id, processo_id, data_inicio), com chave primária (advogado_id, processo_id).',
      'atuacao(advogado_id, processo_id, data_inicio), com chave primária (advogado_id, data_inicio).',
    ],
    certa: 'D',
    porque: 'O relacionamento N:N vira uma tabela associativa, e o par formado pelas duas chaves estrangeiras identifica cada atuação. Só advogado_id como chave limitaria o advogado a um processo. Só processo_id limitaria o processo a um advogado. Com advogado e data, o mesmo par poderia se repetir em outro dia, e o advogado não poderia entrar em dois processos na mesma data.',
  },
  {
    nivel: 'Médio', licoes: [1, 4],
    enunciado: 'O banco do setor de pessoal tem as tabelas e os dados a seguir. Cada comando das alternativas é executado sozinho, sempre a partir desses dados.',
    codigo: `CREATE TABLE setor (id INT PRIMARY KEY);
CREATE TABLE servidor (
  matricula INT PRIMARY KEY,
  setor_id INT REFERENCES setor(id),
  chefe_id INT REFERENCES servidor(matricula));

setor: 1, 2

matricula | setor_id | chefe_id
10        | 1        | NULL
11        | 1        | 10`,
    comando: 'O comando recusado por violar a integridade referencial é',
    alternativas: [
      'INSERT INTO servidor VALUES (12, NULL, 10);',
      'UPDATE servidor SET setor_id = 3 WHERE matricula = 11;',
      'INSERT INTO servidor VALUES (10, 2, NULL);',
      'DELETE FROM setor WHERE id = 2;',
      'INSERT INTO servidor VALUES (14, 1, 14);',
    ],
    certa: 'B',
    porque: 'O setor 3 não existe, então o UPDATE deixaria uma chave estrangeira sem correspondente. A inserção da matrícula 10 também falha, mas por repetir a chave primária, e não pela regra referencial. Chave estrangeira aceita nulo, e o setor 2 pode ser excluído porque ninguém aponta para ele. A linha 14 pode ter ela mesma como chefe, pois passa a existir na própria inserção.',
  },
  {
    nivel: 'Médio', licoes: [2],
    enunciado: 'As relações jan e fev registram os servidores (mat) que fizeram plantão em cada mês e a vara do plantão.',
    codigo: `jan            fev
mat | vara     mat | vara
1   | A        2   | A
2   | A        3   | A
3   | B        4   | B

E1 = π mat (jan) − π mat (fev)
E2 = π mat (jan − fev)`,
    comando: 'Os valores de mat em E1 e em E2 são, respectivamente,',
    alternativas: ['{1} e {1}.', '{1, 3} e {1}.', '{1, 3} e {1, 3}.', '{1, 4} e {1, 3}.', '{1} e {1, 3}.'],
    certa: 'E',
    porque: 'Em E1, a projeção vem antes: {1, 2, 3} menos {2, 3, 4} deixa só o 1. Em E2, a diferença compara as tuplas inteiras. A tupla (3, B) de janeiro não existe em fevereiro, que tem (3, A), por isso ela permanece e o resultado é {1, 3}. O exemplo mostra que trocar a ordem da projeção e da diferença pode mudar o resultado. O servidor 4 só está em fev e não aparece em nenhuma das duas.',
  },
  {
    nivel: 'Fácil', licoes: [3],
    enunciado: 'A tabela a seguir tem chave primária matricula. O telefone do setor de Protocolo mudou, mas o comando corrigiu só uma das linhas. Agora o mesmo setor aparece com dois telefones.',
    codigo: `lotacao(matricula, nome, setor_id, setor_fone)`,
    comando: 'O problema relatado é uma anomalia de',
    alternativas: [
      'atualização, ligada a uma dependência transitiva.',
      'atualização, ligada a uma dependência parcial.',
      'inserção, ligada a uma dependência transitiva.',
      'exclusão, ligada a uma dependência parcial.',
      'inserção, ligada a um atributo não atômico.',
    ],
    certa: 'A',
    porque: 'O telefone está repetido em todas as linhas do setor, e a alteração incompleta deixou dados contraditórios: anomalia de atualização. A causa é a cadeia matricula → setor_id → setor_fone, uma dependência transitiva. Dependência parcial exigiria chave candidata composta, e aqui a chave tem uma só coluna. O remédio é levar o telefone para a tabela de setores.',
  },
  {
    nivel: 'Difícil', licoes: [3],
    enunciado: 'Uma relação R(V, W, X, Y, Z) tem somente as dependências funcionais a seguir e as que decorrem delas.',
    codigo: `{V, W} → X
X → Y
Y → W
V → Z`,
    comando: 'As chaves candidatas de R são',
    alternativas: ['VW, apenas.', 'VW e VX, apenas.', 'VW, VX e VY, apenas.', 'VW, VX, VY e VZ.', 'VX e VY, apenas.'],
    certa: 'C',
    porque: 'V não aparece do lado direito de nenhuma dependência, então está em toda chave. O fecho de VW ganha X, Y e Z; o de VX ganha Y, W e Z; o de VY ganha W, X e Z. Os três pares são chaves mínimas. Já VZ não determina mais nada, porque V só leva a Z. Parar em VW é esquecer o ciclo X → Y → W.',
  },
  {
    nivel: 'Médio', licoes: [4],
    enunciado: 'No PostgreSQL, com confirmação automática, cada INSERT a seguir foi executado como comando separado. Os que falham são ignorados.',
    codigo: `CREATE TABLE tarefa (
  id INT PRIMARY KEY,
  prioridade INT NOT NULL DEFAULT 2,
  fase VARCHAR(10) DEFAULT 'nova');

INSERT INTO tarefa (id) VALUES (1);
INSERT INTO tarefa (id, prioridade) VALUES (2, NULL);
INSERT INTO tarefa (id, fase) VALUES (3, NULL);
INSERT INTO tarefa VALUES (4, 5, 'nova');
INSERT INTO tarefa (id) VALUES (4);

SELECT COUNT(*), COUNT(fase) FROM tarefa;`,
    comando: 'Os valores retornados pela consulta são, respectivamente,',
    alternativas: ['2 e 2.', '3 e 2.', '3 e 3.', '4 e 3.', '4 e 4.'],
    certa: 'B',
    porque: 'O DEFAULT só vale quando a coluna é omitida. O segundo INSERT informa NULL em coluna NOT NULL e é recusado, e o último repete a chave 4. Ficam as linhas 1, 3 e 4. Na linha 3, o NULL informado para fase é gravado como NULL, e COUNT(fase) não a conta. Quem supõe que o DEFAULT troca o NULL informado chega a 4 e 4.',
  },
  {
    nivel: 'Difícil', licoes: [4],
    enunciado: 'No PostgreSQL, os dois DELETE a seguir foram executados e confirmados em separado. O erro de um não impede o outro.',
    codigo: `CREATE TABLE orgao (id INT PRIMARY KEY);
CREATE TABLE unidade (
  id INT PRIMARY KEY,
  orgao_id INT REFERENCES orgao(id)
    ON DELETE CASCADE);
CREATE TABLE carga (
  id INT PRIMARY KEY,
  unidade_id INT REFERENCES unidade(id));

INSERT INTO orgao VALUES (1), (2), (3);
INSERT INTO unidade VALUES
  (10, 1), (11, 1), (20, 2), (30, 3);
INSERT INTO carga VALUES (100, 11);

DELETE FROM orgao WHERE id = 1;
DELETE FROM orgao WHERE id = 2;`,
    comando: 'Ao final, o número de linhas em orgao e em unidade é, respectivamente,',
    alternativas: ['1 e 1.', '1 e 2.', '2 e 2.', '2 e 3.', '3 e 4.'],
    certa: 'D',
    porque: 'Excluir o órgão 1 levaria junto as unidades 10 e 11. A unidade 11, porém, é citada em carga, cuja chave estrangeira usa o padrão NO ACTION. O comando inteiro falha, e nem a unidade 10 é excluída. O segundo DELETE funciona e leva a unidade 20, então sobram os órgãos 1 e 3 e as unidades 10, 11 e 30. A resposta 2 e 2 supõe que o comando com erro apagou uma parte das linhas.',
  },
  {
    nivel: 'Fácil', licoes: [4],
    enunciado: 'A coluna processo.assunto_id é chave estrangeira para assunto(id) e tem DEFAULT 0. O assunto 0, “Sem classificação”, já existe. A analista Noêmia quer que, ao excluir um assunto, os processos ligados a ele continuem na tabela e passem para o assunto 0, sem código adicional.',
    comando: 'Na definição da chave estrangeira, Noêmia deve usar ON DELETE',
    alternativas: ['RESTRICT.', 'NO ACTION.', 'CASCADE.', 'SET NULL.', 'SET DEFAULT.'],
    certa: 'E',
    porque: 'SET DEFAULT mantém as linhas filhas e grava nelas o valor padrão da coluna, que é 0. SET NULL também mantém os processos, mas deixa a coluna nula, mesmo havendo um DEFAULT definido. CASCADE excluiria os processos. RESTRICT e NO ACTION impediriam a exclusão do assunto.',
  },
  {
    nivel: 'Médio', licoes: [5],
    enunciado: 'Considere os dados e a consulta a seguir.',
    codigo: `setor            estagiario
id | sigla       nome | setor_id
1  | TI          Ana  | 1
2  | RH          Bia  | 2
3  | ARQ         Caio | NULL
                 Davi | 1

SELECT e.nome, s.sigla
FROM estagiario e
RIGHT JOIN setor s ON e.setor_id = s.id;`,
    comando: 'Sobre o resultado, é correto afirmar que tem',
    alternativas: [
      '3 linhas, sem nenhum valor nulo.',
      '4 linhas, e Caio aparece com sigla nula.',
      '4 linhas, e ARQ aparece com nome nulo.',
      '5 linhas, e só Caio aparece com valor nulo.',
      '5 linhas, e Caio e ARQ aparecem com valor nulo.',
    ],
    certa: 'C',
    porque: 'O RIGHT JOIN mantém todas as linhas da tabela da direita, que é setor. Há três pares, Ana e Davi com TI e Bia com RH, e mais a linha de ARQ, sem estagiário. Caio está na tabela da esquerda, não tem par e desaparece. Ele só apareceria com LEFT JOIN ou com FULL JOIN, que daria as 5 linhas.',
  },
  {
    nivel: 'Médio', licoes: [5],
    enunciado: 'Para montar duplas de plantão com servidores da mesma vara, o analista Otávio escreveu a consulta a seguir.',
    codigo: `servidor
id | nome | vara
1  | Ana  | A
2  | Beto | B
3  | Caio | A
4  | Davi | NULL
5  | Eva  | A
6  | Fabi | B
7  | Gil  | NULL
8  | Hugo | C

SELECT a.nome, b.nome
FROM servidor a
JOIN servidor b
  ON a.vara = b.vara AND a.id < b.id;`,
    comando: 'O número de linhas retornadas é',
    alternativas: ['4.', '5.', '6.', '8.', '14.'],
    certa: 'A',
    porque: 'A condição a.id < b.id evita que a pessoa forme par consigo e que a dupla apareça invertida. Na vara A há três duplas: Ana e Caio, Ana e Eva, Caio e Eva. Na vara B há uma, Beto e Fabi. Davi e Gil não formam dupla, porque nulo não é igual a nulo, e contá-los leva a 5. Com <> no lugar de <, cada dupla sairia duas vezes, num total de 8.',
  },
  {
    nivel: 'Difícil', licoes: [5],
    enunciado: 'A desenvolvedora Iara queria listar todos os processos, mesmo os que não têm audiência ou sala definida.',
    codigo: `processo   audiencia
id         id | processo_id | sala_id
1          10 | 1           | 1
2          11 | 1           | NULL
3          12 | 2           | 2
4          13 | 3           | NULL

sala: (1, Azul), (2, Verde)

SELECT p.id, s.nome
FROM processo p
LEFT JOIN audiencia a ON a.processo_id = p.id
JOIN sala s ON s.id = a.sala_id;`,
    comando: 'O número de linhas dessa consulta e o que ela teria com LEFT JOIN também na segunda junção são, respectivamente,',
    alternativas: ['1 e 4.', '2 e 3.', '2 e 4.', '2 e 5.', '5 e 5.'],
    certa: 'D',
    porque: 'O LEFT JOIN gera cinco linhas: duas do processo 1 e uma de cada um dos outros. A segunda junção é interna e só mantém as linhas com sala, que são as audiências 10 e 12. Assim, ela anula o efeito do LEFT JOIN anterior. Com LEFT JOIN nas duas, as cinco linhas ficam. A resposta 4 esquece que o processo 1 tem duas audiências.',
  },
  {
    nivel: 'Fácil', licoes: [6],
    enunciado: 'A tabela contato guarda os telefones das partes.',
    codigo: `nome | celular    | fixo
Ana  | NULL       | 3216-1010
Bia  | 98800-2020 | 3216-3030
Caio | NULL       | NULL

SELECT COALESCE(celular, fixo, 'sem telefone')
FROM contato
ORDER BY nome;`,
    comando: 'Os valores retornados, na ordem, são',
    alternativas: [
      'NULL, 98800-2020 e NULL.',
      '3216-1010, 98800-2020 e sem telefone.',
      '3216-1010, 3216-3030 e sem telefone.',
      'sem telefone, 98800-2020 e sem telefone.',
      '3216-1010, 98800-2020 e NULL.',
    ],
    certa: 'B',
    porque: 'COALESCE devolve o primeiro argumento não nulo, da esquerda para a direita. Ana não tem celular, e vale o fixo. Bia tem os dois, e vale o celular, que vem primeiro. Caio não tem nenhum, e vale o texto final. O texto “sem telefone” só aparece quando todos os argumentos anteriores são nulos, por isso não serve para Ana.',
  },
  {
    nivel: 'Médio', licoes: [6, 5],
    enunciado: [
      'Nas tabelas vara(id, nome) e processo(id, vara_id), id é chave primária, e vara_id pode ser nulo. Não há duas varas com o mesmo nome. Deseja-se o nome das varas que têm ao menos um processo, cada uma em uma única linha. Analise as consultas a seguir.',
      'I. SELECT v.nome FROM vara v WHERE EXISTS (SELECT NULL FROM processo p WHERE p.vara_id = v.id);',
      'II. SELECT v.nome FROM vara v WHERE v.id IN (SELECT p.vara_id FROM processo p);',
      'III. SELECT v.nome FROM vara v JOIN processo p ON p.vara_id = v.id;',
    ],
    comando: 'Atende ao pedido, para quaisquer dados, o que consta em',
    alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
    certa: 'C',
    porque: 'O EXISTS só verifica se a subconsulta devolve alguma linha, então SELECT NULL não atrapalha. O IN também funciona: o nulo na lista prejudica o NOT IN, mas não impede que o IN encontre uma vara igual. A junção repete o nome da vara para cada processo dela. Para usá-la, seria preciso acrescentar DISTINCT.',
  },
  {
    nivel: 'Difícil', licoes: [6],
    enunciado: 'Considere a tabela guia e a consulta a seguir.',
    codigo: `id | situacao | valor
1  | paga     | 50
2  | paga     | NULL
3  | NULL     | 50
4  | NULL     | 200
5  | aberta   | NULL
6  | paga     | 300

SELECT id FROM guia
WHERE NOT (situacao = 'paga' AND valor > 100)
ORDER BY id;`,
    comando: 'Os valores de id retornados são',
    alternativas: ['apenas 1.', '1 e 5.', '3 e 5.', '1, 2, 3, 4 e 5.', '1, 3 e 5.'],
    certa: 'E',
    porque: 'O WHERE exige que o NOT dê verdadeiro, ou seja, que o AND seja falso. Basta uma parte falsa para o AND ser falso, mesmo que a outra seja desconhecida. Isso ocorre nas linhas 1 e 3, pelo valor, e na 5, pela situação. Nas linhas 2 e 4, uma parte é verdadeira e a outra é desconhecida, o que deixa o AND e o NOT desconhecidos. A 6 atende às duas condições e é excluída.',
  },
  {
    nivel: 'Médio', licoes: [7],
    enunciado: 'A tabela diaria tem as linhas a seguir.',
    codigo: `id | setor | valor
1  | TI    | 100
2  | TI    | NULL
3  | RH    | NULL
4  | NULL  | 50
5  | NULL  | 70

SELECT setor, SUM(valor)
FROM diaria
GROUP BY setor
HAVING SUM(valor) > 90;`,
    comando: 'A consulta retorna',
    alternativas: [
      'só a linha de TI, com soma 100.',
      'a linha de TI, com soma 100, e a de setor nulo, com soma 120.',
      'a linha de TI, com soma 100, e a de RH, com soma nula.',
      'só a linha de setor nulo, com soma 120, pois a de TI é nula.',
      'nenhuma linha, pois todo grupo tem algum valor nulo.',
    ],
    certa: 'B',
    porque: 'No GROUP BY, os nulos formam um único grupo, e 50 + 70 dá 120. A SUM ignora valores nulos, por isso TI soma 100, e não nulo. Em RH só há nulo, a soma é nula, e a comparação do HAVING fica desconhecida, o que descarta o grupo. Responder só TI é supor que o grupo de setor nulo não existe.',
  },
  {
    nivel: 'Fácil', licoes: [7],
    enunciado: 'O analista Raul quer listar as varas com mais de 100 processos. O PostgreSQL recusou o comando a seguir, com a mensagem de que funções de agregação não são permitidas no WHERE.',
    codigo: `SELECT vara, COUNT(*)
FROM processo
WHERE COUNT(*) > 100
GROUP BY vara;`,
    comando: 'Para corrigir o comando, Raul deve',
    alternativas: [
      'retirar o WHERE e pôr HAVING COUNT(*) > 100 após o GROUP BY.',
      'manter o WHERE e trocar COUNT(*) por COUNT(vara) na condição.',
      'mover o WHERE, sem alterá-lo, para depois do GROUP BY.',
      'manter o WHERE e retirar o GROUP BY do comando.',
      'trocar a palavra WHERE por ON, sem mudar a ordem das cláusulas.',
    ],
    certa: 'A',
    porque: 'O WHERE filtra linhas antes de os grupos existirem, por isso não conhece a contagem. O HAVING é avaliado depois do GROUP BY e filtra os grupos. Trocar COUNT(*) por COUNT(vara) mantém uma agregação no WHERE. A sintaxe não aceita WHERE depois do GROUP BY, e ON só serve para condição de junção.',
  },
  {
    nivel: 'Médio', licoes: [8],
    enunciado: 'A tabela entrada guarda os processos recebidos por vara em cada mês.',
    codigo: `vara | mes | qtd
A    | 1   | 40
A    | 2   | 55
B    | 1   | 30
B    | 2   | 25

SELECT vara, mes,
  qtd - LAG(qtd) OVER (PARTITION BY vara
                       ORDER BY mes) AS dif
FROM entrada
ORDER BY vara, mes;`,
    comando: 'Os valores da coluna dif, na ordem de saída, são',
    alternativas: ['0, 15, 0 e −5.', 'NULL, 15, −25 e −5.', '−15, NULL, 5 e NULL.', 'NULL, 15, NULL e −5.', '40, 15, 30 e −5.'],
    certa: 'D',
    porque: 'LAG traz o valor da linha anterior da mesma partição. No primeiro mês de cada vara não há linha anterior, o LAG devolve nulo e a subtração também fica nula. Nos outros, as contas são 55 − 40 = 15 e 25 − 30 = −5. O valor −25 compararia a vara B com a vara A, o que o PARTITION BY impede. A sequência iniciada por −15 seria a de LEAD.',
  },
  {
    nivel: 'Difícil', licoes: [8],
    enunciado: 'Considere a tabela processo e a consulta a seguir.',
    codigo: `id | vara | ativo | valor
1  | A    | 0     | 900
2  | A    | 1     | 500
3  | A    | 1     | 400
4  | A    | 1     | 400
5  | A    | 1     | 100
6  | B    | 1     | 300
7  | B    | 1     | 300
8  | B    | 1     | 200
9  | C    | 1     | 50

SELECT COUNT(*) FROM (
  SELECT id, RANK() OVER (
    PARTITION BY vara ORDER BY valor DESC) AS r
  FROM processo
  WHERE ativo = 1) t
WHERE r <= 2;`,
    comando: 'O valor retornado e o que se obteria com DENSE_RANK no lugar de RANK são, respectivamente,',
    alternativas: ['5 e 5.', '6 e 6.', '6 e 7.', '7 e 6.', '7 e 7.'],
    certa: 'C',
    porque: 'O WHERE interno retira o processo 1 antes do cálculo da janela. Com RANK, a vara A recebe 1, 2, 2 e 4; a B recebe 1, 1 e 3; a C recebe 1. São 3 + 2 + 1 = 6 linhas até a posição 2. Com DENSE_RANK, a B recebe 1, 1 e 2, e o total sobe para 7. O valor 5 viria de ROW_NUMBER, que não repete posição.',
  },
  {
    nivel: 'Médio', licoes: [9],
    enunciado: 'Duas sessões do sistema de depósitos executam, no PostgreSQL, os comandos na ordem indicada.',
    codigo: `Tempo | Sessão 1         | Sessão 2
t1    | BEGIN;           |
t2    |                  | BEGIN;
t3    | UPDATE conta 1   |
t4    |                  | UPDATE conta 2
t5    | UPDATE conta 2   |
t6    |                  | UPDATE conta 1`,
    comando: 'Sobre o que ocorre depois de t6 e a forma de prevenir o caso, é correto afirmar que',
    alternativas: [
      'as duas sessões esperam sem prazo, e o nível READ UNCOMMITTED eliminaria a espera.',
      'a sessão 2 lê dado não confirmado, e o nível SERIALIZABLE eliminaria a leitura.',
      'as duas gravações se completam, e uma coluna de versão evitaria a sobreposição.',
      'o SGBD cancela as duas transações, e um SAVEPOINT em cada uma evitaria o impasse.',
      'o SGBD cancela uma das transações, e alterar as contas sempre na mesma ordem evitaria o impasse.',
    ],
    certa: 'E',
    porque: 'Em t5 a sessão 1 espera a 2, e em t6 a sessão 2 passa a esperar a 1. A espera em círculo é um deadlock, e o SGBD cancela uma das transações para a outra seguir. Se todas alterarem primeiro a conta 1 e depois a conta 2, o círculo não se forma. Mudar o nível de isolamento não retira o bloqueio de quem grava a mesma linha.',
  },
  {
    nivel: 'Médio', licoes: [9],
    enunciado: 'Em uma mesma transação, um relatório lê duas vezes o valor da guia 88, e as duas leituras precisam ser iguais. O relatório também repete a busca de guias da comarca, e é aceitável que surjam guias novas na segunda busca.',
    comando: 'De acordo com o padrão SQL, o nível de isolamento menos restritivo que atende ao relatório é',
    alternativas: ['READ UNCOMMITTED.', 'READ COMMITTED.', 'REPEATABLE READ.', 'SERIALIZABLE.', 'READ COMMITTED, com SAVEPOINT entre as leituras.'],
    certa: 'C',
    porque: 'O relatório não tolera leitura não repetível, mas tolera leitura fantasma. No padrão SQL, REPEATABLE READ evita a primeira e ainda admite a segunda. READ COMMITTED permite que a guia mude entre as leituras, e o SAVEPOINT não altera isso, pois só marca um ponto de retorno. SERIALIZABLE atende, mas é mais restritivo que o necessário.',
  },
  {
    nivel: 'Médio', licoes: [10],
    enunciado: 'No PostgreSQL, a tabela processo tem as linhas (1, ativo), (2, ativo) e (3, suspenso).',
    codigo: `CREATE VIEW proc_ativo AS
  SELECT id, situacao FROM processo
  WHERE situacao = 'ativo'
WITH CHECK OPTION;

UPDATE proc_ativo
SET situacao = 'arquivado' WHERE id = 1;`,
    comando: 'O comando UPDATE é',
    alternativas: [
      'rejeitado, pois a linha deixaria de atender ao filtro da view.',
      'rejeitado, pois uma view não aceita comandos de gravação.',
      'aceito, e a linha 1 some da view, mas continua na tabela.',
      'aceito na view, sem efeito sobre os dados da tabela processo.',
      'aceito, e a linha 1 segue visível na view até o próximo REFRESH.',
    ],
    certa: 'A',
    porque: 'A cláusula WITH CHECK OPTION rejeita a gravação que deixaria a linha fora do filtro da view. Sem ela, o comando seria aceito, e a linha 1 sumiria da view e continuaria na tabela. Views simples, sobre uma só tabela, aceitam UPDATE, e a gravação vai para a tabela de origem. REFRESH só existe para view materializada.',
  },
  {
    nivel: 'Fácil', licoes: [10],
    enunciado: [
      'Sobre triggers, avalie se as afirmativas a seguir são verdadeiras (V) ou falsas (F).',
      '( ) Um trigger BEFORE por linha pode ajustar os valores antes que sejam gravados.',
      '( ) No trigger de DELETE, os valores da linha excluída são lidos em NEW.',
      '( ) A aplicação executa o trigger por meio do comando CALL.',
    ],
    comando: 'A sequência correta é',
    alternativas: ['V – V – F.', 'F – V – F.', 'F – F – V.', 'V – F – F.', 'V – F – V.'],
    certa: 'D',
    porque: 'O trigger BEFORE roda antes da gravação e pode mudar a linha. No DELETE só há valores antigos, que ficam em OLD, porque NEW traz valores que serão gravados. Ninguém chama um trigger diretamente: ele dispara com o evento na tabela. O comando CALL serve para executar procedures.',
  },
  {
    nivel: 'Difícil', licoes: [11],
    enunciado: 'No PostgreSQL, a tabela distribuicao tem milhões de linhas e muitas colunas. A analista Jade quer um índice B-tree que permita ir direto ao trecho da vara, entregar as linhas já ordenadas e responder sem ler a tabela.',
    codigo: `SELECT numero, data_dist
FROM distribuicao
WHERE vara_id = 3
ORDER BY data_dist;`,
    comando: 'O índice que reúne as três vantagens tem as colunas',
    alternativas: [
      '(vara_id, data_dist)',
      '(vara_id, data_dist) INCLUDE (numero)',
      '(vara_id) INCLUDE (data_dist, numero)',
      '(data_dist, vara_id) INCLUDE (numero)',
      '(numero, vara_id, data_dist)',
    ],
    certa: 'B',
    porque: 'Com vara_id na frente, a igualdade delimita um trecho contínuo, e dentro dele as entradas já estão em ordem de data_dist. O INCLUDE acrescenta numero, e o índice passa a cobrir a consulta. Sem numero, é preciso ir à tabela. Com data_dist só no INCLUDE, a coluna não participa da ordem, e resta ordenar. Com data_dist ou numero na frente, as linhas da vara ficam espalhadas pelo índice.',
  },
  {
    nivel: 'Difícil', licoes: [12],
    enunciado: 'No PostgreSQL, a tabela mov é particionada por faixa na coluna data, do tipo DATE, como a seguir.',
    codigo: `CREATE TABLE m2024 PARTITION OF mov
  FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');
CREATE TABLE m2025 PARTITION OF mov
  FOR VALUES FROM ('2025-01-01') TO ('2026-01-01');
CREATE TABLE m2026 PARTITION OF mov
  FOR VALUES FROM ('2026-01-01') TO ('2027-01-01');

INSERT INTO mov (id, data) VALUES (1, '2026-01-01');

SELECT COUNT(*) FROM mov
WHERE data BETWEEN '2025-06-01' AND '2025-12-31';`,
    comando: 'A partição que recebe a linha inserida e as partições lidas pela consulta, com partition pruning, são, respectivamente,',
    alternativas: ['m2025; m2025 e m2026.', 'm2025; só m2025.', 'm2026; m2024, m2025 e m2026.', 'm2026; m2025 e m2026.', 'm2026; só m2025.'],
    certa: 'E',
    porque: 'No PostgreSQL, o limite inferior da faixa é incluído e o superior é excluído. O dia 2026-01-01 não cabe em m2025 e vai para m2026. O filtro usa a chave de partição e só abrange datas de 2025, então o SGBD descarta as outras duas partes. Quem grava a linha em m2025 trata o limite superior como incluído.',
  },
  {
    nivel: 'Fácil', licoes: [13],
    enunciado: [
      'Associe cada SGBD ao recurso que lhe é próprio.',
      '1. PostgreSQL',
      '2. Oracle',
      '3. SQL Server',
      '4. MySQL',
      '( ) SELECT TOP (10) numero FROM processo',
      '( ) INSERT … ON DUPLICATE KEY UPDATE …',
      '( ) INSERT … ON CONFLICT (id) DO UPDATE …',
      '( ) seq_processo.NEXTVAL',
    ],
    comando: 'A relação correta, na ordem apresentada, é',
    alternativas: ['3 – 1 – 4 – 2.', '2 – 4 – 1 – 3.', '3 – 4 – 1 – 2.', '4 – 3 – 1 – 2.', '3 – 4 – 2 – 1.'],
    certa: 'C',
    porque: 'TOP limita linhas no SQL Server. Para inserir ou atualizar, o MySQL usa ON DUPLICATE KEY UPDATE, e o PostgreSQL usa ON CONFLICT. No Oracle, o próximo valor da sequência é obtido com o nome dela seguido de .NEXTVAL. A troca mais comum é entre as duas formas de inserir ou atualizar.',
  },
  {
    nivel: 'Médio', licoes: [14],
    enunciado: 'No MongoDB, a capa do processo mostra sempre as partes, que são poucas. As movimentações crescem sem limite e aparecem em outra tela, por período. O analista Breno vai definir as coleções.',
    comando: 'Seguindo as recomendações de modelagem de documentos, Breno deve',
    alternativas: [
      'aninhar as partes no processo e pôr as movimentações em coleção própria, com referência ao processo.',
      'aninhar no documento do processo as partes e também as movimentações, em dois vetores.',
      'aninhar as movimentações no processo e pôr as partes em coleção própria, com referência ao processo.',
      'pôr partes e movimentações em coleções próprias e reuni-las com $lookup sempre que a capa for aberta.',
      'criar uma coleção para cada processo, com um documento para cada parte e para cada movimentação.',
    ],
    certa: 'A',
    porque: 'O que é lido junto e tem tamanho limitado fica aninhado, caso das partes na capa. O que cresce sem limite vai para outra coleção, por referência, caso das movimentações. Aninhar as movimentações faria o documento crescer sem parar e pesaria na leitura da capa. Separar as partes obrigaria a uma junção a cada abertura, sem necessidade.',
  },
  {
    nivel: 'Médio', licoes: [14],
    enunciado: [
      'Sobre bancos NoSQL, analise as afirmativas a seguir.',
      'I. No MongoDB, a alteração de vários campos de um mesmo documento, em uma única operação, é atômica.',
      'II. No Cassandra, são as colunas de clustering que definem em qual nó a linha é gravada.',
      'III. No Cassandra, é aceitável repetir os mesmos dados em duas tabelas para atender a consultas diferentes.',
    ],
    comando: 'Está correto o que se afirma em',
    alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'II e III, apenas.'],
    certa: 'D',
    porque: 'No MongoDB, a operação em um documento ocorre por inteiro ou não ocorre, então a I é correta. A II troca os papéis: a chave de partição define o nó, e as colunas de clustering definem a ordem dentro da partição. A III é correta, porque no Cassandra cada tabela é desenhada a partir de uma consulta.',
  },
  {
    nivel: 'Médio', licoes: [15],
    enunciado: 'Uma tabela com a extensão pgvector guarda o vetor emb = (6, 8). A consulta usa o vetor q = (3, 4).',
    codigo: `SELECT emb <-> q, emb <=> q, emb <#> q
FROM trecho;`,
    comando: 'Os valores calculados são, respectivamente,',
    alternativas: ['0, 5 e −50.', '5, 0 e −50.', '5, 0 e 50.', '5, 1 e −50.', '7, 0 e 50.'],
    certa: 'B',
    porque: 'O operador <-> dá a distância L2: a diferença é (3, 4), cujo tamanho é 5. O operador <=> dá a distância de cosseno. Os vetores têm a mesma direção, a similaridade é 1, e a distância é 1 − 1 = 0. O operador <#> dá o produto interno com sinal trocado: 18 + 32 = 50, logo −50. Responder 1 no segundo valor confunde distância com similaridade.',
  },
]

export default treino

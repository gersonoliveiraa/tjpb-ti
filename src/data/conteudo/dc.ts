import { licao, missao, type TrilhaEscrita } from '../construtor'

const EDITAL = { nome: 'Edital nº 01/2026 do TJPB, item 10', url: 'https://conhecimento.fgv.br/concursos/tjpb26' }

const trilha: TrilhaEscrita = {
  id: 'dc',
  modulos: [
    {
      titulo: 'A prova discursiva por dentro', tituloCurto: 'Regras e estrutura',
      fases: [
        licao({
          titulo: 'As regras do estudo de caso', rotulo: 'Regras do edital', incidencia: 'alta', edital: ['DC1'], fonte: EDITAL,
          dicas: ['Quem conhece as regras não perde ponto de graça.', 'Pense no que zera a prova.'],
          resumo: `
A discursiva é **um estudo de caso** sobre os conhecimentos específicos do cargo. Vale **40 pontos** e a resposta tem até **30 linhas**.

## Os números que decidem
| Regra | Valor |
| Pontos da discursiva | 40 |
| Mínimo para passar | 60%, ou seja, 24 pontos |
| Pontos da objetiva | 60 |
| Mínimo na objetiva | 60%, ou seja, 36 pontos |
| Discursivas corrigidas no seu cargo | até a 100ª posição |

A prova é feita no **mesmo dia e horário** da objetiva: das 13h às 18h de 24/01/2027. São 5 horas para 60 questões, o cartão e o texto. O limite de posições não se aplica a quem concorre às vagas reservadas e alcança a nota mínima da sua modalidade.

## O que o edital pede
- análise crítica do contexto;
- identificação dos problemas;
- aplicação dos conhecimentos teóricos e das normas;
- proposta de solução ou encaminhamento.

## O que zera a prova
- não haver texto;
- fugir do tema ou do formato pedido;
- texto ilegível, em desenhos, em versos ou em outro idioma;
- escrever com caneta que não seja **azul ou preta**;
- copiar texto de outro autor;
- qualquer sinal que **identifique o candidato**;
- conteúdo técnico plenamente incorreto.

> Pegadinha FGV: assinar o texto técnico, mesmo com nome inventado, é identificação. Se o caso pedir um parecer, termine sem assinatura.

Nada de consulta: não há legislação de apoio. Leve de cabeça os números das normas principais.
`,
          lacunas: [
            ['A prova discursiva vale [[40]] pontos, e é preciso fazer ao menos [[24]] para ser aprovado nela.', ['60', '36', '20', '30']],
            ['A resposta ao estudo de caso deve ter no máximo [[30]] linhas.', ['20', '40', '60', '50']],
            ['Recebe nota [[zero]] o texto que traz sinal capaz de [[identificar]] o candidato.', ['mínima', 'parcial', 'avaliar', 'confundir']],
            ['No cargo de Desenvolvimento de Sistemas, são corrigidas as discursivas até a [[100ª]] posição da ampla concorrência.', ['50ª', '300ª', '10ª', '200ª']],
            ['O texto precisa ser escrito com caneta de tinta azul ou [[preta]].', ['vermelha', 'verde', 'transparente']],
          ],
        }),
        licao({
          titulo: 'Leitura do caso e dos comandos', rotulo: 'Ler o caso', incidencia: 'alta', edital: ['DC1'],
          dicas: ['Cada verbo do enunciado vale ponto.', 'Primeiro o comando, depois a história.'],
          resumo: `
O corretor usa um **espelho**: uma lista de itens com pontos. O texto bonito que não toca no item não pontua. Por isso, leia para descobrir o espelho.

## Ordem de leitura
1. Leia o **comando** e os itens pedidos. Conte quantos são.
2. Leia a situação e **sublinhe** cada fato estranho: ele costuma apontar um problema.
3. Ligue cada fato a um conceito técnico.
4. Só então monte o esqueleto.

## O que cada verbo pede
| Verbo | O que entregar |
| Identifique, aponte | o nome técnico do problema |
| Explique | a causa e o mecanismo |
| Analise, avalie | prós, contras e uma conclusão |
| Compare, diferencie | semelhanças e diferenças pelo mesmo critério |
| Proponha | solução concreta, com o passo e o efeito |
| Fundamente | a norma, o princípio ou o padrão |

## Fatos que apontam conceitos
- “publicados juntos”: alto acoplamento;
- “uma consulta para cada registro”: problema N+1;
- “montada por concatenação”: injeção de SQL;
- “só soubemos quando ligaram”: falta de observabilidade;
- “entregou tudo no fim”: falta de entrega incremental.

> Pegadinha FGV: responder a três dos quatro itens pedidos. O item esquecido vale tanto quanto os outros. Numere os itens no rascunho e risque cada um ao escrever.

Se o comando traz “dois problemas”, escreva exatamente dois, os mais claros. Um terceiro errado gasta linhas e pode contradizer o texto.
`,
          lacunas: [
            ['A lista de itens com pontos que o corretor segue é chamada de [[espelho]].', ['rascunho', 'comando', 'caderno', 'recurso']],
            ['O verbo “identifique” pede o [[nome técnico]] do problema, enquanto “proponha” pede uma [[solução concreta]].', ['opinião pessoal', 'comparação histórica', 'citação literal']],
            ['Na leitura do caso, comece pelo [[comando]] e só depois leia a situação.', ['primeiro parágrafo', 'final da folha', 'título']],
            ['No enunciado, “uma consulta para cada registro” aponta o problema [[N+1]].', ['de deadlock', 'de alta coesão', 'de normalização']],
            ['No enunciado, “a consulta é montada por concatenação” aponta [[injeção de SQL]].', ['força bruta', 'negação de serviço', 'falha de disponibilidade']],
          ],
        }),
        licao({
          titulo: 'O esqueleto de quatro parágrafos', rotulo: 'Esqueleto', incidencia: 'alta', edital: ['DC1'],
          dicas: ['Um item pedido, um parágrafo.', 'O texto começa pela resposta, não pela introdução.'],
          resumo: `
Trinta linhas somem rápido: cabem cerca de **2.000 a 2.300 letras**. Não há espaço para introdução genérica.

## Divisão das linhas
Reparta as linhas pelo **peso de cada item**. Se os pesos não aparecem, divida por igual. Para quatro itens:

| Parágrafo | Conteúdo | Linhas |
| 1 | problemas do caso, com causa e consequência | 7 |
| 2 | solução principal, com os passos | 9 |
| 3 | complemento: segurança, dados ou integração | 7 |
| 4 | norma, forma de medir e fecho | 6 |

Sobra uma linha para ajuste.

## A frase que pontua
Use o molde **conceito + causa + efeito no caso**:

- Fraco: “O sistema tem problemas de desempenho.”
- Forte: “Falta índice na coluna data, por isso o banco percorre a tabela inteira a cada consulta.”

E, para a solução, **o que + como + resultado**:

- Fraco: “Deve-se melhorar a arquitetura.”
- Forte: “Um circuit breaker interrompe as chamadas ao banco conveniado enquanto ele falha, o que mantém as outras funções no ar.”

## Conectivos que organizam
- causa: porque, já que, uma vez que;
- consequência: por isso, assim, de modo que;
- oposição: porém, no entanto;
- ordem: primeiro, em seguida, por fim.

> Pegadinha FGV: lista de tópicos soltos. O edital pede um texto. Use parágrafos com frases completas, na ordem dos itens do comando.

Não repita o enunciado. Cite só o fato do caso que prova o seu argumento.
`,
          lacunas: [
            ['A frase que aponta o problema segue o molde conceito, [[causa]] e efeito no caso.', ['opinião', 'saudação', 'título', 'data']],
            ['As linhas devem ser divididas conforme o [[peso]] de cada item pedido.', ['tamanho', 'título', 'gosto']],
            ['O texto deve seguir a mesma [[ordem]] dos itens do comando, em [[parágrafos]] com frases completas.', ['cor', 'tópicos soltos', 'versos', 'tabelas'], { titulo: 'Forma do texto' }],
            ['Os conectivos “por isso” e “de modo que” indicam [[consequência]]; “porém” indica [[oposição]].', ['condição', 'comparação', 'finalidade']],
            ['Em vez de uma introdução genérica, o primeiro parágrafo já deve apresentar os [[problemas]] do caso.', ['agradecimentos', 'conceitos históricos', 'dados do candidato']],
          ],
        }),
        missao({
          titulo: 'Regras e técnica', rotulo: 'Regras e técnica', nivel: 'Fácil', dicas: ['O edital responde. Lembre os números.', 'Procure a alternativa que entrega o que o verbo pede.'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'Joana, candidata ao cargo de Analista Judiciário – Desenvolvimento de Sistemas do TJPB, obteve 38 pontos na prova objetiva, ficou na 62ª posição da ampla concorrência e fez 23 pontos na discursiva.',
              comando: 'Com base no edital, é correto afirmar que Joana foi',
              alternativas: ['aprovada nas duas provas, pois a soma das notas passou de 60 pontos.', 'eliminada na objetiva, pois o mínimo é de 40 pontos.', 'reprovada na discursiva, pois o mínimo é de 24 pontos.', 'aprovada na discursiva, pois o mínimo é de 20 pontos.', 'excluída da correção da discursiva, pois só são corrigidas as provas até a 50ª posição.'],
              certa: 'C',
              porque: 'A discursiva vale 40 pontos e exige 60%, o que dá 24. Com 23, Joana não alcança o mínimo. Na objetiva, 38 supera os 36 exigidos, e a 62ª posição está dentro do limite de 100 do cargo. As notas mínimas são cobradas em cada prova, e não na soma.',
            },
            {
              licoes: [1],
              enunciado: 'Quatro candidatos entregaram a prova discursiva nas situações a seguir. Ana escreveu com caneta preta. Bruno assinou o parecer com o próprio nome. Célia respondeu com um diagrama, sem texto. Davi usou lápis.',
              comando: 'De acordo com o edital, corre risco de receber nota zero o texto de',
              alternativas: ['Bruno, Célia e Davi.', 'Célia, apenas.', 'Ana e Davi, apenas.', 'Célia e Davi, apenas.', 'Ana, Bruno e Célia.'],
              certa: 'A',
              porque: 'O edital zera o texto com sinal que possibilite identificação, o desenvolvido em forma de desenhos e o que não for escrito com caneta azul ou preta. Assinar o parecer identifica o candidato, e até um nome inventado é arriscado. Ana usou caneta permitida.',
            },
            {
              licoes: [2],
              enunciado: 'Um item da prova pede: “Explique por que a tela demora a abrir”. O caso informa que o ORM faz uma consulta para listar processos e mais uma para cada processo.',
              comando: 'A resposta que melhor atende ao verbo do comando é',
              alternativas: ['“O sistema apresenta sérios problemas de desempenho, que precisam ser resolvidos com urgência.”', '“Recomenda-se adquirir um servidor com mais memória e processadores mais modernos.”', '“O ORM é uma tecnologia que faz o mapeamento entre objetos e tabelas de um banco relacional.”', '“A tela demora por causa do problema N+1: cada processo listado gera outra ida ao banco, e o tempo cresce com a lista.”', '“O tribunal deve treinar a equipe e revisar as suas práticas de desenvolvimento.”'],
              certa: 'D',
              porque: '“Explique” pede a causa e o mecanismo. A resposta certa nomeia o problema, diz como ele surge e liga o fato ao efeito visto na tela. As demais repetem o enunciado, propõem solução sem explicar ou trazem conceito solto.',
            },
            {
              licoes: [3],
              enunciado: 'Um candidato tem 30 linhas para responder a quatro itens. O comando informa que os itens valem 15, 10, 10 e 5 pontos.',
              comando: 'A divisão de linhas mais adequada é, respectivamente,',
              alternativas: ['5, 5, 5 e 15.', '20, 4, 3 e 3.', '7, 7, 8 e 8.', '4, 8, 8 e 10.', '11, 8, 7 e 4.'],
              certa: 'E',
              porque: 'As linhas acompanham o peso de cada item. O item de 15 pontos recebe a maior parte, os de 10 ficam parecidos e o de 5 recebe pouco. Dividir por igual desperdiça espaço no item menor, e concentrar 20 linhas em um deles deixa os outros sem desenvolvimento.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Repertório para qualquer caso', tituloCurto: 'Repertório',
      fases: [
        licao({
          titulo: 'Problemas e soluções que se repetem', rotulo: 'Repertório técnico', incidencia: 'alta', edital: ['DC1'],
          dicas: ['Decore pares: sintoma e remédio.', 'Nomeie o padrão. O nome vale ponto.'],
          resumo: `
Quase todo estudo de caso de desenvolvimento mistura arquitetura, dados, segurança e entrega. Tenha pares prontos de **sintoma e remédio**.

| Sintoma no caso | Conceito | Remédio |
| uma mudança para tudo | alto acoplamento | serviços ou módulos por capacidade de negócio |
| dependência lenta derruba o resto | falta de isolamento | timeout e circuit breaker |
| pico de acessos | acoplamento temporal | fila de mensagens e escala horizontal |
| mensagem processada duas vezes | falta de idempotência | chave única por operação |
| consulta lenta | varredura completa | índice adequado e plano de execução |
| leitura repetida | carga desnecessária | cache com prazo de validade |
| falha só em produção | ambientes diferentes | contêiner e infraestrutura como código |
| queda ao publicar | implantação sem retorno | blue-green ou canário |
| usuário avisa da queda | falta de observabilidade | métricas, logs, rastreamento e alertas |

## Como migrar um legado
O padrão **Strangler Fig** troca o sistema aos poucos. Uma fachada recebe as requisições e desvia, função por função, para os serviços novos. O legado encolhe até ser desligado. É o oposto da troca total de uma vez, que concentra o risco.

## Sempre diga o preço
Toda solução tem custo. Uma frase sobre ele mostra análise crítica:

- microsserviços trazem **consistência eventual** e operação mais complexa;
- índice acelera a leitura e **encarece a escrita**;
- cache pode entregar **dado desatualizado**.

> Pegadinha FGV: propor microsserviços para tudo. Se o caso traz equipe pequena e sistema simples, um monólito modular responde melhor.
`,
          lacunas: [
            ['Para uma dependência externa lenta não derrubar o sistema, use timeout e [[circuit breaker]].', ['índice composto', 'normalização', 'compilação estática']],
            ['A troca gradual do legado, com uma fachada que desvia as rotas, é o padrão [[Strangler Fig]].', ['Singleton', 'Blue-green', 'Observer']],
            ['Se a mesma mensagem pode chegar duas vezes, o consumidor precisa ser [[idempotente]].', ['síncrono', 'monolítico', 'temporário']],
            ['Ao propor um índice, registre o seu custo: ele acelera a [[leitura]] e encarece a [[escrita]].', ['compilação', 'autenticação', 'publicação']],
            ['Quando cada serviço tem o seu banco, a consistência entre eles costuma ser [[eventual]].', ['imediata', 'opcional', 'manual']],
          ],
        }),
        licao({
          titulo: 'Normas para fundamentar', rotulo: 'Normas de bolso', incidencia: 'média', edital: ['DC1'],
          fonte: { nome: 'Atos do CNJ', url: 'https://atos.cnj.jus.br/' },
          dicas: ['Uma norma bem citada vale mais que cinco decoradas.', 'Ligue o número da norma ao assunto.'],
          resumo: `
O edital pede fundamento em conhecimentos teóricos e **normativos**. Leve uma frase pronta de cada norma. O detalhe está na trilha Governança, Regulação e Leis.

| Assunto do caso | Norma | Frase pronta |
| dados pessoais, vazamento | Lei 13.709/2018 (LGPD) | segurança desde a concepção (art. 46); aviso à autoridade nacional e ao titular (art. 48) |
| processo eletrônico, reuso | Resolução CNJ 335/2020 | institui a PDPJ-Br e exige microsserviços, nuvem e interoperabilidade |
| ataque, resposta | Resolução CNJ 396/2021 | estratégia de segurança cibernética; toda corte deve ter ETIR |
| planejamento de TI | Resolução CNJ 370/2021 | estratégia nacional de TIC do Judiciário (ENTIC-JUD) |
| contratação | Resolução CNJ 468/2022 | planejamento, seleção do fornecedor e gestão do contrato |
| inteligência artificial | Resolução CNJ 615/2025 | supervisão humana, transparência e classificação de risco |
| guarda de registros de acesso | Lei 12.965/2014 (Marco Civil) | provedor de aplicações guarda registros de acesso por 6 meses (art. 15) |

## Como citar
- Cite o **número e o assunto**. O artigo só entra se você tiver certeza.
- Ligue a norma ao caso: “Como os dados de saúde vazaram, o art. 48 da LGPD obriga o controlador a comunicar…”.
- Uma citação por item basta.

> Pegadinha FGV: citar a Resolução 332/2020 para inteligência artificial. Ela foi revogada pela Resolução 615/2025.

Errou o número? O risco é alto. Na dúvida, escreva “a resolução do CNJ sobre…” e siga.
`,
          lacunas: [
            ['A Resolução CNJ nº 335/2020 instituiu a [[PDPJ-Br]], e a de nº 396/2021 trata de [[segurança cibernética]].', ['ENTIC-JUD', 'contratações de TI', 'acessibilidade digital']],
            ['O uso de inteligência artificial no Judiciário segue a Resolução CNJ nº [[615/2025]].', ['332/2020', '468/2022', '370/2021']],
            ['Pela LGPD, o [[controlador]] comunica à autoridade nacional e ao [[titular]] o incidente com risco ou dano relevante.', ['encarregado', 'operador', 'fornecedor']],
            ['As contratações de solução de TI seguem três fases: planejamento da contratação, [[seleção do fornecedor]] e [[gestão do contrato]].', ['teste de aceitação', 'auditoria externa', 'pagamento antecipado']],
            ['A equipe que trata incidentes de segurança cibernética nos tribunais é a [[ETIR]].', ['PDPJ', 'CTIC', 'LGPD']],
          ],
        }),
        licao({
          titulo: 'Escrita, tempo e revisão', rotulo: 'Tempo e revisão', incidencia: 'alta', edital: ['DC1'],
          dicas: ['Rascunho curto, texto limpo.', 'Reserve o tempo do cartão de respostas.'],
          resumo: `
São **5 horas** para tudo. Sem plano, a discursiva fica para os últimos 30 minutos.

## Um plano de tempo
| Etapa | Duração |
| Ler o caso e anotar ideias | 10 min |
| Questões objetivas, primeira passada | 2h50 |
| Esqueleto e texto da discursiva | 60 min |
| Questões em dúvida | 30 min |
| Cartão de respostas e revisão | 30 min |

Ler o caso **no começo** ajuda: as questões objetivas podem lembrar conceitos úteis, e a cabeça trabalha no tema enquanto você resolve o resto.

## Rascunho em 10 minutos
1. Escreva os itens pedidos, numerados.
2. Em cada um, anote de 2 a 4 palavras-chave técnicas.
3. Marque a norma que entra e onde entra.
4. Passe a limpo direto, sem escrever o texto duas vezes.

## Revisão em cinco perguntas
- Respondi a **todos** os itens, na ordem?
- Cada problema tem causa e efeito?
- Cada solução diz o que fazer e o que melhora?
- Há **sigla sem explicação** na primeira vez?
- A letra está legível e não há assinatura?

## Português que tira ponto
- concordância com sujeito distante: “A falta de índices **causa** lentidão”;
- “onde” só para lugar. Para o resto, use “em que”;
- “através de” no sentido de meio: prefira “por meio de”;
- frases de mais de três linhas: divida.

> Pegadinha FGV: termos em inglês sem necessidade. Use o consagrado (cache, commit), mas prefira “implantação” a “deploy” quando couber.
`,
          lacunas: [
            ['Na primeira vez em que uma [[sigla]] aparece, escreva o seu significado.', ['vírgula', 'data', 'pergunta', 'rasura']],
            ['Para indicar meio ou instrumento, prefira “[[por meio de]]”.', ['onde', 'face a', 'a nível de']],
            ['Na frase “A falta de índices [[causa]] lentidão”, o verbo concorda com o [[núcleo]] do sujeito.', ['causam', 'complemento', 'adjunto', 'último nome']],
            ['O rascunho deve trazer só os itens numerados e poucas [[palavras-chave]] em cada um.', ['frases completas', 'citações longas', 'assinaturas']],
            ['Vale ler o caso logo no [[começo]] da prova, antes das questões objetivas.', ['fim', 'dia seguinte', 'intervalo']],
          ],
        }),
        missao({
          titulo: 'Repertório aplicado', rotulo: 'Do caso à solução', nivel: 'Médio', dicas: ['Ligue o sintoma ao conceito antes de ler as alternativas.', 'Toda boa solução diz o seu custo.'],
          questoes: [
            {
              licoes: [4],
              enunciado: 'Um caso informa: “Quando o serviço de consulta de CEP de um parceiro fica lento, todas as telas do sistema do tribunal deixam de responder, inclusive as que não usam endereço”.',
              comando: 'Em um texto técnico, o problema e a medida mais diretamente ligada a ele são, respectivamente,',
              alternativas: ['falta de isolamento de falhas; timeout com circuit breaker.', 'baixa coesão dos dados; normalização até a terceira forma normal.', 'falta de autenticação; adoção de OAuth 2.0 com o parceiro.', 'dado duplicado; criação de índice na coluna do CEP.', 'ausência de testes; adoção de desenvolvimento guiado por testes.'],
              certa: 'A',
              porque: 'A dependência lenta prende as threads e contamina funções sem relação com ela: falta isolamento de falhas. O timeout limita a espera, e o circuit breaker interrompe as chamadas enquanto o parceiro falha. Índice, normalização e autenticação não mudam o efeito de um serviço externo lento.',
            },
            {
              licoes: [4],
              enunciado: 'Uma corte com três desenvolvedores mantém um sistema interno simples, usado por 40 pessoas. O caso pede a avaliação da proposta de dividi-lo em 25 microsserviços.',
              comando: 'A análise tecnicamente mais adequada é a de que a proposta',
              alternativas: ['deve ser aceita, pois microsserviços eliminam a necessidade de testes de integração.', 'deve ser aceita, pois um banco por serviço garante consistência imediata entre os dados.', 'deve ser recusada, pois a arquitetura de microsserviços é incompatível com a computação em nuvem.', 'traria um custo de operação e de consistência distribuída desproporcional; um monólito modular atende melhor.', 'traria ganho de desempenho certo, já que as chamadas de rede são mais rápidas que as locais.'],
              certa: 'D',
              porque: 'A decisão pesa contexto: equipe pequena, sistema simples e poucos usuários não justificam rede, implantação e consistência distribuídas em 25 partes. O monólito modular mantém os limites entre módulos sem esse custo. Banco por serviço leva à consistência eventual, e chamada de rede é mais lenta que a local.',
            },
            {
              licoes: [5, 4],
              enunciado: 'Um estudo de caso descreve o uso, por um tribunal, de um sistema de inteligência artificial que sugere trechos de decisões, sem que ninguém confira o resultado.',
              comando: 'A fundamentação normativa mais adequada e vigente para tratar da falha descrita é a',
              alternativas: ['Resolução CNJ nº 468/2022, que exige o estudo técnico preliminar.', 'Resolução CNJ nº 332/2020, que segue em vigor para os sistemas generativos.', 'Resolução CNJ nº 615/2025, que prevê a supervisão humana das soluções.', 'Lei nº 12.965/2014, que obriga a guarda de registros de acesso.', 'Resolução CNJ nº 335/2020, que veda o uso de aprendizado de máquina.'],
              certa: 'C',
              porque: 'A Resolução nº 615/2025 trata do uso de inteligência artificial no Judiciário e tem a supervisão humana entre os fundamentos. Ela revogou a de nº 332/2020. A de nº 335/2020 faz o contrário do que se afirma: pede soluções adaptáveis ao aprendizado de máquina.',
            },
            {
              licoes: [6, 3],
              enunciado: 'Leia o trecho escrito por um candidato: “A ausência de índices nas tabelas mais consultadas causam lentidão, onde o banco precisa ler todas as linhas.”',
              comando: 'A reescrita que corrige os dois desvios gramaticais do trecho, sem mudar o sentido, é',
              alternativas: ['“A ausência de índices nas tabelas mais consultadas causam lentidão, pois o banco precisa ler todas as linhas.”', '“A ausência de índices nas tabelas mais consultadas causa lentidão, pois o banco precisa ler todas as linhas.”', '“As ausências de índices nas tabelas mais consultadas causa lentidão, porque o banco precisa ler todas as linhas.”', '“A ausência de índices nas tabelas mais consultadas causa lentidão, aonde o banco precisa ler todas as linhas.”', '“A ausência de índices nas tabelas mais consultadas causa lentidão, embora o banco precise ler todas as linhas.”'],
              certa: 'B',
              porque: 'O núcleo do sujeito é “ausência”, no singular, e pede “causa”. “Onde” só retoma lugar; a relação ali é de causa, marcada por “pois”. “Embora” criaria oposição e mudaria o sentido, e “aonde” mantém o desvio.',
            },
            {
              licoes: [6],
              enunciado: ['Ao terminar a discursiva, uma candidata tem dez minutos para revisar. Quanto às ações que protegem a sua nota, analise as afirmativas a seguir.', 'I. Conferir se todos os itens do comando foram respondidos.', 'II. Explicar o significado das siglas na primeira ocorrência.', 'III. Assinar o texto no final, para lhe dar caráter oficial.'],
              comando: 'Está correto o que se recomenda em',
              alternativas: ['I, apenas.', 'III, apenas.', 'II e III, apenas.', 'I, II e III.', 'I e II, apenas.'],
              certa: 'E',
              porque: 'Item sem resposta perde todos os pontos dele, e sigla sem explicação prejudica a clareza. Já a assinatura é um sinal que pode identificar a candidata e leva à nota zero.',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha

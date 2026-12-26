import { licao, missao, type TrilhaEscrita } from '../construtor'

const trilha: TrilhaEscrita = {
  id: 'es',
  modulos: [
    {
      titulo: 'Ciclo de vida e agilidade', tituloCurto: 'Ciclo de vida e ágil',
      fases: [
        licao({
          titulo: 'Ciclo de vida do software e seus modelos', rotulo: 'Modelos de ciclo de vida', incidencia: 'média', edital: ['ES1', 'FT6'],
          dicas: ['Veja se o cliente recebe algo útil no meio do caminho ou só no fim.', 'Procure a palavra que marca o modelo: fase, parte, versão ou risco.'],
          resumo: `
O **ciclo de vida de desenvolvimento** (SDLC, na sigla em inglês) reúne as atividades que levam o software da ideia à desativação. O modelo define a **ordem** e a **repetição** dessas atividades.

## Atividades comuns
Requisitos, análise e projeto, implementação, testes, implantação e manutenção. Todo modelo passa por elas, em arranjos diferentes.

## Modelos

| Modelo | Ideia central | Combina com |
| Cascata | fases em sequência, uma termina e outra começa | requisitos estáveis e conhecidos |
| Modelo V | cada fase de construção tem um nível de teste correspondente | sistemas com verificação rigorosa |
| Incremental | entrega o produto em partes prontas para uso | necessidade de uso antecipado |
| Iterativo | refaz e refina versões do produto em ciclos | requisitos que amadurecem com retorno |
| Espiral | ciclos guiados pela análise de riscos | projetos grandes e arriscados |
| Prototipagem | modelo rápido para esclarecer o que se quer | requisitos confusos |

- No **incremental**, cada entrega **acrescenta** função. No **iterativo**, cada ciclo **melhora** o que já existe. Os métodos ágeis juntam os dois.
- Na **espiral**, de Barry Boehm, cada volta passa por objetivos, análise de riscos, desenvolvimento com validação e planejamento da volta seguinte.
- No **modelo V**, o teste de unidade confere o projeto detalhado, o de integração confere a arquitetura, o de sistema confere a especificação e o de aceitação confere as necessidades do usuário.
- No **processo unificado (RUP)**, as fases são concepção, elaboração, construção e transição. Dentro delas há iterações.

## Efeito prático
Na cascata, o erro de requisito costuma aparecer tarde, nos testes ou na implantação, quando corrigir custa mais. Ciclos curtos antecipam o retorno do usuário e reduzem esse risco.

> Pegadinha FGV: dizer que a cascata é sempre errada. Com escopo pequeno, regras estáveis e requisitos fechados, ela é uma escolha coerente.

- Protótipo **descartável** serve para aprender e vai fora. Protótipo **evolutivo** vira o produto.
`,
          lacunas: [
            ['No modelo [[espiral]], cada volta inclui uma análise de [[riscos]] antes do desenvolvimento.', ['em cascata', 'em V', 'custos fixos', 'pontos de função'], { titulo: 'Modelos de processo' }],
            ['O modelo em [[cascata]] organiza as fases em sequência e funciona melhor quando os requisitos são [[estáveis]].', ['espiral', 'prototipagem', 'voláteis', 'desconhecidos']],
            ['No desenvolvimento [[incremental]], cada entrega acrescenta uma parte pronta para uso, enquanto no [[iterativo]] cada ciclo refina o que já existe.', ['em cascata', 'descartável', 'sequencial']],
            ['No modelo V, o teste de [[aceitação]] confere as necessidades do usuário e o teste de [[unidade]] confere o projeto detalhado.', ['integração', 'regressão', 'carga']],
            ['O protótipo [[descartável]] serve só para esclarecer requisitos. O protótipo [[evolutivo]] é aperfeiçoado até virar o produto.', ['incremental', 'definitivo', 'sequencial']],
            ['As fases do processo unificado são concepção, [[elaboração]], construção e [[transição]].', ['manutenção', 'codificação', 'homologação'], { titulo: 'Processo unificado' }],
          ],
        }),
        licao({
          titulo: 'Scrum pelo Guia de 2020', rotulo: 'Scrum: Guia 2020', incidencia: 'alta', edital: ['ES2', 'FT9'],
          fonte: { nome: 'Guia do Scrum 2020', url: 'https://scrumguides.org/scrum-guide.html' },
          dicas: ['Pergunte quem responde pelo valor, quem responde pela eficácia e quem cria o Incremento.', 'Cada artefato tem um só compromisso.'],
          resumo: `
Scrum é um framework leve, apoiado no **empirismo** (transparência, inspeção e adaptação) e no pensamento lean.

## Responsabilidades
O Time Scrum tem, em geral, **10 pessoas ou menos**, sem subtimes nem hierarquia. O guia de 2020 fala em **responsabilidades**, não em papéis.

- **Product Owner**: maximiza o valor do produto, define a Meta do Produto e ordena o Product Backlog. É uma pessoa, não um comitê. Só ele pode **cancelar a Sprint**, quando a Meta da Sprint fica obsoleta.
- **Scrum Master**: responde pela eficácia do time e pela adoção do Scrum. Remove impedimentos e facilita quando preciso. Não distribui tarefas.
- **Developers**: criam o Incremento, fazem o plano da Sprint, adaptam o plano a cada dia e **dimensionam** os itens.

## Eventos e limite de tempo (Sprint de um mês)

| Evento | Limite | Para quê |
| Sprint | até 1 mês | contém os outros eventos |
| Sprint Planning | 8 horas | por que, o que e como |
| Daily Scrum | 15 minutos | inspecionar o avanço rumo à Meta da Sprint |
| Sprint Review | 4 horas | inspecionar o resultado com os interessados |
| Sprint Retrospective | 3 horas | melhorar qualidade e eficácia do time |

Em Sprints menores, os eventos costumam ser mais curtos. A Daily é dos Developers e continua com 15 minutos.

## Artefatos e compromissos

| Artefato | Compromisso |
| Product Backlog | Meta do Produto |
| Sprint Backlog | Meta da Sprint |
| Incremento | Definição de Pronto |

- O Sprint Backlog reúne a Meta da Sprint, os itens escolhidos e o plano.
- Durante a Sprint, nada pode pôr em risco a Meta. O escopo pode ser renegociado com o Product Owner.
- Item que não atende à Definição de Pronto **não** é liberado nem apresentado na Review. Ele **volta ao Product Backlog**.
- O refinamento do backlog é atividade contínua, **não** é um evento.
- O Incremento pode ser entregue antes do fim da Sprint. A Review não é portão de liberação.

> Pegadinha FGV: dar ao Scrum Master a tarefa de ordenar o backlog, ou exigir que o Product Owner conduza a Daily.
`,
          lacunas: [
            ['O [[Product Owner]] ordena o Product Backlog, e o [[Scrum Master]] responde pela eficácia do time.', ['gerente de projetos', 'patrocinador', 'líder técnico']],
            ['O compromisso do Product Backlog é a [[Meta do Produto]], o do Sprint Backlog é a [[Meta da Sprint]] e o do Incremento é a [[Definição de Pronto]].', ['Definição de Preparado', 'velocidade do time', 'Visão da Release']],
            ['Em Sprint de um mês, a Planning dura no máximo [[8 horas]], a Review [[4 horas]] e a Retrospective [[3 horas]].', ['15 minutos', '2 horas', '6 horas']],
            ['O refinamento do Product Backlog é uma [[atividade contínua]], e não um [[evento]] do Scrum.', ['etapa final', 'artefato', 'compromisso']],
            ['Item que não atinge a Definição de Pronto volta ao [[Product Backlog]] e não é apresentado na [[Sprint Review]].', ['Incremento', 'Sprint Planning', 'Daily Scrum']],
            ['Quem pode cancelar a Sprint é [[o Product Owner]], quando a Meta da Sprint se torna [[obsoleta]].', ['o Scrum Master', 'o conjunto dos Developers', 'mais difícil', 'parcialmente cumprida']],
          ],
        }),
        missao({
          titulo: 'Modelos de processo e Scrum', rotulo: 'Ciclo de vida e Scrum', nivel: 'Fácil', dicas: ['Separe ordem das fases, partes entregues e versões refinadas.', 'No Scrum, ligue cada evento ao seu objetivo.'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'A equipe da analista Íris vai construir o novo portal de certidões de um tribunal. Em março entregará a emissão de certidão cível, pronta para uso. Em maio acrescentará a certidão criminal e, em julho, a validação por QR Code. Cada parte entra em produção assim que fica pronta.',
              comando: 'O modelo de ciclo de vida que melhor descreve essa estratégia é o',
              alternativas: ['em cascata.', 'de prototipagem descartável.', 'incremental.', 'espiral.', 'em V.'],
              certa: 'C',
              porque: 'O produto é dividido em partes prontas para uso, e cada entrega acrescenta função ao que já está em produção. Isso é o modelo incremental. Na cascata, haveria uma entrega ao fim de todas as fases. A espiral se define pela análise de riscos em cada volta, que o caso não menciona.',
            },
            {
              licoes: [1],
              enunciado: ['Sobre modelos de ciclo de vida de software, analise as afirmativas a seguir e assinale V para a verdadeira e F para a falsa.', '( ) No modelo em cascata, erros de requisito tendem a ser percebidos tarde, o que encarece a correção.', '( ) No modelo espiral, a análise de riscos ocorre uma única vez, antes da primeira volta.', '( ) A prototipagem ajuda a esclarecer requisitos ainda confusos para o usuário.'],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'V – F – V.', 'F – F – V.', 'F – V – V.', 'V – F – F.'],
              certa: 'B',
              porque: 'Na cascata, o usuário só vê o sistema perto do fim, e o erro de requisito aparece tarde. Na espiral, os riscos são analisados em cada volta, por isso a segunda afirmativa é falsa. O protótipo dá ao usuário algo concreto para avaliar e ajuda a esclarecer o que ele quer.',
            },
            {
              licoes: [1],
              enunciado: ['Relacione cada modelo de processo à sua característica.', '1. Cascata', '2. Iterativo', '3. Espiral', '( ) Refina versões sucessivas do produto a partir do retorno recebido.', '( ) Conduz cada ciclo pela identificação e pelo tratamento de riscos.', '( ) Conclui uma fase e aprova seus documentos antes de iniciar a seguinte.'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['1 – 2 – 3.', '1 – 3 – 2.', '2 – 1 – 3.', '3 – 2 – 1.', '2 – 3 – 1.'],
              certa: 'E',
              porque: 'O iterativo refina versões com o retorno do usuário. A espiral tem o risco como guia de cada ciclo. A cascata encerra e aprova uma fase antes da próxima. A troca mais comum é confundir iterativo com espiral, mas só a segunda é definida pela análise de riscos.',
            },
            {
              licoes: [1],
              enunciado: 'O analista Tadeu planeja os testes de um sistema de custas judiciais com base no modelo V. Ele quer definir, já no levantamento das necessidades do usuário, o nível de teste que vai conferir se elas foram atendidas.',
              comando: 'Nesse modelo, o nível de teste correspondente é o de',
              alternativas: ['aceitação.', 'integração.', 'unidade.', 'fumaça.', 'desempenho.'],
              certa: 'A',
              porque: 'No modelo V, as necessidades do usuário ficam no topo do lado esquerdo e correspondem ao teste de aceitação, no topo do lado direito. O teste de unidade confere o projeto detalhado, e o de integração confere a arquitetura. Teste de fumaça e de desempenho não são níveis do V.',
            },
            {
              licoes: [2],
              enunciado: 'Na segunda semana de uma Sprint do TJPB, uma mudança legal tornou obsoleta a Meta da Sprint. A equipe discute se deve interromper o trabalho.',
              comando: 'De acordo com o Guia do Scrum de 2020, a decisão de cancelar a Sprint cabe',
              alternativas: ['ao Scrum Master, por ser quem facilita os eventos.', 'aos Developers, por maioria de votos na Daily Scrum.', 'aos interessados, na Sprint Review seguinte.', 'ao Product Owner.', 'ao gerente do projeto, com aval do patrocinador.'],
              certa: 'D',
              porque: 'O guia dá só ao Product Owner a autoridade para cancelar a Sprint, e o motivo é a Meta da Sprint ter ficado obsoleta. O Scrum Master e os Developers podem opinar, mas não decidem. Gerente de projeto não é responsabilidade prevista no Scrum.',
            },
            {
              licoes: [2],
              enunciado: ['No Guia do Scrum de 2020, cada artefato contém um compromisso. Relacione as colunas.', '1. Product Backlog', '2. Sprint Backlog', '3. Incremento', '( ) Definição de Pronto', '( ) Meta do Produto', '( ) Meta da Sprint'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['1 – 2 – 3.', '2 – 1 – 3.', '3 – 1 – 2.', '3 – 2 – 1.', '2 – 3 – 1.'],
              certa: 'C',
              porque: 'O Incremento tem como compromisso a Definição de Pronto, que descreve o estado de qualidade exigido. O Product Backlog se liga à Meta do Produto, de prazo mais longo. O Sprint Backlog se liga à Meta da Sprint, objetivo único daquele ciclo.',
            },
            {
              licoes: [2],
              enunciado: 'Um Time Scrum trabalha com Sprints de um mês e revisou seu calendário de eventos com base no Guia do Scrum de 2020.',
              comando: 'As decisões a seguir estão de acordo com o guia, à exceção de uma. Assinale-a.',
              alternativas: ['Reservar no máximo três horas para a Sprint Retrospective.', 'Marcar uma Daily Scrum de uma hora às segundas-feiras, para detalhar a semana.', 'Limitar a Sprint Planning a oito horas.', 'Tratar o refinamento do Product Backlog como atividade contínua.', 'Convidar interessados para a Sprint Review, limitada a quatro horas.'],
              certa: 'B',
              porque: 'A Daily Scrum tem 15 minutos em qualquer dia e em qualquer tamanho de Sprint. Se for preciso detalhar o trabalho, os Developers conversam em outros momentos. Os limites de oito, quatro e três horas estão certos para Sprints de um mês, e o refinamento não é um evento.',
            },
            {
              licoes: [2],
              enunciado: 'No último dia da Sprint, a equipe do desenvolvedor Caio percebeu que a consulta de mandados foi codificada, mas não passou pelos testes de acessibilidade exigidos na Definição de Pronto.',
              comando: 'Segundo o Guia do Scrum de 2020, esse item deve',
              alternativas: ['voltar ao Product Backlog para consideração futura, sem ser apresentado na Sprint Review.', 'ser apresentado na Sprint Review com a ressalva de que faltam testes.', 'ser liberado em produção, com os testes registrados como dívida técnica.', 'estender a Sprint pelo tempo necessário para concluir os testes.', 'ser aceito pelo Scrum Master, que pode dispensar critérios da Definição de Pronto.'],
              certa: 'A',
              porque: 'O item que não atende à Definição de Pronto não pode ser liberado nem apresentado na Sprint Review. Ele volta ao Product Backlog. A Sprint tem duração fixa, então não se estende. Ninguém dispensa a Definição de Pronto para um item, nem o Scrum Master.',
            },
          ],
        }),
        licao({
          titulo: 'Kanban, WIP e pensamento Lean', rotulo: 'Kanban e Lean', incidencia: 'alta', edital: ['ES3', 'FT9'],
          dicas: ['Lembre a relação entre o que está em andamento, a vazão e o tempo.', 'Um relógio começa no pedido, o outro no início do trabalho.'],
          resumo: `
**Kanban** é um método para gerenciar e melhorar o fluxo de trabalho. Ele parte do processo que já existe e evolui aos poucos. Não exige papéis novos nem iterações de tamanho fixo.

## Práticas gerais
1. Visualizar o trabalho e o fluxo.
2. **Limitar o trabalho em progresso (WIP)**.
3. Gerenciar o fluxo.
4. Tornar as políticas explícitas.
5. Criar ciclos de retorno.
6. Melhorar em colaboração, por experimentos.

O sistema é **puxado**: a etapa só pega um item novo quando tem vaga. Coluna no limite sinaliza gargalo. A equipe ajuda a **terminar** o que está parado em vez de começar outra coisa.

## Métricas

| Métrica | O que mede |
| Lead time | do pedido (entrada no quadro) até a entrega |
| Cycle time | do início do trabalho até a entrega |
| Throughput (vazão) | itens concluídos por unidade de tempo |
| WIP | itens começados e não terminados |

**Lei de Little** (valores médios, em sistema estável):

\`\`\`
tempo médio = WIP / vazão
24 itens / 4 por dia = 6 dias
\`\`\`

Com a vazão igual, **menos WIP significa menos tempo de espera**.

O **diagrama de fluxo cumulativo** mostra a quantidade de itens em cada estado ao longo do tempo. Faixa que engorda indica acúmulo naquela etapa.

## Lean no software
Sete princípios: eliminar desperdício, ampliar o aprendizado, decidir o mais tarde possível, entregar o mais rápido possível, dar autonomia à equipe, construir com integridade e ver o todo.

| Desperdício | Exemplo |
| Trabalho parcialmente feito | código sem teste nem implantação |
| Funções extras | tela que ninguém pediu |
| Reaprendizado | redescobrir decisão não registrada |
| Transferências | passar a demanda de mão em mão |
| Troca de tarefas | pessoa em cinco demandas ao mesmo tempo |
| Atrasos | espera por aprovação |
| Defeitos | erro achado em produção |

## Kanban x Scrum
O Scrum limita o trabalho por Sprint e tem responsabilidades definidas. O Kanban limita por **etapa do fluxo** e permite entrega contínua. Os dois podem ser combinados.

> Pegadinha FGV: afirmar que limitar o WIP reduz a entrega. O limite expõe gargalos e estabiliza o fluxo.
`,
          lacunas: [
            ['O [[lead time]] vai do pedido até a entrega, e o [[cycle time]] vai do início do trabalho até a entrega.', ['throughput', 'takt time', 'burndown'], { titulo: 'Métricas de fluxo' }],
            ['Pela lei de Little, 24 itens em progresso com vazão de 4 itens por dia resultam em tempo médio de [[6 dias]]. Se o WIP cair para 12, com a mesma vazão, o tempo médio será de [[3 dias]].', ['4 dias', '12 dias', '96 dias']],
            ['O Kanban é um sistema [[puxado]]: a etapa só recebe um item novo quando há [[capacidade livre]].', ['empurrado', 'cobrança do gestor', 'uma nova iteração'], { titulo: 'Fluxo de trabalho' }],
            ['Limitar o [[trabalho em progresso]] ajuda a expor [[gargalos]] e a reduzir o tempo de espera.', ['número de colunas', 'número de papéis', 'custos fixos'], { titulo: 'Práticas do método' }],
            ['No Lean aplicado ao software, código pronto e ainda sem teste é desperdício de [[trabalho parcialmente feito]]. Tela que ninguém pediu é desperdício de [[funções extras]].', ['transferências', 'atrasos', 'reaprendizado']],
            ['No diagrama de fluxo [[cumulativo]], uma faixa que engorda indica [[acúmulo]] naquela etapa.', ['de dados', 'ociosidade', 'ganho de vazão']],
          ],
        }),
        licao({
          titulo: 'SAFe e agilidade organizacional', rotulo: 'SAFe e agilidade em escala', incidencia: 'baixa', edital: ['ES4'],
          fonte: { nome: 'Scaled Agile Framework', url: 'https://framework.scaledagile.com/' },
          dicas: ['Descubra em que nível a decisão acontece: time, trem, solução ou portfólio.', 'Na priorização, divida; não olhe só o valor.'],
          resumo: `
O **SAFe** (Scaled Agile Framework) organiza muitos times ágeis em torno do mesmo valor. Esta lição usa a versão **SAFe 6.0**.

## Trem ágil (ART)
O **Agile Release Train** é um time de times, de longa duração, com cerca de **50 a 125 pessoas**. Todos planejam, integram e entregam na mesma cadência.

| Função | Responde por |
| Release Train Engineer (RTE) | facilitar o trem e seus eventos, como líder servidor |
| Product Management | visão e priorização das features do trem |
| System Architect | direção técnica comum |
| Business Owners | valor, governança e retorno do investimento |

## Planning Interval (PI)
Intervalo de **8 a 12 semanas**, dividido em iterações. Na versão 6.0, a sigla PI passou a significar Planning Interval, e não mais Program Increment.

- **PI Planning**: evento de cerca de **dois dias**, com o trem inteiro. Sai com os **objetivos do PI** e o **quadro de planejamento do ART**, que mostra entregas e dependências entre times.
- **System Demo**: mostra o sistema integrado de todos os times.
- **Inspect and Adapt**: fecha o PI com avaliação e melhoria.
- **Iteração IP** (Innovation and Planning): folga para inovação, planejamento e ajustes.

## Configurações do SAFe 6.0

| Configuração | Quando usar |
| Essential | base de todas; um ou poucos trens |
| Large Solution | solução grande, com vários trens reunidos em um Solution Train |
| Portfolio | liga a estratégia ao financiamento dos fluxos de valor |
| Full | junta todas |

A hierarquia do trabalho vai de **épico** (portfólio) a **capability** (solução grande), **feature** (trem) e **história** (time).

## Priorização por WSJF

\`\`\`
WSJF = custo do atraso / tamanho do trabalho
custo do atraso = valor + urgência
                + redução de risco ou oportunidade
\`\`\`

Vem primeiro o **maior** WSJF: muito valor em pouco tempo.

## Agilidade organizacional
É a capacidade de toda a organização, e não só da TI, de mudar rápido de direção. Pede estratégia adaptável, operações enxutas, orçamento por fluxo de valor e lideranças que descentralizam decisões.

> Pegadinha FGV: confundir RTE com Product Management. O RTE cuida do processo do trem; quem prioriza features é Product Management.
`,
          lacunas: [
            ['No SAFe 6.0, um trem ágil reúne cerca de [[50 a 125]] pessoas e planeja em intervalos de [[8 a 12]] semanas.', ['5 a 11', '200 a 400', '1 a 4', '26 a 52'], { titulo: 'SAFe 6.0' }],
            ['O [[Release Train Engineer]] facilita os eventos do trem, e [[Product Management]] prioriza as features.', ['Business Owner', 'System Architect', 'Epic Owner'], { titulo: 'SAFe 6.0' }],
            ['A configuração [[Essential]] é a base de todas, e a [[Large Solution]] coordena vários trens em uma mesma solução.', ['Portfolio', 'Full', 'Team'], { titulo: 'SAFe 6.0' }],
            ['O WSJF divide o [[custo do atraso]] pelo [[tamanho do trabalho]].', ['retorno previsto', 'número de times', 'total de dependências'], { titulo: 'Priorização em escala' }],
            ['O evento de [[PI Planning]] dura cerca de dois dias e produz os [[objetivos do PI]].', ['System Demo', 'Inspect and Adapt', 'relatórios de defeitos'], { titulo: 'SAFe 6.0' }],
          ],
        }),
        missao({
          titulo: 'Fluxo, Lean e escala', rotulo: 'Kanban, Lean e SAFe', nivel: 'Médio', dicas: ['Escreva a fórmula antes de fazer a conta.', 'No Kanban, terminar vale mais do que começar.'],
          questoes: [
            {
              licoes: [3],
              enunciado: 'A equipe de sustentação do PJe tem, em média, 18 demandas em progresso e conclui 3 demandas por dia. O coordenador quer que o tempo médio de atravessamento caia para 4 dias, sem aumentar a vazão.',
              comando: 'Pela lei de Little, em sistema estável, o WIP médio deve passar a ser de',
              alternativas: ['4 demandas.', '6 demandas.', '9 demandas.', '12 demandas.', '15 demandas.'],
              certa: 'D',
              porque: 'A lei diz que o WIP é a vazão vezes o tempo médio. Com 3 demandas por dia e meta de 4 dias, o WIP deve ser 12. Hoje o tempo é 18 dividido por 3, ou seja, 6 dias. O número 6 é o tempo atual, não a resposta.',
            },
            {
              licoes: [3],
              enunciado: 'No quadro Kanban de um tribunal, a coluna “Teste” tem limite de WIP igual a 3 e já está com 3 itens. A desenvolvedora Rute terminou uma demanda na coluna “Desenvolvimento” e não pode movê-la.',
              comando: 'A conduta mais coerente com o método é',
              alternativas: ['aumentar o limite da coluna “Teste” sempre que houver fila.', 'puxar outra demanda do backlog, para não ficar ociosa.', 'criar uma coluna sem limite para guardar as demandas à espera de teste.', 'mover a demanda direto para “Concluído” e registrar o teste depois.', 'ajudar a concluir os itens em “Teste”, para liberar vaga na coluna.'],
              certa: 'E',
              porque: 'A coluna cheia mostra o gargalo. A resposta do método é ajudar a terminar o que está parado, para que a etapa volte a puxar trabalho. Puxar outra demanda, aumentar o limite ou criar uma fila sem limite só aumenta o trabalho em progresso e esconde o problema.',
            },
            {
              licoes: [3],
              enunciado: 'Uma demanda entrou no quadro Kanban em 3 de março, começou a ser desenvolvida em 10 de março e foi entregue em 14 de março. Considere a diferença simples entre as datas.',
              comando: 'O lead time e o cycle time dessa demanda foram, respectivamente, de',
              alternativas: ['4 e 11 dias.', '11 e 4 dias.', '11 e 7 dias.', '7 e 4 dias.', '4 e 7 dias.'],
              certa: 'B',
              porque: 'O lead time conta do pedido à entrega, de 3 a 14 de março, ou 11 dias. O cycle time conta do início do trabalho à entrega, de 10 a 14, ou 4 dias. Os 7 dias entre 3 e 10 de março são a espera antes do início.',
            },
            {
              licoes: [3],
              enunciado: ['Uma consultoria mapeou desperdícios no desenvolvimento de sistemas de um tribunal. Relacione cada desperdício Lean à situação observada.', '1. Reaprendizado', '2. Transferências', '3. Funções extras', '( ) O relatório pedido por ninguém foi mantido “caso alguém precise”.', '( ) A decisão de arquitetura não foi registrada, e a equipe refez toda a análise meses depois.', '( ) A demanda passa por quatro setores, e parte do contexto se perde a cada passagem.'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['3 – 1 – 2.', '3 – 2 – 1.', '1 – 3 – 2.', '2 – 1 – 3.', '1 – 2 – 3.'],
              certa: 'A',
              porque: 'Relatório que ninguém pediu é função extra. Refazer uma análise porque a decisão se perdeu é reaprendizado. Passar a demanda de setor em setor, com perda de contexto, é transferência. Reaprendizado e transferência se confundem, mas só o segundo envolve a passagem entre pessoas.',
            },
            {
              licoes: [3, 2],
              enunciado: ['A equipe do analista Joel compara Kanban e Scrum. Analise as afirmativas a seguir.', 'I. O Kanban exige iterações de duração fixa para organizar as entregas.', 'II. O Kanban parte do processo atual e propõe mudanças evolutivas.', 'III. Um Time Scrum pode usar um quadro com limites de WIP dentro da Sprint.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'I, II e III.', 'II e III, apenas.'],
              certa: 'E',
              porque: 'O Kanban não exige iterações, e a entrega pode ser contínua. Ele começa pelo processo que já existe e muda aos poucos. O Scrum é um framework aberto a práticas complementares, então o time pode usar quadro com limites de WIP sem deixar de seguir o guia.',
            },
            {
              licoes: [4],
              enunciado: 'Oito times ágeis de um tribunal superior trabalham no mesmo sistema processual e adotaram o SAFe 6.0. Eles sofrem com dependências descobertas só na integração. A direção quer reunir os times a cada intervalo, por cerca de dois dias, para combinar objetivos e expor essas dependências.',
              comando: 'O evento indicado é',
              alternativas: ['o System Demo.', 'o Inspect and Adapt.', 'a PI Planning.', 'a Sprint Review.', 'a Daily Scrum.'],
              certa: 'C',
              porque: 'A PI Planning reúne o trem inteiro por cerca de dois dias. Dela saem os objetivos do PI e o quadro com entregas e dependências. O System Demo mostra o sistema integrado que já existe, e o Inspect and Adapt avalia o intervalo encerrado. Os eventos do Scrum tratam de um time.',
            },
            {
              licoes: [4],
              enunciado: 'Um órgão nacional usa o SAFe 6.0. Seu sistema de interoperabilidade é tão grande que cinco trens ágeis precisam ser coordenados por um Solution Train. A direção, por ora, não quer tratar de estratégia e financiamento de investimentos no framework.',
              comando: 'A configuração do SAFe 6.0 que atende diretamente a essa situação é a',
              alternativas: ['Essential.', 'Portfolio.', 'Full.', 'Large Solution.', 'Team.'],
              certa: 'D',
              porque: 'A Large Solution acrescenta o Solution Train, que coordena vários trens em uma solução grande. A Essential cobre a base, sem essa camada. A Portfolio trata de estratégia e financiamento, que o órgão deixou de fora. A Full reúne tudo, mais do que foi pedido, e não existe configuração Team.',
            },
            {
              licoes: [4],
              enunciado: 'Um trem ágil usa WSJF para ordenar quatro features. A tabela traz o custo do atraso, já somado, e o tamanho do trabalho.',
              codigo: 'Feature        Custo do atraso  Tamanho\nAssinatura           15             5\nPainel               24            12\nNotificação          10             2\nBusca                16             4',
              comando: 'A ordem de execução, da primeira para a última, deve ser',
              alternativas: ['Notificação, Busca, Assinatura e Painel.', 'Painel, Busca, Assinatura e Notificação.', 'Notificação, Busca, Painel e Assinatura.', 'Painel, Assinatura, Busca e Notificação.', 'Busca, Notificação, Assinatura e Painel.'],
              certa: 'A',
              porque: 'O WSJF divide o custo do atraso pelo tamanho. Notificação dá 5, Busca dá 4, Assinatura dá 3 e Painel dá 2. Vem primeiro o maior valor. O Painel tem o maior custo do atraso, mas é tão grande que fica por último. Ordenar só pelo custo do atraso é o erro típico.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Engenharia de requisitos', tituloCurto: 'Requisitos',
      fases: [
        licao({
          titulo: 'Elicitação, análise, especificação e validação', rotulo: 'Do pedido ao requisito validado', incidencia: 'alta', edital: ['ES5', 'FT7'],
          dicas: ['Pense em qual atividade o caso mostra: descobrir, negociar, escrever ou conferir.', 'Escolha a técnica pela dificuldade do caso, não pela moda.'],
          resumo: `
A **engenharia de requisitos** descobre, organiza, registra e confere o que o sistema deve fazer e sob quais limites.

## As quatro atividades

| Atividade | Pergunta | Resultado |
| Elicitação | o que as pessoas precisam? | necessidades e contexto |
| Análise e negociação | há conflito, falta ou exagero? | requisitos priorizados |
| Especificação | como registrar sem dúvida? | histórias, casos de uso, documento |
| Validação | é isso mesmo que o usuário precisa? | requisitos confirmados |

Em paralelo corre o **gerenciamento de requisitos**: controle de mudanças, versões e **rastreabilidade** (ligar cada requisito à origem, ao código e ao teste).

## Técnicas de elicitação

| Técnica | Quando ajuda |
| Entrevista | aprofundar com poucas pessoas |
| Questionário | muitas pessoas, em locais distantes |
| Observação ou etnografia | o que se faz na prática difere do que se conta |
| Workshop (JAD) | decidir em conjunto e resolver conflitos |
| Brainstorming | gerar muitas ideias, sem crítica na hora |
| Prototipagem | o usuário só sabe dizer quando vê |
| Análise de documentos | normas, formulários e sistema legado |

A observação revela **conhecimento tácito**: passos que a pessoa faz sem perceber e, por isso, não conta na entrevista.

## Verificação x validação
- **Verificação**: o produto está sendo construído do jeito certo? Confere com a especificação.
- **Validação**: está sendo construído o produto certo? Confere com a necessidade do usuário.

## Um bom requisito
É necessário, claro, completo, consistente com os outros, viável, rastreável e **verificável**. “O sistema deve ser rápido” falha, porque ninguém consegue testar. Revisões, protótipos e casos de teste escritos cedo ajudam a validar.

## Casos de uso
Descrevem a interação entre **atores** e sistema para alcançar um objetivo. Registram sobretudo o comportamento funcional. **Include** marca comportamento sempre incluído; **extend** marca comportamento que só ocorre sob condição.

> Pegadinha FGV: trocar verificação por validação. Sistema fiel à especificação errada passa na verificação e reprova na validação.
`,
          lacunas: [
            ['A [[verificação]] confere se o produto segue a especificação. A [[validação]] confere se ele atende à necessidade do usuário.', ['elicitação', 'negociação', 'rastreabilidade'], { titulo: 'Conferência de requisitos' }],
            ['Para ouvir centenas de servidores em várias comarcas, a técnica mais prática é o [[questionário]]. Para revelar passos que a pessoa faz sem perceber, é a [[observação]].', ['brainstorming', 'diagrama de classes', 'plano de testes'], { titulo: 'Técnicas para levantar requisitos' }],
            ['A [[rastreabilidade]] liga cada requisito à sua origem, ao código e aos testes.', ['prototipagem', 'etnografia', 'elicitação', 'priorização']],
            ['No brainstorming, a equipe gera muitas ideias e deixa a [[crítica]] para depois.', ['participação', 'escuta', 'criatividade']],
            ['Em casos de uso, [[include]] marca comportamento sempre incluído, e [[extend]] marca comportamento que ocorre sob condição.', ['ator', 'herança', 'associação']],
            ['Um requisito como “o sistema deve ser rápido” não é [[verificável]], porque falta uma [[medida]].', ['legítimo', 'necessário', 'assinatura', 'interface']],
          ],
        }),
        licao({
          titulo: 'Requisitos funcionais, não funcionais e regras de negócio', rotulo: 'RF, RNF e regras de negócio', incidencia: 'alta', edital: ['ES6', 'FT7'],
          dicas: ['Pergunte se a frase existiria mesmo sem o sistema.', 'O que ele faz ou como ele faz?'],
          resumo: `
## Três coisas diferentes

| Tipo | Responde a | Exemplo |
| Requisito funcional (RF) | o que o sistema faz | emitir a guia de custas |
| Requisito não funcional (RNF) | com que qualidade ou restrição | emitir em até 2 segundos |
| Regra de negócio (RN) | qual política vale no órgão | beneficiário da justiça gratuita não paga custas |

A regra de negócio **existe mesmo sem sistema**. Ela vem de lei, norma ou política, e dá origem a requisitos. O RF “calcular as custas” aplica a RN “a taxa é definida pela tabela vigente”.

## Tipos de RNF
Na classificação de Sommerville:

- **De produto**: desempenho, usabilidade, confiabilidade, segurança.
- **Organizacionais**: linguagem padrão do órgão, processo de desenvolvimento, ambiente de operação.
- **Externos**: lei, regulação, ética, interoperabilidade com outros órgãos.

## RNF precisa de medida

| Vago | Verificável |
| ser rápido | 95% das consultas em até 2 segundos, com 500 usuários |
| estar sempre no ar | disponibilidade mensal de 99,5% |
| ser fácil de usar | servidor novo conclui o cadastro em 5 minutos, sem ajuda |
| ser seguro | sessão expira após 15 minutos sem uso |

## Como classificar na prova
1. Descreve uma **função**, uma entrada ou uma saída? RF.
2. Descreve **qualidade**, limite técnico, padrão ou plataforma? RNF.
3. Descreve **política ou cálculo do negócio** que valeria no papel? RN.

- “Exportar o relatório” é função. “Exportar em formato aberto” acrescenta uma restrição, ligada à interoperabilidade.
- “Registrar em log quem acessou o processo” é RF, porque é algo que o sistema faz, embora nasça de uma necessidade de segurança.
- RNF costuma valer para o sistema inteiro e **influencia a arquitetura**. Descobrir tarde sai caro.

> Pegadinha FGV: achar que todo requisito ligado a segurança é não funcional. Se descreve um serviço do sistema, como bloquear a conta após cinco erros, pode ser escrito como funcional.
`,
          lacunas: [
            ['“O sistema deve emitir a certidão em PDF ao comando do servidor” é requisito [[funcional]]. “A emissão deve levar até 3 segundos” é requisito [[não funcional]].', ['externo', 'legal', 'organizacional'], { titulo: 'Classificação de requisitos' }],
            ['A [[regra de negócio]] vem de lei ou política e valeria mesmo sem o [[sistema]].', ['história técnica', 'interface gráfica', 'direito aplicável', 'respaldo do órgão'], { titulo: 'Origem dos requisitos' }],
            ['Para ser testado, um requisito de desempenho precisa de uma [[medida]], como tempo máximo com certo número de usuários.', ['persona', 'cor padrão', 'opinião', 'linguagem']],
            ['Na classificação de Sommerville, exigência vinda de lei é requisito não funcional [[externo]], e tempo de resposta é requisito não funcional [[de produto]].', ['organizacional', 'de processo', 'transitório']],
            ['Os requisitos não funcionais influenciam sobretudo a [[arquitetura]] e costumam valer para [[o sistema inteiro]].', ['identidade visual', 'uma única tela', 'um único usuário']],
          ],
        }),
        licao({
          titulo: 'Histórias de usuário, critérios de aceitação e backlog', rotulo: 'Histórias, INVEST e Gherkin', incidencia: 'média', edital: ['ES7', 'FT9'],
          dicas: ['Veja se a condição vale para uma história ou para todas.', 'No cenário, separe contexto, ação e resultado.'],
          resumo: `
## História de usuário
Descreve uma necessidade do ponto de vista de quem usa. Formato comum:

\`\`\`
Como <perfil>,
quero <ação>,
para <benefício>.
\`\`\`

Os três C, de Ron Jeffries: **cartão** (o lembrete), **conversa** (o detalhe) e **confirmação** (os critérios de aceitação).

## INVEST

| Letra | Significado | Sinal de problema |
| I | Independente | só pode ser feita depois de outras três |
| N | Negociável | dita tela, cor e tabela |
| V | Valiosa | ninguém percebe o ganho |
| E | Estimável | a equipe não faz ideia do esforço |
| S | Pequena (small) | não cabe em uma Sprint |
| T | Testável | “deve ser agradável” |

História grande demais é um **épico**, que deve ser dividido. Divida em fatias **verticais**, que atravessam tela, regra e banco e entregam valor. Fatia horizontal, só com o banco, não entrega nada ao usuário.

## Critérios de aceitação
Condições que **aquela história** precisa cumprir. No formato Gherkin:

\`\`\`
Cenário: petição fora do prazo
  Dado que o prazo terminou ontem
  Quando o advogado envia a petição
  Então o sistema registra a petição
    como intempestiva
\`\`\`

**Given** (Dado) traz o contexto, **When** (Quando) traz a ação e **Then** (Então) traz o resultado observável. Ferramentas como o Cucumber executam esses cenários.

## Pronto e preparado

| Conceito | Vale para | Pergunta |
| Definição de Pronto (DoD) | todo Incremento | tem a qualidade exigida? |
| Definição de Preparado (DoR) | item antes da Sprint | dá para começar? |
| Critérios de aceitação | uma história | faz o que foi pedido? |

A DoD é compromisso do Scrum. A **DoR não está no Guia do Scrum**; é prática complementar.

## Backlog
O **Product Backlog** é uma lista **ordenada** e viva. Itens do topo são menores e mais detalhados. O refinamento divide e detalha os itens. Uma técnica de priorização é **MoSCoW**: deve ter, deveria ter, poderia ter e não terá desta vez.

> Pegadinha FGV: tratar critério de aceitação como sinônimo de Definição de Pronto.
`,
          lacunas: [
            ['[[Dado]] que o prazo terminou ontem\n[[Quando]] o advogado envia a petição\n[[Então]] a petição é registrada como intempestiva', ['Porque', 'Enquanto', 'Senão'], { codigo: true, titulo: 'Palavras-chave do Gherkin' }],
            ['A [[Definição de Pronto]] vale para todo Incremento, enquanto os [[critérios de aceitação]] valem para uma história específica.', ['Definição de Preparado', 'personas', 'pontos de história'], { titulo: 'Pronto e aceito' }],
            ['No INVEST, a letra N indica que a história é [[negociável]], e a letra T indica que ela é [[testável]].', ['necessária', 'normalizada', 'técnica', 'temporária']],
            ['Uma história grande demais para uma Sprint é chamada de [[épico]] e deve ser dividida em fatias [[verticais]], que entregam valor.', ['cenário', 'incremento', 'horizontais', 'provisórias']],
            ['Como [[oficial de justiça]],\nquero [[ver os mandados no mapa]],\npara [[reduzir o tempo de deslocamento]].', ['tabela de mandados', 'classe Mandado em Java', 'commit na branch principal'], { codigo: true, titulo: 'Formato perfil, ação e benefício' }],
            ['Os três C de uma história são cartão, [[conversa]] e [[confirmação]].', ['contrato', 'codificação', 'compilação']],
          ],
        }),
        missao({
          titulo: 'Requisitos na prática', rotulo: 'Requisitos e histórias', nivel: 'Médio', dicas: ['Ache o verbo do sistema antes de classificar o requisito.', 'Desconfie de adjetivo sem número.'],
          questoes: [
            {
              licoes: [5],
              enunciado: 'Nas entrevistas, os servidores do protocolo descreveram o fluxo oficial de recebimento de documentos. A analista Berenice suspeita que, no dia a dia, eles usam atalhos e controles paralelos que não perceberam nem mencionaram.',
              comando: 'Para revelar esse conhecimento tácito, a técnica mais indicada é',
              alternativas: ['o questionário com perguntas fechadas.', 'a observação do trabalho no local.', 'a análise do regimento interno do setor.', 'o brainstorming com a equipe de desenvolvimento.', 'a contagem de pontos de função do sistema legado.'],
              certa: 'B',
              porque: 'A observação, ou etnografia, mostra o que as pessoas fazem de fato, inclusive passos que elas não contam por acharem óbvios. O questionário fechado só mede o que o analista já imaginou. O regimento descreve o fluxo oficial, que já é conhecido. Brainstorming com desenvolvedores não envolve quem executa o trabalho.',
            },
            {
              licoes: [5],
              enunciado: 'O módulo de sorteio de peritos foi entregue exatamente como estava na especificação e passou em todos os testes baseados nela. Ao usá-lo, os servidores perceberam que a especificação não previa o rodízio entre peritos, essencial para o trabalho.',
              comando: 'É correto afirmar que o módulo',
              alternativas: ['falhou na verificação e na validação.', 'foi aprovado na validação e reprovado na verificação.', 'atendeu à verificação, mas falhou na validação.', 'atendeu à validação, pois passou nos testes.', 'falhou apenas na rastreabilidade entre código e teste.'],
              certa: 'C',
              porque: 'A verificação compara o produto com a especificação, e o módulo a cumpre. A validação compara com a necessidade real do usuário, e o rodízio faltou. Passar em testes derivados de uma especificação incompleta não prova que o produto certo foi construído.',
            },
            {
              licoes: [6],
              enunciado: ['No levantamento do sistema de audiências, foram registradas três frases.', 'I. O sistema deve enviar aviso às partes 48 horas antes da audiência.', 'II. A agenda deve carregar em até 2 segundos com 300 usuários simultâneos.', 'III. A audiência de réu preso tem preferência na pauta.'],
              comando: 'As frases correspondem, respectivamente, a',
              alternativas: ['requisito não funcional, requisito funcional e regra de negócio.', 'regra de negócio, requisito não funcional e requisito funcional.', 'requisito funcional, regra de negócio e requisito não funcional.', 'requisito não funcional, regra de negócio e requisito funcional.', 'requisito funcional, requisito não funcional e regra de negócio.'],
              certa: 'E',
              porque: 'Enviar aviso é algo que o sistema faz, logo é funcional. O “48 horas antes” é a condição de disparo, não uma medida de desempenho. Carregar em 2 segundos sob carga é qualidade, logo é não funcional. A preferência do réu preso é política do negócio e valeria até em pauta de papel.',
            },
            {
              licoes: [6],
              enunciado: 'Ao revisar o documento de requisitos, o analista Otávio encontrou a frase “O sistema deve ter alta disponibilidade”. Ele precisa reescrevê-la para que possa ser verificada.',
              comando: 'A melhor redação é',
              alternativas: ['“O sistema deve ficar disponível o máximo possível, inclusive à noite e nos fins de semana.”', '“O sistema deve usar tecnologia moderna para evitar quedas.”', '“O sistema deve ser hospedado em servidores de boa qualidade.”', '“O sistema deve ter disponibilidade mensal mínima de 99,5%, exceto em manutenção programada.”', '“O sistema não deve apresentar falhas que incomodem os usuários.”'],
              certa: 'D',
              porque: 'A redação escolhida traz medida, período e exceção, então dá para conferir se foi cumprida. “O máximo possível”, “moderna”, “boa qualidade” e “incomodem” são expressões vagas: duas pessoas chegariam a conclusões diferentes sobre o mesmo sistema.',
            },
            {
              licoes: [7],
              enunciado: 'O Product Owner escreveu: “Como servidor, quero que o cadastro use três abas azuis, com a tabela TB_PARTE no Oracle e botão no canto direito, para registrar as partes”.',
              comando: 'Pelos critérios INVEST, o problema mais evidente dessa história é não ser',
              alternativas: ['negociável, pois impõe a solução e tira espaço da conversa.', 'valiosa, pois registrar partes não interessa ao servidor.', 'testável, pois não há como conferir se o cadastro funciona.', 'pequena, pois todo cadastro é um épico.', 'independente, pois cita um banco de dados.'],
              certa: 'A',
              porque: 'A história dita cor, abas, tabela e posição de botão. Isso fecha a solução antes da conversa e fere o “negociável”. O valor está claro no final da frase, e o resultado pode ser testado. Citar um banco não cria dependência de outra história.',
            },
            {
              licoes: [7],
              enunciado: 'A equipe da desenvolvedora Lia escreveu o cenário a seguir para a história de bloqueio de acesso.',
              codigo: 'Cenário: bloqueio por tentativas\n  Dado que o usuário errou a senha 4 vezes\n  Quando ele erra a senha pela 5ª vez\n  Então a conta é bloqueada por 30 minutos\n    E o titular recebe um aviso por e-mail',
              comando: 'Sobre esse cenário, é correto afirmar que',
              alternativas: ['a linha iniciada por “Dado” descreve o resultado esperado.', 'a linha iniciada por “Quando” descreve a regra que vale para todas as histórias.', 'o envio do e-mail é parte do contexto inicial.', 'o bloqueio e o aviso são resultados que podem ser conferidos.', 'o cenário substitui a Definição de Pronto da equipe.'],
              certa: 'D',
              porque: 'No Gherkin, “Então” traz o resultado observável, e o “E” logo depois continua esse bloco. Bloqueio e e-mail são, portanto, resultados a conferir. “Dado” é o contexto e “Quando” é a ação. O cenário é critério de aceitação de uma história, enquanto a Definição de Pronto vale para todo Incremento.',
            },
            {
              licoes: [7, 2],
              enunciado: ['Uma equipe do TJPB definiu três listas. Associe cada item ao conceito correspondente.', '1. Definição de Pronto', '2. Definição de Preparado', '3. Critério de aceitação', '( ) “Nenhum item entra na Sprint sem estimativa e sem protótipo validado.”', '( ) “Todo código entregue tem revisão por outra pessoa e testes automatizados aprovados.”', '( ) “Ao informar CPF inválido, a tela de consulta mostra a mensagem de erro.”'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['1 – 2 – 3.', '2 – 1 – 3.', '2 – 3 – 1.', '3 – 1 – 2.', '1 – 3 – 2.'],
              certa: 'B',
              porque: 'Condição para o item entrar na Sprint é Definição de Preparado. Regra de qualidade que vale para todo código entregue é Definição de Pronto. Comportamento de uma tela específica é critério de aceitação. A Definição de Preparado é prática complementar e não aparece no Guia do Scrum.',
            },
            {
              licoes: [7],
              enunciado: 'O épico “gerir mandados” não cabe em uma Sprint. A equipe quer dividi-lo de modo que cada parte entregue valor ao oficial de justiça e receba retorno cedo.',
              comando: 'A divisão mais adequada é',
              alternativas: ['criar primeiro todas as tabelas, depois todos os serviços e, por fim, todas as telas do módulo.', 'separar uma história para o banco, uma para o back-end e uma para o front-end.', 'manter o épico inteiro e estender a Sprint até concluí-lo.', 'dividir por desenvolvedor, com quantidade igual de horas para cada um.', 'separar “consultar mandados” e “registrar cumprimento”, cada uma da tela ao banco.'],
              certa: 'E',
              porque: 'Consultar e registrar são fatias verticais: cada uma atravessa tela, regra e banco e já serve ao oficial. Dividir por camada gera partes que, sozinhas, não entregam nada ao usuário. Dividir por pessoa também ignora o valor. Sprint não se estende para caber um item.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Medição e estimativa', tituloCurto: 'APF e estimativas',
      fases: [
        licao({
          titulo: 'Pontos de função: funções de dados e de transação', rotulo: 'APF: identificar as funções', incidencia: 'alta', edital: ['ES8'],
          fonte: { nome: 'IFPUG', url: 'https://www.ifpug.org/' },
          dicas: ['Ache a intenção principal: manter dados ou apresentar informação?', 'Em consulta, procure cálculo ou dado derivado.'],
          resumo: `
A **Análise de Pontos de Função** mede o **tamanho funcional**: o que o software entrega, na visão do usuário. Não depende de linguagem, de tecnologia nem do número de linhas. O padrão é o manual do **IFPUG** (CPM 4.3.1).

Tudo começa pela **fronteira da aplicação**, que separa o sistema medido dos usuários e dos outros sistemas.

## Funções de dados

| Função | Quem mantém os dados |
| Arquivo Lógico Interno (**ALI**) | a própria aplicação medida |
| Arquivo de Interface Externa (**AIE**) | outra aplicação; a medida só lê |

- São grupos lógicos de dados reconhecidos pelo usuário, e **não** tabelas físicas. Várias tabelas podem formar um só ALI.
- Todo AIE tem de ser ALI de **outra** aplicação.
- Tabela técnica, criada só por causa da solução, não conta.

## Funções de transação

| Função | Intenção principal |
| Entrada Externa (**EE**) | manter um ALI ou alterar o comportamento do sistema |
| Saída Externa (**SE**) | apresentar informação **com** cálculo, dado derivado, atualização de ALI ou mudança de comportamento |
| Consulta Externa (**CE**) | apresentar dados recuperados, **sem** nada disso |

Cada transação é um **processo elementar**: a menor atividade com sentido para o usuário, que se completa sozinha e deixa o negócio em estado consistente. Um cadastro dividido em três telas é **uma** EE. Já incluir, alterar e excluir são três EE.

## Roteiro para decidir
1. Os dados entram e o objetivo é gravar? **EE**, mesmo que haja cálculo no caminho.
2. O objetivo é mostrar e há cálculo ou total? **SE**.
3. O objetivo é mostrar e só há leitura? **CE**.

- Lista de peritos com nome e telefone: CE.
- A mesma lista com o total de perícias de cada um: SE.
- Calcular a multa e gravá-la no processo: EE.
- Ler dados mantidos pelo PJe: o arquivo é AIE. A consulta que os mostra continua sendo CE ou SE.

> Pegadinha FGV: ver um cálculo e marcar SE na hora. Se a intenção principal é gravar no ALI, é EE.

## O que a APF não mede
Requisitos não funcionais ficam fora. Para eles, o IFPUG criou o **SNAP**, que complementa a APF.
`,
          lacunas: [
            ['O [[Arquivo Lógico Interno]] é mantido pela aplicação medida. O [[Arquivo de Interface Externa]] é mantido por outra aplicação e apenas lido por ela.', ['Processo Elementar', 'Banco Relacional', 'Registro Lógico Temporário'], { titulo: 'Funções de dados' }],
            ['Relatório com totais calculados é [[Saída Externa]]. Listagem que só recupera dados é [[Consulta Externa]].', ['Entrada Externa', 'Interface Externa', 'Conversão de Dados'], { titulo: 'Funções transacionais' }],
            ['Quando a intenção principal é gravar em um ALI, a transação é [[Entrada Externa]], mesmo que haja [[cálculo]].', ['Saída Externa', 'Consulta Externa', 'comportamento', 'erro'], { titulo: 'Funções transacionais' }],
            ['A menor atividade com sentido para o usuário, completa em si, chama-se [[processo elementar]].', ['caso de teste', 'registro lógico', 'fator de ajuste', 'fluxo alternativo']],
            ['A APF mede o tamanho [[funcional]] na visão do [[usuário]].', ['físico', 'financeiro', 'compilador', 'programador'], { titulo: 'O que a contagem mede' }],
            ['Para medir requisitos [[não funcionais]], o IFPUG oferece o [[SNAP]], que complementa a contagem.', ['duplicados', 'legais', 'COCOMO', 'WSJF'], { titulo: 'Limites da contagem' }],
          ],
        }),
        licao({
          titulo: 'Contagem de pontos de função passo a passo', rotulo: 'APF: complexidade e cálculo', incidencia: 'média', edital: ['ES8'],
          fonte: { nome: 'IFPUG', url: 'https://www.ifpug.org/' },
          dicas: ['Primeiro classifique a função, depois a complexidade e só então o peso.', 'Em melhoria, quem é excluído também conta para o projeto.'],
          resumo: `
## O que se conta
- **TD** (tipo de dado): campo único, reconhecido pelo usuário, sem repetição.
- **TR** (tipo de registro): subgrupo de dados dentro do ALI ou AIE. Sem subgrupo, vale 1.
- **AR** (arquivo referenciado): cada ALI ou AIE lido ou mantido pela transação.

## Tabelas de complexidade
Funções de dados (ALI e AIE):

| TR | 1 a 19 TD | 20 a 50 TD | 51 ou mais TD |
| 1 | baixa | baixa | média |
| 2 a 5 | baixa | média | alta |
| 6 ou mais | média | alta | alta |

Entrada Externa:

| AR | 1 a 4 TD | 5 a 15 TD | 16 ou mais TD |
| 0 a 1 | baixa | baixa | média |
| 2 | baixa | média | alta |
| 3 ou mais | média | alta | alta |

Saída e Consulta Externa:

| AR | 1 a 5 TD | 6 a 19 TD | 20 ou mais TD |
| 0 a 1 | baixa | baixa | média |
| 2 a 3 | baixa | média | alta |
| 4 ou mais | média | alta | alta |

## Pesos em pontos de função

| Função | Baixa | Média | Alta |
| ALI | 7 | 10 | 15 |
| AIE | 5 | 7 | 10 |
| EE | 3 | 4 | 6 |
| SE | 4 | 5 | 7 |
| CE | 3 | 4 | 6 |

## Exemplo

\`\`\`
ALI Perícia     2 TR 24 TD  média 10
ALI Perito      1 TR 12 TD  baixa  7
AIE Processo    1 TR 15 TD  baixa  5
EE Agendar      3 AR 12 TD  alta   6
EE Excluir      1 AR  3 TD  baixa  3
CE Ver perito   1 AR 10 TD  baixa  3
SE Totais       3 AR 14 TD  média  5
                     Total        39
\`\`\`

## Tipos de contagem
- **Projeto de desenvolvimento**: funções novas + conversão de dados.
- **Projeto de melhoria**: incluídas + alteradas (como ficaram) + **excluídas** + conversão.
- **Aplicação**: tamanho do que está instalado. Conversão não entra. Após a melhoria, some as incluídas, troque o valor antigo das alteradas pelo novo e subtraia as excluídas.

O **fator de ajuste** clássico usa 14 características, com nota de 0 a 5: \`0,65 + 0,01 x soma\`, entre 0,65 e 1,35. A norma ISO/IEC 20926 trata só dos pontos **não ajustados**.

> Simple Function Points (SFP), também do IFPUG: 4,6 por processo elementar e 7 por arquivo lógico, sem avaliar complexidade.
`,
          lacunas: [
            ['Um ALI de complexidade baixa vale [[7]] pontos, de média vale [[10]] e de alta vale [[15]].', ['3', '5', '6', '20'], { titulo: 'Pesos do ALI' }],
            ['Um ALI com 2 tipos de registro e 30 tipos de dado tem complexidade [[média]]. Uma EE com 2 arquivos referenciados e 16 tipos de dado tem complexidade [[alta]].', ['baixa', 'muito baixa', 'não avaliada'], { titulo: 'Complexidade' }],
            ['EE baixa    [[3]] PF\nSE baixa    [[4]] PF\nSE alta     [[7]] PF\nAIE baixa   [[5]] PF', ['6', '10', '15'], { codigo: true, titulo: 'Pesos' }],
            ['No projeto de melhoria somam-se as funções incluídas, as alteradas e também as [[excluídas]], além da [[conversão]] de dados.', ['não funcionais', 'intocadas', 'compactação', 'criptografia']],
            ['O número de [[arquivos referenciados]] ajuda a definir a complexidade das transações. O número de [[tipos de registro]] ajuda a definir a dos arquivos.', ['linhas de código', 'casos de teste', 'usuários simultâneos'], { titulo: 'Complexidade' }],
            ['Com soma 42 nas 14 características gerais, o fator de ajuste é [[1,07]]. Aplicado a 300 pontos não ajustados, resulta em [[321]] pontos.', ['0,42', '1,42', '342', '426'], { titulo: 'Fator de ajuste' }],
          ],
        }),
        licao({
          titulo: 'Estimativas ágeis', rotulo: 'Story points e velocity', incidencia: 'média', edital: ['ES9'],
          dicas: ['Ponto de história compara itens; não é hora nem nota de desempenho.', 'Na previsão, arredonde a Sprint para cima.'],
          resumo: `
## Story points
O **ponto de história** é uma medida **relativa** que junta esforço, complexidade e incerteza. A equipe compara o item com outro já conhecido. Um item de 8 pontos é maior que um de 5, mas não significa “8 horas”.

- A escala é de **cada time**. Comparar pontos de times diferentes não faz sentido.
- A sequência parecida com a de Fibonacci (1, 2, 3, 5, 8, 13…) se abre porque a incerteza cresce com o tamanho.
- **T-shirt sizing** (P, M, G) serve para uma visão rápida de muitos itens.

## Planning poker
1. O Product Owner explica o item e tira dúvidas.
2. Cada pessoa que vai fazer o trabalho escolhe uma carta **em segredo**.
3. Todos mostram **ao mesmo tempo**, para evitar **ancoragem** na opinião de alguém.
4. Quem deu o menor e o maior valor explica o motivo.
5. O grupo vota de novo até convergir.

No Scrum, quem dimensiona são os **Developers**. O Product Owner esclarece, mas não impõe o número.

## Velocity
É a soma dos pontos dos itens **concluídos** (que atenderam à Definição de Pronto) em cada Sprint. Item pela metade vale zero. Use a **média** das últimas Sprints para prever.

\`\`\`
Sprints: 28, 32, 30, 30  média 30
Backlog: 195 pontos
195 / 30 = 6,5  →  7 Sprints
\`\`\`

Velocity é ferramenta de previsão, não meta. Se virar cobrança, a equipe infla os pontos e a medida perde sentido.

## Gráficos

| Gráfico | Mostra | Leitura |
| Burndown | trabalho **restante** | desce até zero; linha real acima da ideal indica atraso |
| Burnup | trabalho **concluído** e escopo total | separa avanço de aumento de escopo |

Linha plana no burndown por vários dias costuma indicar trabalho começado e não terminado.

## Pontos de história x pontos de função
O ponto de função segue regra padronizada, e duas pessoas treinadas chegam a valores próximos. O ponto de história depende do time. Por isso, contratos públicos costumam usar o primeiro como medida de tamanho.

> Pegadinha FGV: converter ponto de história em hora ou usar velocity para comparar equipes.
`,
          lacunas: [
            ['No planning poker, as cartas são mostradas [[ao mesmo tempo]], para evitar a [[ancoragem]] na opinião de alguém.', ['uma por vez', 'só ao gerente', 'convergência', 'incerteza']],
            ['A velocity soma os pontos dos itens [[concluídos]] na Sprint. Item pela metade conta como [[zero]].', ['iniciados', 'planejados', 'metade dos pontos', 'um ponto']],
            ['O gráfico [[burndown]] mostra o trabalho restante. O [[burnup]] mostra o concluído e o escopo total.', ['de Gantt', 'de Pareto', 'de dispersão']],
            ['Com velocity média de 30 pontos e backlog de 195 pontos, a previsão é de [[7]] Sprints. Com Sprints de duas semanas, isso dá [[14]] semanas.', ['6', '12', '13', '30']],
            ['O ponto de história é uma medida [[relativa]], própria de [[cada time]].', ['absoluta', 'padronizada', 'todo o mercado', 'cada linguagem']],
          ],
        }),
        missao({
          titulo: 'APF e estimativas', rotulo: 'Contas de APF e velocity', nivel: 'Difícil', dicas: ['Classifique a função antes de procurar o peso na tabela.', 'Faça a conta no papel e só depois olhe as alternativas.'],
          questoes: [
            {
              licoes: [8],
              enunciado: ['A analista Noêmia conta os pontos de função do sistema de leilões judiciais, que mantém os arquivos Lote e Lance. Ela separou três funcionalidades.', 'I. O leiloeiro informa os dados do lote; o sistema calcula o lance mínimo e grava tudo no arquivo Lote.', 'II. O juiz pede um painel com o valor médio dos lances de cada lote.', 'III. O interessado vê descrição e endereço de um lote, lidos do arquivo Lote.'],
              comando: 'As funcionalidades são contadas, respectivamente, como',
              alternativas: ['Saída Externa, Saída Externa e Consulta Externa.', 'Entrada Externa, Consulta Externa e Consulta Externa.', 'Entrada Externa, Saída Externa e Consulta Externa.', 'Saída Externa, Consulta Externa e Saída Externa.', 'Entrada Externa, Saída Externa e Saída Externa.'],
              certa: 'C',
              porque: 'Na primeira, a intenção principal é manter o arquivo Lote, então é Entrada Externa, apesar do cálculo. O painel apresenta um valor médio calculado, logo é Saída Externa. A terceira só recupera e mostra dados, logo é Consulta Externa. O erro comum é marcar Saída Externa sempre que há cálculo.',
            },
            {
              licoes: [9, 8],
              enunciado: 'No sistema medido, o usuário reconhece o grupo de dados Inquérito, formado por três subgrupos que não existem sem ele: dados gerais, envolvidos e apensos. São 48 tipos de dado, guardados em cinco tabelas físicas. A própria aplicação mantém esse grupo.',
              comando: 'Pelo método IFPUG, esse grupo deve ser contado como',
              alternativas: ['um ALI de complexidade média, com 10 pontos de função.', 'três ALI de complexidade baixa, com 21 pontos de função.', 'cinco ALI de complexidade baixa, com 35 pontos de função.', 'um AIE de complexidade média, com 7 pontos de função.', 'um ALI de complexidade alta, com 15 pontos de função.'],
              certa: 'A',
              porque: 'O grupo é um só na visão do usuário e é mantido pela aplicação, logo é um ALI. Os três subgrupos são tipos de registro. Com 3 TR e 48 TD, a tabela dá complexidade média, que vale 10. Tabelas físicas não definem a contagem. Seria AIE se outra aplicação mantivesse os dados.',
            },
            {
              licoes: [9],
              enunciado: 'Na contagem de um sistema de mandados, a equipe levantou as funções a seguir.',
              codigo: 'ALI  Mandado             3 TR  22 TD\nALI  Oficial             1 TR  18 TD\nAIE  Processo            2 TR  52 TD\nEE   Cadastrar mandado   3 AR   9 TD\nEE   Excluir mandado     1 AR   3 TD\nCE   Consultar mandado   2 AR  14 TD\nSE   Totais por oficial  2 AR  20 TD',
              comando: 'O total de pontos de função não ajustados é',
              alternativas: ['44.', '45.', '46.', '47.', '52.'],
              certa: 'D',
              porque: 'Mandado é média (10), Oficial é baixa (7) e Processo é AIE de complexidade alta (10). Cadastrar é alta (6), Excluir é baixa (3), Consultar é média (4) e Totais é SE alta (7). A soma é 47. Quem usa o peso de ALI no arquivo Processo chega a 52, e quem usa o peso de CE em Totais chega a 46.',
            },
            {
              licoes: [9],
              enunciado: 'Uma aplicação tem 200 pontos de função não ajustados. Um projeto de melhoria incluiu funções que somam 12 pontos, alterou funções que somavam 15 e passaram a somar 20, excluiu funções que somavam 6 e exigiu 4 pontos de conversão de dados.',
              comando: 'O tamanho do projeto de melhoria e o tamanho da aplicação depois dele são, respectivamente,',
              alternativas: ['37 e 211 pontos.', '42 e 211 pontos.', '42 e 215 pontos.', '36 e 226 pontos.', '38 e 232 pontos.'],
              certa: 'B',
              porque: 'No projeto somam-se incluídas (12), alteradas como ficaram (20), excluídas (6) e conversão (4), o que dá 42. Na aplicação, 200 mais 12, mais 20, menos 15 e menos 6 dá 211. A conversão é esforço do projeto e não fica na aplicação, por isso 215 está errado. O valor 37 usa o tamanho antigo das alteradas.',
            },
            {
              licoes: [8],
              enunciado: 'No sistema medido, o servidor cadastra um precatório em um assistente de três telas: dados do credor, dados do cálculo e confirmação. Só na última tela o registro é gravado. Se ele parar antes, nada fica salvo.',
              comando: 'Pela Análise de Pontos de Função, o cadastro corresponde a',
              alternativas: ['três Entradas Externas, uma para cada tela.', 'duas Entradas Externas e uma Consulta Externa.', 'uma Saída Externa, pois a última tela mostra os dados.', 'um Arquivo Lógico Interno com três tipos de registro.', 'uma Entrada Externa, pois as telas formam um só processo elementar.'],
              certa: 'E',
              porque: 'O processo elementar é a menor atividade completa e com sentido para o usuário, que deixa o negócio em estado consistente. Preencher só a primeira tela não completa nada, então as três formam uma única Entrada Externa. Telas são detalhe de construção. A intenção principal é gravar, e não apresentar dados.',
            },
            {
              licoes: [10],
              enunciado: 'A diretora de TI observou que a equipe Alfa entrega 60 pontos de história por Sprint e a equipe Beta entrega 30. Ela pretende premiar a Alfa por ser duas vezes mais produtiva.',
              comando: 'Sobre essa conclusão, é correto afirmar que ela é',
              alternativas: ['válida, desde que as duas equipes usem Sprints de mesma duração.', 'válida, porque pontos de história têm escala definida pelo Guia do Scrum.', 'inválida, porque a escala de pontos é relativa e própria de cada equipe.', 'inválida, porque a velocity deve incluir também os itens iniciados.', 'válida, se cada ponto for convertido em oito horas de trabalho.'],
              certa: 'C',
              porque: 'O ponto de história compara itens dentro do mesmo time. Cada equipe tem sua régua, então 60 de uma não equivale ao dobro de 30 da outra, mesmo com Sprints iguais. O Guia do Scrum não define escala nem usa pontos. A velocity conta só itens concluídos.',
            },
            {
              licoes: [10],
              enunciado: 'Uma equipe concluiu 24, 30, 26 e 28 pontos nas quatro últimas Sprints, de duas semanas cada. Na última delas, um item de 8 pontos ficou quase pronto e não entrou na soma. Restam 170 pontos no Product Backlog, já com esse item.',
              comando: 'Usando a média das quatro Sprints, a previsão para concluir o backlog é de',
              alternativas: ['14 semanas.', '12 semanas.', '7 semanas.', '10 semanas.', '6 semanas.'],
              certa: 'A',
              porque: 'A média é 108 dividido por 4, ou 27 pontos. Dividindo 170 por 27, dá cerca de 6,3, o que exige 7 Sprints, ou 14 semanas. Arredondar para 6 Sprints levaria a 12 semanas, com trabalho sobrando. O item quase pronto não soma pontos. O número 7 é a quantidade de Sprints, não de semanas.',
            },
            {
              licoes: [9, 8],
              enunciado: ['Sobre tipos de contagem e variações da Análise de Pontos de Função, analise as afirmativas a seguir.', 'I. Em um projeto de melhoria, as funções excluídas entram na soma do tamanho do projeto.', 'II. Os Simple Function Points exigem classificar cada função em complexidade baixa, média ou alta.', 'III. Um arquivo contado como AIE em uma aplicação deve ser ALI de outra.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'I, II e III.'],
              certa: 'D',
              porque: 'Excluir função dá trabalho, por isso ela entra no tamanho do projeto de melhoria, embora saia do tamanho da aplicação. Todo AIE é mantido por outra aplicação, na qual é ALI. Os Simple Function Points usam valores fixos por processo elementar e por arquivo lógico, sem avaliar complexidade.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Especificação e IA no desenvolvimento', tituloCurto: 'SDD e harness',
      fases: [
        licao({
          titulo: 'SDD e harness de engenharia assistida por IA', rotulo: 'SDD e harness com IA', incidencia: 'baixa', edital: ['ES10'],
          fonte: { nome: 'Martin Fowler: SDD e harness', url: 'https://www.martinfowler.com/articles/harness-engineering.html' },
          dicas: ['Pergunte o que orienta o agente antes de ele agir e o que confere depois.', 'Quando muda o comportamento, qual artefato muda primeiro?'],
          resumo: `
No **desenvolvimento orientado a especificações** (SDD), a especificação vem antes do código e é a **fonte da verdade** para pessoas e agentes de IA. O tema é recente, e os termos ainda variam entre autores e ferramentas, como GitHub Spec Kit e Kiro.

O oposto é pedir código por conversa e aceitar o que vier, sem registro do que se queria.

## Fluxo típico
1. **Especificar**: o quê e por quê, com critérios de aceitação.
2. **Planejar**: arquitetura, dados, contratos e restrições.
3. **Dividir em tarefas** pequenas e revisáveis.
4. **Implementar**, com o agente, uma tarefa por vez.
5. **Validar** contra a especificação.

Mudou o comportamento desejado? Muda **primeiro a especificação** e os critérios; depois, o código e os testes.

## Níveis de uso

| Nível | O que acontece com a spec |
| Spec-first | guia a construção e pode ser abandonada depois |
| Spec-anchored | é mantida e evolui junto com o código |
| Spec-as-source | é o único artefato editado por pessoas; o código é gerado |

Uma especificação é **executável** quando seus critérios viram verificações automáticas, como testes, cenários Dado/Quando/Então e contratos de API. O SDD se apoia em TDD e BDD, e não os substitui.

## Harness
É tudo o que cerca o modelo de IA e torna seu trabalho confiável: contexto, ferramentas, regras e verificações.

| Controle | Quando atua | Exemplos |
| **Guia** | antes da ação | convenções do projeto em arquivo de contexto, exemplos, spec |
| **Sensor** | depois da ação | testes, linter, tipos, revisão |

- Verificação **computacional**: determinística, rápida e barata (teste, linter, compilador). Roda a cada mudança.
- Verificação **inferencial**: outro modelo julga o resultado. Alcança questões de sentido, mas é mais lenta e pode variar.
- **Avaliações (evals)**: conjunto fixo de casos, executado várias vezes, para comparar modelos, prompts e regras.
- **Guardrails**: limites de ação, como menor privilégio, ambiente isolado e aprovação humana para passos irreversíveis.
- **Contexto**: só o que é relevante e atual. Excesso atrapalha.

Erro que se repete pede melhoria do harness: nova regra, novo teste. Corrigir só o código deixa a causa viva.

## Limites
- Passar nos testes prova aderência à spec, não que **a spec esteja certa**.
- Teste gerado pelo mesmo agente pode repetir o engano dele.
- A **revisão humana** e a responsabilidade pelo resultado continuam com a equipe.

> Pegadinha FGV: tratar SDD como volta à cascata. A spec é viva e muda em ciclos curtos.
`,
          lacunas: [
            ['No desenvolvimento orientado a especificações, a [[especificação]] é a fonte da verdade, e o [[código]] é derivado dela ou conferido com ela.', ['velocity', 'documentação do modelo', 'cronograma'], { titulo: 'Fonte da verdade' }],
            ['Testes e linters são verificações [[computacionais]], de resultado determinístico. A revisão feita por outro modelo de IA é [[inferencial]] e pode variar.', ['manuais', 'contratual', 'compilada', 'presenciais']],
            ['No harness, o [[guia]] orienta o agente antes da ação, e o [[sensor]] confere o resultado depois dela.', ['protótipo', 'backlog', 'épico'], { titulo: 'Controles do agente' }],
            ['No nível [[spec-anchored]], a especificação é mantida e evolui com o código. No nível [[spec-as-source]], as pessoas editam só a especificação.', ['spec-first', 'code-first', 'test-last'], { titulo: 'Níveis de uso' }],
            ['Dar ao agente o [[menor privilégio]] e exigir [[aprovação humana]] em passos irreversíveis são exemplos de guardrails.', ['maior contexto possível', 'acesso de administrador', 'compilação em nuvem'], { titulo: 'Limites de ação' }],
            ['Passar nos testes mostra aderência à especificação, mas não prova que ela esteja [[correta]]. Por isso a [[revisão humana]] continua necessária.', ['formatada', 'compactada', 'geração de código', 'troca de modelo'], { titulo: 'Limites do método' }],
          ],
        }),
        missao({
          titulo: 'Especificação, agentes e controle', rotulo: 'SDD e harness em casos', nivel: 'Difícil', dicas: ['Separe o que orienta antes do que confere depois.', 'Procure a causa que se repete, não o erro do dia.'],
          questoes: [
            {
              licoes: [11],
              enunciado: 'A equipe do analista Ravi adota SDD, com a especificação mantida junto do código. O negócio decidiu que o prazo para anexar documentos passa de 5 para 10 dias. O agente de IA já implementou a regra antiga.',
              comando: 'O procedimento coerente com a abordagem é',
              alternativas: ['pedir ao agente que troque o número no código e registrar a mudança só na mensagem de commit.', 'alterar o teste que falhar após a mudança e manter a especificação como registro histórico.', 'pedir ao agente que deduza a nova regra a partir do código existente.', 'apagar a especificação, já que o código passou a refletir o comportamento real.', 'atualizar a especificação e seus critérios e, a partir deles, ajustar testes e código.'],
              certa: 'E',
              porque: 'No SDD a especificação é a fonte da verdade, então a mudança de comportamento começa por ela e depois chega aos testes e ao código. Mudar só o código cria divergência, e a próxima geração feita a partir da especificação pode trazer a regra antiga de volta.',
            },
            {
              licoes: [11],
              enunciado: 'Em um tribunal, a especificação de cada funcionalidade fica no repositório, é revisada a cada mudança e tem testes que acusam divergência em relação ao código. Os desenvolvedores também editam o código diretamente.',
              comando: 'Esse uso corresponde ao nível',
              alternativas: ['spec-as-source, porque a especificação está versionada.', 'spec-first, porque a especificação foi escrita antes do código.', 'spec-as-source, porque há testes automáticos.', 'spec-anchored, porque a especificação é mantida e evolui com o código.', 'spec-first, porque os desenvolvedores editam o código.'],
              certa: 'D',
              porque: 'A especificação permanece viva e ligada ao código, o que define o spec-anchored. No spec-first, ela pode ser abandonada depois da construção inicial. No spec-as-source, as pessoas não editam o código, apenas a especificação. Versionar ou ter testes não basta para chegar a esse nível.',
            },
            {
              licoes: [11],
              enunciado: ['A arquiteta Simone montou um harness para o agente de codificação de sua equipe. Associe cada elemento ao seu papel.', '1. Guia, que atua antes da ação', '2. Sensor computacional', '3. Sensor inferencial', '( ) Outro modelo de IA lê a alteração e aponta trechos que fogem da intenção da história.', '( ) Arquivo de contexto descreve as camadas do sistema e as convenções de nomes.', '( ) O verificador de tipos roda a cada alteração e devolve os erros ao agente.'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['1 – 2 – 3.', '2 – 1 – 3.', '3 – 1 – 2.', '3 – 2 – 1.', '2 – 3 – 1.'],
              certa: 'C',
              porque: 'O modelo que julga a alteração é um sensor inferencial, pois interpreta sentido e pode variar. O arquivo de contexto orienta o agente antes de ele agir, então é guia. O verificador de tipos confere depois, com resultado determinístico, então é sensor computacional.',
            },
            {
              licoes: [11, 5],
              enunciado: 'A equipe quer transformar os critérios da especificação a seguir em verificações automáticas.',
              codigo: 'funcionalidade: consulta de custas\ncritérios:\n  C1: CPF inválido retorna HTTP 400\n  C2: 95% das respostas em até 800 ms,\n      com 200 usuários simultâneos\n  C3: a tela deve parecer confiável\n  C4: consulta sem login retorna HTTP 401\n  C5: valor total igual à soma das parcelas',
              comando: 'O critério que precisa ser reescrito, por não ser verificável como está, é o',
              alternativas: ['C3.', 'C1.', 'C2.', 'C4.', 'C5.'],
              certa: 'A',
              porque: '“Parecer confiável” não diz o que medir nem qual resultado aceitar, então nem uma pessoa nem um teste dão resposta segura. Os códigos HTTP e a soma das parcelas têm resultado exato. O critério de desempenho traz percentil, tempo e carga, e pode ser conferido por teste de carga.',
            },
            {
              licoes: [11],
              enunciado: 'Pela quarta vez no mês, o agente de IA gerou controladores que acessam o banco sem passar pela camada de serviço. Em todas as vezes, o desenvolvedor Breno corrigiu o código à mão na revisão.',
              comando: 'Do ponto de vista da engenharia do harness, a medida mais eficaz é',
              alternativas: ['aumentar o número de revisores humanos em cada alteração.', 'incluir a regra no contexto do agente e um teste de arquitetura que a verifique.', 'pedir ao agente, em cada conversa, que tenha mais atenção.', 'liberar ao agente acesso de escrita ao banco de produção para que aprenda com o uso.', 'aceitar o acesso direto, pois os testes funcionais continuam passando.'],
              certa: 'B',
              porque: 'O erro se repete, logo o harness deve mudar. A regra no contexto orienta antes da ação, e o teste de arquitetura acusa o desvio de forma determinística, sem depender de alguém notar. Mais revisores tratam o sintoma. Pedir atenção não cria controle nenhum.',
            },
            {
              licoes: [11],
              enunciado: ['Sobre SDD e engenharia assistida por IA, assinale V para a afirmativa verdadeira e F para a falsa.', '( ) Se todos os testes derivados da especificação passam, está provado que a especificação atende ao usuário.', '( ) Testes escritos pelo mesmo agente que gerou o código podem repetir o mesmo mal-entendido.', '( ) Um conjunto fixo de casos de avaliação ajuda a comparar o efeito de trocar o modelo ou o prompt.'],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'V – F – V.', 'F – F – V.', 'F – V – V.', 'F – V – F.'],
              certa: 'D',
              porque: 'Testes derivados da especificação mostram que o código a segue, mas ela pode estar errada; isso é papel da validação com o usuário. O agente que entendeu mal o pedido tende a escrever testes com o mesmo engano. Avaliações com casos fixos dão base de comparação quando algo muda.',
            },
            {
              licoes: [11],
              enunciado: 'Um agente de IA vai executar migrações de banco para a equipe de infraestrutura de um tribunal. A analista Marta precisa definir guardrails.',
              comando: 'As medidas a seguir são adequadas, à exceção de uma. Assinale-a.',
              alternativas: ['Executar as migrações primeiro em ambiente isolado, com dados fictícios.', 'Dar ao agente uma credencial restrita às tabelas da migração.', 'Fornecer credencial de administrador para evitar interrupções por falta de permissão.', 'Exigir aprovação humana antes de comandos que apaguem dados.', 'Registrar os comandos executados pelo agente para auditoria.'],
              certa: 'C',
              porque: 'Credencial de administrador contraria o menor privilégio: um engano do agente, ou uma instrução maliciosa, alcançaria todo o banco. As outras medidas limitam o dano, permitem barrar passos irreversíveis e deixam rastro do que foi feito. Interrupção por falta de permissão é o limite funcionando.',
            },
            {
              licoes: [11, 3],
              enunciado: 'Com agentes de IA, a equipe de Gael passou a abrir mais alterações de código por dia. A revisão humana conclui 5 por dia, e há em média 30 à espera ou em revisão. Considere o sistema estável. A equipe quer reduzir o tempo de espera sem abrir mão da revisão.',
              comando: 'Considerando a lei de Little e as boas práticas de uso de agentes, é correto afirmar que o tempo médio nessa etapa é de',
              alternativas: ['6 dias, e gerar ainda mais código com agentes vai reduzi-lo.', '6 dias, e limitar as alterações abertas ajuda a reduzi-lo.', '25 dias, e limitar as alterações abertas ajuda a reduzi-lo.', '150 dias, e dispensar a revisão é a única saída.', '6 dias, e juntar várias alterações em uma só, bem maior, é o melhor caminho.'],
              certa: 'B',
              porque: 'O tempo médio é 30 dividido por 5, ou 6 dias. A revisão é o gargalo, então gerar mais código só aumenta a fila. Limitar o que está aberto reduz o WIP e o tempo. Juntar tudo em uma alteração enorme torna a revisão mais lenta e superficial.',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha

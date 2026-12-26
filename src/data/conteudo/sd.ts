import { licao, missao, type TrilhaEscrita } from '../construtor'

const trilha: TrilhaEscrita = {
  id: 'sd',
  modulos: [
    {
      titulo: 'Fundamentos de sistemas distribuídos', tituloCurto: 'Fundamentos',
      fases: [
        licao({
          titulo: 'Modelagem de sistemas de grande escala', rotulo: 'Modelagem e estimativas', incidencia: 'baixa', edital: ['SD1', 'FT8'],
          dicas: ['Transforme o dia em segundos antes de dividir.', 'Média não basta: olhe o pico e as cópias.'],
          resumo: `
Projetar um sistema grande é escolher **partes**, **responsabilidades** e **trocas**. Comece pelo problema, não pela ferramenta.

## Roteiro
1. **Requisitos funcionais**: o que o sistema faz (3 a 5 funções centrais).
2. **Requisitos não funcionais**: volume, latência, disponibilidade, consistência, segurança.
3. **Estimativas**: requisições por segundo, armazenamento e banda.
4. **Interfaces e dados**: API, entidades e forma de acesso.
5. **Desenho geral**: cliente, balanceador, serviços, banco, cache, fila.
6. **Gargalos e falhas**: o que quebra primeiro e o que acontece quando quebra.

## Abstração
Abstrair é mostrar só o que importa para a decisão. O **modelo C4** usa quatro níveis de zoom:

| Nível | Mostra |
| Contexto | o sistema, seus usuários e sistemas vizinhos |
| Contêiner | aplicações e bancos que rodam separados |
| Componente | partes internas de um contêiner |
| Código | classes e funções |

No C4, “contêiner” é algo que executa ou guarda dados, e não necessariamente um contêiner Docker.

## Contas de guardanapo
Um dia tem **86.400 segundos**. Use sempre a média e o pico.

\`\`\`
8,64 milhões de requisições por dia
8.640.000 / 86.400 = 100 por segundo
pico de 5 vezes a média = 500 por segundo

200 mil documentos por dia x 2 MB
= 400 GB por dia
com 3 cópias = 1.200 GB por dia
\`\`\`

- Dimensione pelo **pico**, não pela média.
- Conte cópias, índices e tempo de guarda.
- Compare leituras e escritas. Muita leitura pede cache e réplicas. Muita escrita pede fila e particionamento.

## Serviço sem estado
Um serviço **stateless** não guarda a sessão na memória do servidor. O estado fica em banco, cache compartilhado ou token. Assim qualquer instância atende qualquer requisição, e fica fácil acrescentar ou trocar máquinas.

## Ponto único de falha
É a parte cuja queda derruba o todo. Procure-o em cada caixa do desenho: balanceador, banco, fila, DNS, enlace.

> Pegadinha FGV: dimensionar pela média diária. O sistema judicial tem horário de pico, e é nele que a fila se forma.
`,
          lacunas: [
            ['Com 8.640.000 requisições por dia, a média é de [[100]] por segundo. Se o pico for cinco vezes maior, serão [[500]] por segundo.', ['360', '1.000', '6.000', '864'], { titulo: 'Contas de capacidade' }],
            ['No modelo C4, o nível de [[contexto]] mostra o sistema e seus vizinhos. O nível de [[componente]] mostra as partes internas de um contêiner.', ['código', 'implantação', 'rede'], { titulo: 'Níveis de abstração' }],
            ['Um serviço [[sem estado]] não guarda a sessão na memória do servidor, e por isso [[qualquer instância]] pode atender a requisição.', ['sem réplica', 'monolítico', 'só a mesma instância', 'apenas o banco'], { titulo: 'Estado da sessão' }],
            ['A parte cuja queda derruba todo o sistema é o [[ponto único de falha]].', ['balanceador ativo', 'nó de leitura', 'domínio de réplica', 'nível de contexto']],
            ['Dimensionar a capacidade pela [[média]] diária deixa o sistema sem folga no [[pico]] de uso.', ['carga máxima', 'intervalo', 'período ocioso'], { titulo: 'Contas de capacidade' }],
            ['200 mil documentos por dia, de 2 MB cada, ocupam [[400 GB]] por dia. Com três cópias, ocupam [[1.200 GB]].', ['40 GB', '100 GB', '600 GB', '4.000 GB'], { titulo: 'Contas de armazenamento' }],
          ],
        }),
        licao({
          titulo: 'Latência, throughput e percentis', rotulo: 'Latência, vazão e p99', incidencia: 'média', edital: ['SD2'],
          dicas: ['Uma mede o tempo de cada pedido; a outra, quantos passam por segundo.', 'O percentil diz quantos ficaram até aquele valor.'],
          resumo: `
## Duas medidas
- **Latência**: tempo para atender **uma** operação. Unidade: milissegundos.
- **Throughput** (vazão): quantas operações o sistema conclui **por unidade de tempo**. Unidade: requisições por segundo.
- **Largura de banda** é a capacidade máxima do canal. O throughput é o que passa de fato.

Elas não são opostas nem sinônimas. Uma estrada pode ser longa (latência alta) e ter muitas faixas (vazão alta).

## O que muda cada uma

| Técnica | Latência | Throughput |
| Cache | reduz | aumenta |
| Mais instâncias | quase não muda sem fila | aumenta |
| Processar em lote | aumenta para cada item | aumenta |
| Aproximar o servidor (CDN) | reduz | pode aumentar |

Perto do limite de uso, forma-se **fila**, e a latência dispara mesmo com vazão estável.

## Percentis
O **p95** é o valor até o qual ficaram 95% das medições. Se o p99 é 1,2 s, então 99% das requisições levaram **até** 1,2 s e cerca de 1% levou mais.

\`\`\`
20 medições em ordem crescente
p95 = 19ª medição (0,95 x 20 = 19)
\`\`\`

- A **média esconde a cauda**. Nove respostas de 100 ms e uma de 10 s dão média de 1.090 ms, que não descreve nenhuma delas.
- O **p50** é a mediana.
- Percentis de servidores diferentes **não** podem ser somados nem tirados em média.

## Latência de cauda
Se uma tela chama 100 serviços em paralelo e cada um tem 1% de chance de ser lento, a chance de ao menos um atrasar é:

\`\`\`
1 - 0,99^100 = 63%, aproximadamente
\`\`\`

Por isso, sistemas com muitas chamadas acompanham o p99.

## Concorrência
Pela lei de Little, as requisições em andamento são a vazão vezes a latência: 200 por segundo x 0,25 s = 50 simultâneas.

## SLI, SLO e SLA
- **SLI** é o indicador medido, como o p95.
- **SLO** é a meta interna para ele.
- **SLA** é o acordo com o cliente, com consequência se for descumprido.

> Pegadinha FGV: dizer que aumentar o throughput sempre reduz a latência. O processamento em lote mostra o contrário.
`,
          lacunas: [
            ['O tempo para atender uma operação é a [[latência]]. O número de operações concluídas por segundo é o [[throughput]].', ['disponibilidade', 'uptime', 'largura de banda'], { titulo: 'Medidas de desempenho' }],
            ['Se o p99 é 1,2 s, então [[99%]] das requisições levaram até 1,2 s e cerca de [[1%]] levou mais que isso.', ['50%', '12%', '100%'], { titulo: 'Leitura da cauda' }],
            ['Processar em lote conclui mais itens por segundo, o que eleva a [[vazão]]. Mas cada item espera mais, o que eleva sua [[latência]].', ['disponibilidade', 'consistência', 'largura de banda'], { titulo: 'Processamento em lote' }],
            ['A [[média]] esconde os casos lentos. Por isso se acompanha um [[percentil]] alto, como o p99.', ['cauda', 'banda', 'desvio nulo'], { titulo: 'Medidas de desempenho' }],
            ['O [[SLO]] é a meta interna para um indicador. O [[SLA]] é o acordo com o cliente, com consequência se for descumprido.', ['SLI', 'p95', 'RPO'], { titulo: 'Metas de serviço' }],
            ['Com 200 requisições por segundo e latência média de 0,25 s, há em média [[50]] requisições em andamento.', ['25', '200', '800', '5']],
          ],
        }),
        licao({
          titulo: 'CAP, PACELC, ACID e BASE', rotulo: 'CAP, PACELC, ACID e BASE', incidencia: 'média', edital: ['SD3', 'SD4'],
          dicas: ['A escolha do CAP só aparece quando a rede se parte.', 'O “C” não significa a mesma coisa em CAP e em ACID.'],
          resumo: `
## Teorema CAP
Em um sistema distribuído com dados replicados:

- **Consistência (C)**: toda leitura vê a escrita mais recente, como se houvesse uma só cópia (linearizabilidade).
- **Disponibilidade (A)**: todo nó que não falhou responde às requisições.
- **Tolerância a partição (P)**: o sistema segue funcionando apesar de mensagens perdidas entre nós.

Partições de rede acontecem, então P não é opcional na prática. **Durante uma partição**, é preciso escolher:

| Escolha | O que faz na partição | Preço |
| CP | recusa ou atrasa operações sem maioria | parte dos pedidos falha |
| AP | responde em todos os lados | pode devolver dado antigo |

**Sem partição, o CAP não obriga a abrir mão de C nem de A.** Dizer “escolha dois de três” sem essa ressalva é impreciso.

## PACELC
Completa o CAP: se há **P**artição, escolha **A** ou **C**; senão (**E**lse), escolha entre **L**atência e **C**onsistência. Mesmo com a rede boa, esperar a confirmação das réplicas custa tempo.

- **PA/EL**: prefere disponibilidade e baixa latência. Exemplo comum: Cassandra na configuração padrão.
- **PC/EC**: prefere consistência sempre.

Muitos bancos permitem ajustar isso por operação. O rótulo vale para uma configuração.

## ACID

| Letra | Garantia |
| Atomicidade | tudo ou nada |
| Consistência | as regras e restrições do banco são preservadas |
| Isolamento | transações simultâneas não se atrapalham |
| Durabilidade | o que foi confirmado sobrevive à queda |

## BASE
- **Basically Available**: o sistema responde na maior parte do tempo.
- **Soft state**: o estado pode mudar sem nova escrita, enquanto as réplicas se acertam.
- **Eventual consistency**: se as escritas param, as réplicas **convergem** com o tempo.

Use ACID onde o erro custa caro, como bloqueio de valores. BASE serve onde um atraso é aceitável, como contador de visitas. Um sistema pode usar os dois. NoSQL não é sinônimo de BASE: há bancos NoSQL com transações ACID.

> Pegadinha FGV: igualar o C do CAP ao C do ACID. No CAP, é ver a escrita mais recente em qualquer nó. No ACID, é respeitar as regras do banco.
`,
          lacunas: [
            ['Durante uma [[partição de rede]], o sistema precisa escolher entre responder sempre e garantir a leitura da [[escrita mais recente]].', ['migração de dados', 'compactação', 'primeira escrita', 'réplica mais próxima'], { titulo: 'Teorema de Brewer' }],
            ['Um sistema [[CP]] pode recusar operações para não divergir. Um sistema [[AP]] responde, mesmo com risco de devolver dado antigo.', ['EL', 'EC', 'BI'], { titulo: 'Teorema de Brewer' }],
            ['No PACELC, sem partição, a escolha é entre [[latência]] e [[consistência]].', ['durabilidade', 'atomicidade', 'banda'], { titulo: 'Além do CAP: o caso normal' }],
            ['A [[atomicidade]] garante tudo ou nada. A [[durabilidade]] garante que o confirmado sobreviva à queda.', ['latência', 'elasticidade', 'convergência'], { titulo: 'Propriedades de transações' }],
            ['Na consistência [[eventual]], se as escritas param, as réplicas [[convergem]] com o tempo.', ['imediata', 'referencial', 'divergem', 'expiram'], { titulo: 'Modelo de réplicas' }],
            ['O isolamento evita que transações [[simultâneas]] se atrapalhem.', ['concluídas', 'canceladas', 'antigas', 'somente de leitura'], { titulo: 'Propriedades de transações' }],
          ],
        }),
        missao({
          titulo: 'Escala, desempenho e consistência', rotulo: 'Bases de system design', nivel: 'Fácil', dicas: ['Anote as unidades antes de fazer a conta.', 'Procure no caso a palavra partição ou o sinal dela.'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'O arquiteto Danilo estima a carga do novo portal de consulta processual. Ele prevê 17.280.000 requisições por dia e pico igual a quatro vezes a média.',
              comando: 'O sistema deve ser dimensionado para suportar, no pico,',
              alternativas: ['200 requisições por segundo.', '800 requisições por segundo.', '1.200 requisições por segundo.', '2.880 requisições por segundo.', '4.800 requisições por segundo.'],
              certa: 'B',
              porque: 'Um dia tem 86.400 segundos. Dividindo 17.280.000 por 86.400, a média é 200 por segundo. O pico é quatro vezes isso, ou 800. Parar em 200 é dimensionar pela média, e o sistema formaria fila justamente no horário mais usado.',
            },
            {
              licoes: [2],
              enunciado: 'O painel de monitoramento de uma API do TJPB mostra p50 de 90 ms e p99 de 1,2 s.',
              comando: 'Com base nesses dados, é correto afirmar que',
              alternativas: ['a média das respostas é de 1,2 s.', 'a resposta mais lenta levou 1,2 s.', '99% das requisições levaram mais de 1,2 s.', 'metade das requisições levou até 90 ms.', '50% das requisições falharam.'],
              certa: 'D',
              porque: 'O p50 é a mediana: metade das requisições levou até 90 ms. O p99 de 1,2 s indica que 99% levaram até esse tempo, e não mais. A resposta mais lenta pode ter passado muito de 1,2 s, pois está no 1% restante. Percentil não informa média nem taxa de falhas.',
            },
            {
              licoes: [2],
              enunciado: 'Para gravar mais registros por segundo, a desenvolvedora Alba passou a acumular 500 eventos e enviá-los juntos ao banco. Antes, cada evento era enviado assim que chegava.',
              comando: 'O efeito mais provável dessa mudança é',
              alternativas: ['maior throughput e maior latência para cada evento.', 'menor throughput e menor latência para cada evento.', 'maior throughput e nenhuma alteração na latência de cada evento.', 'menor largura de banda disponível na rede.', 'menor throughput e maior latência para cada evento.'],
              certa: 'A',
              porque: 'O lote divide o custo fixo de cada envio entre muitos eventos, por isso a vazão sobe. Em troca, o primeiro evento espera o lote encher, e a latência individual aumenta. O caso mostra que vazão e latência não andam sempre juntas.',
            },
            {
              licoes: [3],
              enunciado: 'Um cadastro nacional é replicado em cinco nós. Uma falha de rede isolou dois deles dos outros três. Enquanto a falha durou, o grupo de três nós continuou gravando, e o grupo de dois recusou leituras e escritas para não devolver dados divergentes.',
              comando: 'Segundo o teorema CAP, durante a partição o sistema priorizou',
              alternativas: ['a disponibilidade, abrindo mão da tolerância a partição.', 'a latência, abrindo mão da consistência.', 'a consistência, abrindo mão da disponibilidade em parte dos nós.', 'a disponibilidade, abrindo mão da consistência.', 'a consistência e a disponibilidade, sem perda alguma.'],
              certa: 'C',
              porque: 'O grupo sem maioria parou de responder para não divergir. Isso é comportamento CP: mantém a consistência e perde disponibilidade naqueles nós. Um sistema AP teria respondido nos dois lados, com risco de dado antigo. Latência não é uma das propriedades do CAP; ela aparece no PACELC.',
            },
            {
              licoes: [3],
              enunciado: ['Sobre os teoremas CAP e PACELC, analise as afirmativas a seguir.', 'I. Pelo CAP, um sistema sem partição de rede é obrigado a abrir mão da consistência ou da disponibilidade.', 'II. O PACELC acrescenta a troca entre latência e consistência quando não há partição.', 'III. Um sistema classificado como PA/EL prefere baixa latência à consistência na operação normal.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'III, apenas.', 'I e II, apenas.', 'I, II e III.', 'II e III, apenas.'],
              certa: 'E',
              porque: 'O CAP só impõe a escolha entre consistência e disponibilidade durante a partição, por isso a primeira afirmativa é falsa. O PACELC trata também da operação normal, em que se troca latência por consistência. No rótulo PA/EL, a parte EL indica preferência por latência quando a rede está boa.',
            },
            {
              licoes: [3],
              enunciado: ['Associe cada propriedade ACID à situação que ela garante em um sistema de depósitos judiciais.', '1. Atomicidade', '2. Isolamento', '3. Durabilidade', '( ) Após a confirmação, o depósito continua registrado mesmo se o servidor cair em seguida.', '( ) Se o crédito falhar, o débito já feito na mesma transação é desfeito.', '( ) Duas transações ao mesmo tempo não enxergam os valores intermediários uma da outra.'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['1 – 3 – 2.', '3 – 1 – 2.', '3 – 2 – 1.', '2 – 1 – 3.', '1 – 2 – 3.'],
              certa: 'B',
              porque: 'Sobreviver à queda depois da confirmação é durabilidade. Desfazer o débito quando o crédito falha é atomicidade, o tudo ou nada. Não enxergar valores intermediários de outra transação é isolamento. Durabilidade e atomicidade se confundem, mas a primeira trata do que já foi confirmado.',
            },
            {
              licoes: [3],
              enunciado: 'O contador de acessos às notícias do portal é replicado em três regiões. Por alguns segundos, cada região pode mostrar um número diferente. Sem novos acessos, todas chegam ao mesmo valor.',
              comando: 'Esse comportamento é característico',
              alternativas: ['do isolamento serializável das propriedades ACID.', 'da linearizabilidade exigida pelo CAP.', 'da atomicidade distribuída em duas fases.', 'da consistência eventual do modelo BASE.', 'da ausência de tolerância a partição.'],
              certa: 'D',
              porque: 'Réplicas que divergem por um tempo e depois convergem descrevem a consistência eventual, uma das ideias do BASE. A linearizabilidade exigiria que toda leitura visse a última escrita. A atomicidade em duas fases confirma em todos os nós juntos, o que o caso não faz.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Comunicação entre sistemas', tituloCurto: 'Comunicação',
      fases: [
        licao({
          titulo: 'Comunicação síncrona: REST e gRPC', rotulo: 'REST, HTTP e gRPC', incidencia: 'alta', edital: ['SD5', 'FT8'],
          fonte: { nome: 'RFC 9110: HTTP Semantics', url: 'https://www.rfc-editor.org/rfc/rfc9110' },
          dicas: ['Imagine o cliente repetindo o pedido: o estado final muda?', 'O primeiro dígito do código diz de quem é o problema.'],
          resumo: `
Na comunicação **síncrona**, quem chama espera a resposta. É simples de entender, mas acopla os dois lados no tempo: se um para, o outro sente.

## REST
Estilo de arquitetura com **recursos** identificados por URI, representações (como JSON), **interface uniforme** e servidor **sem estado de sessão**. Respostas podem ser guardadas em cache.

| Método | Uso | Seguro | Idempotente |
| GET | ler | sim | sim |
| HEAD | ler só os cabeçalhos | sim | sim |
| PUT | criar ou substituir no URI indicado | não | sim |
| DELETE | remover | não | sim |
| POST | criar em uma coleção, processar | não | não |
| PATCH | alterar parte | não | não garantido |

**Seguro** não altera o estado. **Idempotente** significa que repetir o mesmo pedido deixa o servidor no **mesmo estado** de uma única execução. A resposta pode mudar: o segundo DELETE pode devolver 404. Para repetir um POST sem duplicar, usa-se uma **chave de idempotência**.

## Códigos de status

| Código | Sentido |
| 200, 201, 204 | certo; criado; certo e sem corpo |
| 202 | aceito, ainda não concluído |
| 301, 304 | mudou de endereço; não modificado |
| 400, 422 | pedido malformado; conteúdo entendido, mas inválido |
| 401 | não autenticado |
| 403 | autenticado, mas sem permissão |
| 404, 405 | não encontrado; método não permitido |
| 409 | conflito com o estado atual |
| 429 | requisições demais |
| 500 | erro interno |
| 502, 504 | resposta inválida do servidor de trás; tempo esgotado à espera dele |
| 503 | indisponível no momento |

Depois de um 201, o cabeçalho \`Location\` informa o endereço do recurso criado. O \`Retry-After\` pode acompanhar 429 e 503.

## gRPC
Chamada remota de procedimentos sobre **HTTP/2**. O contrato fica em um arquivo \`.proto\`, e as mensagens usam **Protocol Buffers**, formato binário e compacto.

- Quatro formas: simples, streaming do servidor, do cliente e **bidirecional**.
- Gera código de cliente e servidor em várias linguagens.
- Navegadores precisam de um intermediário (gRPC-Web).

Regra prática: REST para API pública e navegador; gRPC para chamadas internas, frequentes e com contrato rígido.

> Pegadinha FGV: trocar 401 por 403. Se o sistema sabe quem é a pessoa e nega, é 403.
`,
          lacunas: [
            ['O código [[401]] indica falta de autenticação. O código [[403]] indica que a pessoa é conhecida, mas não tem permissão.', ['404', '409', '503', '201'], { titulo: 'Códigos de status' }],
            ['Um método é [[idempotente]] quando repetir o pedido deixa o servidor no mesmo estado. É [[seguro]] quando não altera esse estado.', ['síncrono', 'binário', 'versionado'], { titulo: 'Métodos HTTP' }],
            ['O gRPC usa [[HTTP/2]] no transporte e [[Protocol Buffers]] como formato padrão das mensagens.', ['FTP', 'SMTP', 'XML Schema'], { titulo: 'Chamada remota de procedimentos' }],
            ['HTTP/1.1 [[201]] Created\n[[Location]]: /processos/77', ['204', '304', 'Retry-After', 'Accept'], { codigo: true, titulo: 'Resposta de criação' }],
            ['O código [[202]] informa que o pedido foi aceito e ainda não foi concluído. O [[429]] informa excesso de requisições.', ['204', '301', '404', '500'], { titulo: 'Códigos de status' }],
            ['Para substituir um recurso inteiro no URI indicado, usa-se [[PUT]]. Para alterar só uma parte, usa-se [[PATCH]].', ['GET', 'HEAD', 'OPTIONS'], { titulo: 'Métodos HTTP' }],
          ],
        }),
        licao({
          titulo: 'Mensageria, WebSockets, SSE e webhooks', rotulo: 'Comunicação assíncrona', incidencia: 'alta', edital: ['SD6', 'FT8'],
          dicas: ['Veja quem precisa falar: só o servidor, os dois lados ou outro sistema.', 'Se a mensagem pode chegar duas vezes, o que protege o dado?'],
          resumo: `
Na comunicação **assíncrona**, quem envia não fica parado à espera do resultado.

## Mensageria
O produtor entrega a mensagem a um intermediário (**broker**), que a guarda até o consumidor processar. Isso **desacopla** os lados no tempo e absorve picos.

- **Fila**: cada mensagem é tratada por **um** dos consumidores concorrentes.
- **Publicação e assinatura**: **cada** assinante recebe sua cópia.

| Garantia | Risco |
| No máximo uma vez | perder mensagem |
| Pelo menos uma vez | **repetir** mensagem |
| Exatamente uma vez | custosa, e vale só dentro de certos limites |

O comum é “pelo menos uma vez” com **consumidor idempotente**, que reconhece o identificador já tratado. A confirmação (**ack**) vai **depois** de processar. Se o consumidor cair antes dela, o broker entrega de novo. Mensagem que falha repetidas vezes vai para a **fila de mensagens mortas (DLQ)**.

## Tempo real

| Técnica | Direção | Detalhe |
| Polling | cliente pergunta de tempos em tempos | simples, com muitos pedidos vazios |
| Long polling | servidor segura a resposta até haver novidade | uma resposta por pedido |
| SSE | **só do servidor para o cliente** | HTTP comum, texto, reconexão automática no navegador |
| WebSocket | **os dois lados** na mesma conexão | bom para chat e edição conjunta |

Em HTTP/1.1, o WebSocket começa com um pedido de troca de protocolo:

\`\`\`
GET /chat HTTP/1.1
Connection: Upgrade
Upgrade: websocket

HTTP/1.1 101 Switching Protocols
\`\`\`

Depois disso, a conexão fica aberta e bidirecional (\`ws://\` ou \`wss://\`, com TLS). O SSE usa o tipo \`text/event-stream\` e a interface \`EventSource\`.

## Webhook
É uma **API reversa**: o sistema de origem chama uma URL sua quando algo acontece. Dispensa perguntar toda hora.

Quem recebe deve:

1. Conferir a assinatura **HMAC**, que mostra origem e integridade.
2. Gravar o evento, responder **2xx rápido** e processar depois.
3. Ignorar repetição pelo identificador do evento, pois a origem **reenvia** quando não recebe confirmação.

> Pegadinha FGV: escolher WebSocket quando só o servidor envia dados. O SSE resolve com menos complexidade.
`,
          lacunas: [
            ['No SSE, os dados seguem só [[do servidor para o cliente]]. No WebSocket, a conexão é [[bidirecional]].', ['do cliente para o servidor', 'entre dois brokers', 'descartável'], { titulo: 'Tempo real na web' }],
            ['Na garantia de entrega [[pelo menos uma vez]], a mensagem pode se repetir. Por isso o consumidor deve ser [[idempotente]].', ['no máximo uma vez', 'exatamente uma vez', 'síncrono', 'anônimo'], { titulo: 'Garantias de entrega' }],
            ['A mensagem que falha repetidas vezes vai para a [[fila de mensagens mortas]].', ['fila de prioridade', 'conexão de upgrade', 'réplica de leitura', 'lista de assinantes'], { titulo: 'Falhas no consumo' }],
            ['Na [[fila]], cada mensagem é tratada por um só consumidor. Na [[publicação e assinatura]], cada interessado recebe sua cópia.', ['API reversa', 'conexão TLS', 'consulta periódica'], { titulo: 'Modelos de troca' }],
            ['GET /chat HTTP/1.1\nConnection: [[Upgrade]]\n\nHTTP/1.1 [[101]] Switching Protocols', ['Close', 'Accept', '200', '302'], { codigo: true, titulo: 'Abertura da conexão bidirecional' }],
            ['Quem recebe um webhook confere a assinatura [[HMAC]] e responde rápido com um código da faixa [[2xx]].', ['Base64', 'gzip', '3xx', '5xx'], { titulo: 'Notificação entre sistemas' }],
          ],
        }),
        missao({
          titulo: 'Escolha da comunicação', rotulo: 'HTTP, gRPC, filas e tempo real', nivel: 'Médio', dicas: ['Pergunte o que acontece se o pedido chegar duas vezes.', 'Observe a direção em que os dados andam.'],
          questoes: [
            {
              licoes: [4],
              enunciado: 'O cliente de uma API enviou um pedido e a conexão caiu antes da resposta. Sem saber se o servidor chegou a processá-lo, a desenvolvedora Nara quer que o cliente repita o mesmo pedido automaticamente, sem mecanismo extra de controle.',
              comando: 'Pela semântica do HTTP, essa repetição é segura quanto ao estado final do servidor se o pedido for',
              alternativas: ['POST /guias', 'PATCH /contador, somando 1 ao valor atual', 'POST /processos/10/movimentos', 'POST /pagamentos/9/estornos', 'PUT /processos/10/endereco'],
              certa: 'E',
              porque: 'O PUT é idempotente: gravar duas vezes a mesma representação no mesmo URI deixa o recurso igual. O POST não tem essa garantia e pode criar guia, movimento ou estorno em dobro. O PATCH que soma 1 aplicaria a soma duas vezes. Para repetir POST, seria preciso uma chave de idempotência.',
            },
            {
              licoes: [4],
              enunciado: 'Uma servidora autenticada, com token válido, pede um processo sigiloso. A API reconhece quem ela é, mas verifica que seu perfil não tem acesso. A política do órgão é informar a negativa de modo explícito.',
              comando: 'O código de status adequado é',
              alternativas: ['401, porque a credencial precisa ser renovada.', '404, porque o processo não existe para ela.', '403, porque a identidade é conhecida, mas falta permissão.', '409, porque há conflito entre perfil e processo.', '405, porque o método usado não é permitido.'],
              certa: 'C',
              porque: 'O 403 indica que o servidor entendeu o pedido e se recusa a atendê-lo por falta de permissão. O 401 trata de autenticação ausente ou inválida, e o token está válido. Algumas APIs usam 404 para esconder a existência do recurso, mas aqui a política é informar a negativa.',
            },
            {
              licoes: [4],
              enunciado: 'Uma API recebe pedidos de exportação que levam cerca de 20 minutos. O analista Murilo quer responder na hora, informar que o pedido foi aceito e dar um endereço para acompanhar o andamento.',
              comando: 'A resposta mais adequada é',
              alternativas: ['202, com o endereço do recurso que mostra o andamento.', '200, com o corpo vazio e a conexão mantida até o fim.', '204, pois ainda não há conteúdo a devolver.', '304, pois o arquivo ainda não foi modificado.', '503, com pedido para tentar de novo em 20 minutos.'],
              certa: 'A',
              porque: 'O 202 diz que o pedido foi aceito, mas o processamento não terminou. O endereço de acompanhamento permite consultar o resultado depois. O 204 indicaria sucesso concluído, sem corpo. O 503 diria que o serviço está indisponível, o que é falso, e o 304 serve à validação de cache.',
            },
            {
              licoes: [4],
              enunciado: 'Dois serviços internos trocam milhares de mensagens por segundo, nos dois sentidos e ao mesmo tempo. A equipe quer contrato formal, código de cliente gerado em Java e Python e formato binário compacto.',
              comando: 'A opção que reúne essas características é',
              alternativas: ['REST com JSON sobre HTTP/1.1.', 'webhook com assinatura HMAC.', 'SSE com EventSource.', 'gRPC com streaming bidirecional.', 'polling com cabeçalho Retry-After.'],
              certa: 'D',
              porque: 'O gRPC define o contrato em arquivo .proto, gera código em várias linguagens, usa Protocol Buffers e permite streaming nos dois sentidos sobre HTTP/2. REST com JSON é texto e segue pedido e resposta. O SSE só leva dados do servidor ao cliente, e o webhook é notificação entre sistemas.',
            },
            {
              licoes: [5],
              enunciado: 'O painel de audiências de um fórum, aberto em navegadores, deve mostrar na hora as mudanças de sala enviadas pelo servidor. O painel não envia nada. A equipe quer usar HTTP comum e contar com reconexão automática do navegador.',
              comando: 'A tecnologia mais adequada é',
              alternativas: ['WebSocket, pois é a única que permite envio pelo servidor.', 'Server-Sent Events, por meio da interface EventSource.', 'webhook, com URL cadastrada em cada navegador.', 'gRPC com streaming do cliente.', 'polling a cada cinco minutos.'],
              certa: 'B',
              porque: 'O fluxo é só do servidor para o cliente, e o SSE atende com HTTP comum e reconexão feita pelo próprio EventSource. O WebSocket também funcionaria, mas não é o único e exige tratar a reconexão no código. Navegador não expõe URL para receber webhook. Polling de cinco minutos não mostra a mudança na hora.',
            },
            {
              licoes: [5],
              enunciado: 'O consumidor a seguir trata mensagens de uma fila com entrega “pelo menos uma vez”.',
              codigo: 'ao receber(msg):\n    creditar(msg.conta, msg.valor)\n    # o servidor pode cair aqui\n    confirmar(msg)',
              comando: 'Se o servidor cair no ponto indicado e a mensagem for entregue de novo, haverá crédito em dobro. A correção adequada é',
              alternativas: ['chamar confirmar(msg) antes de creditar, sem outra mudança no código do consumidor.', 'retirar a confirmação, para que a fila descarte a mensagem sozinha.', 'aumentar o número de consumidores da fila.', 'trocar a fila por publicação e assinatura.', 'gravar crédito e identificador da mensagem na mesma transação e ignorar repetidos.'],
              certa: 'E',
              porque: 'A entrega repetida é esperada nessa garantia, então o consumidor deve ser idempotente. Gravar crédito e identificador juntos permite reconhecer a repetição. Confirmar antes apenas troca o problema: se a queda vier antes do crédito, a mensagem se perde. Mais consumidores não evitam a duplicação.',
            },
            {
              licoes: [5],
              enunciado: ['A analista Ester implementa um endpoint que recebe webhooks de uma plataforma de pagamentos. Assinale V para a afirmativa verdadeira e F para a falsa.', '( ) A conferência do HMAC permite verificar a integridade da notificação e se ela veio de quem conhece o segredo.', '( ) O endpoint deve concluir todo o processamento, mesmo que demore minutos, antes de responder.', '( ) A mesma notificação pode chegar mais de uma vez e deve ser reconhecida pelo identificador do evento.'],
              comando: 'A sequência correta é',
              alternativas: ['V – V – V.', 'F – V – V.', 'V – F – V.', 'V – F – F.', 'F – F – V.'],
              certa: 'C',
              porque: 'O HMAC usa um segredo compartilhado, por isso confere integridade e origem. O endpoint deve gravar o evento e responder logo; se demorar, a origem supõe falha e reenvia. Como há reenvio, o identificador do evento evita tratar a mesma notificação duas vezes.',
            },
            {
              licoes: [5],
              enunciado: 'Ao abrir a tela de edição conjunta de minutas, o navegador enviou GET /minutas/8 com os cabeçalhos “Connection: Upgrade” e “Upgrade: websocket”. O servidor aceitou a troca de protocolo, em HTTP/1.1.',
              comando: 'A resposta do servidor e o que ocorre em seguida são, respectivamente,',
              alternativas: ['200 OK, e a conexão se fecha após o corpo da resposta.', '101 Switching Protocols, e a mesma conexão passa a transportar mensagens nos dois sentidos.', '201 Created, e o servidor abre outra conexão até o navegador.', '302 Found, e o navegador repete o pedido em um endereço ws.', '101 Switching Protocols, e dali em diante só o servidor pode enviar mensagens pela conexão.'],
              certa: 'B',
              porque: 'O 101 confirma a troca de protocolo. A mesma conexão TCP continua aberta e passa a transportar quadros do WebSocket nos dois sentidos. O servidor não abre conexão nova até o navegador. O envio só pelo servidor é característica do SSE, não do WebSocket.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Escala e disponibilidade', tituloCurto: 'Escala e disponibilidade',
      fases: [
        licao({
          titulo: 'Escalabilidade, sharding e replicação', rotulo: 'Escala, shards e réplicas', incidencia: 'média', edital: ['SD7', 'SD10'],
          dicas: ['Copiar os dados ou dividir os dados? São problemas diferentes.', 'No quórum, some os nós que leem e os que gravam.'],
          resumo: `
## Vertical x horizontal
- **Vertical** (scale up): máquina maior. Simples, mas tem teto e costuma manter o ponto único de falha.
- **Horizontal** (scale out): mais máquinas. Cresce mais e tolera falhas, mas pede balanceador, serviço sem estado e cuidado com os dados.

## Replicação: copiar
Cada réplica tem os **mesmos** dados. Ajuda a **leitura** e a disponibilidade.

| Tipo | O líder confirma | Efeito |
| Síncrona | depois que a réplica confirma | não perde o confirmado; escrita mais lenta |
| Assíncrona | logo após gravar em si | rápida; pode **perder** as últimas escritas se o líder cair |

Na assíncrona existe **atraso de replicação**: a pessoa grava, lê na réplica e não vê o que gravou. Uma saída é ler do líder os dados que ela acabou de alterar.

## Quórum
Com N réplicas, W confirmações para gravar e R respostas para ler:

\`\`\`
W + R > N
N = 3, W = 2, R = 2  →  4 > 3
\`\`\`

A regra faz o grupo de leitura e o de escrita terem ao menos **um nó em comum**, que conhece a última escrita confirmada. A escrita tolera a queda de N - W nós, e a leitura, de N - R.

## Sharding: dividir
Cada **shard** (partição horizontal) guarda **parte das linhas**. Ajuda **escrita** e volume.

| Estratégia | Vantagem | Risco |
| Faixa | consultas por intervalo | faixa atual vira ponto quente |
| Hash da chave | distribui bem | consulta por intervalo vai a todos os shards |
| Hash consistente | pouco dado muda de lugar | precisa de nós virtuais para equilibrar |
| Diretório | flexível | a tabela de localização vira ponto crítico |

Com \`hash(chave) % N\`, trocar N muda o destino de quase tudo. De 4 para 5 nós, cerca de **80%** das chaves mudam. No **hash consistente**, muda só a parte que o nó novo assume, perto de **1/5**.

## Chave de partição
Boa chave tem muitos valores, espalha a carga e aparece nas consultas comuns. Chave ruim cria **ponto quente**. Junções e transações entre shards são caras.

Replicação e sharding se combinam: cada shard pode ter suas réplicas.

> Pegadinha FGV: dizer que réplica de leitura resolve excesso de escrita. Toda réplica precisa aplicar todas as escritas.
`,
          lacunas: [
            ['A [[replicação]] mantém cópias dos mesmos dados. O [[sharding]] coloca partes diferentes dos dados em nós diferentes.', ['compactação', 'normalização', 'escala vertical'], { titulo: 'Copiar ou dividir' }],
            ['Na replicação [[assíncrona]], o líder confirma sem esperar as réplicas e pode [[perder]] as últimas escritas se cair.', ['síncrona', 'bloquear', 'duplicar'], { titulo: 'Cópias de dados' }],
            ['Com N = 5 e W = 4, o menor R que garante um nó em comum entre leitura e escrita é [[2]]. Nesse caso, a soma W + R é [[6]].', ['1', '3', '7', '9'], { titulo: 'Quórum' }],
            ['Ao acrescentar um nó, o hash [[consistente]] move poucas chaves, enquanto o hash com [[módulo]] do número de nós move quase todas.', ['criptográfico', 'intervalo', 'diretório'], { titulo: 'Distribuição de chaves' }],
            ['Particionar por [[faixa]] de data facilita consultas por intervalo, mas concentra as gravações novas em um [[ponto quente]].', ['hash', 'nó virtual', 'quórum de leitura'], { titulo: 'Estratégias de partição' }],
            ['Trocar a máquina por uma maior é escala [[vertical]]. Acrescentar máquinas é escala [[horizontal]].', ['diagonal', 'lógica', 'síncrona'], { titulo: 'Formas de crescer' }],
          ],
        }),
        licao({
          titulo: 'Alta disponibilidade, failover e cluster', rotulo: 'Disponibilidade e failover', incidencia: 'média', edital: ['SD8', 'FT14'],
          dicas: ['Em série, multiplique as disponibilidades. Em paralelo, multiplique as falhas.', 'Se um nó cair, os outros aguentam a carga?'],
          resumo: `
**Alta disponibilidade** é manter o serviço no ar apesar de falhas. O caminho é eliminar pontos únicos de falha com redundância, detecção e troca automática.

## Medida

\`\`\`
A = MTBF / (MTBF + MTTR)
\`\`\`

Aqui, MTBF é o tempo médio em operação entre falhas e MTTR é o tempo médio de reparo. **Reparar mais rápido** também aumenta a disponibilidade.

| Disponibilidade | Parada por ano (365 dias) |
| 99% | 87,6 horas |
| 99,9% | 8,76 horas |
| 99,99% | 52,56 minutos |

## Em série e em paralelo
Supondo falhas independentes:

\`\`\`
Série (todos são necessários)
A = A1 x A2
0,99 x 0,98 = 0,9702 = 97,02%

Paralelo (basta um funcionar)
A = 1 - (1 - A1) x (1 - A2)
1 - 0,01 x 0,01 = 0,9999 = 99,99%
\`\`\`

Em série, o resultado é **menor** que o pior componente. Em paralelo, é **maior** que o melhor. Resolva primeiro cada grupo em paralelo e depois multiplique em série.

## Cluster

| Modo | Como funciona | Cuidado |
| Ativo-passivo | um atende; o outro espera e assume | capacidade parada; há tempo de troca |
| Ativo-ativo | todos atendem ao mesmo tempo | os que sobram precisam aguentar a carga toda |

Dois nós ativos a 70% cada um não formam boa proteção: se um cair, o outro receberia 140%. A regra **N+1** reserva um nó além do necessário.

- **Failover**: troca para o nó reserva. **Failback**: volta ao original.
- **Heartbeat**: sinal periódico de vida entre os nós.
- **IP virtual**: endereço que migra para o nó que assume, como faz o Keepalived com VRRP.

## Split-brain
A rede entre os nós cai, cada lado acha que o outro morreu e os dois assumem como principal. Resultado: dados divergentes. As defesas são o **quórum** (só age quem tem maioria), a testemunha e o **fencing**, que isola o nó suspeito. Com 3 nós, a maioria é 2; com 5, é 3. Por isso se prefere número **ímpar**.

## RTO e RPO
**RTO** é o tempo máximo para voltar. **RPO** é a perda máxima de dados aceita, medida em tempo. Backup não é alta disponibilidade: ele recupera dados, mas não mantém o serviço no ar.

> Pegadinha FGV: somar ou tirar média de disponibilidades em série. O certo é multiplicar.
`,
          lacunas: [
            ['Dois componentes em série, com 99% e 98%, dão disponibilidade de [[97,02%]]. Dois componentes de 99% em paralelo dão [[99,99%]].', ['98,5%', '99%', '98,01%', '100%'], { titulo: 'Cálculo de disponibilidade' }],
            ['No cluster [[ativo-passivo]], um nó espera para assumir. No [[ativo-ativo]], todos atendem ao mesmo tempo.', ['sem estado', 'mestre único sem reserva', 'em anel'], { titulo: 'Modos de cluster' }],
            ['Quando dois nós assumem como principal por falha na rede entre eles, ocorre [[split-brain]]. A exigência de maioria, ou [[quórum]], evita isso.', ['failback', 'heartbeat', 'balanceamento'], { titulo: 'Falhas na rede do cluster' }],
            ['O [[RPO]] limita a perda de dados aceita. O [[RTO]] limita o tempo para voltar a operar.', ['SLA', 'MTBF', 'VRRP'], { titulo: 'Objetivos de recuperação' }],
            ['A disponibilidade cresce quando o tempo entre falhas [[aumenta]] ou quando o tempo de reparo [[diminui]].', ['oscila', 'se repete', 'permanece igual'], { titulo: 'MTBF e MTTR' }],
            ['Com 99,9% de disponibilidade, a parada em um ano de 365 dias chega a [[8,76 horas]]. Com 99,99%, chega a [[52,56 minutos]].', ['87,6 horas', '43,2 minutos', '3,65 dias'], { titulo: 'Tempo de parada' }],
          ],
        }),
        missao({
          titulo: 'Dados distribuídos e disponibilidade', rotulo: 'Shards, quórum e failover', nivel: 'Médio', dicas: ['Desenhe os componentes antes de multiplicar.', 'Pergunte o que se perde quando o líder cai.'],
          questoes: [
            {
              licoes: [6],
              enunciado: 'Um cache distribuído escolhe o nó pela conta hash(chave) % N. Ao passar de 4 para 5 nós, a equipe viu a taxa de acerto despencar, porque quase todas as chaves passaram a apontar para outro nó.',
              comando: 'Para reduzir esse efeito em mudanças futuras, a equipe deve adotar',
              alternativas: ['uma função de hash criptográfica, mantendo o módulo N.', 'a divisão por faixas de data de criação da chave.', 'o hash consistente, com nós virtuais.', 'a replicação síncrona entre os nós.', 'um número par de nós em cada expansão.'],
              certa: 'C',
              porque: 'No hash consistente, o nó novo assume só uma parte das chaves, perto de 1/N, e as outras ficam onde estavam. Os nós virtuais equilibram a distribuição. Trocar a função de hash não resolve, porque o módulo N continua mudando o destino de quase tudo. Replicação cria cópias, mas não altera a regra.',
            },
            {
              licoes: [6],
              enunciado: 'A tabela de movimentações processuais foi particionada por faixa de data, com um shard por mês. As consultas por período ficaram rápidas, mas o shard do mês corrente vive sobrecarregado, enquanto os demais quase não recebem gravações.',
              comando: 'O problema descrito e uma forma coerente de reduzi-lo são, respectivamente,',
              alternativas: ['ponto quente, e incluir o hash do número do processo na chave de partição.', 'ponto quente, e criar réplicas de leitura do shard do mês corrente.', 'split-brain, e exigir quórum para gravar.', 'atraso de replicação, e ler sempre do líder.', 'consistência eventual, e aumentar o tempo de guarda dos dados.'],
              certa: 'A',
              porque: 'Todas as gravações novas têm a data atual e caem no mesmo shard, o que forma um ponto quente. Incluir o hash do processo espalha essas gravações, embora encareça consultas por período. Réplicas de leitura não aliviam a escrita, pois cada réplica precisa aplicar todas as gravações.',
            },
            {
              licoes: [6],
              enunciado: 'Um banco sem líder mantém 5 réplicas de cada dado. A equipe quer que toda leitura alcance ao menos um nó com a última escrita confirmada e que as gravações continuem possíveis com 2 nós fora do ar.',
              comando: 'A configuração de W (escrita) e R (leitura) que atende aos dois requisitos é',
              alternativas: ['W = 4 e R = 2.', 'W = 2 e R = 3.', 'W = 1 e R = 4.', 'W = 5 e R = 1.', 'W = 3 e R = 3.'],
              certa: 'E',
              porque: 'É preciso ter W + R maior que 5 e W de no máximo 3, para gravar com só 3 nós no ar. Com W = 3 e R = 3, a soma é 6. As opções com W igual a 4 ou 5 param de gravar se dois nós caírem. As outras duas somam exatamente 5, o que não garante um nó em comum.',
            },
            {
              licoes: [6, 7],
              enunciado: 'O banco de um sistema usa replicação assíncrona do líder para uma réplica em outro prédio. O líder confirmou várias gravações e, dois segundos depois, sofreu falha definitiva. A réplica foi promovida a líder, e algumas dessas gravações não estavam nela.',
              comando: 'Sobre esse caso, é correto afirmar que',
              alternativas: ['a perda mostra falha do teorema CAP, que garante a durabilidade das réplicas.', 'a perda não poderia ocorrer, pois na replicação assíncrona o líder só confirma após a réplica gravar.', 'a perda decorre do failback, e não da forma de replicação.', 'a perda é um risco da replicação assíncrona, e a síncrona o reduziria ao custo de escrita mais lenta.', 'a perda seria evitada com mais réplicas de leitura, também assíncronas, em outros prédios.'],
              certa: 'D',
              porque: 'Na replicação assíncrona, o líder confirma antes de a réplica receber a gravação. Se ele cai nesse intervalo, o que não foi copiado se perde. A síncrona espera a réplica e reduz esse risco, mas cada escrita demora mais. Outras réplicas assíncronas teriam o mesmo intervalo.',
            },
            {
              licoes: [7],
              enunciado: 'O contrato de um serviço de nuvem do tribunal promete disponibilidade mensal de 99,95%.',
              comando: 'Em um mês de 30 dias, o tempo máximo de parada admitido é de',
              alternativas: ['4,32 minutos.', '21,6 minutos.', '43,2 minutos.', '216 minutos.', '432 minutos.'],
              certa: 'B',
              porque: 'Trinta dias têm 43.200 minutos. A parada admitida é 0,05% disso, ou 43.200 vezes 0,0005, que dá 21,6 minutos. O valor 43,2 corresponde a 99,9%. O valor 216 vem de usar 0,5%, erro de uma casa decimal.',
            },
            {
              licoes: [7],
              enunciado: 'Um sistema tem dois servidores de aplicação em paralelo, cada um com disponibilidade de 90%, e um banco de dados único, em série com eles, com disponibilidade de 95%. As falhas são independentes, e basta um servidor de aplicação para atender à carga.',
              comando: 'A disponibilidade do conjunto é de',
              alternativas: ['99,95%.', '95,00%.', '94,05%.', '85,50%.', '76,95%.'],
              certa: 'C',
              porque: 'Os servidores em paralelo falham juntos com chance de 0,1 vezes 0,1, ou 0,01, o que dá 99% para o par. Em série com o banco, 0,99 vezes 0,95 dá 0,9405. O valor 85,50% considera um só servidor de aplicação, e 76,95% trata os três componentes como série.',
            },
            {
              licoes: [7],
              enunciado: 'Dois nós de um cluster ativo-ativo atendem o sistema de peticionamento, cada um com 70% da capacidade em uso no horário de pico. O gestor afirma que há tolerância à queda de um nó.',
              comando: 'Mantida a carga de pico, é correto afirmar que',
              alternativas: ['o gestor está certo, pois no modo ativo-ativo não há perda de capacidade na falha.', 'o gestor está certo, pois o nó restante passaria a operar com 85% da capacidade.', 'o gestor está errado, pois nós ativos não podem assumir a carga de outro.', 'o gestor está errado, pois todo failover exige um nó passivo.', 'o gestor está errado, pois o nó restante receberia 140% da sua capacidade.'],
              certa: 'E',
              porque: 'Se um nó cai, o outro recebe as duas cargas: 70% mais 70%, ou 140% da sua capacidade. Para tolerar a falha, os nós restantes precisam comportar o total, como na regra N+1. O modo ativo-ativo permite assumir a carga do outro, desde que haja folga para isso.',
            },
            {
              licoes: [7],
              enunciado: ['Sobre alta disponibilidade em cluster, analise as afirmativas a seguir.', 'I. O split-brain ocorre quando nós separados por falha de comunicação assumem ao mesmo tempo o papel de principal.', 'II. A exigência de maioria permite que, em um cluster de 5 nós, um grupo isolado de 2 nós continue como principal.', 'III. O fencing isola o nó suspeito para que ele não continue gravando.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I e III, apenas.', 'I, apenas.', 'II, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'A',
              porque: 'O split-brain é a existência de dois principais ao mesmo tempo, após falha de comunicação. Em 5 nós, a maioria é 3, então um grupo de 2 não pode agir como principal. O fencing corta o acesso do nó suspeito aos recursos, o que evita gravações concorrentes.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Cache e resiliência', tituloCurto: 'Cache e resiliência',
      fases: [
        licao({
          titulo: 'Cache em camadas e Redis', rotulo: 'Cache, CDN e Redis', incidencia: 'média', edital: ['SD11', 'SD12'],
          fonte: { nome: 'Redis: remoção de chaves', url: 'https://redis.io/docs/latest/develop/reference/eviction/' },
          dicas: ['Veja quem grava no banco e em que momento.', 'Política “volatile” só mexe em chave que tem prazo.'],
          resumo: `
Cache guarda uma cópia perto de quem usa. Reduz latência e carga na origem, ao preço de poder servir dado antigo.

## Camadas

| Camada | Exemplo |
| Cliente | cache do navegador |
| CDN | servidores de borda perto do usuário |
| Aplicação | memória local ou Redis compartilhado |

No HTTP, o cabeçalho \`Cache-Control\` comanda:

- \`max-age=60\`: válido por 60 segundos.
- \`s-maxage\`: prazo para caches **compartilhados**, como a CDN.
- \`private\`: só o navegador guarda. Use em dado pessoal.
- \`no-cache\`: pode guardar, mas deve **revalidar** antes de usar.
- \`no-store\`: não guardar.

Com \`ETag\` e \`If-None-Match\`, a origem responde **304** se nada mudou.

## Estratégias

| Estratégia | Como funciona | Risco |
| Cache-aside | a aplicação lê o cache; se faltar, lê o banco e preenche | primeira leitura lenta; dado antigo |
| Write-through | grava no cache e no banco antes de confirmar | escrita mais lenta |
| Write-behind | grava no cache, confirma e leva ao banco depois | **perder** dados se o cache cair |

No cache-aside, a escrita comum é gravar no banco e **apagar** a chave.

\`\`\`
latência média = cache + faltas x banco
2 ms + 10% x 40 ms = 6 ms
\`\`\`

## Expiração e remoção
**TTL** é o prazo de vida da chave. Quando falta memória, **LRU** remove o usado há mais tempo e **LFU** remove o usado com menor frequência.

**Stampede**: uma chave popular expira, e muitas requisições vão juntas ao banco. Defesas: trava para uma só recarregar, variação aleatória no TTL, renovação antecipada e servir a cópia antiga enquanto atualiza.

## Redis
Armazena estruturas em memória: **string**, **hash** (campos e valores), **list**, **set** (sem repetição), **sorted set** (ordenado por pontuação, bom para ranking) e **stream** (registro de eventos).

\`\`\`
SET sessao:42 "dados" EX 60
\`\`\`

- Persistência: **RDB** (fotos periódicas) e **AOF** (registro das escritas).
- **Sentinel** faz failover. **Cluster** divide as chaves em 16.384 slots.

| maxmemory-policy | Ao atingir o limite |
| noeviction (padrão) | recusa com erro a escrita que usa mais memória |
| allkeys-lru, allkeys-lfu | remove entre **todas** as chaves |
| volatile-lru, volatile-ttl | remove só entre chaves **com TTL** |

Sem chave com TTL, as políticas \`volatile\` agem como \`noeviction\`.

> Pegadinha FGV: ler \`no-cache\` como “não guardar”. Quem proíbe guardar é \`no-store\`.
`,
          lacunas: [
            ['Cache-Control: [[no-store]]   # proíbe guardar\nCache-Control: [[no-cache]]   # guarda, mas revalida', ['max-age=60', 's-maxage=60', 'public'], { codigo: true, titulo: 'Cabeçalhos HTTP' }],
            ['No [[write-behind]], a gravação chega ao banco depois da confirmação, com risco de perda. No [[write-through]], cache e banco são gravados antes de confirmar.', ['cache-aside', 'no-store', 'round-robin'], { titulo: 'Estratégias de escrita' }],
            ['A política [[LRU]] remove o item usado há mais tempo. A [[LFU]] remove o item usado com menor frequência.', ['FIFO', 'TTL', 'AOF'], { titulo: 'Remoção de itens' }],
            ['Para um ranking ordenado por pontuação, o tipo mais adequado é o [[sorted set]]. Para um registro de campos e valores, é o [[hash]].', ['bitmap', 'HyperLogLog', 'stream'], { titulo: 'Tipos de dados em memória' }],
            ['Com a política [[noeviction]], ao atingir o limite de memória, a escrita que precisa de mais espaço [[falha]] com erro.', ['allkeys-lru', 'allkeys-lfu', 'espera', 'expira'], { titulo: 'Limite de memória' }],
            ['Com 2 ms no cache, 40 ms no banco e 10% de faltas, a latência média é de [[6 ms]].', ['4 ms', '21 ms', '38 ms', '42 ms']],
          ],
        }),
        licao({
          titulo: 'Circuit breaker e degradação graciosa', rotulo: 'Resiliência entre serviços', incidencia: 'média', edital: ['SD13'],
          dicas: ['Circuito aberto deixa passar ou barra a chamada?', 'Antes de repetir, pergunte se o outro lado aguenta.'],
          resumo: `
Em sistemas distribuídos, uma dependência **lenta** pode ser pior que uma parada: ela prende conexões e threads até derrubar quem chama. É a **falha em cascata**.

## Timeout
Toda chamada remota precisa de tempo máximo. Sem ele, os demais padrões não têm quando agir.

## Retry com recuo
Repetir ajuda em falha **transitória**, como uma queda breve de rede.

- **Recuo exponencial**: esperas de 1, 2, 4, 8 segundos…
- **Jitter**: variação aleatória, para os clientes não voltarem todos juntos.
- **Limite** de tentativas.
- Só repita operação **idempotente** ou protegida por chave de idempotência.
- Não repita erro definitivo, como 400 ou 403.

Repetições em cada camada se **multiplicam**. Três serviços encadeados, cada um com 3 tentativas, podem gerar 3 x 3 x 3 = **27** chamadas ao último.

## Circuit breaker
Para de chamar uma dependência que está falhando.

| Estado | Comportamento |
| **Fechado** | chamadas passam; falhas são contadas |
| **Aberto** | chamadas falham na hora, sem ir à dependência |
| **Meio-aberto** | após um tempo, deixa passar poucas chamadas de teste |

Se os testes dão certo, volta a fechado. Se falham, volta a aberto. A lógica é a do circuito elétrico: **fechado conduz, aberto interrompe**.

O retry insiste porque espera sucesso. O circuit breaker desiste por um tempo porque espera falha. Os dois se completam.

## Bulkhead
O nome vem das divisórias do casco de navio. Separa recursos, como pools de threads ou conexões, **por dependência**. Se uma esgota seu pool, as outras continuam atendendo.

## Degradação graciosa
O sistema perde qualidade, mas mantém o essencial. Exemplos:

- mostrar dado do cache com aviso da hora;
- esconder o painel de recomendações;
- aceitar a petição e processar anexos depois, em fila.

O **fallback** é a resposta alternativa usada nesses casos. Ele não deve esconder erro em operação que exige certeza, como um bloqueio de valores.

## Proteção da entrada
**Rate limiting** limita pedidos por cliente. **Load shedding** descarta parte da carga para salvar o restante.

> Pegadinha FGV: dizer que no estado fechado as chamadas são bloqueadas. É o contrário.
`,
          lacunas: [
            ['No estado [[fechado]], as chamadas passam e as falhas são contadas. No estado [[aberto]], as chamadas falham na hora.', ['meio-aberto', 'síncrono', 'degradado'], { titulo: 'Estados do disjuntor' }],
            ['No estado [[meio-aberto]], poucas chamadas de teste verificam se a dependência voltou.', ['fechado', 'aberto', 'desligado', 'reiniciado'], { titulo: 'Estados do disjuntor' }],
            ['No recuo exponencial, a espera entre tentativas [[aumenta]]. O [[jitter]] acrescenta variação aleatória para os clientes não voltarem juntos.', ['diminui', 'zera', 'timeout', 'fallback'], { titulo: 'Novas tentativas' }],
            ['O padrão [[bulkhead]] separa recursos por dependência, para que o esgotamento de um não afete os outros.', ['retry', 'polling', 'webhook', 'write-through'], { titulo: 'Isolamento de recursos' }],
            ['Três serviços encadeados, cada um com 3 tentativas, podem gerar [[27]] chamadas ao último.', ['3', '6', '9', '81'], { titulo: 'Novas tentativas' }],
            ['Mostrar dado do cache quando o serviço principal cai é exemplo de [[fallback]], usado na degradação graciosa.', ['failback', 'fencing', 'sharding', 'handshake'], { titulo: 'Resposta alternativa' }],
          ],
        }),
        missao({
          titulo: 'Cache e resiliência em produção', rotulo: 'Redis, cache e circuit breaker', nivel: 'Difícil', dicas: ['Acompanhe o dado: onde ele está quando a queda acontece?', 'No Redis, confira se as chaves têm TTL.'],
          questoes: [
            {
              licoes: [8],
              enunciado: 'A função a seguir atende à consulta de comarcas de um sistema do TJPB.',
              codigo: 'def obter_comarca(id):\n    chave = f"comarca:{id}"\n    valor = cache.get(chave)\n    if valor is None:\n        valor = banco.buscar(id)\n        cache.set(chave, valor, ttl=300)\n    return valor',
              comando: 'Sobre essa função, é correto afirmar que ela implementa',
              alternativas: ['write-through, pois grava no cache e no banco na mesma operação.', 'write-behind, pois guarda a alteração no cache e adia a gravação no banco por até 300 segundos.', 'cache no cliente, pois o navegador guarda a comarca por 300 segundos.', 'cache-aside, e uma alteração feita direto no banco pode levar até cerca de 300 segundos para aparecer.', 'cache-aside, e toda alteração feita direto no banco aparece já na leitura seguinte da mesma comarca.'],
              certa: 'D',
              porque: 'A aplicação consulta o cache, busca no banco quando falta e preenche a chave: é o cache-aside. Como ninguém apaga a chave na alteração, o valor antigo pode ser servido até o TTL vencer. Não há gravação no banco nessa função, o que afasta write-through e write-behind.',
            },
            {
              licoes: [8],
              enunciado: 'Um Redis foi configurado como a seguir. Todas as chaves foram gravadas sem TTL, e o limite de memória foi atingido.',
              codigo: 'maxmemory 2gb\nmaxmemory-policy volatile-lru',
              comando: 'Ao receber um comando SET com uma nova chave, o servidor',
              alternativas: ['responderá com erro, pois não há chave com prazo de expiração a remover.', 'removerá a chave usada há mais tempo entre todas as chaves.', 'removerá uma chave qualquer, escolhida ao acaso.', 'removerá a chave usada com menor frequência.', 'gravará a chave em disco e a carregará quando for lida.'],
              certa: 'A',
              porque: 'As políticas volatile só removem chaves que têm TTL. Sem nenhuma, o comportamento é o do noeviction: a escrita que precisa de mais memória falha com erro. Remover a menos recente entre todas seria allkeys-lru, e a menos frequente, allkeys-lfu. O Redis não troca chaves com o disco por causa desse limite.',
            },
            {
              licoes: [8],
              enunciado: 'Para acelerar o registro de leituras de sensores do arquivo físico, o arquiteto Plínio propôs gravar no cache, confirmar ao cliente e enviar ao banco em lotes, a cada 30 segundos.',
              comando: 'A estratégia proposta e seu principal risco são, respectivamente,',
              alternativas: ['write-through, e escrita mais lenta para o cliente.', 'write-behind, e perda de dados já confirmados se o cache falhar.', 'cache-aside, e primeira leitura sempre lenta.', 'write-behind, e escrita mais lenta que a feita direto no banco.', 'write-through, e perda de dados já confirmados se o cache falhar.'],
              certa: 'B',
              porque: 'Confirmar depois de gravar só no cache e levar ao banco mais tarde é write-behind. Se o cache falhar antes do lote, somem dados que o cliente já considera gravados. O write-through grava nos dois antes de confirmar, por isso é mais lento, mas não tem essa janela de perda.',
            },
            {
              licoes: [8],
              enunciado: 'Às 9h, a chave que guarda a pauta do dia expira. Nesse instante, milhares de requisições encontram o cache vazio e consultam o banco ao mesmo tempo, que fica lento.',
              comando: 'As medidas a seguir ajudam a evitar o problema, à exceção de uma. Assinale-a.',
              alternativas: ['Usar uma trava para que só uma requisição recarregue a chave.', 'Renovar a chave em segundo plano, pouco antes de ela expirar.', 'Servir por instantes a cópia antiga, enquanto a nova é carregada.', 'Fazer só uma requisição por instância buscar o valor, com as demais à espera dela.', 'Reduzir o TTL da chave de dez minutos para dez segundos.'],
              certa: 'E',
              porque: 'O caso é um stampede. Um TTL menor faz a chave expirar mais vezes, o que multiplica as ocasiões em que todos vão ao banco. Trava, renovação antecipada, cópia antiga por instantes e união de pedidos iguais reduzem o número de consultas simultâneas.',
            },
            {
              licoes: [9],
              enunciado: 'O circuit breaker entre o portal e o serviço de custas abre após 5 falhas seguidas e, depois de 30 segundos, passa a meio-aberto. O serviço de custas caiu às 10h00min00s, o circuito abriu às 10h00min05s, e uma chamada chega às 10h00min20s.',
              comando: 'Essa chamada',
              alternativas: ['é enviada ao serviço, pois o circuito aberto deixa passar as chamadas.', 'aguarda na fila até que o circuito feche.', 'falha na hora ou recebe a resposta alternativa, sem chegar ao serviço.', 'é enviada como teste, pois o circuito já está meio-aberto.', 'faz o contador de falhas voltar a zero e fecha o circuito.'],
              certa: 'C',
              porque: 'Às 10h00min20s passaram só 15 segundos desde a abertura, então o circuito segue aberto. Nesse estado, a chamada é barrada na hora, e o portal pode usar um fallback. A chamada de teste só passaria no estado meio-aberto, a partir de 10h00min35s. O padrão não guarda chamadas em fila.',
            },
            {
              licoes: [9],
              enunciado: 'O serviço A chama B, B chama C e C chama D. Quando há falha, A, B e C fazem, cada um, até 3 tentativas da chamada que lhes cabe, contando a primeira. O serviço D está fora do ar.',
              comando: 'Para uma única requisição recebida por A, o número máximo de chamadas que D pode receber é',
              alternativas: ['3.', '9.', '12.', '27.', '81.'],
              certa: 'D',
              porque: 'As tentativas se multiplicam: A chama B até 3 vezes, cada uma gera até 3 chamadas a C, e cada uma destas gera até 3 a D, o que dá 27. Somar 3, 3 e 3 dá 9, que é o erro comum. Por isso se limita a repetição a uma camada e se usa circuit breaker.',
            },
            {
              licoes: [9],
              enunciado: 'No portal de um tribunal, o serviço de imagens ficou lento. Como todas as chamadas externas usam o mesmo pool de 100 threads, elas ficaram presas à espera das imagens, e até o peticionamento parou.',
              comando: 'O padrão que ataca diretamente essa causa é o',
              alternativas: ['bulkhead, com um pool separado para cada dependência.', 'retry imediato, com mais tentativas ao serviço de imagens.', 'sharding, com divisão dos dados do peticionamento.', 'write-through, com gravação simultânea das imagens.', 'webhook, com aviso ao usuário quando a imagem estiver pronta.'],
              certa: 'A',
              porque: 'O recurso compartilhado permitiu que uma dependência lenta consumisse todas as threads. O bulkhead dá a cada dependência seu próprio limite, então o peticionamento seguiria funcionando. Repetir de imediato prenderia ainda mais threads. Os outros três padrões tratam de dados ou de notificação.',
            },
            {
              licoes: [9],
              enunciado: 'O serviço que calcula a posição do processo na fila de julgamento está fora do ar. A equipe da analista Zilda quer aplicar degradação graciosa na tela de consulta processual.',
              comando: 'A decisão mais coerente é',
              alternativas: ['exibir a página de erro 500 até o serviço voltar.', 'manter a tela em espera até obter a posição atual.', 'mostrar a posição zero, sem qualquer aviso ao usuário.', 'retirar do ar todo o portal até o reparo, para evitar que alguém veja informação parcial.', 'exibir o processo e, no lugar da posição, o último valor conhecido, com data e hora.'],
              certa: 'E',
              porque: 'A degradação graciosa preserva o essencial e reduz só o que depende do serviço parado. O último valor com data e hora informa sem enganar. Mostrar zero sem aviso é informação falsa. Erro geral, espera sem fim e retirada do portal transformam uma falha parcial em falha total.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Balanceamento de carga', tituloCurto: 'NGINX e HAProxy',
      fases: [
        licao({
          titulo: 'Balanceamento de carga com NGINX e HAProxy', rotulo: 'NGINX e HAProxy', incidencia: 'baixa', edital: ['SD9', 'SD14'],
          fonte: { nome: 'NGINX: módulo upstream', url: 'https://nginx.org/en/docs/http/ngx_http_upstream_module.html' },
          dicas: ['Some os pesos para achar a fração de cada servidor.', 'Repare na barra no fim do proxy_pass.'],
          resumo: `
O balanceador distribui requisições entre servidores e deixa de enviar aos que falham. Ele também precisa de redundância, para não virar ponto único de falha.

## Camada 4 x camada 7

| Camada | Enxerga | Pode decidir por |
| 4 (transporte) | IP e porta | conexão TCP ou UDP |
| 7 (aplicação) | HTTP | caminho, cabeçalho, cookie |

## Algoritmos
- **Round-robin**: um por vez, na ordem. Com **peso**, quem tem mais peso recebe mais.
- **Menos conexões**: envia a quem tem menos conexões ativas. Bom para sessões longas.
- **Hash do IP**: o mesmo cliente tende a ir ao mesmo servidor. Muitos usuários atrás de um só IP sobrecarregam um nó.

## NGINX

\`\`\`
upstream app {
  least_conn;
  server 10.0.0.1:8080 weight=3;
  server 10.0.0.2:8080;
  server 10.0.0.3:8080 backup;
}
server {
  listen 80;
  location /api/ {
    proxy_pass http://app;
    proxy_set_header Host $host;
  }
}
\`\`\`

- Sem diretiva de método, usa **round-robin ponderado**. O peso padrão é 1.
- \`backup\` só recebe quando os principais estão indisponíveis.
- Verificação **passiva**: \`max_fails=1\` e \`fail_timeout=10s\` são os padrões. A verificação **ativa** nativa (\`health_check\`) é da versão comercial.
- \`proxy_pass http://app;\` mantém o caminho: \`/api/x\` chega como \`/api/x\`.
- \`proxy_pass http://app/;\`, com a barra, troca o trecho do \`location\`: \`/api/x\` chega como \`/x\`.
- Para a camada 4, há o bloco \`stream\`.

## HAProxy

\`\`\`
frontend web
  mode http
  bind :80
  acl eh_api path_beg /api
  use_backend api if eh_api
  default_backend site

backend api
  mode http
  balance leastconn
  option httpchk GET /saude
  server a1 10.0.0.1:8080 check inter 2s fall 3 rise 2
  server a2 10.0.0.2:8080 check
\`\`\`

- **frontend** recebe; **backend** reúne os servidores; **acl** cria a condição.
- \`check\` liga a verificação **ativa**. \`fall 3\` tira o servidor após 3 falhas seguidas, e \`rise 2\` o devolve após 2 sucessos. Sem \`check\`, o servidor é tido como sempre disponível.
- \`mode tcp\` trabalha na camada 4, e \`mode http\`, na 7.
- \`balance source\` usa o hash do IP de origem.

## Sessão
Afinidade (sticky session) prende o usuário a um servidor, por cookie ou IP. Se ele cai, a sessão local se perde. Melhor é guardar a sessão fora, em Redis ou token.

> Pegadinha FGV: supor que o NGINX aberto testa os servidores por conta própria. Ele percebe a falha ao encaminhar requisições reais.
`,
          lacunas: [
            ['upstream app {\n  [[least_conn]];\n  server 10.0.0.1 weight=3;\n  server 10.0.0.2 [[backup]];\n}\n# menos conexões; o segundo é reserva', ['ip_hash', 'down', 'round_robin', 'proxy_pass'], { codigo: true, titulo: 'Bloco upstream' }],
            ['backend api\n  [[balance]] leastconn\n  server a1 10.0.0.1:8080 [[check]]\n# algoritmo e verificação ativa', ['bind', 'acl', 'upstream', 'backup'], { codigo: true, titulo: 'Bloco backend' }],
            ['O balanceador de camada [[7]] decide pelo caminho da URL ou por cookie. O de camada [[4]] decide por IP e porta.', ['1', '2', '5'], { titulo: 'Camadas de decisão' }],
            ['Com pesos 3 e 1 em round-robin, de 800 requisições o primeiro servidor recebe [[600]] e o segundo recebe [[200]].', ['100', '267', '400', '800'], { titulo: 'Distribuição por peso' }],
            ['No HAProxy, a seção [[frontend]] recebe as conexões, e a seção [[backend]] reúne os servidores de destino.', ['upstream', 'location', 'stream'], { titulo: 'Seções de configuração' }],
            ['Guardar a sessão em [[armazenamento compartilhado]] evita que o usuário a perca quando um servidor cai.', ['memória do próprio servidor', 'variável local', 'arquivo temporário do nó'], { titulo: 'Sessão do usuário' }],
          ],
        }),
        missao({
          titulo: 'Configuração de balanceadores', rotulo: 'Leitura de configuração', nivel: 'Difícil', dicas: ['Leia a configuração linha a linha e siga uma requisição.', 'Compare o caminho pedido com o que chega ao servidor.'],
          questoes: [
            {
              licoes: [10],
              enunciado: 'Considere a configuração do NGINX a seguir, com todos os servidores saudáveis e requisições curtas.',
              codigo: 'upstream consulta {\n  server 10.0.0.1 weight=4;\n  server 10.0.0.2 weight=1;\n  server 10.0.0.3 backup;\n}',
              comando: 'De 1.000 requisições encaminhadas, a quantidade recebida por 10.0.0.1, 10.0.0.2 e 10.0.0.3 será, respectivamente, de cerca de',
              alternativas: ['334, 333 e 333.', '667, 167 e 166.', '800, 200 e 0.', '500, 500 e 0.', '1.000, 0 e 0.'],
              certa: 'C',
              porque: 'Sem diretiva de método, vale o round-robin ponderado. Os pesos ativos somam 5, então o primeiro recebe 4/5 e o segundo, 1/5. O servidor marcado como backup só entra se os principais estiverem indisponíveis. A opção 667, 167 e 166 trata o backup como servidor comum de peso 1.',
            },
            {
              licoes: [10],
              enunciado: 'O NGINX de um tribunal tem a configuração a seguir, e um cliente pede GET /api/processos/10.',
              codigo: 'location /api/ {\n  proxy_pass http://app/;\n}',
              comando: 'O caminho que chega ao servidor do grupo app é',
              alternativas: ['/processos/10', '/api/processos/10', '/api/', '/app/processos/10', '/app/api/processos/10'],
              certa: 'A',
              porque: 'O proxy_pass traz um URI, que é a barra final. Nesse caso, o trecho do pedido que casou com o location (/api/) é trocado por essa barra, e chega /processos/10. Sem a barra no fim, o caminho original seria mantido. O nome app identifica o grupo de servidores e não entra no caminho.',
            },
            {
              licoes: [10],
              enunciado: 'No NGINX de código aberto, a analista Olívia declarou um grupo com dois servidores.',
              codigo: 'upstream app {\n  server 10.0.0.1:8080 max_fails=3 fail_timeout=20s;\n  server 10.0.0.2:8080 max_fails=3 fail_timeout=20s;\n}',
              comando: 'Sobre a detecção de falhas nessa configuração, é correto afirmar que',
              alternativas: ['o NGINX envia uma requisição de teste a cada 20 segundos a cada servidor.', 'o servidor é retirado de vez após 3 falhas em requisições reais e só volta ao grupo com a recarga da configuração.', 'o servidor sai do grupo após 20 falhas em 3 segundos.', 'as falhas são contadas nas requisições reais; 3 delas em 20 segundos deixam o servidor indisponível por 20 segundos.', 'o servidor é retirado na primeira falha, pois max_fails conta servidores, e não tentativas.'],
              certa: 'D',
              porque: 'A verificação é passiva: o NGINX observa as tentativas feitas com requisições reais. O fail_timeout tem dois papéis, a janela em que as falhas são contadas e o tempo de afastamento do servidor. Depois disso, ele volta a ser tentado. Testes periódicos próprios seriam verificação ativa, da versão comercial.',
            },
            {
              licoes: [10],
              enunciado: 'Considere o trecho de configuração do HAProxy a seguir.',
              codigo: 'frontend web\n  mode http\n  bind :80\n  acl eh_api path_beg /api\n  use_backend api if eh_api\n  default_backend site\n\nbackend api\n  mode http\n  balance leastconn\n  option httpchk GET /saude\n  server a1 10.0.0.1:8080 check inter 2s fall 3 rise 2\n  server a2 10.0.0.2:8080 check inter 2s fall 3 rise 2',
              comando: 'Com base nesse trecho, é correto afirmar que',
              alternativas: ['uma requisição a /sobre é enviada ao backend api, por ser ele o último declarado no arquivo.', 'uma requisição a /api/partes vai para o servidor com menos conexões entre os disponíveis.', 'o servidor a1 sai do balanceamento após 2 verificações com falha.', 'a decisão entre os backends é tomada na camada 4, por IP e porta.', 'o servidor a2 é reserva e só recebe tráfego se a1 cair.'],
              certa: 'B',
              porque: 'O caminho começa com /api, então a acl leva ao backend api, que usa leastconn. Já /sobre não casa com a acl e vai para o backend padrão, site. São 3 falhas seguidas para retirar o servidor e 2 sucessos para devolvê-lo. Olhar o caminho é decisão de camada 7. Reserva exigiria a palavra backup.',
            },
            {
              licoes: [10],
              enunciado: 'O sistema de um tribunal usa ip_hash no NGINX para manter cada usuário no mesmo servidor, pois a sessão fica na memória local. Os 2.000 funcionários de um órgão saem para a internet por um só endereço IPv4 e caem todos no mesmo nó. Quando esse nó reinicia, todos perdem a sessão.',
              comando: 'A solução que resolve os dois problemas é',
              alternativas: ['aumentar o peso do nó que recebe os usuários desse órgão na configuração do upstream.', 'manter o ip_hash e incluir um servidor com o parâmetro backup.', 'trocar o NGINX pelo HAProxy com balance source.', 'manter o ip_hash e aumentar o fail_timeout do nó.', 'guardar a sessão em um Redis compartilhado e usar round-robin ou menos conexões.'],
              certa: 'E',
              porque: 'Com a sessão fora do servidor, qualquer nó atende qualquer pedido. Dá para distribuir a carga sem olhar o IP, e o reinício de um nó não apaga sessões. O balance source também usa o IP de origem e repetiria a concentração. Pesos e tempos de falha não mexem na causa.',
            },
            {
              licoes: [10],
              enunciado: ['Sobre balanceamento de carga, assinale V para a afirmativa verdadeira e F para a falsa.', '( ) Um balanceador de camada 4 pode escolher o servidor pelo caminho da URL sem interpretar o HTTP.', '( ) O algoritmo de menos conexões é indicado quando as sessões têm duração longa e desigual.', '( ) Um único balanceador diante de vários servidores pode ser ponto único de falha.'],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'F – V – V.', 'F – F – V.', 'V – F – V.', 'F – V – F.'],
              certa: 'B',
              porque: 'O caminho da URL pertence ao HTTP, da camada 7, e a camada 4 só enxerga endereços e portas. Com sessões longas e desiguais, contar conexões ativas distribui melhor que alternar em ordem. Se há um só balanceador e ele cai, os servidores ficam inalcançáveis, por isso se usa um par com IP virtual.',
            },
            {
              licoes: [8, 10],
              enunciado: 'A página “Meus processos” traz dados pessoais e passa por uma CDN e por um proxy reverso com cache. O analista Fabrício quer que só o navegador do usuário possa guardá-la, por até 60 segundos.',
              comando: 'O cabeçalho de resposta adequado é',
              alternativas: ['Cache-Control: public, max-age=60', 'Cache-Control: no-store, max-age=60', 'Cache-Control: s-maxage=60', 'Cache-Control: private, max-age=60', 'Cache-Control: public, no-cache'],
              certa: 'D',
              porque: 'A diretiva private impede que caches compartilhados, como a CDN e o proxy, guardem a resposta, e max-age=60 dá o prazo ao navegador. Com public, dados pessoais poderiam ficar na CDN. O no-store proíbe guardar até no navegador. O s-maxage vale justamente para caches compartilhados.',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha

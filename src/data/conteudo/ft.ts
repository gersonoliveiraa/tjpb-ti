import { licao, missao, type TrilhaEscrita } from '../construtor'

/** Fundamentos de TI, comum a todos os cargos. Normas conferidas em fontes/leis. */
const trilha: TrilhaEscrita = {
  id: 'ft',
  modulos: [{
    titulo: 'Computadores, sistemas operacionais e redes', tituloCurto: 'Infraestrutura',
    fases: [
      licao({
        titulo: 'Arquitetura de computadores', rotulo: 'CPU, memória e RAID', incidencia: 'média', edital: ['FT1'],
        dicas: ['Pense em três perguntas: quem calcula, quem coordena e quem guarda.', 'Em RAID, separe desempenho de proteção.'],
        resumo: `
No modelo de **von Neumann**, instruções e dados ficam na mesma memória. A CPU busca, decodifica e executa cada instrução, em ciclo.

## Dentro da CPU
- **Unidade de controle (UC)**: busca e decodifica instruções e comanda os demais blocos.
- **Unidade lógica e aritmética (ULA)**: faz contas e comparações.
- **Registradores**: guardam poucos valores, no próprio processador. O **contador de programa (PC)** aponta a próxima instrução. O **registrador de instrução (IR)** guarda a instrução atual.
- **Pipeline**: divide a instrução em estágios e sobrepõe a execução. Aumenta a vazão, não encurta cada instrução.

## Hierarquia de memória
| Nível | Tecnologia | Característica |
| Registradores | na CPU | os mais rápidos e menores |
| Cache (L1, L2, L3) | SRAM | não precisa de recarga (refresh) |
| Memória principal | DRAM | precisa de refresh; mais densa e barata |
| Secundária | SSD e HD | não volátil, maior e mais lenta |

A cache funciona por causa da **localidade**. Na temporal, o dado usado agora tende a ser usado de novo. Na espacial, os vizinhos dele também.

## RISC e CISC
- **RISC**: instruções simples, de tamanho fixo, muitos registradores. Exemplo: ARM.
- **CISC**: instruções complexas, de tamanho variável. Exemplo: x86.

## RAID
| Nível | Como grava | Discos que podem falhar |
| 0 | divide (striping) | nenhum |
| 1 | espelha | um do par |
| 5 | paridade simples distribuída | um |
| 6 | paridade dupla distribuída | dois |
| 10 | espelha e divide | um por espelho |

Com N discos iguais, o espaço útil é: N no RAID 0, N menos 1 no RAID 5, N menos 2 no RAID 6 e metade no RAID 10.

> Pegadinha FGV: RAID não é backup. Ele tolera falha de disco, mas uma exclusão errada é replicada na hora.
`,
        lacunas: [
          ['A [[unidade de controle]] decodifica as instruções, e a [[unidade lógica e aritmética]] executa somas e comparações.', ['memória cache', 'memória secundária', 'controladora de disco']],
          ['O registrador que guarda o endereço da próxima instrução é o [[contador de programa]].', ['registrador de instrução', 'acumulador', 'barramento de dados', 'ponteiro de pilha']],
          ['A memória cache costuma usar tecnologia [[SRAM]], que dispensa recarga. A memória principal usa [[DRAM]], que precisa de refresh.', ['EPROM', 'NAND', 'SSD']],
          ['O pipeline aumenta a [[vazão]] do processador porque sobrepõe estágios de instruções diferentes.', ['volatilidade', 'latência', 'redundância', 'paridade']],
          ['O RAID [[6]] grava paridade dupla e suporta a falha de dois discos quaisquer. O RAID [[0]] só divide os dados e não tolera falha.', ['1', '5', '10']],
          ['Reutilizar em pouco tempo o mesmo dado é exemplo de localidade [[temporal]]. Usar em seguida os endereços vizinhos é localidade [[espacial]].', ['geográfica', 'relacional', 'virtual']],
        ],
      }),
      licao({
        titulo: 'Sistemas operacionais', rotulo: 'Processos, CPU e memória', incidencia: 'alta', edital: ['FT2'],
        dicas: ['Pergunte se o processo está pronto, executando ou esperando algo.', 'Falta de CPU e falta de memória deixam sinais diferentes.'],
        resumo: `
O **kernel** gerencia processador, memória, arquivos e dispositivos. Os programas rodam em **modo usuário** e pedem serviços por **chamadas de sistema**, tratadas em **modo núcleo**.

## Processo e thread
- **Processo**: programa em execução, com espaço de memória próprio.
- **Thread**: linha de execução dentro do processo. As threads dividem código e heap, mas cada uma tem sua pilha e seus registradores.
- **Estados**: pronto, em execução e bloqueado (em espera). Quem espera E/S fica bloqueado e volta para **pronto**, não direto para a CPU.
- **Troca de contexto**: salva o estado de um processo e carrega o de outro.

## Escalonamento
O **escalonador** escolhe o próximo processo. O **dispatcher** entrega a CPU a ele.

| Algoritmo | Regra | Cuidado |
| FCFS | ordem de chegada | processo longo atrasa todos |
| SJF | o mais curto primeiro | exige estimar a duração |
| Round-robin | fatia de tempo (quantum) em rodízio | quantum pequeno gera muita troca |
| Prioridade | o mais importante primeiro | pode causar **starvation** |

**Starvation** é nunca ser escolhido. O remédio é o **envelhecimento** (aging): a prioridade sobe com o tempo de espera.

Critérios: **throughput** (processos concluídos por tempo), **turnaround** (da chegada ao fim), tempo de espera (na fila de prontos) e tempo de resposta (até a primeira resposta).

## Memória virtual
- **Paginação**: blocos de tamanho fixo. Pode sobrar espaço na última página (**fragmentação interna**).
- **Segmentação**: blocos de tamanho variável. Deixa buracos entre eles (**fragmentação externa**).
- **TLB**: cache da tabela de páginas.
- **Falta de página** (page fault): a página não está na RAM e vem do disco.
- **Thrashing**: o sistema gasta mais tempo trocando páginas do que executando.

## Deadlock
Exige quatro condições ao mesmo tempo: exclusão mútua, posse e espera, não preempção e espera circular. Basta quebrar uma para evitá-lo.

## Permissões no Linux
Leitura vale 4, escrita 2 e execução 1. A ordem é dono, grupo e outros. Assim, rwxr-x--- é 750.

> Pegadinha FGV: escalonador decide, dispatcher executa a decisão.
`,
        lacunas: [
          ['Um processo que aguarda o fim de uma leitura em disco está no estado [[bloqueado]]. Concluída a leitura, ele passa ao estado [[pronto]].', ['encerrado', 'novo', 'em execução']],
          ['Quando um processo de baixa prioridade nunca recebe a CPU, ocorre [[starvation]]. Elevar a prioridade conforme a espera é a técnica de [[aging]].', ['deadlock', 'thrashing', 'swapping']],
          ['No escalonamento [[round-robin]], cada processo usa a CPU por no máximo um quantum e volta ao fim da fila.', ['FCFS', 'SJF não preemptivo', 'por lote', 'FIFO sem preempção']],
          ['Blocos de tamanho fixo podem causar fragmentação [[interna]], na última página. Blocos de tamanho variável causam fragmentação [[externa]], entre um e outro.', ['lógica', 'circular', 'temporal']],
          ['A [[TLB]] é uma cache que acelera a tradução de endereços virtuais em físicos.', ['ULA', 'BIOS', 'DMA', 'GPU']],
          ['No Linux, a permissão numérica [[640]] dá leitura e escrita ao dono, só leitura ao grupo e nada aos outros.', ['750', '644', '460', '600']],
        ],
      }),
      licao({
        titulo: 'Redes e protocolos TCP/IP', rotulo: 'Camadas, sub-redes e portas', incidencia: 'alta', edital: ['FT3'],
        dicas: ['Para a sub-rede, ache primeiro o tamanho do bloco.', 'Ligue cada protocolo à pergunta que ele responde.'],
        resumo: `
## Camadas
| OSI | TCP/IP | Exemplos |
| 7, 6 e 5: aplicação, apresentação e sessão | aplicação | HTTP, DNS, SMTP, SSH |
| 4: transporte | transporte | TCP, UDP |
| 3: rede | internet | IP, ICMP, roteador |
| 2 e 1: enlace e física | acesso à rede | Ethernet, Wi-Fi, switch |

A arquitetura TCP/IP clássica tem **quatro camadas**. Alguns livros separam enlace e física e contam cinco.

## Endereços IPv4
O endereço tem 32 bits. O prefixo (/n) diz quantos bits são da rede. Sobram 32 menos n para os hosts.

- Endereços no bloco: 2 elevado aos bits de host. Hosts úteis: tire 2 (rede e broadcast).
- /24 tem 256 endereços; /26 tem 64 (62 hosts); /27 tem 32 (30 hosts); /30 tem 4 (2 hosts).
- Exemplo: em 192.168.5.70/26, os blocos vão de 64 em 64. O host está no bloco 64 a 127. A rede é 192.168.5.64 e o broadcast é 192.168.5.127.
- Faixas privadas: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. Para sair à internet, usam **NAT**.
- O IPv6 tem **128 bits** e não usa broadcast.

## TCP e UDP
- **TCP**: orientado à conexão. Abre com três passos (SYN, SYN-ACK, ACK), confirma, reordena, retransmite e controla fluxo e congestionamento.
- **UDP**: sem conexão e sem garantia de entrega. Leve, bom para voz, vídeo ao vivo e DNS.

## Quem faz o quê
- **DNS**: nome vira IP. Registros A (IPv4), AAAA (IPv6), MX (e-mail) e CNAME (apelido).
- **DHCP**: entrega IP, máscara, gateway e DNS ao host.
- **ARP**: descobre o endereço MAC de um IP da rede local.
- **ICMP**: mensagens de erro e diagnóstico, como no ping.

| Porta | Serviço |
| 22 | SSH |
| 25 | SMTP |
| 53 | DNS |
| 80 e 443 | HTTP e HTTPS |
| 389 e 636 | LDAP e LDAPS |

> Pegadinha FGV: switch comum decide por MAC (camada 2); roteador decide por IP (camada 3).
`,
        lacunas: [
          ['O protocolo [[DHCP]] entrega configurações de rede ao host. O protocolo [[DNS]] traduz nomes em endereços IP.', ['ARP', 'ICMP', 'SMTP']],
          ['Para descobrir o endereço MAC associado a um IP da rede local, o host usa o protocolo [[ARP]].', ['DNS', 'NAT', 'SSH', 'LDAP']],
          ['Para abrir a conexão, o cliente envia [[SYN]], recebe a resposta do servidor e conclui com [[ACK]].', ['FIN', 'RST', 'PSH'], { titulo: 'Conexão TCP em três passos' }],
          ['Uma sub-rede /26 tem [[64]] endereços, dos quais [[62]] podem ser dados a hosts.', ['30', '32', '128', '126']],
          ['Transmissão ao vivo que aceita alguma perda em troca de baixa latência costuma usar o protocolo de transporte [[UDP]].', ['TCP', 'FTP', 'ICMP', 'SMTP'], { titulo: 'Camada de transporte' }],
          ['O endereço IPv6 tem [[128]] bits, contra [[32]] bits do IPv4.', ['48', '64', '256']],
        ],
      }),
      missao({
        titulo: 'Infraestrutura na prática', rotulo: 'Hardware, SO e redes', nivel: 'Médio',
        dicas: ['Nas contas, anote o tamanho do bloco ou a linha do tempo antes de olhar as opções.', 'Procure no caso o recurso que está faltando: CPU, memória ou rede.'],
        questoes: [
          {
            licoes: [1],
            enunciado: 'O analista Otávio montará um volume com cinco discos de 4 TB e precisa que os dados continuem disponíveis mesmo com a falha simultânea de dois discos quaisquer. Ele escolheu RAID 6.',
            comando: 'Desconsiderando perdas de formatação, a capacidade útil do volume será de',
            alternativas: ['8 TB.', '12 TB.', '10 TB.', '16 TB.', '20 TB.'],
            certa: 'B',
            porque: 'O RAID 6 usa paridade dupla distribuída e consome o equivalente a dois discos. Restam três discos de 4 TB, ou 12 TB. O valor de 16 TB seria o do RAID 5, que só tolera uma falha, e o de 20 TB seria o do RAID 0, sem proteção.',
          },
          {
            licoes: [1],
            enunciado: ['Sobre a organização de um processador e de suas memórias, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.', '( ) O contador de programa guarda o endereço da próxima instrução a ser buscada.', '( ) A memória cache usa células dinâmicas, que precisam de recarga periódica.', '( ) O uso de pipeline sobrepõe etapas de instruções distintas para elevar a vazão.'],
            comando: 'A sequência correta é',
            alternativas: ['V – V – F.', 'F – V – V.', 'V – F – V.', 'F – F – V.', 'V – F – F.'],
            certa: 'C',
            porque: 'O contador de programa aponta mesmo a próxima instrução, e o pipeline eleva a vazão pela sobreposição de etapas. A segunda é falsa: a cache usa SRAM, estática, que não precisa de recarga. Quem precisa de refresh é a DRAM da memória principal.',
          },
          {
            licoes: [2],
            enunciado: 'Em um servidor do TJPB com escalonamento por prioridades fixas, a rotina noturna de relatórios, de baixa prioridade, fica sempre na fila de prontos e nunca é executada, porque chegam novos processos mais prioritários sem parar.',
            comando: 'Para corrigir o problema sem abandonar as prioridades, a analista Noemi deve configurar',
            alternativas: [
              'o envelhecimento, que eleva a prioridade conforme o tempo de espera.',
              'a paginação, que divide a memória do processo em blocos de tamanho fixo.',
              'a exclusão mútua, que reserva o processador à rotina de relatórios.',
              'a espera circular, que alterna os processos da fila de prontos.',
              'o modo núcleo, que permite à rotina chamar o dispatcher diretamente.',
            ],
            certa: 'A',
            porque: 'O caso descreve starvation, e a solução clássica é o envelhecimento (aging). A paginação trata de memória, não de CPU. Exclusão mútua e espera circular são condições de deadlock, não políticas de escalonamento.',
          },
          {
            licoes: [2],
            enunciado: 'Ao investigar a lentidão de um servidor, o analista Celso viu uso de CPU por aplicações muito baixo, taxa altíssima de faltas de página e disco de paginação ocupado o tempo todo. O sintoma começou após dobrar o número de processos ativos.',
            comando: 'O fenômeno observado é conhecido como',
            alternativas: ['deadlock.', 'preempção.', 'fragmentação interna.', 'inversão de prioridade.', 'thrashing.'],
            certa: 'E',
            porque: 'No thrashing, os processos não têm quadros de memória suficientes e o sistema passa o tempo trocando páginas com o disco. No deadlock os processos ficam parados à espera uns dos outros, sem avalanche de faltas de página. Fragmentação interna é só espaço perdido dentro da página.',
          },
          {
            licoes: [2],
            enunciado: 'Em um servidor Linux, a listagem de um script de carga mostra as permissões a seguir.',
            codigo: '-rwxr-x--- 1 etl dados 2048 carga.sh',
            comando: 'A notação octal equivalente a essas permissões é',
            alternativas: ['640', '740', '750', '755', '770'],
            certa: 'C',
            porque: 'O dono tem leitura, escrita e execução: 4 + 2 + 1 = 7. O grupo tem leitura e execução: 4 + 1 = 5. Os outros não têm nada: 0. O valor 755 daria leitura e execução também aos outros, e 740 tiraria a execução do grupo.',
          },
          {
            licoes: [3],
            enunciado: 'A estação de um cartório recebeu o endereço 10.20.30.100 com prefixo /27. A técnica Lia precisa informar o endereço de broadcast dessa sub-rede.',
            comando: 'O endereço correto é',
            alternativas: ['10.20.30.95', '10.20.30.111', '10.20.30.128', '10.20.30.127', '10.20.30.255'],
            certa: 'D',
            porque: 'O prefixo /27 deixa 5 bits para hosts, com blocos de 32 endereços: 0, 32, 64, 96, 128. O host 100 está no bloco que vai de 96 a 127, e o último endereço é o broadcast. O 128 já é a rede seguinte, e o 255 só seria o broadcast se o prefixo fosse /24.',
          },
          {
            licoes: [3],
            enunciado: ['Relacione os protocolos às suas funções.', '1. DNS', '2. DHCP', '3. ARP', '4. ICMP', '( ) Obter o endereço MAC correspondente a um IP da rede local.', '( ) Transportar mensagens de erro e de diagnóstico da camada de rede.', '( ) Resolver nomes de domínio em endereços IP.', '( ) Atribuir automaticamente IP, máscara e gateway a uma estação.'],
            comando: 'A relação correta, na ordem apresentada, é',
            alternativas: ['3 – 4 – 1 – 2.', '3 – 1 – 4 – 2.', '4 – 3 – 1 – 2.', '2 – 4 – 1 – 3.', '1 – 4 – 3 – 2.'],
            certa: 'A',
            porque: 'O ARP liga IP a MAC na rede local. O ICMP leva erros e diagnósticos, como as respostas do ping. O DNS resolve nomes. O DHCP configura a estação. Trocar ARP e ICMP é o erro mais comum.',
          },
          {
            licoes: [2],
            enunciado: 'Três processos chegam juntos no instante 0, na ordem P1, P2 e P3, e precisam de 5 ms, 3 ms e 1 ms de CPU. O sistema usa round-robin com quantum de 2 ms, e o custo da troca de contexto é desprezível.',
            comando: 'O processo P2 termina no instante',
            alternativas: ['3 ms.', '6 ms.', '7 ms.', '8 ms.', '9 ms.'],
            certa: 'D',
            porque: 'A linha do tempo é: P1 de 0 a 2, P2 de 2 a 4, P3 de 4 a 5, P1 de 5 a 7 e P2 de 7 a 8. Faltava só 1 ms ao P2, que termina em 8 ms. O instante 9 é o fim do P1, e 7 é apenas quando o P2 volta a ganhar a CPU.',
          },
        ],
      }),
    ],
  },
  {
    titulo: 'Segurança da informação', tituloCurto: 'Segurança',
    fases: [
      licao({
        titulo: 'Propriedades da informação e controle de acesso', rotulo: 'CID e controle de acesso', incidencia: 'alta', edital: ['FT11', 'FT12'],
        dicas: ['Pergunte o que foi afetado: o segredo, a exatidão ou o acesso.', 'Provar quem é vem antes de poder fazer.'],
        resumo: `
## A tríade CID
- **Confidencialidade**: só quem tem autorização conhece a informação. Controles: criptografia, permissões, mascaramento.
- **Integridade**: a informação fica exata e completa, sem alteração indevida. Controles: hash, assinatura digital, controle de versão.
- **Disponibilidade**: a informação está acessível quando o usuário autorizado precisa. Controles: redundância, backup, capacidade.

Somam-se a elas:
- **Autenticidade**: a origem é mesmo quem diz ser.
- **Não repúdio** (irretratabilidade): o autor não consegue negar o ato.

## Os passos do acesso
1. **Identificação**: o usuário diz quem é (login).
2. **Autenticação**: ele prova quem é.
3. **Autorização**: o sistema define o que ele pode fazer.
4. **Auditoria** (ou contabilização): os atos ficam registrados.

## Fatores de autenticação
- Algo que você **sabe**: senha, PIN, pergunta secreta.
- Algo que você **tem**: token, celular, cartão.
- Algo que você **é**: digital, face, íris.

Autenticação multifator (MFA) exige fatores de **categorias diferentes**. Senha e PIN são dois itens da mesma categoria, logo não são MFA.

## Modelos de controle de acesso
| Modelo | Quem decide | Exemplo |
| DAC (discricionário) | o dono do recurso | dono libera a pasta ao colega |
| MAC (obrigatório) | regra central, por rótulos e credenciais | reservado, secreto |
| RBAC (por papéis) | o papel da pessoa no órgão | perfil Escrivão |
| ABAC (por atributos) | regras com atributos de usuário, recurso e contexto | só da rede interna, em horário útil |

## Princípios
- **Menor privilégio**: dar só o acesso necessário à tarefa.
- **Necessidade de saber**: acesso à informação só com motivo ligado ao trabalho.
- **Segregação de funções**: quem pede não aprova; quem executa não audita.
- **Confiança zero** (zero trust): nunca confiar pela localização na rede; verificar sempre.

Revisar acessos periodicamente e retirar os de quem mudou de função ou saiu completa o ciclo.

> Pegadinha FGV: hash comprova integridade, mas não esconde o conteúdo. Para sigilo, use criptografia.
`,
        lacunas: [
          ['Um ataque que tira o portal do ar fere a [[disponibilidade]]. A alteração indevida de uma sentença fere a [[integridade]].', ['confidencialidade', 'autenticidade', 'irretratabilidade']],
          ['A propriedade que impede o autor de negar que praticou o ato é o [[não repúdio]].', ['sigilo', 'anonimato', 'mascaramento', 'menor privilégio']],
          ['Provar a identidade com senha é [[autenticação]]. Definir o que o usuário pode fazer depois disso é [[autorização]].', ['identificação', 'auditoria', 'criptografia'], { titulo: 'Os passos do login' }],
          ['No modelo [[RBAC]], as permissões são atribuídas a papéis. No modelo [[DAC]], o dono do recurso decide quem acessa.', ['MAC', 'ABAC', 'MFA']],
          ['Senha e PIN não formam autenticação multifator porque ambos são algo que o usuário [[sabe]].', ['tem', 'é', 'herda', 'assina']],
          ['Exigir que uma pessoa cadastre o pagamento e outra o aprove é aplicar a [[segregação de funções]].', ['necessidade de saber', 'confiança zero', 'redundância de dados', 'herança de permissões']],
        ],
      }),
      licao({
        titulo: 'Gestão de riscos e de incidentes', rotulo: 'Riscos (ISO 27005) e incidentes', incidencia: 'alta', edital: ['FT13', 'FT16'],
        dicas: ['O tratamento muda o risco, passa parte dele adiante, foge dele ou convive com ele?', 'Nem todo evento vira incidente.'],
        resumo: `
## Vocabulário
- **Ameaça**: causa potencial de um dano. Exemplo: um grupo de ransomware.
- **Vulnerabilidade**: fraqueza que a ameaça explora. Exemplo: servidor sem correção.
- **Risco**: efeito da incerteza sobre os objetivos. Costuma ser estimado por **probabilidade** e **consequência** (impacto).
- **Risco residual**: o que sobra depois do tratamento.

## ISO/IEC 27005:2022
É um guia de gestão de riscos de segurança da informação, alinhado à ISO 31000 e à ISO/IEC 27001. **Não gera certificação** e não impõe um método único.

1. **Estabelecer o contexto**: escopo e critérios de risco e de aceitação.
2. **Identificar** os riscos e seus proprietários.
3. **Analisar**: estimar probabilidade, consequência e nível.
4. **Avaliar**: comparar com os critérios e priorizar.
5. **Tratar**: escolher a opção e os controles.

Os passos 2, 3 e 4 formam o **processo de avaliação de riscos** (risk assessment). Comunicação, monitoramento e análise crítica acontecem o tempo todo.

Duas abordagens para identificar:
- **Baseada em eventos**: parte de cenários estratégicos e das fontes de risco. Visão do alto.
- **Baseada em ativos**: parte de ativos, ameaças e vulnerabilidades. Visão detalhada.

| Opção de tratamento | O que faz | Exemplo |
| Modificar (mitigar) | aplica controles | instalar correções |
| Compartilhar | divide com terceiros | seguro cibernético |
| Evitar | desiste da atividade | não lançar o serviço |
| Reter (aceitar) | convive, com decisão consciente | custo maior que o dano |

O **proprietário do risco** aprova o plano de tratamento e aceita o risco residual.

## Incidentes
**Evento** é uma ocorrência que indica possível falha de segurança. **Incidente** é um ou mais eventos com chance real de prejudicar a operação ou as informações.

A ISO/IEC 27035 organiza o trabalho em cinco fases: planejar e preparar; detectar e relatar; avaliar e decidir; responder; aprender com o ocorrido.

Dentro da resposta, a ordem usual é **conter**, **erradicar** e **recuperar**. Conter primeiro evita que o dano se espalhe. Preserve registros e evidências antes de reinstalar tudo.

No tribunal, quem trata incidentes é a **ETIR** (Equipe de Tratamento e Resposta a Incidentes de Segurança Cibernética).

> Pegadinha FGV: compartilhar o risco não transfere a responsabilidade do órgão perante a sociedade.
`,
        lacunas: [
          ['Um servidor sem correção é uma [[vulnerabilidade]]. O grupo criminoso que pode explorá-lo é uma [[ameaça]].', ['consequência', 'probabilidade', 'evidência']],
          ['Contratar seguro contra ataques é [[compartilhar]] o risco. Desistir de lançar o serviço é [[evitar]] o risco.', ['reter', 'modificar', 'analisar']],
          ['O risco que permanece depois da aplicação dos controles é chamado de risco [[residual]].', ['inerente', 'inicial', 'estratégico', 'sistêmico']],
          ['Comparar o nível de cada risco com os critérios definidos no contexto é a etapa de [[avaliação]]. Estimar probabilidade e consequência é a etapa de [[análise]].', ['identificação', 'comunicação', 'aceitação'], { titulo: 'Etapas da ISO/IEC 27005' }],
          ['A abordagem que parte de cenários estratégicos é baseada em [[eventos]]. A que parte de inventário, ameaças e vulnerabilidades é baseada em [[ativos]].', ['papéis', 'controles', 'projetos']],
          ['Confirmado um ataque em andamento, a resposta começa por [[conter]] o dano, segue com a erradicação da causa e termina com a recuperação.', ['documentar', 'recuperar', 'arquivar', 'certificar']],
        ],
      }),
      missao({
        titulo: 'Fundamentos de segurança', rotulo: 'CID, acesso, riscos e incidentes', nivel: 'Fácil',
        dicas: ['Traduza cada caso em uma palavra antes de ler as opções.', 'Desconfie da alternativa que repete dois itens da mesma categoria.'],
        questoes: [
          {
            licoes: [4],
            enunciado: 'Um ransomware cifrou os arquivos de um setor, que ficou dois dias sem consultá-los. Na mesma ação, os criminosos copiaram e publicaram dados sigilosos de partes. A perícia concluiu que nenhum conteúdo publicado havia sido adulterado.',
            comando: 'A parada de dois dias e a publicação dos dados violaram, respectivamente,',
            alternativas: [
              'a integridade e a disponibilidade.',
              'a confidencialidade e a integridade.',
              'a disponibilidade e a autenticidade.',
              'a autenticidade e a confidencialidade.',
              'a disponibilidade e a confidencialidade.',
            ],
            certa: 'E',
            porque: 'Ficar sem acesso quando se precisa fere a disponibilidade. Expor dados sigilosos a terceiros fere a confidencialidade. A autenticidade trata da origem da informação, que não foi posta em dúvida no caso.',
          },
          {
            licoes: [4],
            enunciado: 'O gestor Damião quer exigir autenticação multifator no acesso remoto dos servidores do tribunal.',
            comando: 'Atende a essa exigência a combinação de',
            alternativas: [
              'senha e PIN numérico.',
              'impressão digital e reconhecimento facial.',
              'senha e pergunta de segurança.',
              'senha e código gerado no celular cadastrado.',
              'cartão inteligente e token físico.',
            ],
            certa: 'D',
            porque: 'Multifator exige categorias diferentes. A senha é algo que se sabe, e o celular cadastrado é algo que se tem. Senha com PIN ou com pergunta usa só conhecimento. Digital com face usa só biometria. Cartão com token usa só posse.',
          },
          {
            licoes: [4],
            enunciado: 'No sistema administrativo de um tribunal, as permissões são ligadas aos perfis Gestor de Contrato, Fiscal e Consulta. Quando a servidora Ivone muda de setor, basta trocar o perfil dela, sem mexer em cada permissão.',
            comando: 'O modelo de controle de acesso adotado é o',
            alternativas: [
              'discricionário (DAC).',
              'baseado em papéis (RBAC).',
              'obrigatório (MAC).',
              'baseado em atributos (ABAC).',
              'baseado em listas do proprietário (ACL).',
            ],
            certa: 'B',
            porque: 'As permissões ficam no papel, e a pessoa recebe o papel: isso é RBAC. No DAC e nas listas do proprietário, é o dono do recurso quem libera cada acesso. No MAC, valem rótulos e credenciais. No ABAC, a decisão combina atributos e contexto em tempo de acesso.',
          },
          {
            licoes: [4],
            enunciado: 'Uma auditoria apontou que o mesmo servidor cadastra fornecedores, inclui notas e autoriza os pagamentos no sistema financeiro do órgão.',
            comando: 'O princípio de segurança desrespeitado de forma mais direta é o da',
            alternativas: ['redundância.', 'defesa em profundidade.', 'segregação de funções.', 'irretratabilidade.', 'disponibilidade.'],
            certa: 'C',
            porque: 'Segregar funções é impedir que uma só pessoa domine todas as etapas de um processo crítico, o que reduz fraude e erro. Defesa em profundidade trata de camadas de controles. Irretratabilidade impede negar a autoria, e o caso não discute isso.',
          },
          {
            licoes: [5],
            enunciado: 'Após analisar o risco de indisponibilidade de um portal terceirizado, o comitê decidiu contratar uma apólice que cobre parte do prejuízo financeiro em caso de ataque.',
            comando: 'A opção de tratamento de risco escolhida foi',
            alternativas: ['compartilhar.', 'evitar.', 'reter.', 'identificar.', 'eliminar a fonte.'],
            certa: 'A',
            porque: 'A apólice divide a perda financeira com a seguradora, o que é compartilhar o risco. Evitar seria desistir do portal. Reter seria assumir a perda sem dividi-la. Identificar é uma etapa da avaliação de riscos, não uma opção de tratamento.',
          },
          {
            licoes: [5],
            enunciado: ['A equipe de segurança de um tribunal discute a diferença entre evento e incidente. Analise as afirmativas a seguir.', 'I. Uma tentativa isolada de login com senha errada é um evento, mas não necessariamente um incidente.', 'II. O acesso confirmado de um invasor a dados sigilosos é um incidente de segurança.', 'III. Todo incidente nasce de um ou mais eventos, mas nem todo evento vira incidente.'],
            comando: 'Está correto o que se afirma em',
            alternativas: ['I, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
            certa: 'E',
            porque: 'As três estão corretas. Evento é uma ocorrência que pode indicar falha de segurança. Ele só vira incidente quando há chance real de dano à operação ou às informações, como na invasão confirmada. Um erro de digitação da senha é rotina.',
          },
          {
            licoes: [5],
            enunciado: 'A ETIR confirmou que um malware está se espalhando pela rede de um fórum neste momento. O plano de resposta segue a ordem usual de contenção, erradicação e recuperação.',
            comando: 'A primeira medida da equipe deve ser',
            alternativas: [
              'restaurar os servidores a partir da cópia de segurança.',
              'isolar da rede os equipamentos afetados.',
              'elaborar o relatório de lições aprendidas.',
              'remover o malware de cada máquina e reinstalar o sistema.',
              'revisar os critérios de aceitação de riscos.',
            ],
            certa: 'B',
            porque: 'Isolar as máquinas é a contenção, que impede o avanço do malware. Remover e reinstalar é erradicação e vem depois. Restaurar é recuperação, inútil enquanto a rede ainda reinfecta. O relatório de lições aprendidas fecha o ciclo.',
          },
        ],
      }),
      licao({
        titulo: 'ISO/IEC 27001:2022 e 27002:2022', rotulo: 'SGSI e controles de segurança', incidencia: 'alta', edital: ['FT16'],
        dicas: ['Uma das duas normas usa linguagem de exigência; a outra, de orientação.', 'Decore os quatro temas e a quantidade de controles de cada um.'],
        resumo: `
## Quem faz o quê
| Norma | Papel | Certifica? |
| 27001 | requisitos do SGSI | sim |
| 27002 | orientação para aplicar os controles | não |
| 27005 | orientação para gerir os riscos | não |

O **SGSI** é o Sistema de Gestão de Segurança da Informação. Ele preserva confidencialidade, integridade e disponibilidade por meio da gestão de riscos.

## ISO/IEC 27001:2022
Os requisitos estão nas seções 4 a 10:
- 4 Contexto da organização
- 5 Liderança (política, papéis, compromisso da alta direção)
- 6 Planejamento (riscos, objetivos, mudanças)
- 7 Apoio (recursos, competência, conscientização, informação documentada)
- 8 Operação
- 9 Avaliação de desempenho (medição, auditoria interna, análise crítica pela direção)
- 10 Melhoria (não conformidade, ação corretiva)

Quem quer a certificação **não pode excluir** nenhum requisito das seções 4 a 10. Já os controles do **Anexo A** podem ficar de fora, com justificativa.

A **Declaração de Aplicabilidade** lista os controles necessários, a justificativa de inclusão, a situação da implementação e a justificativa das exclusões do Anexo A.

## Os 93 controles
A versão de 2013 tinha 114 controles em 14 categorias. A de 2022 tem **93 controles em 4 temas**. A 27002 detalha os mesmos controles.

| Seção da 27002 | Tema | Controles | Exemplo |
| 5 | Organizacionais | 37 | política, inteligência de ameaças, nuvem |
| 6 | Pessoas | 8 | seleção, conscientização, trabalho remoto |
| 7 | Físicos | 14 | perímetro, monitoramento físico, mesa limpa |
| 8 | Tecnológicos | 34 | malware, backup, criptografia |

Há **11 controles novos**: inteligência de ameaças, segurança no uso de nuvem, prontidão de TIC para continuidade, monitoramento de segurança física, gestão de configuração, exclusão de informações, mascaramento de dados, prevenção de vazamento de dados, atividades de monitoramento, filtragem da web e codificação segura.

A 27002 dá a cada controle cinco **atributos**: tipo de controle, propriedades de segurança, conceitos de cibersegurança, capacidades operacionais e domínios de segurança. O tipo pode ser **preventivo**, **detectivo** ou **corretivo**.

> Pegadinha FGV: ninguém se certifica na 27002. E a lista de controles dela não é obrigatória por inteiro.
`,
        lacunas: [
          ['A norma com requisitos certificáveis do SGSI é a ISO/IEC [[27001]]. A que orienta a implementação dos controles é a ISO/IEC [[27002]].', ['27005', '27035', '22301'], { titulo: 'Família ISO/IEC 27000' }],
          ['A versão de 2022 reúne [[93]] controles em [[quatro]] temas.', ['114', '14', 'onze', 'cinco']],
          ['O documento que lista os controles necessários e justifica as exclusões é a Declaração de [[Aplicabilidade]].', ['Conformidade', 'Continuidade', 'Escopo', 'Risco Residual']],
          ['Seleção de pessoal está entre os controles de [[pessoas]]. Mascaramento de dados está entre os controles [[tecnológicos]].', ['físicos', 'organizacionais', 'jurídicos']],
          ['Um controle que age antes do problema é preventivo. O que percebe a ocorrência é [[detectivo]], e o que age depois para limitar o dano é [[corretivo]].', ['consultivo', 'normativo', 'discricionário']],
          ['A auditoria interna e a análise crítica pela direção pertencem à seção de [[avaliação de desempenho]].', ['liderança', 'planejamento', 'apoio', 'operação']],
        ],
      }),
      licao({
        titulo: 'Continuidade de negócios', rotulo: 'BIA, RTO, RPO e backup', incidencia: 'média', edital: ['FT14'],
        dicas: ['Um objetivo olha para a frente, até o serviço voltar; o outro olha para trás, até a última cópia.', 'Conte as cópias a partir do último backup completo.'],
        resumo: `
**Continuidade de negócios** é a capacidade de seguir entregando produtos e serviços, em nível aceitável, durante uma interrupção. A norma de requisitos é a **ISO 22301**.

## Análise de Impacto nos Negócios (BIA)
A BIA identifica as atividades prioritárias e estima o impacto da parada **ao longo do tempo**. Dela saem os objetivos:

| Sigla | Pergunta |
| MTPD | Por quanto tempo a parada é tolerável antes de o impacto ficar inaceitável? |
| RTO | Em quanto tempo o serviço deve voltar? |
| RPO | Quanto dado, medido em tempo, pode ser perdido? |
| MBCO | Qual o nível mínimo de serviço durante a crise? |

O RTO precisa caber dentro do MTPD. O RPO define a **frequência das cópias**: para perder no máximo 4 horas, copie ao menos a cada 4 horas.

Exemplo: última cópia às 6h, falha às 9h, serviço de volta às 11h. Houve perda de 3 horas de dados e parada de 2 horas.

A avaliação de riscos pergunta **o que pode dar errado**. A BIA pergunta **o que acontece com o negócio** se a atividade parar.

## Planos
- **Plano de continuidade (PCN)**: mantém as atividades do negócio.
- **Plano de recuperação de desastres (PRD)**: foca a infraestrutura de TI.

Plano sem teste não é confiável. Vão de leitura e exercício de mesa a simulação e interrupção real.

## Sites de contingência
- **Hot site**: pronto, com dados atualizados. Retorno rápido e custo alto.
- **Warm site**: parte pronta, exige ajustes e carga de dados.
- **Cold site**: só espaço e energia. Barato e lento.

## Backup
| Tipo | O que copia | Para restaurar |
| Completo | tudo | só ele |
| Diferencial | o que mudou desde o último **completo** | completo e o último diferencial |
| Incremental | o que mudou desde o **último backup** de qualquer tipo | completo e todos os incrementais, em ordem |

O incremental grava rápido e restaura devagar. O diferencial cresce a cada dia e restaura com só dois conjuntos.

**Regra 3-2-1**: três cópias, em duas mídias diferentes, uma fora do local. Contra ransomware, mantenha uma cópia imutável ou desconectada.

> Pegadinha FGV: replicação síncrona melhora o RPO, mas também replica o erro humano. Ela não substitui o backup.
`,
        lacunas: [
          ['O tempo definido para o serviço voltar é o [[RTO]]. A perda máxima de dados, medida em tempo, é o [[RPO]].', ['MTPD', 'MBCO', 'SLA']],
          ['A análise que estima os efeitos da parada de cada atividade ao longo do tempo é a [[BIA]].', ['PRD', 'ETIR', 'SWOT', 'MFA']],
          ['O backup [[diferencial]] copia o que mudou desde o último completo. O backup [[incremental]] copia o que mudou desde a última cópia de qualquer tipo.', ['sintético', 'espelhado', 'imutável']],
          ['O [[hot site]] tem equipamentos e dados prontos para assumir. O [[cold site]] oferece basicamente espaço e energia.', ['data mart', 'gateway', 'firewall']],
          ['Pela regra 3-2-1, há três cópias, em [[duas]] mídias diferentes, com [[uma]] fora do local.', ['quatro', 'cinco', 'nenhuma']],
          ['O plano voltado à restauração da infraestrutura de TI depois de uma catástrofe é o plano de [[recuperação de desastres]].', ['classificação documental', 'contratações anuais', 'gestão de mudanças', 'transformação digital']],
        ],
      }),
      missao({
        titulo: 'Normas de segurança e continuidade', rotulo: 'ISO 27000, riscos e continuidade', nivel: 'Médio',
        dicas: ['Em horário de falha e de cópia, faça duas subtrações separadas.', 'Procure a palavra que mostra exigência ou orientação.'],
        questoes: [
          {
            licoes: [5],
            enunciado: 'Após aplicar os controles previstos no plano de tratamento, restou um nível de risco sobre a base de processos sigilosos. A equipe técnica do tribunal quer encerrar a etapa.',
            comando: 'Segundo a lógica da ISO/IEC 27005:2022, esse risco residual deve ser',
            alternativas: [
              'zerado com novos controles, pois a norma não admite risco remanescente.',
              'registrado pela auditoria externa, a quem cabe a decisão de tratamento.',
              'submetido ao proprietário do risco, a quem cabe decidir sobre a aceitação.',
              'repassado ao fornecedor do sistema, que assume a responsabilidade legal.',
              'desconsiderado, pois a análise de riscos só alcança o risco inerente.',
            ],
            certa: 'C',
            porque: 'O proprietário do risco tem autoridade para aprovar o tratamento e aceitar o que restou. Zerar o risco quase nunca é possível nem exigido. Repassar ao fornecedor não retira a responsabilidade do órgão, e ignorar o residual deixaria a decisão sem dono.',
          },
          {
            licoes: [6],
            enunciado: ['Um tribunal pretende certificar seu Sistema de Gestão de Segurança da Informação. Avalie as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.', '( ) A certificação é obtida com base nos requisitos da ISO/IEC 27002:2022.', '( ) Controles do Anexo A podem ser excluídos, desde que a exclusão seja justificada.', '( ) A exigência de auditoria interna pode ser dispensada se o órgão for de pequeno porte.'],
            comando: 'A sequência correta é',
            alternativas: ['V – V – F.', 'V – F – V.', 'F – F – V.', 'F – V – F.', 'F – V – V.'],
            certa: 'D',
            porque: 'A certificação usa a 27001, pois a 27002 só orienta. A exclusão de controles do Anexo A é possível e vai justificada na Declaração de Aplicabilidade. A auditoria interna está na seção 9, e nenhum requisito das seções 4 a 10 pode ser excluído, seja qual for o porte.',
          },
          {
            licoes: [6],
            enunciado: ['Relacione os controles da ISO/IEC 27002:2022 aos seus temas.', '1. Organizacional', '2. Pessoas', '3. Físico', '4. Tecnológico', '( ) Inteligência de ameaças.', '( ) Mascaramento de dados.', '( ) Conscientização, educação e treinamento.', '( ) Mesa limpa e tela limpa.'],
            comando: 'A relação correta, na ordem apresentada, é',
            alternativas: ['1 – 4 – 2 – 3.', '4 – 1 – 2 – 3.', '1 – 4 – 3 – 2.', '4 – 3 – 1 – 2.', '2 – 4 – 1 – 3.'],
            certa: 'A',
            porque: 'Inteligência de ameaças é controle organizacional, embora pareça técnica. Mascaramento é tecnológico. Conscientização é do tema pessoas. Mesa limpa e tela limpa ficam entre os controles físicos. O erro comum é pôr a inteligência de ameaças entre os tecnológicos.',
          },
          {
            licoes: [6],
            enunciado: 'A revisão de 2022 da ISO/IEC 27002 trouxe 11 controles que não existiam na edição de 2013. As opções a seguir apresentam controles novos,',
            comando: 'à exceção de uma. Assinale-a.',
            alternativas: [
              'Filtragem da web.',
              'Prevenção de vazamento de dados.',
              'Segurança da informação no uso de serviços em nuvem.',
              'Codificação segura.',
              'Cópias de segurança das informações.',
            ],
            certa: 'E',
            porque: 'O controle de cópias de segurança já existia na edição de 2013 e foi mantido. Filtragem da web, prevenção de vazamento, uso de nuvem e codificação segura estão entre os 11 novos, ao lado de inteligência de ameaças, mascaramento e outros.',
          },
          {
            licoes: [7],
            enunciado: 'O sistema de custas de um tribunal tem RTO de 3 horas e RPO de 4 horas. A última cópia válida foi feita às 2h. O sistema falhou às 11h e voltou a operar às 13h, com os dados dessa cópia.',
            comando: 'Nesse caso, é correto afirmar que',
            alternativas: [
              'os dois objetivos foram cumpridos.',
              'o RTO foi cumprido e o RPO foi descumprido.',
              'o RTO foi descumprido e o RPO foi cumprido.',
              'os dois objetivos foram descumpridos.',
              'só o RTO pode ser verificado com esses dados.',
            ],
            certa: 'B',
            porque: 'A parada durou das 11h às 13h, ou 2 horas, dentro do RTO de 3 horas. A perda vai da última cópia, às 2h, até a falha, às 11h: são 9 horas de dados, acima do RPO de 4 horas. A hora da cópia e a da falha bastam para verificar o RPO.',
          },
          {
            licoes: [7],
            enunciado: 'A gestora Quitéria precisa definir em que ordem os serviços do tribunal devem voltar após uma interrupção grave. Para isso, quer estimar como o prejuízo de cada atividade cresce com o tempo de parada.',
            comando: 'Ela deve conduzir',
            alternativas: [
              'um teste de invasão.',
              'uma auditoria de certificação.',
              'uma análise de impacto nos negócios.',
              'uma varredura de vulnerabilidades.',
              'uma classificação da informação.',
            ],
            certa: 'C',
            porque: 'A análise de impacto nos negócios (BIA) mede o efeito da parada ao longo do tempo e define prioridades, RTO e RPO. Teste de invasão e varredura procuram falhas técnicas. A classificação da informação define o grau de proteção de cada dado, não a ordem de retorno dos serviços.',
          },
          {
            licoes: [7],
            enunciado: 'A rotina de cópias de um servidor faz backup completo no domingo à noite e backup incremental de segunda a sábado, sempre à noite. O servidor falhou na quinta-feira de manhã.',
            comando: 'Para voltar à situação da última cópia feita, é necessário restaurar',
            alternativas: [
              'o completo e os incrementais de segunda, terça e quarta.',
              'o completo e o incremental de quarta.',
              'os incrementais de segunda, terça e quarta.',
              'o completo e os incrementais de segunda a quinta.',
              'o completo de domingo, apenas.',
            ],
            certa: 'A',
            porque: 'Cada incremental guarda só o que mudou desde a cópia anterior, então a cadeia inteira é necessária, a partir do completo. Usar só o completo e a cópia de quarta funcionaria se ela fosse diferencial. A cópia de quinta ainda não existia, pois a falha foi de manhã.',
          },
          {
            licoes: [5],
            enunciado: 'Na identificação de riscos, a equipe da analista Rute montou um inventário de servidores, bases e enlaces e, para cada item, listou ameaças e vulnerabilidades. Outra equipe partiu de cenários estratégicos e das motivações de possíveis atacantes, sem descer ao detalhe técnico.',
            comando: 'De acordo com a ISO/IEC 27005:2022, as equipes adotaram, respectivamente, as abordagens',
            alternativas: [
              'qualitativa e quantitativa.',
              'baseada em eventos e baseada em ativos.',
              'preventiva e detectiva.',
              'baseada em ativos e baseada em eventos.',
              'organizacional e tecnológica.',
            ],
            certa: 'D',
            porque: 'Partir do inventário e casar ameaças com vulnerabilidades é a abordagem baseada em ativos. Partir de cenários e fontes de risco é a baseada em eventos. Qualitativa e quantitativa são formas de analisar o nível do risco, e preventivo e detectivo são tipos de controle.',
          },
        ],
      }),
    ],
  },
  {
    titulo: 'Governança e gestão de TI', tituloCurto: 'Governança',
    fases: [
      licao({
        titulo: 'COBIT 2019', rotulo: 'Domínios e componentes', incidencia: 'alta', edital: ['FT17'],
        dicas: ['Primeiro separe: quem avalia e direciona, e quem planeja e executa.', 'Fator de desenho personaliza o sistema; componente é peça dele.'],
        resumo: `
O COBIT 2019, da ISACA, é um modelo de governança e gestão de **informação e tecnologia** (I&T) para a organização inteira. Ele não descreve o ambiente de TI nem define a estratégia por ela: indica os componentes para montar e manter um **sistema de governança**.

## Governança não é gestão
- **Governança**: avalia necessidades das partes interessadas, direciona e monitora. Cabe, em geral, ao conselho ou à alta direção.
- **Gestão**: planeja, constrói, executa e monitora, seguindo a direção dada.

## Os 40 objetivos em 5 domínios
| Domínio | Tipo | Qtd. | Exemplos |
| EDM: Avaliar, Dirigir e Monitorar | governança | 5 | entrega de benefícios, otimização de riscos e de recursos |
| APO: Alinhar, Planejar e Organizar | gestão | 14 | estratégia, arquitetura, portfólio, acordos de serviço, fornecedores, risco, dados |
| BAI: Construir, Adquirir e Implementar | gestão | 11 | programas, requisitos, mudanças de TI, configuração, projetos |
| DSS: Entregar, Servir e Suportar | gestão | 6 | operações, requisições e incidentes, problemas, continuidade |
| MEA: Monitorar, Avaliar e Analisar | gestão | 4 | desempenho, controle interno, conformidade, garantia |

No BAI, não confunda: **BAI05** cuida da mudança organizacional (pessoas), **BAI06** avalia e autoriza mudanças de TI, e **BAI07** trata da aceitação e da transição para a produção.

## Sete componentes
Processos; estruturas organizacionais; princípios, políticas e procedimentos; informação; cultura, ética e comportamento; pessoas, habilidades e competências; serviços, infraestrutura e aplicativos. No COBIT 5, eram chamados de **habilitadores**.

## Onze fatores de desenho
Estratégia da empresa, metas, perfil de risco, questões de I&T, cenário de ameaças, requisitos de conformidade, papel da TI, modelo de fornecimento, métodos de implementação, estratégia de adoção de tecnologia e porte. Eles ajustam o sistema à realidade de cada organização.

## Outros pontos
- **Seis princípios do sistema**: valor para as partes interessadas, abordagem holística, sistema dinâmico, governança distinta da gestão, adaptado à empresa e de ponta a ponta.
- **Cascata de metas**: necessidades das partes, metas corporativas, metas de alinhamento e objetivos de governança e gestão.
- **Capacidade** de processos vai de 0 a 5. **Maturidade** se aplica às áreas de foco, também de 0 a 5.

> Pegadinha FGV: MEA monitora a gestão; quem monitora como governança é o EDM.
`,
        lacunas: [
          ['No COBIT 2019, o único domínio de governança é o [[EDM]]. Os outros quatro são de gestão.', ['APO', 'BAI', 'DSS', 'MEA'], { titulo: 'Domínios do modelo' }],
          ['O modelo principal tem [[40]] objetivos, dos quais [[5]] são de governança.', ['37', '35', '7', '11']],
          ['Gerenciar a estratégia e o portfólio fica no domínio [[APO]]. Gerenciar requisições, incidentes e problemas fica no domínio [[DSS]].', ['EDM', 'BAI', 'MEA']],
          ['Porte da empresa e cenário de ameaças são [[fatores de desenho]]. Processos e estruturas organizacionais são [[componentes]] do sistema.', ['metas de alinhamento', 'áreas de foco', 'princípios']],
          ['Os processos são avaliados por níveis de [[capacidade]], que vão de 0 a 5.', ['criticidade', 'severidade', 'prioridade', 'conformidade']],
          ['Avaliar, direcionar e monitorar é papel da [[governança]]. Planejar, construir e executar é papel da [[gestão]].', ['auditoria', 'arquitetura', 'operação']],
        ],
      }),
      licao({
        titulo: 'ITIL 4', rotulo: 'SVS, princípios e práticas', incidencia: 'alta', edital: ['FT18', 'FT20'],
        dicas: ['Restaurar rápido e achar a causa são trabalhos de práticas diferentes.', 'Em princípio orientador, procure a atitude da equipe no caso.'],
        resumo: `
A ITIL 4 orienta o gerenciamento de serviços de TI com foco na **cocriação de valor** entre provedor e consumidor. O edital cobra a versão 4. Em 2026 saiu a versão 5, que manteve as 34 práticas com outro agrupamento.

## Sistema de Valor de Serviço (SVS)
Transforma **oportunidade e demanda** em **valor**. Tem cinco componentes:
1. Princípios orientadores
2. Governança
3. Cadeia de valor de serviço
4. Práticas
5. Melhoria contínua

## Quatro dimensões
Organizações e pessoas; informação e tecnologia; parceiros e fornecedores; fluxos de valor e processos.

## Cadeia de valor: seis atividades
Planejar, melhorar, engajar, desenho e transição, obter/construir, entregar e suportar. A ordem **não é fixa**: cada fluxo de valor combina as atividades como precisa.

## Sete princípios orientadores
- Foque no valor.
- Comece onde você está: avalie e aproveite o que existe.
- Progrida iterativamente com feedback.
- Colabore e promova a visibilidade.
- Pense e trabalhe de forma holística.
- Mantenha a simplicidade e a praticidade.
- Otimize e automatize, nessa ordem.

## 34 práticas
| Grupo | Qtd. | Exemplos |
| Gerais | 14 | melhoria contínua, risco, conhecimento, projetos, fornecedores |
| De serviço | 17 | incidente, problema, central de serviço, nível de serviço, liberação |
| Técnicas | 3 | implantação, infraestrutura e plataforma, desenvolvimento de software |

## Práticas mais cobradas
- **Incidente**: restaurar o serviço o mais rápido possível, para reduzir o impacto.
- **Problema**: achar causas reais e potenciais, para evitar incidentes. **Erro conhecido** é o problema já analisado e não resolvido. **Solução de contorno** reduz o impacto sem resolver a causa.
- **Requisição de serviço**: atender pedidos normais do usuário, como acesso a um sistema.
- **Habilitação de mudanças**: avaliar riscos, autorizar e programar mudanças. A **padrão** é pré-autorizada e de baixo risco. A **normal** passa por avaliação e autorização. A **emergencial** tem rito acelerado.
- **Liberação** disponibiliza o serviço ao uso. **Implantação** move componentes para um ambiente.
- **Central de serviço**: ponto único de contato com o usuário.
- **Nível de serviço**: metas acordadas no SLA e acompanhadas.

> Pegadinha FGV: usuário que pede instalação de programa abre uma requisição, não um incidente.
`,
        lacunas: [
          ['A prática que busca restaurar o serviço rapidamente é o gerenciamento de [[incidentes]]. A que investiga causas é o gerenciamento de [[problemas]].', ['configuração', 'mudanças', 'liberações']],
          ['O pedido de acesso a um sistema é tratado como [[requisição de serviço]].', ['erro conhecido', 'mudança emergencial', 'solução de contorno', 'evento crítico']],
          ['A mudança [[padrão]] é de baixo risco e já vem autorizada. A mudança [[emergencial]] segue rito acelerado para corrigir algo urgente.', ['normal', 'organizacional', 'estratégica']],
          ['O princípio que manda avaliar e aproveitar o que já existe, sem recomeçar do zero, é [[Comece onde você está]].', ['Foque no valor', 'Otimize e automatize', 'Mantenha a simplicidade e a praticidade', 'Colabore e promova a visibilidade']],
          ['São [[34]] práticas no total: 14 gerais, [[17]] de serviço e 3 técnicas.', ['26', '40', '12', '7']],
          ['O SVS recebe oportunidade e [[demanda]] como entradas e gera [[valor]] como saída.', ['auditoria', 'custo', 'incidente', 'requisito']],
        ],
      }),
      missao({
        titulo: 'COBIT e ITIL', rotulo: 'Domínios, princípios e práticas', nivel: 'Médio',
        dicas: ['Sublinhe o verbo do caso: decidir o rumo, planejar, construir, atender ou medir.', 'Pense no objetivo de quem age, não na ferramenta usada.'],
        questoes: [
          {
            licoes: [8],
            enunciado: 'A alta direção de um tribunal analisa as necessidades das partes interessadas, escolhe entre alternativas de investimento em tecnologia, dá a direção e acompanha se os benefícios esperados foram alcançados.',
            comando: 'No COBIT 2019, essas ações pertencem ao domínio',
            alternativas: [
              'Alinhar, Planejar e Organizar (APO).',
              'Avaliar, Dirigir e Monitorar (EDM).',
              'Monitorar, Avaliar e Analisar (MEA).',
              'Entregar, Servir e Suportar (DSS).',
              'Construir, Adquirir e Implementar (BAI).',
            ],
            certa: 'B',
            porque: 'Avaliar opções, direcionar e monitorar resultados é governança, e o único domínio de governança é o EDM. O MEA também monitora, mas no nível da gestão, com foco em desempenho, controles internos e conformidade. O APO planeja e organiza a partir da direção recebida.',
          },
          {
            licoes: [8],
            enunciado: ['Relacione os domínios de gestão do COBIT 2019 às atividades.', '1. APO', '2. BAI', '3. DSS', '4. MEA', '( ) Tratar requisições de serviço, incidentes e problemas.', '( ) Verificar a conformidade com requisitos externos.', '( ) Gerenciar fornecedores e acordos de serviço.', '( ) Definir requisitos e gerenciar mudanças de TI.'],
            comando: 'A relação correta, na ordem apresentada, é',
            alternativas: ['2 – 4 – 1 – 3.', '3 – 1 – 4 – 2.', '3 – 4 – 2 – 1.', '4 – 3 – 1 – 2.', '3 – 4 – 1 – 2.'],
            certa: 'E',
            porque: 'Requisições, incidentes e problemas estão no DSS. Conformidade com requisitos externos está no MEA. Fornecedores e acordos de serviço ficam no APO, o que costuma enganar quem os associa à entrega. Requisitos e mudanças de TI estão no BAI.',
          },
          {
            licoes: [8],
            enunciado: 'Para adaptar o sistema de governança à realidade do órgão, o COBIT 2019 propõe fatores de desenho. As opções a seguir apresentam exemplos desses fatores,',
            comando: 'à exceção de uma. Assinale-a.',
            alternativas: [
              'Cenário de ameaças.',
              'Porte da empresa.',
              'Papel da TI.',
              'Cultura, ética e comportamento.',
              'Requisitos de conformidade.',
            ],
            certa: 'D',
            porque: 'Cultura, ética e comportamento é um dos sete componentes do sistema de governança, não um fator de desenho. Cenário de ameaças, porte, papel da TI e requisitos de conformidade estão entre os onze fatores usados para personalizar o sistema.',
          },
          {
            licoes: [9],
            enunciado: 'Pela quarta vez no mês, o serviço de peticionamento caiu e foi restabelecido com a reinicialização do servidor. O analista Heitor foi designado para descobrir por que as quedas ocorrem e propor uma correção definitiva.',
            comando: 'O trabalho de Heitor pertence à prática de gerenciamento de',
            alternativas: ['problemas.', 'incidentes.', 'requisições de serviço.', 'liberações.', 'níveis de serviço.'],
            certa: 'A',
            porque: 'Investigar a causa para evitar novas quedas é gerenciamento de problemas. Reiniciar o servidor para devolver o serviço foi gerenciamento de incidentes, e a reinicialização é uma solução de contorno. Níveis de serviço tratam das metas acordadas, não da causa das falhas.',
          },
          {
            licoes: [9],
            enunciado: 'Ao assumir a melhoria da central de serviço, a gestora Alba mediu o desempenho atual, conversou com a equipe e manteve os fluxos que funcionavam, em vez de descartar tudo e montar um processo do zero.',
            comando: 'O princípio orientador da ITIL 4 aplicado de forma mais direta foi',
            alternativas: [
              'Otimize e automatize.',
              'Colabore e promova a visibilidade.',
              'Comece onde você está.',
              'Progrida iterativamente com feedback.',
              'Pense e trabalhe de forma holística.',
            ],
            certa: 'C',
            porque: 'Medir a situação atual e aproveitar o que já funciona é a essência de começar onde se está. Progredir com feedback seria dividir a melhoria em etapas menores, o que o caso não descreve. Otimizar e automatizar vem depois de conhecer o ponto de partida.',
          },
          {
            licoes: [9],
            enunciado: 'A troca mensal de certificados digitais dos servidores de teste tem procedimento documentado, baixo risco e autorização prévia. Por isso, a equipe a executa sem nova avaliação a cada vez.',
            comando: 'Na prática de habilitação de mudanças da ITIL 4, essa mudança é classificada como',
            alternativas: ['normal.', 'padrão.', 'emergencial.', 'organizacional.', 'corretiva.'],
            certa: 'B',
            porque: 'Mudança padrão é a de baixo risco, bem conhecida, documentada e pré-autorizada. A normal precisa de avaliação e autorização conforme o risco. A emergencial responde a uma urgência, como corrigir uma falha grave, com rito acelerado.',
          },
          {
            licoes: [9],
            enunciado: ['Sobre o sistema de valor de serviço (SVS) da ITIL 4, analise as afirmativas a seguir.', 'I. A governança e a melhoria contínua são componentes do SVS.', 'II. As atividades da cadeia de valor devem ser executadas sempre na mesma sequência.', 'III. Parceiros e fornecedores formam uma das quatro dimensões do gerenciamento de serviços.'],
            comando: 'Está correto o que se afirma em',
            alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I e III, apenas.'],
            certa: 'E',
            porque: 'O SVS reúne princípios orientadores, governança, cadeia de valor, práticas e melhoria contínua. Parceiros e fornecedores são uma das quatro dimensões. A afirmativa II é falsa: cada fluxo de valor combina as atividades na ordem de que precisa, inclusive com repetição.',
          },
        ],
      }),
      licao({
        titulo: 'Planejamento, projetos, processos e indicadores', rotulo: 'Estratégia, projetos e KPIs', incidencia: 'média', edital: ['FT19', 'FT20', 'FT21'],
        dicas: ['Projeto acaba; processo se repete.', 'No cronograma, some cada caminho até o fim e compare.'],
        resumo: `
## Três níveis
- **Estratégico**: longo prazo, órgão inteiro.
- **Tático**: médio prazo, por área. O plano diretor de TIC costuma ficar aqui.
- **Operacional**: curto prazo, tarefas.

## Ferramentas
- **Missão** é a razão de existir. **Visão** é aonde se quer chegar.
- **SWOT**: forças e fraquezas são **internas**; oportunidades e ameaças são **externas**.
- **BSC**: quatro perspectivas clássicas: financeira, clientes, processos internos, aprendizado e crescimento.
- **OKR**: objetivo qualitativo e resultados-chave **mensuráveis**.

## Projeto, programa, portfólio e processo
- **Projeto**: esforço temporário com resultado único.
- **Programa**: projetos relacionados, geridos juntos.
- **Portfólio**: conjunto escolhido para atender à estratégia.
- **Processo**: trabalho contínuo e repetível.

No Guia PMBOK, a 6ª edição se organiza em 5 grupos de processos e 10 áreas. A 7ª traz 12 princípios e 8 domínios de desempenho. A 8ª, de novembro de 2025, tem 6 princípios e 7 domínios.

A **EAP** decompõe o escopo em entregas menores. O **caminho crítico** é o mais longo da rede e define a duração do projeto. Suas atividades têm folga zero.

Exemplo: A dura 2 dias. Depois dela correm B (5) e C (3), em paralelo. D (1) espera as duas. Caminhos: A-B-D = 8; A-C-D = 6. O projeto dura 8 dias e C tem folga de 2.

## Processos e BPMN
O ciclo BPM modela o estado atual (**AS IS**), projeta o futuro (**TO BE**), implanta e monitora. Em BPMN, **pool** representa um participante e **lane** divide papéis dentro dele. O **fluxo de sequência** ordena atividades no mesmo pool. O **fluxo de mensagem** liga pools diferentes. O **gateway exclusivo** segue um só caminho; o **paralelo** segue todos.

## Indicadores
- **Eficiência**: relação entre resultado e recursos.
- **Eficácia**: a meta foi atingida.
- **Efetividade**: o efeito chegou à sociedade.
- **KPI**: indicador-chave, ligado a um objetivo. Precisa de fórmula, fonte, meta, periodicidade e responsável.
- **MTBF** é o tempo médio entre falhas. **MTTR** é o tempo médio de reparo.
- Disponibilidade = MTBF / (MTBF + MTTR). Com 190 h e 10 h, dá 95%.

> Pegadinha FGV: atraso menor ou igual à folga não muda o fim do projeto.
`,
        lacunas: [
          ['Um esforço temporário, com resultado único, é um [[projeto]]. Um trabalho contínuo e repetível é um [[processo]].', ['portfólio', 'indicador', 'programa'], { titulo: 'Conceitos de gestão' }],
          ['Na matriz SWOT, forças e fraquezas vêm do ambiente [[interno]]. Oportunidades e ameaças vêm do ambiente [[externo]].', ['operacional', 'normativo', 'tático']],
          ['As atividades do caminho crítico têm folga [[zero]], por isso qualquer atraso nelas adia o fim.', ['livre', 'máxima', 'positiva', 'negociável']],
          ['Em BPMN, a troca entre dois participantes diferentes é desenhada com fluxo de [[mensagem]]. Dentro do mesmo participante, usa-se o fluxo de [[sequência]].', ['dados', 'exceção', 'auditoria']],
          ['Atingir a meta de digitalizar mil autos é [[eficácia]]. Fazer isso com menos gente e dinheiro é [[eficiência]].', ['efetividade', 'publicidade', 'transparência']],
          ['Na metodologia OKR, o objetivo é qualitativo e inspirador, enquanto os [[resultados-chave]] são mensuráveis.', ['valores institucionais', 'pontos fortes', 'papéis da equipe', 'grupos de processos']],
        ],
      }),
      missao({
        titulo: 'Governança aplicada', rotulo: 'Projetos, KPIs, COBIT e ITIL', nivel: 'Difícil',
        dicas: ['Desenhe a rede de atividades antes de responder.', 'Entre dois objetivos parecidos, veja em que momento do trabalho o caso está.'],
        questoes: [
          {
            licoes: [8],
            enunciado: 'A mudança em um sistema do TJPB já foi avaliada e autorizada. Agora a equipe do analista Baltazar planeja os testes de aceitação, a conversão de dados, a passagem para produção e o apoio nos primeiros dias de uso.',
            comando: 'No COBIT 2019, essas atividades se enquadram principalmente no objetivo',
            alternativas: [
              'BAI05, mudança organizacional gerenciada.',
              'BAI06, mudanças de TI gerenciadas.',
              'DSS01, operações gerenciadas.',
              'BAI07, aceitação e transição de mudanças de TI gerenciadas.',
              'APO05, portfólio gerenciado.',
            ],
            certa: 'D',
            porque: 'Testes de aceitação, conversão, promoção para produção e apoio inicial são o núcleo do BAI07. O BAI06 cuida de avaliar, priorizar e autorizar a mudança, etapa que o caso diz estar concluída. O BAI05 prepara as pessoas e a organização para a mudança.',
          },
          {
            licoes: [8],
            enunciado: ['Sobre a gestão de desempenho no COBIT 2019, avalie as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.', '( ) A capacidade dos processos é medida em níveis de 0 a 5.', '( ) A medição de maturidade é aplicada às áreas de foco.', '( ) O modelo exige o mesmo nível-alvo para os 40 objetivos em qualquer organização.'],
            comando: 'A sequência correta é',
            alternativas: ['V – F – V.', 'F – V – F.', 'V – V – F.', 'F – F – V.', 'V – V – V.'],
            certa: 'C',
            porque: 'Processos recebem níveis de capacidade e áreas de foco recebem níveis de maturidade, ambos de 0 a 5. A última é falsa, porque os níveis-alvo variam conforme os fatores de desenho e as prioridades da organização. Adaptar o sistema à empresa é um dos princípios do modelo.',
          },
          {
            licoes: [9],
            enunciado: 'As 34 práticas da ITIL 4 se dividem em gerais, de gerenciamento de serviço e técnicas.',
            comando: 'Pertence ao grupo das práticas técnicas o gerenciamento de',
            alternativas: [
              'implantação.',
              'liberação.',
              'configuração de serviço.',
              'capacidade e desempenho.',
              'segurança da informação.',
            ],
            certa: 'A',
            porque: 'As práticas técnicas são só três: implantação, infraestrutura e plataforma, e desenvolvimento e gerenciamento de software. Liberação, configuração de serviço, e capacidade e desempenho são práticas de serviço. Segurança da informação está entre as gerais.',
          },
          {
            licoes: [10],
            enunciado: 'Um projeto tem seis atividades, com durações em dias: A (3), B (4), C (2), D (5), E (6) e F (1). B e C dependem de A. D depende de B. E depende de C. F depende de D e de E.',
            comando: 'Se apenas a atividade C atrasar 2 dias, a duração total do projeto passará a ser de',
            alternativas: ['12 dias.', '13 dias.', '15 dias.', '16 dias.', '14 dias.'],
            certa: 'E',
            porque: 'No plano, A-B-D-F soma 13 dias e A-C-E-F soma 12, com folga de 1 dia em C. Com o atraso de 2 dias, o segundo caminho passa a 14 e vira o crítico. Quem responde 13 supõe que a folga absorve tudo, e quem responde 15 soma o atraso inteiro ao prazo original.',
          },
          {
            licoes: [10],
            enunciado: 'No último trimestre, um serviço teve tempo médio entre falhas (MTBF) de 380 horas de operação e tempo médio de reparo (MTTR) de 20 horas.',
            comando: 'A disponibilidade do serviço no período, calculada por MTBF / (MTBF + MTTR), foi de',
            alternativas: ['90,0%.', '95,0%.', '92,5%.', '97,5%.', '99,0%.'],
            certa: 'B',
            porque: 'A disponibilidade é MTBF dividido pela soma de MTBF e MTTR: 380 / 400 = 0,95. As 20 horas de reparo equivalem a 5% do ciclo de 400 horas, e o restante é tempo em operação. Chegar a 90% seria descontar o reparo duas vezes.',
          },
          {
            licoes: [10],
            enunciado: ['Um tribunal avaliou o projeto de atendimento por videoconferência e obteve três achados.', '1. O custo por atendimento caiu 30% com a mesma equipe.', '2. A meta de 5 mil atendimentos no ano foi alcançada.', '3. Moradores de áreas rurais passaram a resolver demandas que antes abandonavam.'],
            comando: 'Os achados 1, 2 e 3 demonstram, respectivamente,',
            alternativas: [
              'eficácia, eficiência e efetividade.',
              'eficiência, efetividade e eficácia.',
              'efetividade, eficácia e eficiência.',
              'eficiência, eficácia e efetividade.',
              'eficácia, efetividade e eficiência.',
            ],
            certa: 'D',
            porque: 'Gastar menos para produzir o mesmo é eficiência. Cumprir a meta é eficácia. Mudar a realidade de quem usa o serviço é efetividade. A troca entre as duas primeiras é o erro mais frequente: eficiência olha recursos, eficácia olha meta.',
          },
          {
            licoes: [10],
            enunciado: 'Em um diagrama BPMN, a analista Zilda representou o tribunal e uma empresa de perícia como dois pools. A secretaria do tribunal envia uma solicitação à empresa e, mais adiante, recebe o laudo.',
            comando: 'Para representar corretamente essas duas interações, Zilda deve usar',
            alternativas: [
              'fluxos de sequência entre as atividades dos dois pools.',
              'um gateway paralelo na fronteira entre os pools.',
              'fluxos de mensagem entre os dois pools.',
              'uma lane da empresa dentro do pool do tribunal.',
              'associações entre as atividades e objetos de dados.',
            ],
            certa: 'C',
            porque: 'Participantes distintos ficam em pools distintos e se comunicam por fluxos de mensagem. O fluxo de sequência não pode atravessar a fronteira do pool. Gateway controla caminhos dentro de um processo, e a lane divide papéis do mesmo participante.',
          },
          {
            licoes: [10],
            enunciado: 'Na metodologia OKR, a diretoria de TI definiu o objetivo “Oferecer um portal que o cidadão goste de usar”.',
            comando: 'Entre as opções a seguir, a que melhor serve de resultado-chave para esse objetivo é',
            alternativas: [
              'elevar a nota média de satisfação do portal de 3,1 para 4,2 até dezembro.',
              'ser reconhecida como a melhor equipe de TI entre os tribunais do país.',
              'melhorar de forma contínua a experiência de quem acessa o portal.',
              'realizar reuniões semanais da equipe responsável pelo portal.',
              'valorizar a opinião do cidadão em todas as decisões de projeto.',
            ],
            certa: 'A',
            porque: 'Resultado-chave precisa ser mensurável, com ponto de partida, alvo e prazo, e mostrar avanço no objetivo. Ser a melhor equipe e melhorar de forma contínua são intenções sem medida. Reunião semanal é tarefa: pode ser cumprida sem que o portal melhore.',
          },
        ],
      }),
    ],
  },
  {
    titulo: 'Dados, desenvolvimento e serviços digitais', tituloCurto: 'Dados e digital',
    fases: [
      licao({
        titulo: 'Dados: modelagem, SQL, BI e governança', rotulo: 'Bancos, OLAP e governança', incidencia: 'alta', edital: ['FT4', 'FT23', 'FT24', 'FT25'],
        dicas: ['No cubo, pergunte se o detalhe aumentou, diminuiu ou se só houve um recorte.', 'O que se mede fica em uma tabela; o que descreve fica em outras.'],
        resumo: `
## Modelagem
- **Conceitual**: entidades e relacionamentos, sem tecnologia.
- **Lógico**: tabelas, colunas e chaves.
- **Físico**: tipos, índices e armazenamento de um SGBD.

A **chave primária** identifica a linha: é única e não aceita nulo. A **chave estrangeira** aponta para outra tabela e garante **integridade referencial**. Transações seguem **ACID**: atomicidade, consistência, isolamento e durabilidade.

## SQL em um minuto
- **DDL** define (CREATE, ALTER, DROP). **DML** manipula (INSERT, UPDATE, DELETE). **DCL** dá e tira acesso (GRANT, REVOKE).
- INNER JOIN traz só os pares. LEFT JOIN traz todas as linhas da esquerda e põe nulo quando falta par.
- COUNT(*) conta linhas. COUNT(coluna) ignora nulos.

## BI
| OLTP | OLAP |
| transações do dia a dia | análise de histórico |
| dados atuais, normalizados | dados consolidados, por assunto |

- **Data warehouse**: orientado por assunto, integrado, não volátil e variante no tempo. **Data mart**: recorte de uma área. **Data lake**: dados brutos, em qualquer formato.
- **ETL** transforma antes de carregar. **ELT** carrega e transforma no destino.
- **Tabela fato**: medidas (quantidade, valor). **Dimensão**: contexto (tempo, vara, classe).
- **Estrela**: dimensões desnormalizadas. **Floco de neve**: dimensões normalizadas.

## Operações OLAP
- **Drill-down**: mais detalhe (ano para mês).
- **Roll-up**: menos detalhe (mês para ano).
- **Slice**: fixa **um** valor de uma dimensão.
- **Dice**: filtra valores em **duas ou mais** dimensões e forma um subcubo.
- **Pivot**: gira os eixos.

## Governança de dados
É o exercício de autoridade e controle sobre os dados: políticas, papéis e decisões. No **DAMA-DMBOK**, ela fica no centro das demais áreas, como qualidade, metadados, segurança e arquitetura.

- **Data owner** (proprietário): responde pelo dado e decide regras e acessos.
- **Data steward** (curador): cuida, no dia a dia, de definições e qualidade.
- **Custodiante**: opera a infraestrutura onde o dado fica.
- **Dado mestre**: entidade compartilhada, como pessoa. **Metadado**: dado sobre o dado.
- **Qualidade**: completude, exatidão, consistência, atualidade, unicidade e validade.

> Pegadinha FGV: governança define regras; gestão de dados as executa.
`,
        lacunas: [
          ['Passar da visão por ano para a visão por mês é a operação [[drill-down]]. O caminho inverso é a operação [[roll-up]].', ['slice', 'dice', 'pivot'], { titulo: 'Operações no cubo' }],
          ['No esquema estrela, as medidas ficam na tabela [[fato]], e o contexto, como tempo e vara, fica nas tabelas de [[dimensão]].', ['índice', 'metadados', 'transação']],
          ['A chave [[primária]] identifica cada linha e não aceita nulo. A chave [[estrangeira]] garante a integridade referencial.', ['simétrica', 'pública', 'candidata']],
          ['No processo [[ETL]], os dados são transformados antes da carga. No [[ELT]], a transformação ocorre já no destino.', ['OLTP', 'DDL', 'ACID']],
          ['Quem responde pelo dado e decide regras de acesso é o [[proprietário]]. Quem mantém a infraestrutura onde ele fica é o [[custodiante]].', ['titular', 'consumidor', 'auditor'], { titulo: 'Papéis na governança' }],
          ['A junção que traz todas as linhas da tabela da esquerda, mesmo sem correspondência, é a [[LEFT JOIN]].', ['INNER JOIN', 'RIGHT JOIN', 'NATURAL JOIN']],
        ],
      }),
      licao({
        titulo: 'Panorama do desenvolvimento e da nuvem', rotulo: 'Ciclo de vida, ágil, testes, nuvem', incidencia: 'média', edital: ['FT5', 'FT6', 'FT7', 'FT8', 'FT9', 'FT10'],
        dicas: ['Em nuvem, pergunte até onde vai o que o cliente ainda administra.', 'O teste muda conforme o que já está integrado.'],
        resumo: `
Esta lição é uma visão geral. As trilhas de engenharia, arquitetura, DevOps e qualidade aprofundam cada tema.

## Ciclo de vida de sistemas
Requisitos, projeto, construção, testes, implantação e manutenção.
- **Cascata**: fases em sequência. Bom com requisitos estáveis.
- **Iterativo e incremental**: ciclos curtos, com partes prontas a cada volta.
- Manutenção **corretiva** conserta defeito, **adaptativa** ajusta a mudança externa (como uma lei nova), **evolutiva** (ou perfectiva) acrescenta melhoria e **preventiva** evita falha futura.

## Requisitos
- **Funcional**: o que o sistema faz. Exemplo: emitir certidão.
- **Não funcional**: como ou com que qualidade. Exemplo: responder em 2 segundos.
- **Regra de negócio**: política do órgão, que existe mesmo sem sistema.

## Ágil
- **Scrum**: Product Owner, Scrum Master e Developers. Eventos: Sprint, Planning, Daily, Review e Retrospective. Artefatos: Product Backlog, Sprint Backlog e Incremento. O **Product Owner** ordena o Product Backlog. A Sprint dura no máximo um mês.
- **Kanban**: fluxo contínuo e visual, com **limite de trabalho em progresso (WIP)**. Não exige papéis nem ciclos fixos.

## Qualidade e testes
| Nível | O que verifica |
| Unidade | função ou classe isolada |
| Integração | comunicação entre partes |
| Sistema | o produto completo |
| Aceitação | se atende ao usuário |

**Regressão** repete testes após mudança. **Verificação** pergunta se o produto foi construído do jeito certo; **validação**, se é o produto certo.

## Integração
Acoplamento baixo e coesão alta facilitam mudança. APIs REST usam HTTP e costumam trocar JSON. A **mensageria** desacopla: quem envia não espera quem recebe.

## Nuvem
| Modelo | O cliente cuida de | Exemplo |
| IaaS | sistema operacional, middleware, aplicação e dados | máquina virtual |
| PaaS | aplicação e dados | plataforma de execução |
| SaaS | dados e configurações de uso | e-mail pronto |

Características, segundo o NIST: autosserviço sob demanda, amplo acesso à rede, agrupamento de recursos, elasticidade rápida e serviço medido. Implantação: pública, privada, comunitária e **híbrida** (duas ou mais nuvens distintas interligadas).

> Pegadinha FGV: na nuvem, a segurança é compartilhada. O cliente sempre responde por seus dados e acessos.
`,
        lacunas: [
          ['No modelo [[PaaS]], o cliente cuida da aplicação e dos dados. No modelo [[IaaS]], ele também cuida do sistema operacional.', ['SaaS', 'on-premises', 'SLA'], { titulo: 'Modelos de serviço' }],
          ['“Emitir certidão” é um requisito [[funcional]]. “Responder em até 2 segundos” é um requisito [[não funcional]].', ['organizacional', 'legal', 'ambiental'], { titulo: 'Tipos de requisito' }],
          ['No Scrum, quem ordena o Product Backlog é o [[Product Owner]].', ['Scrum Master', 'gerente de projeto', 'patrocinador', 'Developer mais experiente']],
          ['O Kanban limita o trabalho em [[progresso]] para melhorar o fluxo.', ['atraso', 'revisão jurídica', 'horas extras', 'lote anual']],
          ['Alterar o sistema para cumprir uma lei nova é manutenção [[adaptativa]]. Consertar um erro de cálculo é manutenção [[corretiva]].', ['preditiva', 'preventiva', 'perfectiva']],
          ['Repetir testes para confirmar que uma mudança não quebrou o que funcionava é fazer teste de [[regressão]].', ['unidade', 'aceitação', 'carga', 'usabilidade']],
        ],
      }),
      licao({
        titulo: 'Governo digital, automação e IA', rotulo: 'Serviço digital, LGPD, RPA e IA', incidencia: 'média', edital: ['FT15', 'FT26', 'FT27', 'FT28', 'FT29', 'FT32'],
        dicas: ['Trocar o arquivo não garante que os dois lados entendam a palavra do mesmo jeito.', 'Em IA, veja se os exemplos de treino já vinham com resposta.'],
        resumo: `
## Governo digital
A **Lei 14.129/2021** busca eficiência pública com desburocratização, inovação e transformação digital. Alcança a União; estados e municípios entram se a adotarem por **ato próprio**. Ideias centrais:
- **Autosserviço**: serviço digital sem mediação humana.
- **Governo como plataforma**: infraestrutura que facilita o uso de dados públicos e a interação entre agentes.
- **Dados abertos**: em formato aberto e processável por máquina.
- Não pedir de novo o que já foi comprovado, dentro da lei.

## Interoperabilidade
- **Técnica**: redes e protocolos conectam os sistemas.
- **Sintática**: o formato é o mesmo, como XML ou JSON.
- **Semântica**: o significado é o mesmo para os dois lados.
- **Organizacional**: processos e acordos combinam.

No Judiciário, o **MNI** padroniza a troca de informações processuais com o Ministério Público e outros órgãos.

## Automação
- **RPA**: robô de software que repete cliques e digitação na **interface** já existente, com regras fixas.
- **BPMS**: orquestra o processo de ponta a ponta.
- Melhore o processo antes de automatizar.

## LGPD em síntese
**Controlador** decide sobre o tratamento; **operador** trata em nome dele; **encarregado** é o canal com titulares e ANPD. Dado de saúde, biometria, religião e opinião política são **sensíveis**. O poder público trata dados, em regra, para cumprir finalidade pública, sem depender sempre de consentimento.

## Acessibilidade digital
O **eMAG** adapta as diretrizes WCAG ao governo brasileiro. Os quatro princípios da WCAG: **perceptível, operável, compreensível e robusto**. Tudo deve funcionar pelo teclado, e imagem com conteúdo precisa de texto alternativo.

## Inteligência artificial
| Aprendizado | Dados | Uso |
| Supervisionado | com rótulo | classificar petições, prever tempo |
| Não supervisionado | sem rótulo | agrupar processos parecidos |
| Por reforço | recompensa por ação | controle e jogos |

- **Sobreajuste** (overfitting): vai bem no treino e mal em dados novos.
- **IA generativa**: cria texto, imagem ou código. Um **LLM** prevê os próximos tokens.
- **Alucinação**: resposta fluente e falsa. **RAG** busca documentos e os entrega ao modelo como contexto.
- **Viés**: o modelo reproduz distorções dos dados.

> Pegadinha FGV: RAG reduz alucinação, mas não a elimina. A revisão humana continua necessária.
`,
        lacunas: [
          ['Quando dois sistemas trocam o mesmo formato, mas dão significados diferentes a um campo, falta interoperabilidade [[semântica]].', ['sintática', 'elétrica', 'física', 'visual'], { titulo: 'Níveis de interoperabilidade' }],
          ['O robô de software que repete cliques e digitação em telas já existentes é um caso de [[RPA]].', ['RAG', 'ETL', 'LLM', 'MNI']],
          ['Na LGPD, quem decide sobre o tratamento é o [[controlador]]. Quem trata os dados em nome dele é o [[operador]].', ['encarregado', 'titular', 'auditor'], { titulo: 'Agentes de tratamento' }],
          ['Classificar petições com exemplos já rotulados é aprendizado [[supervisionado]]. Descobrir grupos sem rótulos é aprendizado [[não supervisionado]].', ['por reforço', 'simbólico', 'federado']],
          ['O modelo que acerta quase tudo no treino e erra muito em dados novos sofre de [[sobreajuste]].', ['subajuste', 'alucinação', 'tokenização', 'explicabilidade']],
          ['Os princípios da WCAG são perceptível, [[operável]], compreensível e robusto.', ['escalável', 'portável', 'auditável', 'rentável'], { titulo: 'Acessibilidade' }],
        ],
      }),
      missao({
        titulo: 'Dados e serviços digitais', rotulo: 'OLAP, nuvem, automação e IA', nivel: 'Médio',
        dicas: ['Em consulta SQL, siga linha a linha o que cada junção devolve.', 'No caso, sublinhe o que o usuário ainda precisa administrar ou decidir.'],
        questoes: [
          {
            licoes: [11],
            enunciado: 'No painel de um tribunal, a analista Benedita vê o total de processos distribuídos por ano. Ela aciona um comando e passa a ver o mesmo total aberto por trimestre e, depois, por mês.',
            comando: 'A operação OLAP realizada é',
            alternativas: ['roll-up.', 'drill-down.', 'slice.', 'dice.', 'pivot.'],
            certa: 'B',
            porque: 'Descer na hierarquia de tempo, do ano ao mês, aumenta o detalhe: é drill-down. O roll-up faz o contrário e consolida. Slice e dice filtram valores sem mudar o nível de detalhe, e pivot apenas troca os eixos da visão.',
          },
          {
            licoes: [11],
            enunciado: 'A equipe de BI vai criar um modelo estrela para analisar o tempo de tramitação, em dias, por vara, classe processual e mês de baixa.',
            comando: 'Nesse modelo, é correto afirmar que',
            alternativas: [
              'a vara deve ser a tabela fato, por ser o assunto principal.',
              'as dimensões devem ser normalizadas em várias tabelas ligadas entre si.',
              'o mês de baixa deve ficar fora do modelo, por ser atributo derivado.',
              'a classe processual deve ser gravada como medida numérica.',
              'o tempo de tramitação deve ser uma medida na tabela fato.',
            ],
            certa: 'E',
            porque: 'O que se mede vai para a tabela fato: o tempo em dias. Vara, classe e mês descrevem o contexto e são dimensões. Normalizar as dimensões em várias tabelas daria um floco de neve, não uma estrela.',
          },
          {
            licoes: [11],
            enunciado: 'A tabela vara tem as linhas (1, \'Cível\') e (2, \'Família\'). A tabela processo tem duas linhas, ambas com vara_id igual a 1. A analista Odete executou a consulta a seguir.',
            codigo: 'SELECT v.nome, COUNT(p.id) AS total\nFROM vara v\nLEFT JOIN processo p ON p.vara_id = v.id\nGROUP BY v.nome\nORDER BY v.nome;',
            comando: 'Considerando que processo.id é chave primária, o resultado será',
            alternativas: [
              'Cível com 2, apenas.',
              'Cível com 2 e Família com 1.',
              'Cível com 2 e Família com 0.',
              'Cível com 2 e Família com nulo.',
              'Cível com 1 e Família com 0.',
            ],
            certa: 'C',
            porque: 'O LEFT JOIN mantém a vara de Família com os campos de processo nulos. Como COUNT(p.id) ignora nulos, o total dela é 0. Com COUNT(*), o total seria 1, porque a linha existe. Com INNER JOIN, a vara de Família nem apareceria.',
          },
          {
            licoes: [11],
            enunciado: 'No programa de governança de dados do tribunal, o diretor Evaldo foi designado responsável pelos dados de pessoal. Cabe a ele aprovar regras de uso, definir quem pode acessar e responder pelo conjunto perante o comitê.',
            comando: 'O papel de Evaldo é o de',
            alternativas: [
              'custodiante (data custodian).',
              'administrador de banco de dados.',
              'curador (data steward).',
              'proprietário (data owner).',
              'consumidor de dados.',
            ],
            certa: 'D',
            porque: 'O proprietário tem a autoridade e a responsabilidade final pelo dado, inclusive sobre regras e acessos. O curador zela pelas definições e pela qualidade no dia a dia. O custodiante e o administrador de banco cuidam do ambiente técnico, sem decidir as regras de negócio.',
          },
          {
            licoes: [12],
            enunciado: 'A equipe de desenvolvimento quer publicar uma aplicação em nuvem cuidando só do código e dos dados. O provedor deve administrar servidores, sistema operacional, atualizações e ambiente de execução.',
            comando: 'O modelo de serviço adequado é',
            alternativas: [
              'IaaS, pois a equipe recebe máquinas virtuais prontas.',
              'SaaS, pois a aplicação será usada pela internet.',
              'PaaS, pois a plataforma de execução é gerida pelo provedor.',
              'nuvem privada, pois o código pertence ao tribunal.',
              'nuvem híbrida, pois a gestão é dividida com o provedor.',
            ],
            certa: 'C',
            porque: 'No PaaS, o cliente entrega a aplicação e os dados, e o provedor administra o restante. No IaaS, a equipe ainda cuidaria do sistema operacional. No SaaS, ela usaria um software pronto, sem publicar código. Privada e híbrida são modelos de implantação, não de serviço.',
          },
          {
            licoes: [13],
            enunciado: 'Um setor copia todos os dias, à mão, dados de um sistema legado para uma planilha. O legado não tem API e não pode ser alterado. As telas são estáveis e as regras de cópia, fixas.',
            comando: 'A solução mais adequada para automatizar essa tarefa é',
            alternativas: [
              'treinar um modelo de linguagem para prever os valores da planilha.',
              'usar um robô de RPA que opere a interface do sistema legado.',
              'criar um webhook no sistema legado para enviar os dados.',
              'aplicar aprendizado por reforço para descobrir as regras de cópia.',
              'montar um cubo OLAP a partir das telas do sistema legado.',
            ],
            certa: 'B',
            porque: 'O RPA imita o usuário na tela, então serve quando não há API e as regras são fixas. O webhook exigiria alterar o legado, o que o caso proíbe. Modelo de linguagem e aprendizado por reforço são inúteis para copiar valores exatos com regra conhecida.',
          },
          {
            licoes: [13],
            enunciado: 'O cientista de dados Rufino tem milhares de petições sem qualquer rótulo e quer descobrir grupos de textos parecidos, sem definir antes quais seriam esses grupos.',
            comando: 'Rufino deve usar',
            alternativas: [
              'regressão linear, com aprendizado supervisionado.',
              'árvore de decisão, com aprendizado supervisionado.',
              'classificação binária, com aprendizado supervisionado.',
              'recompensas por ação, com aprendizado por reforço.',
              'agrupamento, com aprendizado não supervisionado.',
            ],
            certa: 'E',
            porque: 'Sem rótulos e com o objetivo de achar grupos, a técnica é o agrupamento (clustering), que é não supervisionada. Regressão, árvore de decisão e classificação precisam de exemplos com resposta conhecida. O aprendizado por reforço depende de um agente que age e recebe recompensa.',
          },
          {
            licoes: [13],
            enunciado: 'Dois sistemas trocam mensagens JSON válidas pelo mesmo protocolo. Porém, o campo “situação” com valor “baixado” significa processo encerrado em um deles e documento transferido por download no outro.',
            comando: 'O problema de interoperabilidade descrito é',
            alternativas: ['técnico.', 'sintático.', 'físico.', 'semântico.', 'de desempenho.'],
            certa: 'D',
            porque: 'A conexão funciona e o formato é compreendido pelos dois lados, então os níveis técnico e sintático estão atendidos. O que diverge é o significado do valor. Isso se resolve com vocabulário comum e definição dos metadados.',
          },
        ],
      }),
    ],
  },
  {
    titulo: 'Normas de TIC do Judiciário', tituloCurto: 'Normas do CNJ',
    fases: [
      licao({
        titulo: 'ENTIC-JUD e o plano diretor do TJPB', rotulo: 'Resolução 370/2021 e PDTI', incidencia: 'alta', edital: ['FT33', 'FT19'],
        dicas: ['Dois comitês parecidos têm papéis diferentes: um governa, o outro gere.', 'Guarde os números: vigência, meta e periodicidade.'],
        resumo: `
A **Resolução CNJ 370/2021** criou a **ENTIC-JUD** para 2021 a 2026. Ela é o principal instrumento de governança ágil e transformação digital do Judiciário. Revogou a Resolução 211/2015.

## Oito objetivos em três perspectivas
- **Sociedade**: satisfação dos usuários; transformação digital.
- **Aprendizado e crescimento**: competências dos colaboradores; inovação colaborativa.
- **Processos internos**: governança e gestão; aquisições e contratações; segurança e gestão de dados; infraestrutura e soluções corporativas.

**Meta**: no mínimo **75% dos órgãos** com maturidade satisfatória no **iGovTIC-JUD** até dezembro de 2026. O índice é avaliado **todo ano**. A revisão da estratégia ocorre a cada **biênio** ou quando preciso. A gestão usa **OKR**.

## Planos de cada órgão
- **PDTIC**: elenca as ações alinhadas às estratégias do órgão e do Judiciário. O orçamento de TIC segue o plano.
- **Plano de Transformação Digital**: serviços, integração de canais, interoperabilidade e monitoramento.
- Planos de **continuidade**, de **riscos de TIC** e de **capacitação**, este anual.

O **PETIC** pôde ser usado até um ano após a vigência da norma. Depois, suas linhas passaram ao PDTIC.

> Atenção: em dezembro de 2026 o CNJ aprovou a sucessora, a ENGI-JUD, para 2027 a 2032. O edital cita a 370/2021, então é ela que você estuda aqui.

## Dois comitês
| Comitê | Composição | Faz |
| de Governança de TIC | multidisciplinar, com todas as áreas estratégicas | aprova projetos e planos estratégicos, gere riscos de TIC |
| de Gestão de TIC | da área de TIC, coordenado pelo titular dela | planos táticos e operacionais, contratações, carteira de projetos |

Os arts. 39 e 40, sobre política e comitê de segurança, foram **revogados** pela Resolução 396/2021.

## PDTI do TJPB
- É o plano **tático** de TI do tribunal, alinhado à ENTIC-JUD. O Comitê Gestor de TI (CGTI) conduz, coordena e revisa. O Comitê de Governança de TI (CGovTI) homologa.
- Foi feito para 2024 e 2025. Em **02/03/2026**, o CGovTI aprovou a extensão até o fim de **2026**.
- O último módulo desta trilha detalha o plano: gestão, indicadores, metas e equipe.

> Pegadinha FGV: os 75% da ENTIC são de órgãos com maturidade satisfatória, não a nota de cada tribunal.
`,
        fonte: { nome: 'Resolução CNJ nº 370/2021', url: 'https://atos.cnj.jus.br/atos/detalhar/3706' },
        literais: [
          ['370', 'Resolução CNJ nº 370/2021, art. 2º, II', 'II – Meta: Atingir no mínimo [[75%]] dos órgãos do Poder Judiciário com nível de maturidade [[satisfatório]] no índice de Governança de Tecnologia da Informação e Comunicação (iGovTIC-JUD) até dezembro de 2026.', ['60%', '90%', 'inicial', 'básico']],
          ['370', 'Resolução CNJ nº 370/2021, art. 6º', 'Art. 6o Cada órgão deverá elaborar e manter o [[Plano Diretor]] de Tecnologia da Informação e Comunicação (PDTIC), o qual deverá elencar as ações que estarão alinhadas ao Planejamento Estratégico Institucional, ao Planejamento Estratégico Nacional do Poder Judiciário e à Estratégia Nacional de Tecnologia da Informação e Comunicação do Poder Judiciário.', ['Plano de Contratações', 'Plano de Continuidade', 'Portfólio de Serviços', 'Catálogo Anual']],
          ['370', 'Resolução CNJ nº 370/2021, art. 46, parágrafo único', 'Parágrafo único. O índice de Governança de Tecnologia da Informação e Comunicação (iGovTIC-JUD) será o mecanismo de acompanhamento da Estratégia Nacional de Tecnologia da Informação e Comunicação do Poder Judiciário (ENTIC-JUD) com periodicidade de avaliação [[anual]].', ['mensal', 'semestral', 'bienal', 'trienal']],
          ['370', 'Resolução CNJ nº 370/2021, art. 50', 'Art. 50. A revisão da Estratégia Nacional de Tecnologia da Informação e Comunicação do Poder Judiciário (ENTIC-JUD) será realizada a cada [[biênio]] ou quando se fizer necessário.', ['semestre', 'exercício', 'triênio', 'quinquênio']],
        ],
        lacunas: [
          ['Aprovar projetos e planos estratégicos cabe ao Comitê de [[Governança]] de TIC. Definir a carteira de projetos cabe ao Comitê de [[Gestão]] de TIC.', ['Auditoria', 'Crise', 'Memória'], { titulo: 'Comitês da Resolução 370/2021' }],
          ['No TJPB, o PDTI é elaborado e revisado pelo [[Comitê Gestor de TI]] e homologado pelo [[Comitê de Governança de TI]].', ['Conselho Nacional de Justiça', 'Tribunal de Contas do Estado', 'Comitê do Proname'], { titulo: 'Plano do tribunal' }],
          ['O PDTI do TJPB, feito para 2024 e 2025, teve a vigência estendida até o fim de [[2026]].', ['2027', '2028', '2029', '2030'], { titulo: 'Vigência do plano' }],
        ],
      }),
      licao({
        titulo: 'ENSEC-PJ: segurança cibernética', rotulo: 'Resolução 396/2021', incidencia: 'alta', edital: ['FT34'],
        dicas: ['Veja se o órgão do enunciado é nacional ou de cada tribunal.', 'A norma quer a segurança perto do comando do órgão.'],
        resumo: `
A **Resolução CNJ 396/2021** instituiu a **ENSEC-PJ**. Vale para todos os órgãos do Judiciário, **exceto o STF**. Foi alterada pela **Resolução 706, de 16/11/2026**.

## Objetivos e ações
- **Objetivos**: Judiciário mais seguro e inclusivo no ambiente digital; mais resiliência; governança e gestão integrada; continuidade ou retorno rápido dos serviços.
- **Ações**: fortalecer a governança cibernética; elevar a segurança das infraestruturas críticas; criar rede de cooperação; ter modelo centralizado de governança nacional.

Quem coordena a governança nacional é o **CNJ**.

## Quem é quem
| Sigla | Onde | Papel |
| CGSI-PJ | nacional | comitê que assessora o CNJ; reúne-se a cada semestre |
| CPTRIC-PJ | nacional | centro que recebe os relatos de incidentes |
| CGSI | cada órgão | comitê que assessora a alta administração |
| ETIR | cada órgão | equipe que trata e responde a incidentes |

## CGSI-PJ depois da Resolução 706/2026
Continuam 2 representantes do CNJ, 2 do STF, 1 de cada (STJ, TSE, TST, CSJT, CJF e STM) e 2 dos Tribunais de Justiça. Entraram **2 dos TRFs** e **1 dos TRTs**. Todas as indicações são da **Presidência do CNJ**. A coordenação é de um representante do CNJ.

## Deveres de cada órgão
- Estrutura de segurança **ligada à alta administração** e **fora da área de TIC**. O titular dela é o **gestor de segurança da informação**.
- Avaliação e testes de conformidade ao menos **semestrais**.
- Cópias de segurança atualizadas, segregadas, automáticas e em local protegido.
- Recursos orçamentários em **rubrica específica**.
- Gestão de usuários: identidades, acessos e privilégios.
- Relatar ao CPTRIC-PJ **todo** incidente detectado.

## Protocolos da política (PSEC-PJ)
- **PPINC-PJ**: prevenção de incidentes.
- **PGCC-PJ**: gerenciamento de crises, quando o incidente é grave ou não se resolve rápido. Aciona o Comitê de Crise.
- **PIILC-PJ**: investigação de ilícitos, com coleta e preservação de evidências.

> Pegadinha FGV: o STF não é obrigado pela ENSEC-PJ, mas tem dois representantes no CGSI-PJ.
`,
        fonte: { nome: 'Resolução CNJ nº 396/2021', url: 'https://atos.cnj.jus.br/atos/detalhar/3975' },
        literais: [
          ['396', 'Resolução CNJ nº 396/2021, art. 21', 'Art. 21. Cada órgão do Poder Judiciário, com exceção do STF, deverá constituir estrutura de segurança da informação, subordinada diretamente à [[alta administração]] do órgão e [[desvinculada]] da área de TIC.', ['auditoria interna', 'integrante', 'dependente', 'comissão de licitação']],
          ['396', 'Resolução CNJ nº 396/2021, art. 11, X', 'X – realizar, ao menos [[semestralmente]], avaliação e testes de conformidade em segurança cibernética de forma a aferir a eficácia dos controles estabelecidos;', ['diariamente', 'mensalmente', 'anualmente', 'bienalmente']],
          ['396', 'Resolução CNJ nº 396/2021, art. 15, X e XI', 'X – dois especialistas representantes dos Tribunais Regionais [[Federais]]; e\nXI – um especialista representante dos Tribunais Regionais [[do Trabalho]].', ['Eleitorais', 'de Contas', 'Militares']],
          ['396', 'Resolução CNJ nº 396/2021, art. 18, parágrafo único', 'Parágrafo único. Para fins de cumprimento dos objetivos estabelecidos, todos os órgãos do Judiciário que detectarem incidentes de segurança cibernética deverão reportá-los ao [[CPTRIC-PJ]].', ['CGSI-PJ', 'STF', 'Proname', 'iGovTIC-JUD']],
        ],
        lacunas: [
          ['O protocolo voltado à prevenção é o [[PPINC-PJ]]. O protocolo usado quando o incidente vira crise é o [[PGCC-PJ]].', ['PIILC-PJ', 'PSEC-PJ', 'CGSI-PJ']],
          ['A ENSEC-PJ alcança os órgãos do Judiciário, com exceção do [[STF]].', ['STJ', 'TST', 'STM', 'TSE']],
          ['Em cada tribunal, a equipe que trata e responde a incidentes é a [[ETIR]].', ['CSCPJ', 'CPAD', 'DITEC', 'ENFAM']],
        ],
      }),
      licao({
        titulo: 'Contratações de TIC no Judiciário', rotulo: 'Resolução 468/2022', incidencia: 'média', edital: ['FT22', 'FT35'],
        dicas: ['Nem a contratação direta escapa da primeira fase.', 'Repare em quem não pode ser servidor da área de TIC.'],
        resumo: `
A **Resolução CNJ 468/2022** trata das contratações de **Solução de Tecnologia da Informação e Comunicação (STIC)**. Foi alterada pelas Resoluções **480/2022** e **616/2025**.

## Base legal
Lei 14.133/2021 (licitações) ou **Lei Complementar 182/2021** (marco das startups). Desde 2025, os órgãos podem fazer a **Contratação de Soluções Inovadoras (CPSI)**, com uso subsidiário da Lei 14.133. A Resolução 616/2025 também **revogou** o caput do art. 30, que previa o Regime de Tramitação Simplificada.

## Planejamento anual
O **Plano de Contratações de STIC** é feito pela área de TIC no **ano anterior** ao da execução e se alinha ao PDTIC. O Comitê de Gestão ou o Comitê de Governança de TIC o aprova.

## Três fases
1. **Planejamento da contratação**: obrigatório sempre, inclusive em dispensa, inexigibilidade e adesão a ata.
2. **Seleção do fornecedor**: pregão é obrigatório para bem ou serviço comum.
3. **Gestão do contrato**.

Artefatos do planejamento: Documento de Oficialização da Demanda (**DOD**), Estudo Técnico Preliminar (**ETP**), Termo de Referência (**TR**) e **Mapa de Gerenciamento de Riscos**. O mapa é atualizado nas três fases.

## Equipes
- **Planejamento**: demandante, integrante técnico e integrante administrativo.
- **Gestão**: gestor do contrato e fiscais demandante, técnico e administrativo.
- O integrante administrativo e o fiscal administrativo **não podem ser da área de TIC**, salvo exceção justificada.
- O gestor do contrato **não acumula** outro papel da equipe de gestão.
- Um fiscal pode acumular só os papéis demandante e técnico, em caso excepcional e justificado.

## Vedações
- Contratar a **gestão** dos processos de TIC. Assessoria técnica pode, sob supervisão do órgão.
- Deixar que a empresa que fornece também fiscalize ou meça o objeto.
- Subordinar ou indicar empregados da contratada.
- Usar **homem-hora**, salvo com justificativa e vínculo a produtos com prazo e qualidade definidos.
- Contratar por **posto de trabalho**, salvo caso justificado, com resultados comprovados.
- Exigir equipe certificada **antes** da contratação.

## Prorrogação
Em serviço contínuo, dispensa novo ETP e novo TR. O gestor envia a documentação com pelo menos **120 dias** de antecedência.

> Pegadinha FGV: homem-hora não é proibido de forma absoluta; é exceção justificada e ligada a entregas.
`,
        fonte: { nome: 'Resolução CNJ nº 468/2022', url: 'https://atos.cnj.jus.br/atos/detalhar/4663' },
        literais: [
          ['468', 'Resolução CNJ nº 468/2022, art. 6º, I a III', 'I – planejamento da contratação;\nII – [[seleção do fornecedor]]; e\nIII – gestão do contrato.', ['prova de conceito', 'pesquisa de preços', 'homologação do edital', 'parecer da auditoria']],
          ['468', 'Resolução CNJ nº 468/2022, art. 7º, parágrafo único', 'Parágrafo único. O integrante [[administrativo]] designado pela autoridade competente não poderá ser servidor da área de TIC, salvo em situações excepcionais, por decisão devidamente fundamentada.', ['técnico', 'demandante', 'jurídico', 'auxiliar']],
          ['468', 'Resolução CNJ nº 468/2022, art. 8º, § 2º', '§ 2o A empresa contratada que provê a STIC não será a mesma que avalia, mensura e/ou [[fiscaliza]] o objeto da contratação.', ['entrega', 'documenta', 'instala', 'atualiza']],
          ['468', 'Resolução CNJ nº 468/2022, art. 22, § 2º', '§ 2o O papel de [[gestor do contrato]] não pode ser acumulado com nenhum outro papel da equipe de gestão da contratação.', ['fiscal técnico', 'fiscal demandante', 'integrante técnico', 'integrante demandante']],
          ['468', 'Resolução CNJ nº 468/2022, art. 9º, VIII', 'VIII – adotar a métrica [[homem-hora]] ou equivalente para aferição de esforço, salvo mediante justificativa e sempre vinculada à [[entrega de produtos]] de acordo com prazos e qualidade previamente definidos;', ['ponto de função', 'presença da equipe', 'linha de código', 'renovação do contrato']],
        ],
        lacunas: [
          ['O Plano de Contratações de STIC é elaborado no exercício [[anterior]] ao da sua execução.', ['seguinte', 'posterior', 'mesmo'], { titulo: 'Plano anual' }],
          ['Para prorrogar o contrato, o gestor envia a documentação com pelo menos [[120 dias]] de antecedência.', ['30 dias', '45 dias', '60 dias', '90 dias'], { titulo: 'Prorrogação' }],
          ['O documento que registra ameaças ao contrato e é atualizado nas três fases é o Mapa de [[Gerenciamento de Riscos]].', ['Contratações Anuais', 'Estudos Preliminares', 'Processos de Trabalho', 'Ativos de Rede']],
        ],
      }),
      missao({
        titulo: 'ENTIC-JUD, ENSEC-PJ e contratações', rotulo: 'Resoluções 370, 396 e 468', nivel: 'Médio',
        dicas: ['Separe o que é do CNJ do que é de cada tribunal.', 'Palavras como “sempre” e “só” pedem conferência com o texto da norma.'],
        questoes: [
          {
            licoes: [14],
            enunciado: 'Em um tribunal de justiça, um colegiado multidisciplinar, com representantes de todas as áreas estratégicas e o titular da área de tecnologia, reuniu-se para aprovar projetos e planos estratégicos e tratar dos riscos da área de TIC.',
            comando: 'Segundo a Resolução CNJ nº 370/2021, trata-se do',
            alternativas: [
              'Comitê de Gestão de Tecnologia da Informação e Comunicação.',
              'Comitê Nacional de Gestão de Tecnologia da Informação e Comunicação.',
              'Comitê de Governança de Tecnologia da Informação e Comunicação.',
              'Comitê Gestor de Segurança da Informação do Poder Judiciário.',
              'Comitê do Programa Nacional de Gestão Documental e Memória.',
            ],
            certa: 'C',
            porque: 'O art. 7º descreve o Comitê de Governança de TIC como multidisciplinar e lhe atribui aprovar projetos e planos estratégicos e gerir os riscos de TIC. O Comitê de Gestão, do art. 8º, é da área de TIC, coordenado pelo titular dela, e cuida de planos táticos e operacionais. Os demais são comitês nacionais.',
          },
          {
            licoes: [14],
            enunciado: 'A Resolução CNJ nº 370/2021 prevê que cada órgão elabore um Plano de Transformação Digital com conteúdo mínimo. As opções a seguir apresentam ações desse conteúdo mínimo,',
            comando: 'à exceção de uma. Assinale-a.',
            alternativas: [
              'Análise de rotatividade dos servidores de TIC.',
              'Integração de canais digitais.',
              'Interoperabilidade de sistemas.',
              'Estratégia de monitoramento.',
              'Transformação digital de serviços.',
            ],
            certa: 'A',
            porque: 'O art. 15, § 1º, lista quatro ações: transformação digital de serviços, integração de canais digitais, interoperabilidade de sistemas e estratégia de monitoramento. A análise de rotatividade existe na resolução, mas é uma recomendação sobre pessoal, a cada dois anos (art. 26).',
          },
          {
            licoes: [14],
            enunciado: ['Sobre o Plano Diretor de Tecnologia da Informação (PDTI) do TJPB, avalie as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.', '( ) O plano é homologado pelo Comitê de Governança de TI.', '( ) Previsto de início para 2024 e 2025, teve a vigência estendida até o fim de 2026.', '( ) O plano substitui a ENTIC-JUD no âmbito do tribunal e dispensa o alinhamento a ela.'],
            comando: 'A sequência correta é',
            alternativas: ['V – F – V.', 'F – V – V.', 'F – V – F.', 'V – V – F.', 'V – F – F.'],
            certa: 'D',
            porque: 'O Comitê Gestor de TI elabora e revisa, e o Comitê de Governança de TI homologa. A extensão até o fim de 2026 foi aprovada em 02/03/2026. A última é falsa: a Resolução CNJ 370/2021 exige que o plano diretor de cada órgão se alinhe à ENTIC-JUD.',
          },
          {
            licoes: [15],
            enunciado: 'Ao reorganizar o tribunal, a consultora Marluce propôs que a unidade de segurança da informação fosse uma seção da Diretoria de Tecnologia, chefiada pelo diretor da área.',
            comando: 'À luz da Resolução CNJ nº 396/2021, a proposta é',
            alternativas: [
              'adequada, pois o titular da área de TIC é o gestor de segurança da informação.',
              'inadequada, pois a estrutura deve se ligar à alta administração e ficar fora da área de TIC.',
              'adequada, desde que o CGSI-PJ aprove a designação do diretor.',
              'inadequada, pois a segurança da informação dos tribunais é função exclusiva do CNJ.',
              'adequada, pois a norma deixa a cada órgão a escolha da subordinação.',
            ],
            certa: 'B',
            porque: 'O art. 21 exige estrutura subordinada diretamente à alta administração e desvinculada da área de TIC. O titular dela é o gestor de segurança da informação. O CNJ coordena a governança nacional, mas cada órgão mantém a própria estrutura, e a norma não deixa a subordinação em aberto.',
          },
          {
            licoes: [15],
            enunciado: 'A Resolução CNJ nº 706/2026 mudou o art. 15 da Resolução CNJ nº 396/2021, que trata do Comitê Gestor de Segurança da Informação do Poder Judiciário (CGSI-PJ).',
            comando: 'Com a alteração, o CGSI-PJ passou a contar também com',
            alternativas: [
              'um representante da Ordem dos Advogados do Brasil e um do Ministério Público.',
              'dois representantes dos Tribunais Regionais Eleitorais.',
              'um representante de cada Tribunal de Justiça estadual.',
              'dois representantes das Forças Armadas e um do setor privado.',
              'dois representantes dos Tribunais Regionais Federais e um dos Tribunais Regionais do Trabalho.',
            ],
            certa: 'E',
            porque: 'Foram incluídos os incisos X e XI: dois especialistas dos TRFs e um dos TRTs. Os Tribunais de Justiça seguem com dois representantes no conjunto, não um por tribunal. Ministério Público, Forças Armadas e especialistas privados podem ser convidados, mas não integram o comitê.',
          },
          {
            licoes: [15],
            enunciado: 'Um ataque paralisou os sistemas de um tribunal de justiça, e ficou claro que o incidente não seria mitigado rapidamente e poderia durar por tempo indeterminado.',
            comando: 'De acordo com a Resolução CNJ nº 396/2021, as ações responsivas para essa situação estão previstas no',
            alternativas: [
              'Protocolo de Prevenção de Incidentes Cibernéticos (PPINC-PJ).',
              'Protocolo de Investigação para Ilícitos Cibernéticos (PIILC-PJ).',
              'Protocolo de Gerenciamento de Crises Cibernéticas (PGCC-PJ).',
              'Plano Diretor de Tecnologia da Informação e Comunicação (PDTIC).',
              'Mapa de Gerenciamento de Riscos.',
            ],
            certa: 'C',
            porque: 'O art. 26, parágrafo único, diz que o PGCC-PJ complementa o PPINC-PJ e cuida do incidente que não será mitigado rapidamente. O PPINC-PJ trata de prevenção. O PIILC-PJ trata da coleta e preservação de evidências e da comunicação às autoridades de investigação.',
          },
          {
            licoes: [16],
            enunciado: 'O tribunal pretende aderir à ata de registro de preços de outro órgão para comprar licenças de software. O servidor Josué sustenta que, por ser adesão, a fase de planejamento pode ser dispensada.',
            comando: 'Segundo a Resolução CNJ nº 468/2022, o entendimento de Josué está',
            alternativas: [
              'incorreto, pois o planejamento é obrigatório em qualquer tipo de contratação, inclusive na adesão.',
              'correto, pois o órgão gerenciador da ata já fez o planejamento por todos.',
              'incorreto, pois a adesão a atas de outros órgãos é vedada em soluções de TIC.',
              'correto, desde que o Comitê de Governança de TIC autorize a dispensa.',
              'incorreto, pois só a contratação por inexigibilidade dispensa o planejamento.',
            ],
            certa: 'A',
            porque: 'O art. 10 torna obrigatória a fase de planejamento em qualquer contratação e cita a criação ou adesão a ata, a dispensa e a inexigibilidade. A adesão não é vedada: segue o art. 12 e a Lei 14.133/2021. Não há previsão de o comitê dispensar o planejamento.',
          },
          {
            licoes: [16],
            enunciado: 'Um edital de desenvolvimento de sistemas prevê pagamento por homem-hora. A assessoria questionou a métrica com base na Resolução CNJ nº 468/2022.',
            comando: 'É correto afirmar que essa métrica',
            alternativas: [
              'é vedada sem exceções nas contratações de TIC.',
              'é a regra geral para serviços de desenvolvimento.',
              'é livre, desde que a remuneração dos empregados conste do edital.',
              'só é admitida com justificativa e vinculada à entrega de produtos com prazos e qualidade definidos.',
              'só é admitida em contratos por postos de trabalho com subordinação direta ao órgão.',
            ],
            certa: 'D',
            porque: 'O art. 9º, VIII, veda o homem-hora, salvo mediante justificativa e sempre vinculado à entrega de produtos com prazos e qualidade previamente definidos. Portanto, não é proibição absoluta nem regra. A subordinação de empregados da contratada é vedada em qualquer caso.',
          },
        ],
      }),
      licao({
        titulo: 'MoReq-Jus', rotulo: 'Resolução 522/2023', incidencia: 'alta', edital: ['FT31', 'FT37', 'FT39'],
        dicas: ['Três prazos, três assuntos: coloque-os em ordem crescente.', 'Pergunte quando o relógio começa a contar.'],
        resumo: `
O **MoReq-Jus** é o Modelo de Requisitos para Sistemas Informatizados de Gestão de Processos e Documentos do Judiciário. Nasceu com a Resolução 91/2009, que foi **revogada**. Hoje vale a **Resolução CNJ 522/2023**.

## Alcance
Vale para sistemas de atividades **judiciais e administrativas**, mesmo quando divididos em aplicações, módulos e microsserviços. Quem entra na PDPJ-Br também precisa atender aos requisitos ligados a ele.

O modelo quer garantir confidencialidade, integridade, disponibilidade, autenticidade, não repúdio, conformidade e preservação.

## Tipos de requisito
- **Funcionais**: captura, classificação, tramitação, avaliação, destinação, pesquisa.
- **Não funcionais**: segurança, desempenho, usabilidade, interoperabilidade, disponibilidade.

Se houver conflito entre requisitos, prevalecem os **não funcionais de segurança**.

## Prazos de adequação
| Assunto | Prazo |
| 100% dos metadados (receber, armazenar e enviar) | até 1 ano |
| Requisitos funcionais | até 2 anos |
| Requisitos não funcionais | até 3 anos |

O CNJ teve até 12 meses para definir os **instrumentos de avaliação**. Os prazos só começam com a **publicação desses instrumentos**, e não com a da resolução.

## MoReq-Aval
É o programa que avalia a aderência e mantém o modelo atualizado.
- **Coordena e acompanha**: Comissão Permanente de Gestão Documental e de Memória, com apoio da Comissão de Tecnologia da Informação e Inovação.
- **Executa**: Departamento de Tecnologia da Informação (DTI) do CNJ, com apoio do Comitê do Proname.

## Deveres dos tribunais
- Informar os requisitos atendidos ou não, obrigatórios e desejáveis. A primeira informação sai em **1 ano**.
- Isso vale também para quem **usa sistema de outro** órgão: faz avaliação própria ou se apoia na declaração do fornecedor.
- Não trocar de sistema por outro **menos aderente**. A decisão exige estudo assinado pelas áreas de gestão documental e de TI.
- Em sistema desativado, preservar dados e metadados e garantir certidões e acesso.
- Guardar processos de guarda **longa ou permanente** em RDC-Arq.
- Incluir o MoReq-Jus em concursos das áreas de TI e gestão documental.

> Pegadinha FGV: citar regra da Resolução 91/2009 como se valesse, por exemplo a menção ao grau de adesão no documento de visão.
`,
        fonte: { nome: 'Resolução CNJ nº 522/2023', url: 'https://atos.cnj.jus.br/atos/detalhar/5266' },
        literais: [
          ['522', 'Resolução CNJ nº 522/2023, art. 3º, § 1º', '§ 1° Na especificação e no desenvolvimento de funcionalidade em que se constate conflito entre requisitos, deverão ser aplicados os requisitos [[não funcionais]] relacionados à [[segurança]] em detrimento de outros.', ['funcionais', 'desejáveis', 'usabilidade', 'tramitação']],
          ['522', 'Resolução CNJ nº 522/2023, art. 6º, I a III', 'I – até [[1 (um) ano]], quanto ao recebimento, armazenamento e envio de 100% (cem por cento) dos metadados;\nII – em até [[2 (dois) anos]], quanto aos requisitos funcionais; e\nIII – em até [[3 (três) anos]], quanto aos requisitos não funcionais.', ['6 (seis) meses', '4 (quatro) anos', '5 (cinco) anos']],
          ['522', 'Resolução CNJ nº 522/2023, art. 7º, § 1º', '§ 1º É vedada a substituição de sistema por outro [[menos aderente]] ao MoReq-Jus, devendo o processo decisório ser precedido de estudo pormenorizado subscrito pelos responsáveis pela unidade de gestão documental e de tecnologia da informação do órgão.', ['mais aderente', 'igualmente aderente', 'já adaptado', 'totalmente aderente']],
          ['522', 'Resolução CNJ nº 522/2023, art. 8º, parágrafo único', 'Parágrafo único. A partir da [[publicação]] dos instrumentos referidos no caput, terão início os prazos previstos nos arts. 5º, § 2º, e 6º.', ['revogação', 'consulta pública', 'compra', 'auditoria']],
        ],
        lacunas: [
          ['O Programa MoReq-Aval é executado pelo [[Departamento de Tecnologia da Informação]] do CNJ, com apoio do Comitê do Proname.', ['Departamento de Pesquisas Judiciárias', 'Plenário', 'Comitê Gestor de Segurança', 'Centro de Resposta a Incidentes'], { titulo: 'Programa de avaliação' }],
          ['A Resolução CNJ [[522/2023]] está em vigor e revogou a Resolução CNJ [[91/2009]].', ['335/2020', '396/2021', '185/2013'], { titulo: 'Modelo de requisitos' }],
        ],
      }),
      licao({
        titulo: 'Gestão documental e preservação digital', rotulo: 'Ciclo de vida, OAIS e RDC-Arq', incidencia: 'média', edital: ['FT38', 'FT39'],
        dicas: ['O documento ainda tramita, espera destino ou já é memória?', 'No repositório, siga o pacote: entra, fica e sai.'],
        resumo: `
## Ciclo das três idades
| Fase | Situação | Saída |
| Corrente | em tramitação ou consulta frequente | transferência |
| Intermediária | uso raro, aguarda destinação | eliminação ou recolhimento |
| Permanente | valor histórico, probatório ou informativo | nenhuma: guarda definitiva |

**Transferência** leva da fase corrente à intermediária. **Recolhimento** leva à permanente. O **valor primário** serve ao órgão e às partes. O **valor secundário** serve à sociedade e justifica a guarda permanente.

O **plano de classificação** organiza por assunto e função. A **tabela de temporalidade** define prazos e destinação.

## Proname (Resolução CNJ 324/2020)
Programa Nacional de Gestão Documental e Memória do Judiciário.
- Cada tribunal tem **Comissão Permanente de Avaliação Documental (CPAD)**.
- Eliminar exige edital, com prazo de **45 dias** para pedidos das partes.
- É **vedado** eliminar documento de guarda permanente, mesmo **depois de digitalizado**.

## Metadados
São dados que descrevem outros dados. Podem ser **descritivos** (autor, assunto), **estruturais** (relação entre as partes) e **administrativos** (formato, direitos, histórico). Sem eles, não se prova a autenticidade.

## SIGAD e e-ARQ Brasil
O **e-ARQ Brasil**, do Conarq, é o modelo de requisitos para o **SIGAD**, sistema de gestão arquivística. A versão 2 é de 2022. Requisitos: obrigatórios, altamente desejáveis e facultativos. O **GED** digitaliza, indexa e distribui, mas nem sempre adota o ciclo de vida nem a relação entre documentos.

## Preservação
**OAIS** (ISO 14721) é o modelo de referência para arquivos de longo prazo:
- **SIP**: pacote de submissão, enviado pelo produtor.
- **AIP**: pacote de arquivamento, guardado com metadados de preservação.
- **DIP**: pacote de disseminação, entregue ao consumidor.

Funções: admissão, armazenamento, gestão de dados, administração, planejamento da preservação e acesso.

O **RDC-Arq** é o repositório que mantém documentos autênticos, íntegros e acessíveis por muito tempo. As diretrizes do Conarq estão na versão 2 (Resolução 51/2023). A **ISO 16363** traz critérios de auditoria.

**Migração** converte formatos. **Emulação** recria o ambiente antigo. A **cadeia de custódia** deve ser ininterrupta.

> Pegadinha FGV: backup recupera dados após falha; preservação mantém o documento autêntico e legível por décadas.
`,
        fonte: { nome: 'Resolução CNJ nº 324/2020 (Proname)', url: 'https://atos.cnj.jus.br/atos/detalhar/3376' },
        literais: [
          ['522', 'Resolução CNJ nº 522/2023, art. 7º, § 2º', '§ 2º Os processos, dossiês e documentos de guarda [[longa ou permanente]] deverão ser armazenados em [[Repositório Arquivístico Digital Confiável]] (RDC-Arq).', ['corrente', 'provisória', 'mídia removível', 'sistema de correio eletrônico']],
          ['522', 'Resolução CNJ nº 522/2023, art. 7º, I', 'I – submetidos a classificação, avaliação e, cumprida a [[temporalidade]], destinação para [[eliminação]] ou guarda permanente, na forma do regramento do Proname; ou', ['digitalização', 'publicação', 'auditoria', 'criptografia']],
          ['522', 'Resolução CNJ nº 522/2023, art. 7º, caput', 'Art. 7º Os sistemas atualmente em desuso e aqueles que vierem a ser descontinuados deverão [[preservar]] os dados e metadados, garantir o direito de [[certidão]] e de acesso à informação para fins legais e ter seus processos, dossiês e documentos:', ['eliminar', 'cifrar', 'propriedade', 'exclusividade']],
        ],
        lacunas: [
          ['No OAIS, o produtor envia um [[SIP]], o repositório guarda um [[AIP]] e o consumidor recebe um [[DIP]].', ['PDF', 'ZIP', 'GED'], { titulo: 'Pacotes de informação' }],
          ['Levar o documento da fase corrente à intermediária é [[transferência]]. Levá-lo ao arquivo permanente é [[recolhimento]].', ['eliminação', 'emulação', 'migração'], { titulo: 'Movimentos do arquivo' }],
          ['Interesse para a sociedade, por razão histórica ou informativa, é valor [[secundário]]. Interesse jurídico, administrativo ou financeiro imediato é valor [[primário]].', ['residual', 'contábil', 'agregado'], { titulo: 'Valor dos documentos' }],
        ],
      }),
      licao({
        titulo: 'Processo eletrônico, PDPJ-Br e IA no Judiciário', rotulo: 'PJe, PDPJ-Br e Resolução 615', incidencia: 'média', edital: ['FT30', 'FT31', 'FT36', 'FT26'],
        dicas: ['Em IA, procure quem revisa e quem responde pela decisão.', 'Sigilo muda o que se pode enviar a uma ferramenta externa.'],
        resumo: `
Visão geral. A trilha de governança e regulação do Judiciário aprofunda PDPJ-Br e IA.

## Processo eletrônico
A **Lei 11.419/2006** permite atos processuais em meio eletrônico.
- A assinatura eletrônica pode ser **digital**, com certificado de autoridade credenciada, ou por **cadastro** do usuário no Judiciário.
- A petição enviada até as **24 horas do último dia** do prazo é tempestiva.
- Se o sistema do Judiciário ficar indisponível por motivo técnico, o prazo passa ao **primeiro dia útil seguinte à solução** do problema.
- Documentos eletrônicos com origem e signatário garantidos são considerados **originais**.

O **PJe** é o sistema do CNJ, instituído pela **Resolução CNJ 185/2013** e desenvolvido com os tribunais.

## PDPJ-Br (Resolução CNJ 335/2020)
Plataforma que integra os sistemas processuais do país. O PJe continua como sistema **prioritário** do CNJ.
- Repositório (**marketplace**) de soluções para todos os tribunais.
- Desenvolvimento **comunitário**, microsserviços, nuvem, interoperabilidade e autenticação uniformizada.
- **Proibida** a contratação de sistema privado novo que crie dependência do fornecedor e impeça o compartilhamento gratuito na plataforma.

## IA: síntese da Resolução CNJ 615/2025
Revogou a Resolução 332/2020. Foi alterada pela Resolução 674/2026, na composição do comitê nacional.

| Risco | Tratamento | Exemplo |
| Excessivo | **vedado** | prever crime por traços de personalidade |
| Alto | avaliação de impacto algorítmico e auditoria | valorar provas |
| Baixo | monitoramento e revisão periódica | transcrever áudio, resumir documentos |

- **Supervisão humana** e possibilidade de revisão são obrigatórias.
- **Sinapses**: plataforma em que os modelos são cadastrados. Baixo risco: antes da produção. Alto risco: antes do início do desenvolvimento.
- **IA generativa** é auxiliar. O magistrado responde integralmente pela decisão.
- Se a IA ajudar a redigir o ato, citar isso na decisão é **opcional**, mas o **registro automático** no sistema interno é devido.
- Ferramenta privada ou externa não pode processar dado **sigiloso**, salvo se anonimizado na origem ou com mecanismos que garantam a proteção efetiva.
- Evento adverso é informado ao comitê nacional em até **72 horas**.

> Pegadinha FGV: a norma não proíbe IA generativa no gabinete. Ela proíbe a decisão autônoma da máquina.
`,
        fonte: { nome: 'Resolução CNJ nº 615/2025', url: 'https://atos.cnj.jus.br/atos/detalhar/6001' },
        literais: [
          ['335', 'Resolução CNJ nº 335/2020, art. 3º', 'Art. 3º A PDPJ-Br funcionará como modelo de [[convergência]], será provida por um repositório ([[marketplace]]) de soluções que estará disponível para uso por todos os sistemas de processo judicial eletrônico do Poder Judiciário nacional.', ['concorrência', 'exclusividade', 'data warehouse', 'firewall']],
          ['615', 'Resolução CNJ nº 615/2025, art. 4º, III', 'III – [[Sinapses]]: solução computacional destinada a armazenar, testar, treinar, distribuir e auditar modelos de inteligência artificial, disponível na Plataforma Digital do Poder Judiciário (PDPJ-Br);', ['DataJud', 'Connect-Jus', 'iGovTIC-JUD', 'Proname']],
          ['615', 'Resolução CNJ nº 615/2025, art. 42, § 2º', '§ 2º A comunicação dos eventos adversos deverá ser realizada no prazo de até [[72 (setenta e duas) horas]] após a sua identificação, contendo descrição do incidente, suas causas e as medidas adotadas para correção.', ['24 (vinte e quatro) horas', '48 (quarenta e oito) horas', '5 (cinco) dias', '30 (trinta) dias']],
        ],
        lacunas: [
          ['Pela Lei 11.419/2006, a petição eletrônica é tempestiva se enviada até as [[24 horas]] do último dia do prazo.', ['18 horas', '19 horas', '20 horas', '12 horas'], { titulo: 'Prazo no processo eletrônico' }],
          ['Na PDPJ-Br, o PJe segue como sistema [[prioritário]] do CNJ, e as soluções nascem de desenvolvimento [[comunitário]].', ['provisório', 'proibido', 'terceirizado', 'sigiloso'], { titulo: 'Plataforma digital' }],
          ['Pela Resolução 615/2025, solução de [[alto]] risco exige avaliação de impacto algorítmico. Solução de risco [[excessivo]] é vedada.', ['baixo', 'nenhum', 'médio'], { titulo: 'Classificação de riscos da IA' }],
        ],
      }),
      missao({
        titulo: 'Documentos, processos e IA', rotulo: 'MoReq-Jus, RDC-Arq, PJe e IA', nivel: 'Difícil',
        dicas: ['Ache a data ou o fato que dispara o prazo.', 'Digitalizar, eliminar e preservar são decisões diferentes.'],
        questoes: [
          {
            licoes: [17],
            enunciado: 'A analista Dalva prepara o cronograma de adequação dos sistemas do tribunal ao MoReq-Jus, nos termos da Resolução CNJ nº 522/2023.',
            comando: 'Sobre os prazos do art. 6º, é correto afirmar que',
            alternativas: [
              'correm da publicação da resolução e são iguais para todos os tipos de requisito.',
              'correm da publicação dos instrumentos de avaliação e são de até 1, 2 e 3 anos para metadados, requisitos funcionais e não funcionais.',
              'correm da publicação da resolução e são de até 3, 2 e 1 anos para metadados, requisitos funcionais e não funcionais.',
              'correm da publicação dos instrumentos de avaliação e são de até 1, 2 e 3 anos para requisitos não funcionais, funcionais e metadados.',
              'correm da homologação de cada sistema pelo CNJ e são prorrogáveis por ato do tribunal.',
            ],
            certa: 'B',
            porque: 'O art. 8º, parágrafo único, faz os prazos começarem na publicação dos instrumentos de avaliação. O art. 6º dá até 1 ano para 100% dos metadados, 2 anos para os requisitos funcionais e 3 anos para os não funcionais. Inverter a ordem dos assuntos ou contar da resolução são os erros plantados nas demais.',
          },
          {
            licoes: [17, 18],
            enunciado: 'Um tribunal quer trocar o sistema administrativo atual por outro, mais barato, que atende a menos requisitos do MoReq-Jus. O diretor de TI assinou sozinho o estudo que apoia a troca.',
            comando: 'Segundo a Resolução CNJ nº 522/2023, a substituição é',
            alternativas: [
              'permitida, pois o MoReq-Jus só alcança sistemas de processo judicial.',
              'permitida, desde que os dados antigos sejam eliminados após a migração.',
              'vedada, mas apenas porque faltou a assinatura do presidente do tribunal.',
              'permitida, se o novo sistema cumprir os requisitos não funcionais de desempenho.',
              'vedada, pois não se pode trocar um sistema por outro menos aderente ao modelo.',
            ],
            certa: 'E',
            porque: 'O art. 7º, § 1º, veda a troca por sistema menos aderente e ainda exige estudo assinado pelos responsáveis de gestão documental e de TI. O modelo vale também para sistemas administrativos (art. 2º). O sistema desativado deve preservar dados e metadados, e não eliminá-los.',
          },
          {
            licoes: [17],
            enunciado: ['Um tribunal usa um sistema processual desenvolvido por outro tribunal. Com base na Resolução CNJ nº 522/2023, analise as afirmativas a seguir.', 'I. O tribunal usuário também deve informar os requisitos do MoReq-Jus atendidos ou não.', 'II. Essa informação pode se apoiar em declaração do fornecedor do sistema.', 'III. As modificações feitas pelo próprio usuário ficam fora da informação, por não integrarem o sistema original.'],
            comando: 'Está correto o que se afirma em',
            alternativas: ['I e II, apenas.', 'I, apenas.', 'II, apenas.', 'I e III, apenas.', 'I, II e III.'],
            certa: 'A',
            porque: 'O art. 5º, § 1º, estende o dever a quem usa sistema de outro tribunal, com avaliação própria ou declaração do fornecedor. O mesmo parágrafo inclui as modificações promovidas pelo usuário, o que torna a III falsa.',
          },
          {
            licoes: [18],
            enunciado: 'Um tribunal digitalizou com alta qualidade um conjunto de processos físicos classificados como de guarda permanente. Para liberar espaço, o setor propôs eliminar os originais em papel.',
            comando: 'De acordo com a Resolução CNJ nº 324/2020, a proposta',
            alternativas: [
              'pode ser aceita, se a digitalização usar certificado ICP-Brasil.',
              'pode ser aceita, após edital com prazo de 45 dias para as partes.',
              'deve ser recusada, pois é vedado eliminar documentos de guarda permanente, mesmo digitalizados.',
              'deve ser recusada, pois a resolução proíbe a digitalização de processos findos.',
              'pode ser aceita, se a CPAD do tribunal reconhecer o valor primário dos autos.',
            ],
            certa: 'C',
            porque: 'O art. 29, parágrafo único, veda a eliminação de documentos de guarda permanente mesmo após digitalização, microfilmagem ou outra reprodução. O edital com 45 dias serve para documentos que podem ser eliminados. A digitalização é permitida, mas não autoriza descartar esses originais.',
          },
          {
            licoes: [18],
            enunciado: ['No modelo de referência OAIS (ISO 14721), relacione os pacotes de informação às situações.', '1. SIP', '2. AIP', '3. DIP', '( ) A pesquisadora Celina recebe a cópia de um processo histórico que pediu ao repositório.', '( ) O sistema processual envia os autos e seus metadados ao repositório.', '( ) O repositório mantém os autos com metadados de preservação por prazo longo.'],
            comando: 'A relação correta, na ordem apresentada, é',
            alternativas: ['1 – 2 – 3.', '3 – 2 – 1.', '2 – 1 – 3.', '3 – 1 – 2.', '1 – 3 – 2.'],
            certa: 'D',
            porque: 'O que o consumidor recebe é o pacote de disseminação (DIP). O que o produtor envia é o pacote de submissão (SIP). O que o repositório guarda, com metadados de preservação, é o pacote de arquivamento (AIP). A ordem natural é SIP, AIP e DIP, mas o caso começa pela saída.',
          },
          {
            licoes: [18],
            enunciado: 'Um processo administrativo encerrado há anos quase não é mais consultado pela unidade que o produziu. Ele aguarda o fim do prazo de guarda para que se decida entre eliminação e guarda permanente.',
            comando: 'No ciclo de vida dos documentos, esse processo está na fase',
            alternativas: ['corrente.', 'intermediária.', 'permanente.', 'de recolhimento.', 'de captura.'],
            certa: 'B',
            porque: 'Documento de uso raro que espera a destinação está na fase intermediária. Na corrente, ele ainda tramita ou é muito consultado. Na permanente, a guarda definitiva já foi decidida. Recolhimento é a passagem para o arquivo permanente, não uma fase, e captura é o registro do documento no sistema.',
          },
          {
            licoes: [19],
            enunciado: 'O prazo de uma petição terminava na terça-feira. O sistema do tribunal ficou fora do ar por motivo técnico das 14h de terça até as 10h de quarta-feira. Quarta e quinta-feira eram dias úteis. O advogado enviou a petição na quinta-feira, às 20h.',
            comando: 'Considerando apenas a Lei nº 11.419/2006, a petição é',
            alternativas: [
              'intempestiva, pois o prazo terminou às 24 horas de terça-feira.',
              'intempestiva, pois deveria ter sido enviada na quarta-feira, logo após as 10h.',
              'intempestiva, pois o prazo prorrogado termina com o expediente forense.',
              'tempestiva, desde que os originais em papel sejam entregues em cinco dias.',
              'tempestiva, pois o prazo passou para o primeiro dia útil seguinte à solução do problema.',
            ],
            certa: 'E',
            porque: 'O art. 10, § 2º, prorroga o prazo para o primeiro dia útil seguinte à solução do problema. A solução veio na quarta, então o prazo passou para a quinta. Vale o envio até as 24 horas do último dia, e não o horário do expediente. A lei não exige entrega posterior em papel.',
          },
          {
            licoes: [19],
            enunciado: 'O juiz Anselmo quer usar uma ferramenta de IA generativa, contratada por ele no mercado, para resumir um processo em segredo de justiça e sugerir a redação da sentença. Os autos seriam enviados sem qualquer tratamento.',
            comando: 'À luz da Resolução CNJ nº 615/2025, o uso pretendido é',
            alternativas: [
              'irregular, pois ferramenta externa não pode processar dados sigilosos sem anonimização na origem ou proteção efetiva.',
              'regular, desde que a sentença mencione em seu texto a ferramenta utilizada.',
              'irregular, pois magistrados não podem usar IA generativa em nenhuma atividade.',
              'regular, pois a responsabilidade pelo sigilo passa a ser da empresa fornecedora.',
              'irregular, pois resumir documentos é atividade classificada como de risco excessivo.',
            ],
            certa: 'A',
            porque: 'O art. 19, § 3º, IV, veda ferramentas privadas ou externas para processar dados sob segredo de justiça, salvo se anonimizados na origem ou com mecanismos que garantam proteção efetiva. A IA generativa é admitida como apoio, e resumir documentos é, em regra, de baixo risco. Mencioná-la na decisão é opcional e não resolve o sigilo.',
          },
        ],
      }),
    ],
  }, {
    titulo: 'Plano Diretor de TI do TJPB (PDTI 2024–2026)', tituloCurto: 'PDTI do TJPB',
    fases: [
      licao({
        titulo: 'PDTI do TJPB: papel, vigência e gestão', rotulo: 'PDTI: papel e vigência', incidencia: 'média', edital: ['FT40'],
        dicas: ['Separe quem conduz, quem homologa e quem publica.', 'Pergunte sempre: estratégico, tático ou operacional?'],
        resumo: `
O **PDTI** é o instrumento de diagnóstico, planejamento e gestão de TI de um órgão em um período. No TJPB, ele é o plano **tático** de TI e cobre **três anos**: 2024, 2025 e 2026.

## De onde ele vem
- Segue a **Resolução CNJ 370/2021** (ENTIC-JUD) e a **Resolução 35/2020** do TJPB, que é a estratégia do tribunal para 2021 a 2026. Adota os mesmos princípios e diretrizes das duas.
- O tribunal **não terá PETI próprio** enquanto valer a atual ENTIC-JUD. A estratégia vem direto da resolução.
- A metodologia é o Guia de PDTI do SISP, versão 2.1. Projetos e ações seguem o processo **PGPA**.

## Quem faz o quê
| Quem | Papel no plano |
| CGTI (Comitê Gestor de TI) | conduz, coordena, revisa e monitora a execução |
| CGovTI (Comitê de Governança de TI) | homologa o plano e prioriza as demandas |
| DITEC (Diretoria de TI) | executa e publicou a portaria de atualização |

A DITEC tem **quatro gerências** (Processo Judicial Eletrônico, Sistemas, Infraestrutura, Atendimento e Suporte) e **14 coordenações**.

## A extensão para 2026
1. O plano nasceu para o biênio 2024-2025.
2. Em **02/03/2026**, o CGovTI aprovou a extensão, para não elaborar um plano novo só para um ano.
3. A **Portaria DITEC 04/2026**, de 16 de março, formalizou a mudança.

A extensão manteve metodologia, princípios, diretrizes e estrutura. Mudaram o plano de trabalho da ENTIC-JUD, o portfólio de projetos, o orçamento e as contratações.

## Demandas e monitoramento
- A demanda é **aprovada**, depois **priorizada**, e só começa se houver recursos.
- Os **slots** limitam quantas demandas são executadas ao mesmo tempo.
- Ciclos **anuais**: planos táticos vinculantes e indicadores. Ciclos **trimestrais**: execução dos planos táticos.

## Plano de Transformação Digital (PTD)
Instituído pelo Ato da Presidência 76/2024, foi incluído no PDTI e vale também em 2026. Tem **três eixos**: transformação digital de serviços; integração de canais digitais; estratégia de monitoramento e avaliação.

> Pegadinha FGV: a Resolução 370/2021 lista quatro ações de transformação digital, com a interoperabilidade de sistemas. O PTD do TJPB declara três eixos.
`,
        fonte: { nome: 'PDTI 2024/2026 do TJPB', url: 'https://www.tjpb.jus.br/plano-diretor-de-ti-pdti-2024/2026' },
        literais: [
          ['pdti', 'PDTI do TJPB, seção 1 (trecho)', 'o PDTI materializa o planejamento [[tático]] da gestão de TI para um período de [[três]] anos', ['estratégico', 'operacional', 'dois', 'cinco']],
          ['pdti', 'PDTI do TJPB, seção 1 (trecho)', 'Assim, não haverá elaboração específica de um plano [[estratégico]] de TI (PETI) durante a vigência da atual ENTIC-JUD.', ['orçamentário', 'operacional', 'emergencial']],
          ['pdti', 'PDTI do TJPB, seção 7 (trecho)', 'O gerenciamento de recursos é feito através de “slots”, conceito este que limita a capacidade de execução [[simultânea]] de demandas em detrimento da quantidade de recursos.', ['trimestral', 'remota', 'terceirizada']],
          ['pdti', 'PDTI do TJPB, seção 11 (trecho)', 'Sendo só ciclos [[anuais]] referente ao acompanhamento e implantação dos planos táticos vinculantes e indicadores, e os ciclos [[trimestrais]] o monitoramento da execução dos planos táticos.', ['mensais', 'semestrais', 'bienais']],
        ],
        lacunas: [
          ['No TJPB, a demanda de TI aprovada passa depois por uma [[priorização]] e só começa se houver recursos disponíveis.', ['licitação', 'auditoria', 'consulta pública'], { titulo: 'Gestão de demandas' }],
          ['A extensão do plano foi aprovada pelo [[CGovTI]] e formalizada por portaria da [[DITEC]].', ['CNJ', 'TCU', 'SISP'], { titulo: 'Atualização do plano' }],
          ['O Plano de Transformação Digital do TJPB tem três eixos: transformação digital de [[serviços]], integração de [[canais]] digitais e estratégia de [[monitoramento]] e avaliação.', ['cargos', 'contratos', 'orçamento'], { titulo: 'Transformação digital' }],
        ],
      }),
      licao({
        titulo: 'PDTI do TJPB: indicadores, metas e equipe', rotulo: 'PDTI: metas e equipe', incidencia: 'média', edital: ['FT40'],
        dicas: ['Monte pares: indicador de um lado, número do outro.', 'Não misture a meta do tribunal com a meta nacional.'],
        resumo: `
O PDTI mede os objetivos estratégicos com **OKR** (objetivos e resultados-chave). O CNJ sugere os indicadores no Guia da ENTIC-JUD, e cada órgão escolhe os mais adequados à sua realidade. O CGTI e o CGovTI acompanham. A aferição é **anual**, pela Coordenação de Gestão e Governança de TI (**COGTI**).

## Metas do TJPB
| Indicador | Meta |
| Satisfação dos usuários de TI | “bom” ou “ótimo” em 90% da pesquisa |
| Demandas executadas no cronograma | 90% dos projetos do portfólio |
| Capacitações do plano anual | 90% em 2024; 95% em 2025 e 2026 |
| Processo de gestão de pessoas de TI | 80% das atividades |
| Inovação e IA | ao menos 1 iniciativa por ano no repositório nacional |
| iGovTIC-JUD | mínimo de 90 pontos, nível de excelência |
| Plano de contratações de TI | mínimo de 70% das contratações |
| Plano de continuidade | ao menos 1 revisão por ano |
| Ações de infraestrutura | mínimo de 80% das ações |

Em segurança, a meta é executar no prazo os planos de gestão de identidade e de proteção da infraestrutura crítica, ligados à Resolução CNJ 396/2021.

## O que entra nas ações de infraestrutura
- Uso médio de processamento **inferior a 80%**.
- Ao menos **20%** do armazenamento livre.
- Data center **replicado** em local seguro, fora do prédio do principal.
- **Plano de saída** e **matriz de riscos** para o que está na nuvem.
- Estímulo a começar serviços **novos na nuvem**.

## Força de trabalho (dados de 2025)
| Cargo de TI do quadro permanente | Vagas previstas |
| Analista, Desenvolvimento de Sistemas | 60 |
| Analista, Infraestrutura de TI | 30 |
| Analista, Banco de Dados | 10 |
| Técnico, Tecnologia da Informação | 168 |

São **268** cargos: **40** ocupados e **228** vagos. O próprio plano reconhece que falta pessoal.

O porte da equipe depende do total de usuários de recursos de TI (**TURTIC**): usuários internos + 10% dos externos. No TJPB, 4.720 + 14.544 = **19.264**. Com esse total, o Guia recomenda ao menos **160** cargos no quadro permanente e **246** pessoas, somando comissionados e terceirizados.

> Pegadinha FGV: 75% é a meta nacional de órgãos com maturidade satisfatória. A meta do TJPB no iGovTIC-JUD é de 90 pontos.
`,
        fonte: { nome: 'PDTI 2024/2026 do TJPB', url: 'https://www.tjpb.jus.br/plano-diretor-de-ti-pdti-2024/2026' },
        literais: [
          ['pdti', 'PDTI do TJPB, seção 5, iGovTIC-JUD (trecho)', 'Meta: atingir o nível de [[excelência]], ou seja, no mínimo [[90 (noventa)]] pontos no índice.', ['aprimoramento', 'satisfação', '70 (setenta)', '75 (setenta e cinco)']],
          ['pdti', 'PDTI do TJPB, seção 5, contratações (trecho)', 'Meta: alcançar, no mínimo, [[70%]] das contratações constantes na última versão do plano.', ['50%', '80%', '95%']],
          ['pdti', 'PDTI do TJPB, seção 5, capacitação (trecho)', 'Meta: Realizar em 2024 ([[90%]]) e em 2025 e 2026 ([[95%]]) das capacitações previstas no plano', ['70%', '75%', '80%']],
          ['pdti', 'PDTI do TJPB, seção 5, infraestrutura (trecho)', 'Manter capacidade de processamento de dados e sistemas com comprometimento médio [[inferior]] a 80% do poder de processamento. Envidar esforços para manter a capacidade de armazenamento de dados com espaço livre de, no mínimo, [[20%]] do espaço total de armazenamento.', ['superior', 'igual', '10%', '50%']],
        ],
        lacunas: [
          ['A aferição dos indicadores do PDTI é [[anual]] e cabe à [[COGTI]].', ['mensal', 'trimestral', 'GEINF', 'Presidência'], { titulo: 'Acompanhamento' }],
          ['No cálculo do TURTIC, somam-se os usuários internos e [[10%]] dos usuários externos.', ['1%', '25%', '50%'], { titulo: 'Porte da equipe' }],
          ['Dos 268 cargos de TI previstos no TJPB, 60 são de analista em [[Desenvolvimento de Sistemas]] e 168 são de [[técnico]].', ['Banco de Dados', 'Infraestrutura de TI', 'assistente', 'auditor'], { titulo: 'Quadro de pessoal' }],
        ],
      }),
      missao({
        titulo: 'Plano Diretor de TI do TJPB', rotulo: 'PDTI do TJPB', nivel: 'Médio',
        dicas: ['Leia quem aprova, quem conduz e quem executa.', 'Confira cada número com o indicador certo.'],
        questoes: [
          {
            licoes: [20],
            enunciado: 'Lúcia, servidora recém-nomeada do TJPB, afirmou em uma reunião que, além do PDTI 2024-2026, o tribunal precisa elaborar um Plano Estratégico de TI (PETI) para o período da atual ENTIC-JUD.',
            comando: 'Com base no PDTI do TJPB, a afirmação está',
            alternativas: [
              'incorreta, pois não haverá PETI específico durante a vigência da atual ENTIC-JUD.',
              'correta, pois o PDTI cuida só da operação diária e não se liga à estratégia.',
              'correta, pois a Resolução CNJ nº 370/2021 obriga cada órgão a manter um PETI próprio.',
              'incorreta, pois o PDTI foi substituído em 2026 pelo Plano de Transformação Digital.',
              'incorreta, pois o plano tático de TI dos tribunais estaduais é elaborado pelo CNJ.',
            ],
            certa: 'A',
            porque: 'O PDTI é o plano tático e se alinha diretamente à ENTIC-JUD, por isso o tribunal dispensou um PETI próprio nesse período. A Resolução 370/2021 permitiu o plano estratégico antigo só por um ano e mandou levar suas linhas ao plano diretor. O Plano de Transformação Digital foi incluído no PDTI, não o substituiu.',
          },
          {
            licoes: [20],
            enunciado: ['Sobre a atualização do PDTI do TJPB para abranger 2026, avalie as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.', '( ) A extensão do prazo foi aprovada pelo Comitê de Governança de TI e formalizada por portaria da Diretoria de TI.', '( ) Os princípios e as diretrizes do plano original foram trocados por outros.', '( ) O plano atualizado passou a abrigar o monitoramento das ações do Plano de Transformação Digital em 2026.'],
            comando: 'A sequência correta é',
            alternativas: ['F – F – V.', 'V – V – F.', 'F – V – V.', 'V – F – F.', 'V – F – V.'],
            certa: 'E',
            porque: 'O CGovTI aprovou a extensão em 02/03/2026, e a Portaria DITEC 04/2026 a formalizou. A extensão preservou metodologia, princípios, diretrizes e estrutura; mudaram portfólio, orçamento, contratações e plano de trabalho. O Plano de Transformação Digital passou a valer também em 2026, acompanhado pelo PDTI.',
          },
          {
            licoes: [20],
            enunciado: 'O coordenador Heitor organiza o calendário de monitoramento do PDTI do TJPB. Ele precisa definir a frequência de dois acompanhamentos: o dos indicadores e planos táticos vinculantes, e o da execução dos planos táticos.',
            comando: 'De acordo com o plano, esses ciclos são, respectivamente,',
            alternativas: ['trimestrais e anuais.', 'anuais e trimestrais.', 'mensais e semestrais.', 'semestrais e anuais.', 'anuais e bienais.'],
            certa: 'B',
            porque: 'O plano prevê ciclos anuais para os planos táticos vinculantes e os indicadores, e ciclos trimestrais para a execução dos planos táticos. A opção que inverte os dois é a armadilha mais comum. O biênio aparece na Resolução 370/2021, mas para a revisão da ENTIC-JUD.',
          },
          {
            licoes: [20],
            enunciado: 'No TJPB, todos os slots da Gerência de Sistemas estão ocupados. Uma diretoria teve uma nova demanda de sistema aprovada e quer que o trabalho comece no mesmo dia, em paralelo aos demais projetos.',
            comando: 'Segundo o modelo de gestão de demandas do PDTI, é correto afirmar que a demanda',
            alternativas: [
              'deve começar no mesmo dia, pois a aprovação garante a execução imediata.',
              'depende só da liberação de um slot, pois a aprovação dispensa a priorização.',
              'deve ser recusada em definitivo, pois os slots são fixados para todo o triênio.',
              'depende ainda de priorização pelo Comitê de Governança de TI e de recursos disponíveis.',
              'deve tomar o lugar do projeto mais antigo da gerência, que é suspenso.',
            ],
            certa: 'D',
            porque: 'A demanda passa por aprovação, depois por priorização pelo CGovTI, e só é executada com recursos disponíveis. Os slots limitam a execução simultânea. O plano não prevê começo imediato por aprovação, nem troca automática pelo projeto mais antigo. Também não basta vagar um slot: a priorização vem antes.',
          },
          {
            licoes: [21],
            enunciado: ['Em um cenário hipotético, a equipe do TJPB apurou os resultados a seguir para 2026.', 'I. 92% de avaliações “bom” ou “ótimo” na pesquisa de satisfação dos usuários de TI.', 'II. 93% das capacitações previstas no plano anual realizadas.', 'III. 72% das contratações do plano de contratações de TI realizadas.'],
            comando: 'Considerando apenas os percentuais fixados no PDTI, foi alcançada a meta em',
            alternativas: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
            certa: 'C',
            porque: 'As metas são de 90% para a satisfação e de 70% para as contratações, e os dois resultados passaram do mínimo. Para as capacitações, o percentual foi de 90% só em 2024. Em 2025 e 2026 ele subiu para 95%, e 93% não basta.',
          },
          {
            licoes: [21, 14],
            enunciado: 'Suponha que o TJPB tenha obtido 82 pontos no iGovTIC-JUD em 2025. O servidor Mauro concluiu que a meta do PDTI foi cumprida, porque a ENTIC-JUD menciona 75%.',
            comando: 'A respeito dessa conclusão, é correto afirmar que a meta do PDTI',
            alternativas: [
              'foi atingida, pois o resultado supera os 75% previstos na ENTIC-JUD.',
              'não foi atingida, pois o plano fixa o mínimo de 90 pontos.',
              'não foi atingida, pois o plano exige 95 pontos a partir de 2025.',
              'foi atingida, pois o plano fixa o mínimo de 80 pontos.',
              'só pode ser avaliada no fim do triênio, quando o índice é apurado.',
            ],
            certa: 'B',
            porque: 'O PDTI quer o nível de excelência, com no mínimo 90 pontos, em cada ano. Os 75% da ENTIC-JUD são a parcela de órgãos que devem ter maturidade satisfatória no país, não a nota de um tribunal. O 95% é da meta de capacitação, e a apuração do índice é anual.',
          },
          {
            licoes: [21],
            enunciado: 'Um tribunal tem 5.000 usuários internos e 120.000 usuários externos de recursos de TI. A equipe vai calcular o total de usuários (TURTIC) com a fórmula do Guia da ENTIC-JUD, a mesma usada no PDTI do TJPB.',
            comando: 'O valor obtido é',
            alternativas: ['17.000.', '12.500.', '6.200.', '125.000.', '120.500.'],
            certa: 'A',
            porque: 'A fórmula soma todos os usuários internos a 10% dos externos: 5.000 + 12.000 = 17.000. Somar tudo daria 125.000. Aplicar 10% sobre o total daria 12.500, e aplicar 10% sobre os internos daria 120.500.',
          },
          {
            licoes: [21],
            enunciado: 'As ações a seguir fazem parte do aperfeiçoamento da infraestrutura previsto no PDTI do TJPB, à exceção de uma. Assinale-a.',
            alternativas: [
              'Manter o uso médio de processamento abaixo de 80%.',
              'Manter ao menos 20% do espaço de armazenamento livre.',
              'Replicar o data center em prédio diferente do principal.',
              'Elaborar plano de saída e matriz de riscos dos serviços em nuvem.',
              'Priorizar o data center próprio para iniciar os serviços novos.',
            ],
            certa: 'E',
            porque: 'O plano manda fazer o contrário: promover ações para que serviços novos comecem na nuvem. As outras quatro ações estão na lista, e a meta é cumprir ao menos 80% delas. O plano de saída e a matriz de riscos existem justamente porque a nuvem é incentivada.',
          },
        ],
      }),
    ],
  }],
}

export default trilha

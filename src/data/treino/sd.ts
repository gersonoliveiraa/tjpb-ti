import type { TreinoEscrito } from '../construtor'

const treino: TreinoEscrito[] = [
  {
    nivel: 'Fácil', licoes: [1],
    enunciado: 'O arquiteto Vítor desenhou um diagrama no modelo C4. Ele mostra a aplicação web, a API, o banco PostgreSQL e o cache Redis que formam o sistema de custas, com as ligações entre eles. As partes internas da API não aparecem.',
    comando: 'O diagrama corresponde ao nível de',
    alternativas: ['contexto.', 'contêiner.', 'componente.', 'código.', 'caso de uso.'],
    certa: 'B',
    porque: 'No C4, contêiner é cada aplicação ou banco que roda separado, e o diagrama desse nível mostra as peças que formam o sistema. No nível de contexto, o sistema de custas seria uma caixa só, cercada de usuários e sistemas vizinhos. No nível de componente, apareceriam as partes internas da API. Caso de uso não é nível do C4.',
  },
  {
    nivel: 'Médio', licoes: [2],
    enunciado: 'No pico, uma API recebe 600 requisições por segundo, com latência média de 0,25 s. Cada instância atende no máximo 40 requisições ao mesmo tempo.',
    comando: 'Pela lei de Little e sem contar reserva para falhas, o número mínimo de instâncias é',
    alternativas: ['2.', '3.', '4.', '6.', '15.'],
    certa: 'C',
    porque: 'As requisições em andamento são a vazão vezes a latência: 600 × 0,25 = 150. Dividindo por 40, chega-se a 3,75, e é preciso arredondar para cima: 4 instâncias. Com 3, caberiam só 120 requisições simultâneas e haveria fila. O valor 15 vem de dividir 600 por 40, sem considerar a latência.',
  },
  {
    nivel: 'Difícil', licoes: [3],
    enunciado: 'Um banco replicado em duas regiões se comporta assim: com a rede normal, cada gravação só é confirmada depois de chegar às duas regiões, ainda que demore mais. Se a ligação entre elas cai, cada região continua a aceitar leituras e gravações por conta própria.',
    comando: 'Na classificação PACELC, esse comportamento é',
    alternativas: [
      'PC/EL, pois troca a consistência por latência quando a rede está normal.',
      'PC/EC, pois a gravação espera as duas regiões em qualquer situação.',
      'PA/EL, pois prefere a resposta mais rápida nas duas situações.',
      'PA/EC, pois responde durante a partição e espera as réplicas fora dela.',
      'CA, pois mantém consistência e disponibilidade durante a partição.',
    ],
    certa: 'D',
    porque: 'Na partição, as duas regiões seguem respondendo, com risco de divergir: é a escolha por disponibilidade (PA). Com a rede normal, o banco aceita demorar mais para manter as cópias iguais: é a escolha por consistência (EC). O rótulo PC exigiria recusar ou atrasar operações durante a partição. Manter consistência e disponibilidade na partição é o que o CAP mostra ser impossível.',
  },
  {
    nivel: 'Médio', licoes: [4],
    enunciado: 'Um cliente enviou duas vezes o mesmo pedido, sem outra operação no intervalo.',
    codigo: `DELETE /rascunhos/8  ->  204 No Content
DELETE /rascunhos/8  ->  404 Not Found`,
    comando: 'Pela semântica do HTTP, é correto afirmar que o DELETE',
    alternativas: [
      'é idempotente nesse caso, pois o estado final do servidor é o mesmo após uma ou duas chamadas.',
      'não é idempotente nesse caso, pois as duas chamadas receberam códigos de resposta diferentes.',
      'é um método seguro, pois a segunda chamada não alterou o estado do servidor.',
      'deveria ter recebido 409 na segunda chamada, pois ela conflita com a primeira.',
      'só seria idempotente se o cliente enviasse uma chave de idempotência em cada chamada.',
    ],
    certa: 'A',
    porque: 'A idempotência trata do estado do servidor, e não da resposta. Depois de uma ou de duas chamadas, o rascunho 8 não existe. A diferença entre 204 e 404 é esperada. O método não é seguro, porque a primeira chamada removeu um recurso. A chave de idempotência é útil no POST, que não tem essa garantia.',
  },
  {
    nivel: 'Fácil', licoes: [4],
    enunciado: [
      'Associe cada código de status HTTP à situação correspondente.',
      '1. 422',
      '2. 429',
      '3. 504',
      '4. 409',
      '( ) O cliente passou do limite de pedidos por minuto.',
      '( ) O gateway desistiu de esperar a resposta do serviço que fica atrás dele.',
      '( ) O JSON está bem formado, mas a data final é anterior à inicial.',
      '( ) A gravação entra em conflito com o estado atual do recurso.',
    ],
    comando: 'A relação correta, na ordem apresentada, é',
    alternativas: ['2 – 3 – 4 – 1.', '3 – 2 – 1 – 4.', '2 – 4 – 1 – 3.', '1 – 3 – 2 – 4.', '2 – 3 – 1 – 4.'],
    certa: 'E',
    porque: 'O 429 indica excesso de requisições. O 504 indica que um intermediário esgotou o tempo à espera do servidor de trás. O 422 diz que o conteúdo foi entendido, mas é inválido, como datas incoerentes. O 409 aponta conflito com o estado atual do recurso. A troca mais comum é entre 422 e 409: no primeiro, o defeito está no próprio conteúdo enviado.',
  },
  {
    nivel: 'Médio', licoes: [5],
    enunciado: 'O serviço de Distribuição avisa quando um processo é distribuído. Os sistemas de Estatística, com três instâncias, e de Intimações, com duas, precisam tratar todos os avisos. Dentro de cada sistema, cada aviso deve ser tratado por uma só instância.',
    comando: 'O arranjo de mensageria que atende a esses requisitos é',
    alternativas: [
      'uma única fila, disputada pelas cinco instâncias dos dois sistemas.',
      'publicação e assinatura, com uma fila para cada uma das cinco instâncias.',
      'publicação e assinatura, com uma fila para cada sistema, disputada por suas instâncias.',
      'duas filas, com metade dos avisos enviada a cada uma delas pelo produtor.',
      'uma conexão WebSocket aberta entre o produtor e cada uma das instâncias.',
    ],
    certa: 'C',
    porque: 'A publicação e assinatura entrega uma cópia do aviso a cada sistema. Dentro do sistema, a fila faz com que cada mensagem seja tratada por um só dos consumidores concorrentes. Com uma fila única, cada aviso iria para um sistema só. Com uma fila por instância, as três instâncias de Estatística tratariam o mesmo aviso.',
  },
  {
    nivel: 'Fácil', licoes: [5],
    enunciado: 'As afirmativas a seguir, sobre comunicação assíncrona e em tempo real, estão corretas, à exceção de uma. Assinale-a.',
    alternativas: [
      'No long polling, o servidor segura a resposta até haver novidade.',
      'O SSE usa HTTP comum e envia dados no tipo text/event-stream.',
      'No webhook, o sistema de origem chama uma URL do sistema interessado.',
      'Na entrega “no máximo uma vez”, a mensagem pode se repetir, mas não se perde.',
      'No WebSocket, cliente e servidor enviam mensagens pela mesma conexão.',
    ],
    certa: 'D',
    porque: 'A frase descreve a entrega “pelo menos uma vez”, em que a mensagem pode se repetir. Na entrega “no máximo uma vez”, ocorre o contrário: não há repetição, mas a mensagem pode se perder. As demais frases estão certas. O long polling dá uma resposta por pedido, enquanto SSE e WebSocket mantêm a conexão aberta.',
  },
  {
    nivel: 'Médio', licoes: [6],
    enunciado: 'A tabela de movimentações está dividida em 16 shards, pelo hash de processo_id. A consulta A busca as movimentações de um processo. A consulta B busca todas as movimentações de um período de três dias, sem informar o processo.',
    comando: 'O número de shards que o sistema precisa consultar em A e em B é, respectivamente,',
    alternativas: ['1 e 1.', '1 e 16.', '3 e 16.', '16 e 1.', '16 e 16.'],
    certa: 'B',
    porque: 'Todas as linhas de um processo têm o mesmo hash e ficam no mesmo shard, então A vai a um só. Em B falta a chave de partição. As datas estão espalhadas por todos os shards, e a consulta precisa ir aos 16. Esse é o preço da divisão por hash. A divisão por faixa de data favoreceria B, mas criaria um ponto quente nas gravações do dia.',
  },
  {
    nivel: 'Difícil', licoes: [7],
    enunciado: 'Um serviço roda em dois servidores iguais, em paralelo, e basta um deles para atender à carga. Cada servidor tem MTBF de 495 horas e MTTR de 5 horas. Os dois dependem de um único storage, com disponibilidade de 99%. As falhas são independentes, e o MTBF é o tempo médio em operação entre falhas.',
    comando: 'Com arredondamento para duas casas decimais, a disponibilidade do conjunto é de',
    alternativas: ['97,03%.', '98,99%.', '99,49%.', '99,50%.', '99,99%.'],
    certa: 'B',
    porque: 'Cada servidor tem 495 ÷ 500 = 99%. O par em paralelo tem 1 − 0,01 × 0,01 = 99,99%. O storage está em série: 0,9999 × 0,99 = 0,989901, cerca de 98,99%. O valor 97,03% trata os três componentes como série, e 99,99% esquece o storage. Em série, o resultado fica abaixo do pior componente, por isso não chega a 99%.',
  },
  {
    nivel: 'Médio', licoes: [8],
    enunciado: 'O navegador abriu a página de uma norma e recebeu a resposta 1. Minutos depois, o usuário voltou à página, e o navegador enviou o pedido 2. A norma não mudou no intervalo.',
    codigo: `Resposta 1
HTTP/1.1 200 OK
Cache-Control: no-cache
ETag: "v7"

Pedido 2
GET /normas/12 HTTP/1.1
If-None-Match: "v7"`,
    comando: 'A resposta esperada para o pedido 2 é',
    alternativas: [
      '200, com o corpo, pois no-cache proíbe guardar a página.',
      '404, pois a cópia identificada por v7 já expirou.',
      '304, com o corpo, para o navegador renovar a cópia.',
      '409, pois a ETag enviada já existe no servidor.',
      '304, sem o corpo, e o navegador usa a cópia guardada.',
    ],
    certa: 'E',
    porque: 'A diretiva no-cache permite guardar a cópia, mas obriga a revalidar antes de usar. É o que o pedido 2 faz, ao enviar a ETag em If-None-Match. Como nada mudou, a origem responde 304 sem repetir o conteúdo, e o navegador aproveita a cópia. Quem proíbe guardar é no-store. Se a norma tivesse mudado, viria 200 com o novo corpo.',
  },
  {
    nivel: 'Difícil', licoes: [9],
    enunciado: 'Um cliente chama um serviço que não responde. Ele faz no máximo 5 tentativas, contando a primeira. Cada uma é encerrada por timeout de 3 segundos. Entre uma tentativa e a seguinte, há recuo exponencial, com esperas de 1, 2, 4 e 8 segundos, sem jitter.',
    comando: 'Se todas as tentativas falharem por timeout, o tempo total até o cliente desistir será de',
    alternativas: ['15 segundos.', '18 segundos.', '27 segundos.', '30 segundos.', '46 segundos.'],
    certa: 'D',
    porque: 'São 5 tentativas de 3 segundos, num total de 15, e 4 esperas que somam 1 + 2 + 4 + 8 = 15. O total é 30 segundos. O valor 15 considera só uma das partes. O valor 27 esquece uma tentativa. O valor 46 acrescenta uma espera de 16 segundos depois da última tentativa, quando não há mais o que aguardar.',
  },
  {
    nivel: 'Médio', licoes: [10],
    enunciado: 'No HAProxy, o backend a seguir está em operação. Durante a noite, a máquina 10.0.0.2 foi desligada. O servidor a1 continua saudável.',
    codigo: `backend api
  mode http
  balance roundrobin
  option httpchk GET /saude
  server a1 10.0.0.1:8080 check inter 2s fall 3
  server a2 10.0.0.2:8080`,
    comando: 'Com essa configuração, é correto afirmar que o HAProxy',
    alternativas: [
      'segue tratando a2 como disponível e o mantém na distribuição.',
      'retira a2 da distribuição depois de três verificações com falha.',
      'retira a1 e a2, pois a verificação vale para o backend inteiro.',
      'trata a2 como reserva e só o aciona quando a1 falha.',
      'retira a2 na primeira falha, pois não há valor definido em fall.',
    ],
    certa: 'A',
    porque: 'A verificação ativa só funciona nos servidores declarados com check. Sem essa palavra, a2 é tido como sempre disponível e continua na rodada, mesmo desligado. A linha option httpchk define como testar, mas não liga o teste. O limite fall 3 está só em a1. Para ser reserva, a2 precisaria da palavra backup.',
  },
]

export default treino

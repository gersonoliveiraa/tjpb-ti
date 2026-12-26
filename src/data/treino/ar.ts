import type { TreinoEscrito } from '../construtor'

const treino: TreinoEscrito[] = [
  {
    nivel: 'Fácil', licoes: [1],
    enunciado: 'Montar o objeto ModeloDeAta leva alguns segundos, porque ele lê textos e regras do banco. Cada sessão de julgamento precisa de um objeto quase igual, com pequenas mudanças. A equipe quer partir de um objeto já pronto e ajustar só o que difere.',
    comando: 'O padrão criacional que segue essa ideia é o',
    alternativas: ['Abstract Factory.', 'Singleton.', 'Prototype.', 'Factory Method.', 'Builder.'],
    certa: 'C',
    porque: 'O Prototype cria novos objetos copiando uma instância existente, o que evita repetir a montagem cara. O Builder também lida com objeto complexo, mas o monta em etapas desde o início. O Singleton daria um só objeto a todas as sessões, e a mudança de uma afetaria as outras. As duas fábricas tratam da escolha da classe concreta.',
  },
  {
    nivel: 'Médio', licoes: [2],
    enunciado: 'Um sistema tem três tipos de comunicação (intimação, aviso e convite) e três canais (e-mail, SMS e aplicativo). Hoje há uma subclasse para cada combinação, como IntimacaoPorSms. A arquiteta Celina quer duas hierarquias independentes, de modo que um tipo ou um canal novo exija uma só classe.',
    comando: 'O padrão estrutural indicado é o',
    alternativas: ['Adapter.', 'Decorator.', 'Flyweight.', 'Facade.', 'Bridge.'],
    certa: 'E',
    porque: 'O Bridge separa a abstração (o tipo de comunicação) da implementação (o canal), e as duas hierarquias crescem sem multiplicar subclasses. O Adapter faria uma interface incompatível se encaixar em outra já existente. O Decorator somaria comportamento em camadas ao mesmo objeto. O Facade só simplificaria o acesso ao conjunto.',
  },
  {
    nivel: 'Médio', licoes: [3],
    enunciado: 'Considere o código Java a seguir, com os imports necessários.',
    codigo: `class Processo {
  private String fase = "N";
  private final List<Consumer<String>> obs =
      new ArrayList<>();

  void inscrever(Consumer<String> o) { obs.add(o); }

  void mudar(String f) {
    if (f.equals(fase)) return;
    fase = f;
    obs.forEach(o -> o.accept(f));
  }
}

// em main:
Processo p = new Processo();
p.inscrever(f -> System.out.print("a" + f));
p.mudar("X");
p.inscrever(f -> System.out.print("b" + f));
p.mudar("X");
p.mudar("Y");`,
    comando: 'A saída impressa será',
    alternativas: ['aXaXbXaYbY', 'aXaYbY', 'aXbXaYbY', 'aXaYbYbX', 'aXbY'],
    certa: 'B',
    porque: 'O código aplica o Observer. Na primeira mudança só há um inscrito, e sai aX. A segunda chamada repete a fase X, o método retorna cedo e ninguém é avisado. Na mudança para Y, os dois inscritos são notificados na ordem de inscrição: aY e bY. O novo inscrito não recebe a mudança anterior, por isso bX não aparece.',
  },
  {
    nivel: 'Fácil', licoes: [3],
    enunciado: 'No editor de minutas, a classe Minuta entrega um objeto com a cópia do próprio estado, cujo conteúdo só ela sabe ler. A classe Historico guarda esses objetos e devolve um deles quando o usuário quer voltar a uma versão anterior.',
    comando: 'O padrão comportamental aplicado é o',
    alternativas: ['Memento.', 'Command.', 'State.', 'Iterator.', 'Observer.'],
    certa: 'A',
    porque: 'O objeto entregue por Minuta é um retrato do estado, guardado por outra classe para restauração futura: é o Memento. O Command também aparece em recursos de desfazer, mas guarda a ação a executar, e não o estado. O State muda o comportamento conforme a situação interna, sem cuidar de versões.',
  },
  {
    nivel: 'Médio', licoes: [4],
    enunciado: 'O trecho a seguir roda em uma única transação, com o mesmo EntityManager do JPA. O processo 7 existe no banco, e nada foi desanexado entre as linhas.',
    codigo: `Processo a = em.find(Processo.class, 7L);
Processo b = em.find(Processo.class, 7L);
System.out.println(a == b);`,
    comando: 'O valor impresso e a razão dele são, respectivamente,',
    alternativas: [
      'false, pois cada chamada a find cria outro objeto.',
      'false, pois o Lazy Load adia a criação do segundo objeto.',
      'true, pois toda entidade do JPA é um Singleton do GoF.',
      'true, pois o contexto de persistência atua como Identity Map.',
      'true, pois o Unit of Work junta as duas leituras em uma gravação.',
    ],
    certa: 'D',
    porque: 'O contexto de persistência guarda um só objeto para cada registro lido, papel do Identity Map. A segunda busca devolve a mesma referência. Não se trata de Singleton: a classe pode ter muitas instâncias, uma para cada registro. O Unit of Work também está no JPA, mas acompanha mudanças para gravá-las juntas.',
  },
  {
    nivel: 'Médio', licoes: [5],
    enunciado: 'Em uma aplicação Spring, a classe Contador é um bean. A variável ctx é o ApplicationContext, e nenhum outro código usa esse bean.',
    codigo: `@Component
class Contador {
  private int n = 0;
  int proximo() { return ++n; }
}

// em outro ponto:
Contador a = ctx.getBean(Contador.class);
Contador b = ctx.getBean(Contador.class);
a.proximo();
a.proximo();
System.out.println(b.proximo());`,
    comando: 'O valor impresso com o código atual e o que seria impresso se a classe tivesse @Scope("prototype") são, respectivamente,',
    alternativas: ['1 e 1.', '3 e 1.', '1 e 3.', '3 e 3.', '2 e 1.'],
    certa: 'B',
    porque: 'Sem indicação de escopo, o bean é singleton: a e b apontam para o mesmo objeto, e a terceira chamada devolve 3. No escopo prototype, cada pedido ao contêiner cria outra instância, e a primeira chamada em b devolve 1. O exemplo também mostra o risco de guardar estado em bean singleton, pois todos compartilham o valor.',
  },
  {
    nivel: 'Médio', licoes: [6],
    enunciado: 'Um serviço SOAP descrito em WSDL 1.1 mudou de servidor. As operações, os formatos das mensagens e o protocolo continuam iguais. Só o endereço de acesso é outro.',
    comando: 'No documento WSDL, a parte que deve ser alterada é',
    alternativas: [
      'types, que define os tipos de dados.',
      'message, que define os dados trocados.',
      'portType, que reúne as operações.',
      'binding, que define protocolo e formato.',
      'service, que traz o port com o endereço.',
    ],
    certa: 'E',
    porque: 'No WSDL 1.1, o endereço fica no elemento port, dentro de service. O nome portType engana, mas ele pertence à parte abstrata e só lista as operações. O binding liga as operações a um protocolo e a um formato, que não mudaram. Os elementos types e message descrevem dados, que também continuam iguais.',
  },
  {
    nivel: 'Médio', licoes: [7],
    enunciado: 'As trocas a seguir representam o uso de toda a API de um sistema de audiências.',
    codigo: `POST /audiencias/15  {"acao": "consultar"}
  -> 200 {"id": 15, "sala": "2"}

POST /audiencias/15  {"acao": "excluir"}
  -> 200 {"resultado": "ok"}

POST /salas/99       {"acao": "consultar"}
  -> 200 {"erro": "sala inexistente"}`,
    comando: 'No modelo de maturidade de Richardson, a API está no',
    alternativas: [
      'nível 0, pois todas as chamadas usam o método POST.',
      'nível 1, pois há recursos com URI, mas verbos e códigos não são explorados.',
      'nível 2, pois o servidor responde com código HTTP e corpo em JSON.',
      'nível 2, pois a ação desejada é informada de modo explícito.',
      'nível 3, pois a resposta indica o resultado de cada ação.',
    ],
    certa: 'B',
    porque: 'Cada audiência e cada sala têm URI própria, o que leva ao nível 1. A API não passa daí, porque usa POST para tudo e devolve 200 até em caso de erro. No nível 0 haveria um único endereço para todas as operações. O nível 2 pediria GET, DELETE e um 404 para a sala inexistente. O nível 3 pediria também links nas respostas.',
  },
  {
    nivel: 'Difícil', licoes: [8],
    enunciado: 'Na inscrição em cursos da Escola Judicial, uma saga reserva a vaga em um serviço e depois registra a inscrição em outro. A última vaga foi reservada, com commit. Em seguida, Rita consultou o curso e viu “sem vagas”. O registro da inscrição falhou, e a compensação liberou a vaga.',
    comando: 'Sobre o que Rita viu, é correto afirmar que',
    alternativas: [
      'a saga foi mal executada, pois deveria manter a vaga bloqueada para consulta até o fim.',
      'houve leitura suja no banco, pois a reserva ainda não estava confirmada.',
      'a compensação deveria ter sido um rollback, que ocultaria de Rita a reserva.',
      'a saga não isola suas etapas, e cada transação local fica visível após o commit.',
      'o padrão Outbox evitaria o caso, pois adia o commit da reserva até o fim da saga.',
    ],
    certa: 'D',
    porque: 'A saga é uma sequência de transações locais, sem bloqueio global nem isolamento entre sagas. Por isso, outros usuários podem ver estados intermediários, já confirmados. Não há leitura suja, porque a reserva tinha commit. O que teve commit não volta por rollback, só por compensação. O Outbox garante a publicação do evento e não adia o commit do dado.',
  },
  {
    nivel: 'Fácil', licoes: [9],
    enunciado: [
      'Associe cada solução arquitetural à necessidade que ela atende.',
      '1. API gateway',
      '2. BFF',
      '3. Service mesh',
      '4. FaaS',
      '( ) Cifrar com mTLS a comunicação entre serviços internos, sem mudar o código deles.',
      '( ) Executar um código curto quando um arquivo chega, sem manter servidor ligado à espera.',
      '( ) Dar ao aplicativo móvel e ao portal web back-ends de apresentação separados.',
      '( ) Oferecer a parceiros externos uma entrada única, com limite de requisições.',
    ],
    comando: 'A relação correta, na ordem apresentada, é',
    alternativas: ['1 – 4 – 2 – 3.', '3 – 2 – 4 – 1.', '3 – 4 – 2 – 1.', '3 – 4 – 1 – 2.', '4 – 3 – 2 – 1.'],
    certa: 'C',
    porque: 'O service mesh (3) cuida do tráfego entre serviços por meio de proxies. O FaaS (4) executa funções acionadas por eventos e pode escalar até zero. O BFF (2) cria um back-end para cada tipo de cliente. O API gateway (1) é a porta de entrada do tráfego externo. A troca mais comum é entre gateway e mesh: um olha para fora, o outro para dentro.',
  },
  {
    nivel: 'Médio', licoes: [10],
    enunciado: 'Uma conta judicial usa event sourcing. O evento v8 registrou depósito de 500, mas o valor certo era 50. Já existem os eventos v9 e v10, e o caso será auditado.',
    comando: 'De acordo com o padrão, a correção adequada é',
    alternativas: [
      'acrescentar um evento de estorno de 450 e manter o v8 no histórico.',
      'alterar o valor gravado no v8 para 50 e reaplicar os eventos.',
      'excluir o v8 e renumerar os eventos v9 e v10.',
      'ajustar o saldo no último snapshot e manter os eventos.',
      'ajustar o saldo no modelo de leitura e manter os eventos.',
    ],
    certa: 'A',
    porque: 'O registro de eventos só recebe acréscimos, e o erro se corrige com um evento novo. Assim, o histórico mostra o engano e o acerto, o que serve à auditoria. Alterar ou excluir o v8 apagaria o que de fato foi registrado. Mudar só o snapshot ou o modelo de leitura não resolve: quem reaplicar todos os eventos volta a encontrar o saldo errado.',
  },
  {
    nivel: 'Difícil', licoes: [11],
    enunciado: [
      'Sobre a proteção contra perda de mensagens em uma fila clássica do RabbitMQ, analise as afirmativas a seguir.',
      'I. Se a fila é durável e a mensagem não é persistente, a fila sobrevive ao reinício do broker, mas a mensagem pode se perder.',
      'II. Os publisher confirms avisam ao produtor que o consumidor terminou de processar a mensagem.',
      'III. Com confirmação automática, a mensagem pode se perder se o consumidor cair logo depois de recebê-la.',
    ],
    comando: 'Está correto o que se afirma em',
    alternativas: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
    certa: 'C',
    porque: 'Durabilidade da fila e persistência da mensagem são ajustes separados, e é preciso ter os dois. Com a confirmação automática, o broker considera a mensagem entregue ao enviá-la, então a queda do consumidor não a devolve à fila. A II é falsa: o publisher confirm trata do trecho entre produtor e broker. Quem informa o fim do processamento é o ack do consumidor, e o aviso vai para o broker.',
  },
  {
    nivel: 'Fácil', licoes: [12],
    enunciado: [
      'Um sistema segue a arquitetura hexagonal. Classifique cada elemento como adaptador condutor (1) ou conduzido (2).',
      '( ) Controlador REST que recebe a petição e chama o caso de uso.',
      '( ) Classe que grava o processo no PostgreSQL a pedido do núcleo.',
      '( ) Teste automatizado que aciona o núcleo pela porta de entrada.',
      '( ) Classe que envia e-mail quando o núcleo solicita.',
    ],
    comando: 'A classificação correta, na ordem apresentada, é',
    alternativas: ['1 – 1 – 2 – 2.', '2 – 1 – 2 – 1.', '1 – 2 – 2 – 2.', '1 – 2 – 1 – 2.', '2 – 2 – 1 – 1.'],
    certa: 'D',
    porque: 'O adaptador condutor aciona o núcleo, caso do controlador REST e do teste automatizado. O conduzido é acionado pelo núcleo, caso da gravação no banco e do envio de e-mail. O teste costuma confundir, mas ele ocupa o mesmo lugar da tela ou da API: usa o núcleo de fora para dentro.',
  },
  {
    nivel: 'Médio', licoes: [13],
    enunciado: 'As equipes de Custas e de Intimações usam a mesma classe Parte, com 80 atributos. Em Custas, a parte é quem paga; em Intimações, é quem recebe comunicações. Cada mudança de uma equipe quebra a outra. As duas precisam trocar dados, mas querem evoluir sem depender de acordo mútuo.',
    comando: 'Segundo o DDD, a decisão mais adequada é',
    alternativas: [
      'criar um modelo de Parte em cada bounded context e traduzir os dados trocados.',
      'manter a classe Parte como Shared Kernel, sob a guarda das duas equipes.',
      'fazer Intimações adotar o modelo de Custas como está, na relação Conformist.',
      'adotar Separate Ways e encerrar a troca de dados entre as duas áreas.',
      'dividir a classe Parte em duas entidades de um mesmo agregado, com raiz única.',
    ],
    certa: 'A',
    porque: 'O mesmo termo tem significados diferentes, sinal de que há dois contextos. Cada um deve ter o seu modelo, com tradução na fronteira. O Shared Kernel exige acordo a cada mudança, e o Conformist deixa Intimações presa às escolhas de Custas. Separate Ways acabaria com a troca de dados, que é necessária. Um agregado único manteria as equipes acopladas.',
  },
  {
    nivel: 'Difícil', licoes: [14],
    enunciado: 'Considere o método a seguir. Cada caso de teste é uma chamada com um par de valores.',
    codigo: `static int prazo(boolean urgente, boolean sigiloso) {
  int dias = 10;
  if (urgente) dias -= 5;
  if (sigiloso) dias += 2;
  return dias;
}`,
    comando: 'O número mínimo de casos de teste para 100% de cobertura de comandos, de desvios e de caminhos é, respectivamente,',
    alternativas: ['1, 1 e 2.', '1, 2 e 3.', '1, 2 e 4.', '2, 2 e 4.', '2, 4 e 4.'],
    certa: 'C',
    porque: 'O par (true, true) executa todas as instruções, então um caso cobre os comandos. Os desvios pedem também a saída falsa de cada if, o que se resolve com mais um caso, (false, false). Os caminhos são as combinações das duas decisões: 2 × 2 = 4. O valor 3 é a complexidade ciclomática, que conta caminhos independentes, e não todos os caminhos.',
  },
  {
    nivel: 'Difícil', licoes: [15],
    enunciado: 'Uma pesquisa sobre o balcão virtual teve 400 respostas, em notas de 0 a 10. O NPS foi 30, e 20% das respostas foram neutras.',
    comando: 'O número de promotores nessa pesquisa foi',
    alternativas: ['100.', '120.', '160.', '200.', '220.'],
    certa: 'E',
    porque: 'Sem os neutros, promotores e detratores somam 80%. A diferença entre eles é 30, que é o NPS. Logo, os promotores são (80 + 30) ÷ 2 = 55%, e 55% de 400 são 220 pessoas. O valor 100 é o de detratores, que são 25%. O valor 120 toma o próprio NPS como percentual de promotores.',
  },
]

export default treino

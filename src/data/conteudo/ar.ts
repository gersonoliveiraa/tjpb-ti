import { licao, missao, type TrilhaEscrita } from '../construtor'

const trilha: TrilhaEscrita = {
  id: 'ar',
  modulos: [
    {
      titulo: 'Padrões de projeto GoF', tituloCurto: 'Padrões GoF',
      fases: [
        licao({
          titulo: 'Padrões GoF criacionais', rotulo: 'GoF criacionais', incidencia: 'alta', edital: ['AR1'],
          dicas: ['Pergunte o que varia: a família, a classe concreta, a montagem ou a cópia?', 'Repare se a criação é decidida por herança ou por um objeto recebido.'],
          resumo: `
O catálogo da "Gangue dos Quatro" (GoF) reúne **23 padrões**: 5 criacionais, 7 estruturais e 11 comportamentais. Os criacionais tratam de **como os objetos nascem**, para que o cliente não dependa de \`new\` com classe concreta.

| Padrão | Intenção |
| Abstract Factory | criar **famílias** de objetos relacionados sem citar classes concretas |
| Builder | montar um objeto complexo **em etapas**, separando construção e representação |
| Factory Method | definir um método de criação e deixar a **subclasse** decidir a classe concreta |
| Prototype | criar objetos **copiando** uma instância existente |
| Singleton | garantir **uma só instância** e um ponto global de acesso |

## Factory Method e Abstract Factory

| | Factory Method | Abstract Factory |
| Cria | um produto | uma família de produtos que combinam entre si |
| Mecanismo | herança: a subclasse redefine o método | composição: o cliente recebe um objeto fábrica |
| Pista no enunciado | “a subclasse escolhe o que instanciar” | “os componentes devem ser do mesmo conjunto” |

\`\`\`java
interface FabricaDePecas {        // Abstract Factory
  Cabecalho cabecalho();
  Assinatura assinatura();
}
class FabricaPdf implements FabricaDePecas { /* peças em PDF */ }
class FabricaHtml implements FabricaDePecas { /* peças em HTML */ }
\`\`\`

Um método estático com \`switch\` que devolve objetos é a “fábrica simples”. Ela é útil, mas **não está** entre os 23.

## Prototype: rasa ou profunda
- **Cópia rasa**: copia os campos. Se um campo aponta para uma lista, original e clone apontam para a **mesma** lista. É o que \`super.clone()\` faz em Java.
- **Cópia profunda**: copia também os objetos internos.

## Singleton
Construtor privado, atributo estático e método de acesso. Em Java, um \`enum\` com um só elemento resolve bem a concorrência. O custo é o estado global, que atrapalha testes.

> Pegadinha FGV: trocar Builder por Abstract Factory. Builder monta um objeto passo a passo; Abstract Factory entrega vários objetos que combinam.
`,
          lacunas: [
            ['O [[Abstract Factory]] cria famílias de objetos relacionados, enquanto o [[Factory Method]] deixa a subclasse decidir qual classe concreta instanciar.', ['Builder', 'Prototype', 'Singleton']],
            ['O [[Builder]] monta um objeto complexo em etapas e separa a construção da representação final.', ['Prototype', 'Singleton', 'Abstract Factory']],
            ['O [[Prototype]] cria novos objetos copiando uma instância já existente.', ['Builder', 'Singleton', 'Factory Method']],
            ['O catálogo GoF tem 5 padrões criacionais, [[7]] estruturais e [[11]] comportamentais.', ['9', '13', '23']],
            ['Na cópia [[rasa]], original e clone compartilham os objetos internos; na cópia [[profunda]], cada um tem os seus.', ['serial', 'tardia', 'estática']],
            ['class Config {\n  private [[static]] final Config UNICA = new Config();\n  [[private]] Config() { }\n  public static Config obter() { return UNICA; }\n}', ['public', 'protected', 'abstract', 'volatile'], { codigo: true, titulo: 'Singleton em Java' }],
          ],
        }),
        licao({
          titulo: 'Padrões GoF estruturais', rotulo: 'GoF estruturais', incidencia: 'alta', edital: ['AR2'],
          dicas: ['A interface muda, continua a mesma ou fica mais simples?', 'Quatro padrões embrulham outro objeto. A intenção é que os separa.'],
          resumo: `
Os 7 padrões estruturais tratam de **como classes e objetos se combinam** em estruturas maiores.

| Padrão | Intenção |
| Adapter | converter uma interface na que o cliente espera |
| Bridge | separar **abstração** e **implementação** para variarem de forma independente |
| Composite | montar **árvores** e tratar folha e grupo do mesmo jeito |
| Decorator | acrescentar responsabilidade a um objeto em **tempo de execução** |
| Facade | dar uma interface **simples** a um subsistema |
| Flyweight | **compartilhar** objetos pequenos e numerosos para poupar memória |
| Proxy | pôr um substituto que **controla o acesso** ao objeto real |

## Os quatro que mais se confundem

| Padrão | Interface vista pelo cliente | Para quê |
| Adapter | **outra**, a esperada | fazer funcionar o que era incompatível |
| Facade | **nova e menor** | esconder a complexidade de várias classes |
| Decorator | a **mesma** | somar comportamento, em camadas |
| Proxy | a **mesma** | adiar a carga, autorizar, fazer cache, acesso remoto |

\`\`\`java
interface Texto { String gerar(); }

class Selo implements Texto {        // Decorator
  private final Texto t;
  Selo(Texto t) { this.t = t; }
  public String gerar() { return t.gerar() + "*"; }
}
\`\`\`

O decorador **implementa** a interface e **contém** um objeto dela. Por isso dá para empilhar: \`new Selo(new Moldura(base))\`. Para achar a saída, resolva de **dentro para fora**: primeiro a base, depois a moldura e por último o selo. No Java, \`BufferedReader\` em volta de outro \`Reader\` segue essa ideia.

## Detalhes cobrados
- Flyweight separa estado **intrínseco** (compartilhado, dentro do objeto) e **extrínseco** (varia e vem de fora em cada uso).
- Bridge é planejado **antes**, para duas hierarquias crescerem. Adapter costuma entrar **depois**, para ligar o que já existe.
- Tipos de Proxy: virtual (carga tardia), de proteção (permissão) e remoto.

> Pegadinha FGV: chamar de Decorator o objeto que verifica permissão antes de repassar a chamada. Se ele controla o acesso, é Proxy.
`,
          lacunas: [
            ['O [[Adapter]] converte uma interface na que o cliente espera, e o [[Facade]] oferece uma interface simples para um subsistema inteiro.', ['Proxy', 'Composite', 'Flyweight']],
            ['O [[Decorator]] acrescenta responsabilidades a um objeto em tempo de execução, e o [[Proxy]] controla o acesso a ele.', ['Adapter', 'Bridge', 'Composite']],
            ['O [[Composite]] monta árvores e trata o elemento individual e o grupo da mesma forma.', ['Decorator', 'Bridge', 'Facade']],
            ['O [[Bridge]] separa abstração e implementação para que as duas hierarquias variem de forma independente.', ['Adapter', 'Facade', 'Flyweight']],
            ['O [[Flyweight]] compartilha entre muitos objetos o estado [[intrínseco]] para poupar memória.', ['Proxy', 'Composite', 'extrínseco', 'transitório']],
          ],
        }),
        missao({
          titulo: 'Criação e estrutura de objetos', rotulo: 'Criacionais e estruturais', nivel: 'Fácil', dicas: ['Procure no caso a palavra que entrega a intenção: família, etapas, cópia, interface, acesso.'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'O analista Renato projeta um gerador de documentos do TJPB. Cada documento usa cabeçalho, tabela e assinatura, e essas peças têm uma versão para PDF e outra para HTML. O código cliente não pode citar classes concretas nem misturar peças das duas versões.',
              comando: 'Para isso, Renato deve utilizar o padrão',
              alternativas: ['Builder.', 'Prototype.', 'Abstract Factory.', 'Factory Method.', 'Singleton.'],
              certa: 'C',
              porque: 'O caso pede a criação de uma família de objetos que combinam entre si, sem expor as classes concretas. Essa é a intenção do Abstract Factory: uma fábrica para PDF e outra para HTML. O Factory Method trata de um produto por vez, decidido pela subclasse. O Builder monta um único objeto complexo em etapas.',
            },
            {
              licoes: [2],
              enunciado: 'Um sistema do tribunal consulta jurisprudência por meio da interface Buscador, com o método buscar(termo). A equipe comprou uma biblioteca que faz a mesma pesquisa, mas expõe o método find(query, limit). Nem o sistema nem a biblioteca podem ser alterados.',
              comando: 'O padrão de projeto indicado para ligar as duas partes é o',
              alternativas: ['Adapter.', 'Facade.', 'Decorator.', 'Proxy.', 'Composite.'],
              certa: 'A',
              porque: 'O problema é uma interface incompatível com a que o cliente espera. O Adapter implementa Buscador e traduz a chamada para find. Decorator e Proxy mantêm a mesma interface do objeto embrulhado. O Facade simplificaria um subsistema com várias classes, o que não é o caso.',
            },
            {
              licoes: [2],
              enunciado: 'Considere o código Java a seguir.',
              codigo: 'interface Texto { String gerar(); }\n\nclass Base implements Texto {\n  public String gerar() { return "ato"; }\n}\nclass Colchetes implements Texto {\n  private final Texto t;\n  Colchetes(Texto t) { this.t = t; }\n  public String gerar() { return "[" + t.gerar() + "]"; }\n}\nclass Selo implements Texto {\n  private final Texto t;\n  Selo(Texto t) { this.t = t; }\n  public String gerar() { return t.gerar() + "*"; }\n}\n\n// em main:\nTexto x = new Selo(new Colchetes(new Selo(new Base())));\nSystem.out.println(x.gerar());',
              comando: 'A saída impressa será',
              alternativas: ['[ato]', '[ato]*', '[ato]**', '[ato*]', '[ato*]*'],
              certa: 'E',
              porque: 'O código empilha decoradores, e a saída se resolve de dentro para fora. A base gera ato, o Selo interno gera ato*, Colchetes gera [ato*] e o Selo externo acrescenta outro asterisco: [ato*]*. A saída [ato]** só ocorreria se os dois selos estivessem por fora dos colchetes.',
            },
            {
              licoes: [2],
              enunciado: [
                'Relacione os padrões estruturais às respectivas intenções.',
                '1. Flyweight',
                '2. Composite',
                '3. Bridge',
                '4. Facade',
                '( ) Oferecer uma entrada única e simples para um conjunto de classes.',
                '( ) Tratar de maneira uniforme itens isolados e agrupamentos em árvore.',
                '( ) Compartilhar objetos pequenos para reduzir o consumo de memória.',
                '( ) Permitir que abstração e implementação evoluam separadamente.',
              ],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['4 – 1 – 2 – 3.', '4 – 2 – 1 – 3.', '3 – 2 – 1 – 4.', '4 – 2 – 3 – 1.', '2 – 4 – 1 – 3.'],
              certa: 'B',
              porque: 'A entrada simples para um subsistema é o Facade (4). O tratamento uniforme de folhas e grupos é o Composite (2). O compartilhamento para poupar memória é o Flyweight (1). A separação entre abstração e implementação é o Bridge (3).',
            },
            {
              licoes: [1],
              enunciado: 'A classe FiltroDePesquisa tem doze atributos, quase todos opcionais. O construtor com doze parâmetros tornou o código ilegível. A desenvolvedora Lívia quer informar só os atributos necessários, um por chamada, e obter no fim um objeto imutável.',
              comando: 'O padrão criacional que atende Lívia é o',
              alternativas: ['Prototype.', 'Singleton.', 'Factory Method.', 'Builder.', 'Abstract Factory.'],
              certa: 'D',
              porque: 'O Builder monta o objeto em etapas e só entrega o resultado no fim, o que permite atributos opcionais e objeto imutável. O Prototype partiria da cópia de um filtro pronto. O Factory Method e o Abstract Factory decidem qual classe instanciar, e não como preencher muitos atributos.',
            },
            {
              licoes: [2, 1],
              enunciado: 'As afirmativas a seguir sobre padrões GoF estão corretas, à exceção de uma. Assinale-a.',
              alternativas: [
                'O Decorator mantém a interface do objeto que ele envolve.',
                'O Facade converte a interface de uma classe em outra esperada pelo cliente.',
                'O Proxy pode adiar a criação de um objeto caro até o primeiro uso.',
                'O Singleton restringe a classe a uma única instância.',
                'O Flyweight recebe de fora o estado extrínseco a cada uso.',
              ],
              certa: 'B',
              porque: 'Converter uma interface em outra esperada pelo cliente é a intenção do Adapter, e não do Facade. O Facade cria uma interface nova e mais simples para um subsistema. As demais frases descrevem corretamente o Decorator, o Proxy virtual, o Singleton e o Flyweight.',
            },
            {
              licoes: [1],
              enunciado: 'Considere o trecho de código Java a seguir.',
              codigo: 'abstract class Exportacao {\n  protected abstract Arquivo criarArquivo();\n\n  void executar(Dados d) {\n    Arquivo a = criarArquivo();\n    a.escrever(d);\n  }\n}\nclass ExportacaoCsv extends Exportacao {\n  protected Arquivo criarArquivo() { return new ArquivoCsv(); }\n}\nclass ExportacaoXml extends Exportacao {\n  protected Arquivo criarArquivo() { return new ArquivoXml(); }\n}',
              comando: 'O padrão criacional aplicado em criarArquivo() é o',
              alternativas: ['Abstract Factory.', 'Builder.', 'Prototype.', 'Singleton.', 'Factory Method.'],
              certa: 'E',
              porque: 'A superclasse declara o método de criação e cada subclasse decide qual Arquivo instanciar, por herança. Isso é o Factory Method. O Abstract Factory seria um objeto à parte, com vários métodos para criar uma família de produtos. Não há montagem em etapas nem cópia de instância.',
            },
          ],
        }),
        licao({
          titulo: 'Padrões GoF comportamentais', rotulo: 'GoF comportamentais', incidencia: 'alta', edital: ['AR3'],
          dicas: ['Quem decide a troca de comportamento: o cliente ou o próprio objeto?', 'Separe “guardar a ação” de “guardar o estado”.'],
          resumo: `
Os 11 padrões comportamentais tratam de **como os objetos dividem tarefas e conversam**.

| Padrão | Intenção |
| Chain of Responsibility | passar o pedido por uma **fila de tratadores** até um deles atender |
| Command | transformar a **solicitação em objeto**: enfileirar, registrar, desfazer |
| Interpreter | representar uma **gramática** e avaliar suas sentenças |
| Iterator | percorrer uma coleção **sem expor** a estrutura interna |
| Mediator | **centralizar** a conversa entre objetos que não se referenciam |
| Memento | guardar um **retrato do estado** para restaurar depois |
| Observer | relação **um para muitos**: a mudança notifica os dependentes |
| State | mudar o comportamento conforme o **estado interno** |
| Strategy | tornar **algoritmos** intercambiáveis |
| Template Method | fixar o **esqueleto** na superclasse e deixar passos às subclasses |
| Visitor | criar **operações novas** sem alterar as classes dos elementos |

## Strategy e State
O diagrama é igual: um **contexto** delega a uma interface com várias implementações.

| | Strategy | State |
| O que varia | o modo de fazer a tarefa | o comportamento em cada fase da vida do objeto |
| Quem troca | em geral, o cliente | o contexto ou os próprios estados |
| As classes se conhecem? | não | podem conhecer o próximo estado |

\`\`\`java
interface Multa { double calcular(double valor); }   // Strategy
class Cobranca {                                     // contexto
  private Multa multa;
  Cobranca(Multa multa) { this.multa = multa; }
  double total(double v) { return v + multa.calcular(v); }
}
new Cobranca(v -> v * 0.10).total(200);              // 220.0
\`\`\`

## Outras confusões
- **Template Method** varia por **herança**; **Strategy** varia por **composição**. No Template Method pode haver um **gancho** (hook): método com corpo padrão que a subclasse redefine se quiser.
- **Command** guarda a ação; **Memento** guarda o estado.
- **Observer** distribui avisos aos inscritos; **Mediator** coordena colegas nos dois sentidos.
- **Visitor** facilita operação nova, mas dificulta **elemento novo**, que obriga a mudar todos os visitantes.

> Pegadinha FGV: “algoritmos intercambiáveis” aponta para Strategy. Se as etapas são fixas e só alguns passos mudam na subclasse, é Template Method.
`,
          lacunas: [
            ['No [[Strategy]], em geral o cliente escolhe o algoritmo; no [[State]], o comportamento muda com a situação interna do objeto.', ['Template Method', 'Command', 'Visitor']],
            ['O padrão [[Observer]] avisa automaticamente todos os dependentes quando um objeto muda.', ['Memento', 'Command', 'Iterator']],
            ['O [[Template Method]] fixa o esqueleto do algoritmo na superclasse e deixa alguns passos para as subclasses.', ['Strategy', 'Visitor', 'State']],
            ['O [[Command]] transforma a solicitação em objeto, e o [[Memento]] guarda um retrato do estado interno para restaurar depois.', ['State', 'Iterator', 'Interpreter']],
            ['O padrão [[Chain of Responsibility]] passa o pedido por uma sequência de tratadores até que algum o atenda.', ['Mediator', 'Observer', 'Template Method']],
            ['O [[Visitor]] acrescenta operações a uma estrutura sem alterar as classes dos elementos.', ['Iterator', 'Memento', 'Interpreter']],
          ],
        }),
        missao({
          titulo: 'Comportamento e confusões do GoF', rotulo: 'GoF comportamentais em casos', nivel: 'Médio', dicas: ['Em código, ache quem delega, quem herda e quem é copiado.', 'Desconfie de dois padrões com o mesmo desenho: leia a intenção.'],
          questoes: [
            {
              licoes: [3],
              enunciado: 'No sistema de protocolo, a classe Peticao aceita ou recusa as operações editar, assinar e juntar conforme esteja em rascunho, assinada ou juntada. Hoje cada método tem uma cadeia de condicionais. A equipe quer uma classe para cada situação, e essas classes devem elas mesmas definir a situação seguinte da petição.',
              comando: 'O padrão comportamental adequado é o',
              alternativas: ['Strategy.', 'State.', 'Command.', 'Memento.', 'Template Method.'],
              certa: 'B',
              porque: 'O comportamento depende da fase em que o objeto está, e as próprias classes conduzem a transição. Isso caracteriza o State. O Strategy tem desenho igual, mas serve para algoritmos alternativos, em geral escolhidos pelo cliente e que não se conhecem. O Memento só guardaria o estado para restaurar.',
            },
            {
              licoes: [3],
              enunciado: 'Considere o código Java a seguir.',
              codigo: 'abstract class Relatorio {\n  final void emitir() {\n    System.out.print("A");\n    corpo();\n    if (temAssinatura()) System.out.print("S");\n    System.out.print("F");\n  }\n  protected abstract void corpo();\n  protected boolean temAssinatura() { return true; }\n}\nclass Pauta extends Relatorio {\n  protected void corpo() { System.out.print("P"); }\n  protected boolean temAssinatura() { return false; }\n}\nclass Certidao extends Relatorio {\n  protected void corpo() { System.out.print("C"); }\n}\n\n// em main:\nnew Pauta().emitir();\nnew Certidao().emitir();',
              comando: 'A saída impressa será',
              alternativas: ['APSFACSF', 'APFACF', 'PACS', 'APFACSF', 'APSFACF'],
              certa: 'D',
              porque: 'O método emitir() é um Template Method: a ordem é fixa e as subclasses preenchem os passos. Pauta redefine o gancho temAssinatura() para falso e gera APF. Certidao mantém o corpo padrão, que devolve verdadeiro, e gera ACSF. A saída APSFACSF ignora a redefinição feita em Pauta.',
            },
            {
              licoes: [3],
              enunciado: 'A desenvolvedora Bruna precisa que cada ação do usuário no editor de minutas vire um objeto com os métodos executar() e desfazer(). Esses objetos serão enfileirados, gravados em um registro de auditoria e executados mais tarde por outro componente.',
              comando: 'Bruna deve utilizar o padrão',
              alternativas: ['Command.', 'Memento.', 'Observer.', 'Iterator.', 'Visitor.'],
              certa: 'A',
              porque: 'O Command encapsula a solicitação em um objeto, o que permite enfileirar, registrar e desfazer. O Memento também aparece em recursos de desfazer, mas guarda um retrato do estado e não a ação a executar. O Observer distribuiria avisos de mudança, sem representar a ação.',
            },
            {
              licoes: [3],
              enunciado: [
                'Avalie se as afirmativas a seguir, sobre padrões comportamentais, são verdadeiras (V) ou falsas (F).',
                '( ) No Observer, um sujeito notifica vários dependentes quando seu estado muda.',
                '( ) O Mediator reduz as referências diretas entre objetos ao centralizar a comunicação.',
                '( ) No Visitor, incluir uma nova classe de elemento dispensa mudanças nos visitantes existentes.',
                '( ) O Iterator exige que o cliente conheça a estrutura interna da coleção.',
              ],
              comando: 'A sequência correta é',
              alternativas: ['V – F – V – F.', 'F – V – F – V.', 'V – V – V – F.', 'F – V – V – F.', 'V – V – F – F.'],
              certa: 'E',
              porque: 'As duas primeiras descrevem bem o Observer e o Mediator. A terceira é falsa: no Visitor é fácil criar operações, mas um elemento novo obriga a mudar todos os visitantes. A quarta é falsa, porque o Iterator existe para percorrer a coleção sem expor a estrutura interna.',
            },
            {
              licoes: [3],
              enunciado: 'Pedidos de diárias passam pelo chefe imediato, que decide até certo valor. Acima disso, o pedido segue para o diretor e, se preciso, para a presidência. A quantidade e a ordem dos aprovadores mudam com frequência, e quem envia o pedido não deve saber quem vai decidir.',
              comando: 'O padrão que melhor resolve essa necessidade é o',
              alternativas: ['Mediator.', 'Interpreter.', 'Chain of Responsibility.', 'Template Method.', 'Observer.'],
              certa: 'C',
              porque: 'O pedido percorre tratadores encadeados até que um deles o resolva, e o remetente não conhece o responsável final. É a intenção do Chain of Responsibility. O Observer avisaria todos os inscritos, e não um de cada vez. O Template Method fixaria a ordem na superclasse, o que contraria a mudança frequente.',
            },
            {
              licoes: [3],
              enunciado: 'Considere o código Java a seguir.',
              codigo: 'interface Multa { double calcular(double valor); }\n\nclass Cobranca {\n  private Multa multa;\n  Cobranca(Multa multa) { this.multa = multa; }\n  void setMulta(Multa multa) { this.multa = multa; }\n  double total(double valor) { return valor + multa.calcular(valor); }\n}\n\n// em main:\nCobranca c = new Cobranca(v -> v * 0.10);\nSystem.out.println(c.total(200));\nc.setMulta(v -> 15);\nSystem.out.println(c.total(200));',
              comando: 'À luz do padrão Strategy, é correto afirmar que',
              alternativas: [
                'Multa é o contexto, e a segunda linha impressa é 235.0.',
                'Cobranca é a estratégia, e a segunda linha impressa é 215.0.',
                'as lambdas são contextos, e a segunda linha impressa é 235.0.',
                'Cobranca é o contexto, e a segunda linha impressa é 215.0.',
                'Multa é a estratégia, e a segunda linha impressa é 220.0.',
              ],
              certa: 'D',
              porque: 'Cobranca guarda a referência e delega o cálculo: é o contexto. Multa é a interface da estratégia, e cada lambda é uma estratégia concreta. A primeira linha é 220.0. Depois da troca, a multa fixa de 15 incide sobre 200 e o resultado é 215.0, porque o total anterior não se acumula.',
            },
            {
              licoes: [2],
              enunciado: 'Autos digitalizados ocupam centenas de megabytes. O analista Caio criou a classe AutosSobDemanda, que implementa a mesma interface de Autos, confere a permissão do usuário e só carrega o arquivo real na primeira leitura. O código cliente não foi alterado.',
              comando: 'A classe criada por Caio é um exemplo de',
              alternativas: ['Proxy.', 'Decorator.', 'Adapter.', 'Facade.', 'Flyweight.'],
              certa: 'A',
              porque: 'A classe se põe no lugar do objeto real para controlar o acesso e adiar a carga: é um Proxy, ao mesmo tempo de proteção e virtual. O Decorator tem a mesma forma, mas sua intenção é somar comportamento ao resultado. O Adapter mudaria a interface, e aqui ela é a mesma.',
            },
            {
              licoes: [1],
              enunciado: 'Considere o código Java a seguir.',
              codigo: 'class Modelo implements Cloneable {\n  String titulo;\n  List<String> partes = new ArrayList<>();\n  public Modelo clone() {\n    try { return (Modelo) super.clone(); }\n    catch (CloneNotSupportedException e) { throw new AssertionError(e); }\n  }\n}\n\n// em main:\nModelo m = new Modelo();\nm.titulo = "Ofício";\nm.partes.add("corpo");\nModelo c = m.clone();\nc.titulo = "Memorando";\nc.partes.add("anexo");\nSystem.out.println(m.titulo + " " + m.partes.size());',
              comando: 'A saída impressa será',
              alternativas: ['Ofício 1', 'Memorando 1', 'Ofício 2', 'Memorando 2', 'Ofício 0'],
              certa: 'C',
              porque: 'O método super.clone() faz cópia rasa. O campo titulo do clone passa a apontar para outra String, sem afetar o original. Já o campo partes aponta para a mesma lista nos dois objetos, então o item acrescentado pelo clone aparece no original. A saída Ofício 1 exigiria cópia profunda da lista.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Padrões corporativos e inversão de controle', tituloCurto: 'Corporativos e IoC',
      fases: [
        licao({
          titulo: 'Padrões de arquitetura corporativa', rotulo: 'Repository, DTO, Data Mapper', incidencia: 'alta', edital: ['AR4'],
          dicas: ['Onde está o código de banco: no próprio objeto ou fora dele?', 'Pense em quem acompanha as mudanças até a gravação.'],
          resumo: `
Martin Fowler catalogou os padrões de aplicações corporativas (PoEAA). A FGV cobra a **definição curta** de cada um.

| Padrão | Ideia central |
| Active Record | o objeto representa a linha da tabela e **ele mesmo** sabe se gravar e buscar |
| Data Mapper | uma **camada separada** move dados entre objetos e banco, e o domínio não conhece o banco |
| Repository | acesso aos objetos de domínio com cara de **coleção em memória** |
| Unit of Work | registra o que foi criado, alterado e removido e **grava tudo junto** |
| Identity Map | garante **um só objeto** em memória para cada registro lido |
| Lazy Load | carrega o dado relacionado só **quando usado** |
| DTO | objeto **sem regra de negócio** que leva vários dados numa só viagem |
| Service Layer | define a fronteira da aplicação e suas operações |

## Active Record e Data Mapper

\`\`\`java
processo.save();                 // Active Record: o objeto se grava
entityManager.persist(processo); // Data Mapper: outro objeto grava
\`\`\`

Active Record é simples e cabe bem em cadastros. Com regra de negócio complexa, prefira Data Mapper, que deixa o domínio livre. Hibernate e JPA seguem o Data Mapper. O **contexto de persistência** do JPA atua como Unit of Work e Identity Map: rastreia as entidades gerenciadas e grava as mudanças no **flush** ou no commit.

## DAO e Repository
- **DAO** vem do catálogo Core J2EE da Sun, e não do livro de Fowler. Encapsula o acesso à **fonte de dados**, em geral uma tabela, com operações de CRUD.
- **Repository** fala a língua do **domínio**. Pode usar um ou mais DAOs por dentro.

## DTO
Nasceu para diminuir **chamadas remotas**. Também evita expor a entidade na API: só vai o campo que o cliente precisa, sem CPF nem senha por engano.

## MVC
- **Model**: dados e regras.
- **View**: apresentação.
- **Controller**: recebe a entrada, aciona o Model e define a View.

> Pegadinha FGV: dizer que o DTO guarda regra de negócio ou que acessa o banco. Ele só transporta dados.
`,
          lacunas: [
            ['No [[Active Record]], o próprio objeto traz os dados da linha e sabe se gravar; no [[Data Mapper]], uma camada separada faz a tradução entre objetos e banco.', ['Unit of Work', 'Identity Map', 'Service Layer']],
            ['O [[Unit of Work]] registra os objetos criados, alterados e removidos e grava tudo de forma coordenada.', ['Identity Map', 'Active Record', 'Lazy Load']],
            ['O [[Repository]] dá ao domínio um acesso com cara de coleção de objetos em memória.', ['Unit of Work', 'DTO', 'Service Layer']],
            ['O [[DTO]] leva vários dados numa só viagem para reduzir o número de [[chamadas remotas]].', ['DAO', 'Repository', 'regras de negócio', 'colunas da tabela']],
            ['No MVC, o [[Controller]] recebe a entrada do usuário, e a [[View]] apresenta os dados.', ['Model', 'DAO', 'Service Layer']],
            ['No JPA, o contexto de [[persistência]] rastreia as entidades gerenciadas e grava as mudanças no [[flush]] ou no commit.', ['serialização', 'requisição', 'clear', 'detach']],
          ],
        }),
        licao({
          titulo: 'Inversão de controle e injeção de dependência', rotulo: 'IoC, DI e Spring', incidencia: 'alta', edital: ['AR5'],
          dicas: ['A classe cria, pede ou recebe o que precisa?', 'IoC, DI e DIP são três coisas ligadas, mas diferentes.'],
          resumo: `
Na **inversão de controle (IoC)**, o framework chama o seu código e cuida do ciclo de vida dos objetos. É o “não nos ligue, nós ligamos para você”.

A **injeção de dependência (DI)** é uma forma de IoC: a classe **recebe** seus colaboradores prontos, em vez de criá-los com \`new\`.

| Sigla | O que é |
| IoC | princípio geral: o controle do fluxo ou da criação sai do seu código |
| DI | técnica: um agente externo entrega as dependências |
| DIP | o “D” do SOLID: depender de **abstrações**, não de classes concretas |

O **Service Locator** também tira o \`new\` da classe, mas ela precisa **pedir** ao localizador. A dependência fica escondida e o localizador passa a ser mais uma.

## Formas de injeção

| Forma | Observação |
| Construtor | dependência obrigatória, campo \`final\`, objeto nasce completo, fácil de testar. É a preferida |
| Setter | boa para dependência opcional |
| Campo | curta, mas esconde a dependência e dificulta o teste sem contêiner |

\`\`\`java
@Service
class DistribuicaoService {
  private final ProcessoRepository repo;      // interface
  DistribuicaoService(ProcessoRepository repo) { this.repo = repo; }
}
\`\`\`

Com um único construtor, o Spring dispensa \`@Autowired\`. No teste, basta passar uma implementação falsa no \`new\`.

## No contêiner do Spring
- O \`ApplicationContext\` cria, liga e destrói os **beans**.
- Escopo padrão: **singleton**, uma instância **por contêiner**. No escopo **prototype**, cada pedido ao contêiner devolve uma instância nova.
- Dois beans do mesmo tipo deixam a injeção ambígua, e a aplicação falha ao subir. Resolva com \`@Primary\` na definição preferida ou \`@Qualifier("nome")\` no ponto de injeção.
- Dependência circular por construtor impede a criação dos beans. Melhor rever o desenho.

> Pegadinha FGV: tratar o escopo singleton do Spring como o Singleton do GoF. No Spring a unicidade vale por bean e por contêiner; a classe continua com construtor acessível.
`,
          lacunas: [
            ['Com a [[injeção de dependência]], o objeto recebe pronto o colaborador; com o [[Service Locator]], ele mesmo faz o pedido a um registro.', ['herança', 'reflexão', 'Active Record'], { titulo: 'Formas de obter colaboradores' }],
            ['Quando a dependência entra pelo [[construtor]], o campo pode ser final e o objeto já nasce completo.', ['setter', 'campo anotado', 'método estático']],
            ['O DIP manda que módulos de alto nível dependam de [[abstrações]], e não de [[classes concretas]].', ['anotações', 'arquivos XML', 'testes unitários']],
            ['No Spring, o escopo padrão de um bean é [[singleton]]; no escopo [[prototype]], cada pedido ao contêiner devolve uma nova instância.', ['request', 'session', 'application']],
            ['Com dois beans do mesmo tipo, [[@Qualifier]] escolhe um pelo nome no ponto de injeção, e [[@Primary]] marca o preferido na definição.', ['@Scope', '@Lazy', '@Component']],
          ],
        }),
        missao({
          titulo: 'Persistência e dependências', rotulo: 'Corporativos e IoC em casos', nivel: 'Médio', dicas: ['Identifique quem conhece o banco e quem conhece a classe concreta.'],
          questoes: [
            {
              licoes: [4],
              enunciado: 'Em um sistema de execuções penais, a arquiteta Sônia quer que o código de domínio obtenha e guarde objetos Pena como se lidasse com uma coleção em memória, por meio de operações com nomes do negócio, como vencidasEm(data). O mapeamento para tabelas fica escondido atrás dessa abstração.',
              comando: 'O padrão descrito é o',
              alternativas: ['Active Record.', 'Unit of Work.', 'Front Controller.', 'Data Transfer Object.', 'Repository.'],
              certa: 'E',
              porque: 'A interface parecida com coleção, com operações na linguagem do domínio, é a marca do Repository. No Active Record, o próprio objeto Pena teria os métodos de gravar e buscar. O Unit of Work acompanha mudanças para gravá-las juntas. O DTO só transporta dados.',
            },
            {
              licoes: [4],
              enunciado: 'Durante uma requisição, um serviço altera dois objetos, cria um terceiro e remove um quarto. Nenhum comando SQL é escrito no serviço. Ao final, o framework identifica o que mudou e executa todas as gravações de forma coordenada, em uma transação.',
              comando: 'O padrão de Fowler que explica esse acompanhamento de mudanças é o',
              alternativas: ['Identity Map.', 'Unit of Work.', 'Lazy Load.', 'Service Layer.', 'Active Record.'],
              certa: 'B',
              porque: 'O Unit of Work mantém a lista de objetos novos, alterados e removidos e coordena a gravação no fim. O Identity Map aparece junto no JPA, mas serve para que cada registro tenha um só objeto em memória. O Lazy Load adia leituras, e não gravações.',
            },
            {
              licoes: [4],
              enunciado: 'Considere o código a seguir, em que a classe conhece a própria tabela.',
              codigo: 'class Mandado {\n  Long id;\n  LocalDate vencimento;\n\n  boolean vencido() { return vencimento.isBefore(LocalDate.now()); }\n\n  void salvar() { /* INSERT ou UPDATE na tabela mandado */ }\n  void excluir() { /* DELETE na tabela mandado */ }\n  static Mandado buscar(Long id) { /* SELECT na tabela mandado */ }\n}',
              comando: 'O padrão de acesso a dados aplicado é o',
              alternativas: ['Data Mapper.', 'Repository.', 'Data Transfer Object.', 'Active Record.', 'Identity Map.'],
              certa: 'D',
              porque: 'O objeto reúne os dados da linha, a regra de negócio e as operações de banco: é o Active Record. No Data Mapper e no Repository, a classe Mandado não teria SQL, e outro objeto cuidaria da gravação. Um DTO não teria nem a regra vencido() nem o acesso ao banco.',
            },
            {
              licoes: [5],
              enunciado: 'A classe CalculoDeCustas cria internamente seu colaborador com new CustasOracle(). O testador Igor não consegue testá-la sem banco de dados, e a troca de fornecedor exige alterar a classe.',
              comando: 'A mudança que resolve os dois problemas com menor acoplamento é',
              alternativas: [
                'receber no construtor uma interface de custas e deixar o contêiner fornecer a implementação.',
                'tornar CustasOracle um Singleton e obter a instância por método estático na classe.',
                'fazer CalculoDeCustas herdar de CustasOracle para reaproveitar os métodos de consulta.',
                'criar CustasOracle por reflexão, com o nome da classe fixo em uma constante.',
                'mover o new CustasOracle() do construtor para o método que faz o cálculo.',
              ],
              certa: 'A',
              porque: 'Ao depender de uma interface recebida pelo construtor, a classe aceita um dublê no teste e outra implementação na troca de fornecedor. O Singleton e o new em outro método mantêm a dependência da classe concreta. A herança aumenta o acoplamento. A reflexão com nome fixo só esconde a mesma ligação.',
            },
            {
              licoes: [5],
              enunciado: [
                'Sobre inversão de controle, considere as afirmativas a seguir.',
                'I. A injeção de dependência é uma forma de inversão de controle em que os colaboradores são entregues à classe por um agente externo.',
                'II. Com o Service Locator, a classe deixa de criar o colaborador, mas passa a depender do localizador.',
                'III. Injeção de dependência e princípio da inversão de dependência (DIP) são nomes diferentes para a mesma técnica.',
              ],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'III, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'C',
              porque: 'I e II estão corretas. A III confunde técnica e princípio: o DIP manda depender de abstrações, e a injeção é um meio de entregar o objeto. Dá para injetar uma classe concreta, por exemplo, e nesse caso há injeção sem respeito ao DIP.',
            },
            {
              licoes: [5],
              enunciado: 'Em uma aplicação Spring Boot, a interface Notificador tem duas implementações anotadas com @Service: porEmail e porSms. O serviço IntimacaoService recebe um Notificador no construtor, e a aplicação não sobe, com erro de mais de um bean candidato. A intimação deve sair sempre por e-mail, sem mudar a preferência das demais classes.',
              comando: 'O desenvolvedor deve',
              alternativas: [
                'anotar as duas implementações com @Scope("prototype").',
                'anotar o construtor de IntimacaoService com @Transactional.',
                'trocar @Service por @Component nas duas implementações.',
                'declarar as duas implementações com @Primary.',
                'anotar o parâmetro do construtor com @Qualifier("porEmail").',
              ],
              certa: 'E',
              porque: 'O @Qualifier indica pelo nome qual bean usar naquele ponto de injeção, sem afetar outras classes. Mudar o escopo ou trocar @Service por @Component mantém dois candidatos. Marcar as duas implementações com @Primary também deixa o conflito, porque só uma pode ser a preferida.',
            },
            {
              licoes: [4],
              enunciado: 'Um endpoint devolve a entidade JPA Parte em JSON. A resposta expõe CPF e endereço, embora a tela precise só do nome e do tipo da parte. Além disso, qualquer mudança na tabela altera o contrato da API.',
              comando: 'A solução mais adequada é',
              alternativas: [
                'manter a entidade na resposta e trocar a carga dos relacionamentos para EAGER.',
                'copiar os campos necessários para um DTO e devolver esse objeto na resposta.',
                'criar um DAO para a entidade e devolver ao cliente o objeto DAO.',
                'guardar a entidade em um Identity Map e devolver o mapa na resposta.',
                'acrescentar à entidade um método que grava só o nome e o tipo.',
              ],
              certa: 'B',
              porque: 'O DTO leva só os dados que o cliente precisa e separa o contrato da API da estrutura da tabela. A carga EAGER traria ainda mais dados. O DAO é um objeto de acesso a dados e não faz sentido como resposta. O Identity Map é um mecanismo interno de memória.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Serviços: SOA, REST e microsserviços', tituloCurto: 'Serviços',
      fases: [
        licao({
          titulo: 'SOA e serviços SOAP', rotulo: 'SOA, SOAP, WSDL e BPEL', incidencia: 'alta', edital: ['AR6'],
          dicas: ['Descrever, localizar, orquestrar e proteger: cada tarefa tem sua sigla.', 'A proteção vale para o canal ou para a mensagem?'],
          resumo: `
**SOA** organiza sistemas como **serviços** com contrato bem definido, que podem ser reutilizados por várias aplicações.

## Princípios
Baixo **acoplamento**, **contrato** padronizado, abstração, autonomia, reuso, composição, ausência de estado e facilidade de descoberta. A linguagem e a plataforma de cada serviço são livres.

- **ESB** (barramento): roteia, transforma dados e faz a mediação entre protocolos diferentes.
- **Orquestração**: um processo central comanda as chamadas. A linguagem típica é o **BPEL**.
- **Coreografia**: cada serviço sabe quando agir, sem maestro.

## As siglas

| Sigla | Papel |
| SOAP | protocolo de mensagens em XML |
| WSDL | **descreve** o serviço: operações, formatos e endereço |
| UDDI | **registro** para publicar e localizar serviços |
| BPEL | **orquestra** serviços em um processo executável |
| XSD | define os tipos de dados em XML |

## Envelope SOAP

\`\`\`xml
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope">
  <soap:Header><!-- opcional: segurança, roteamento --></soap:Header>
  <soap:Body><!-- obrigatório: pedido, resposta ou Fault --></soap:Body>
</soap:Envelope>
\`\`\`

O erro viaja no elemento **Fault**, dentro do **Body**. O SOAP não depende do HTTP: pode ir por JMS ou SMTP.

## WSDL 1.1
- Parte abstrata: \`types\`, \`message\` e \`portType\` (as operações).
- Parte concreta: \`binding\` (protocolo e formato) e \`service\` com \`port\` (endereço).
- No WSDL 2.0, \`portType\` virou \`interface\` e \`port\` virou \`endpoint\`.

## WS-Security
Vai no **Header** e protege a **mensagem**: tokens de identidade (usuário e senha, X.509, SAML), assinatura XML e cifra XML. A proteção vale de **ponta a ponta**, mesmo com intermediários. Já o **TLS** protege o **canal** entre dois pontos: cada intermediário que encerra a conexão vê o conteúdo.

> Pegadinha FGV: usar WSDL para ordenar chamadas. O WSDL descreve um serviço; quem define o fluxo entre serviços é o BPEL.
`,
          lacunas: [
            ['Na mensagem SOAP, o [[Header]] é opcional, o [[Body]] é obrigatório e o erro viaja no elemento [[Fault]].', ['Binding', 'Port', 'Types', 'Trailer']],
            ['O [[WSDL]] descreve operações, formatos e endereço do serviço, e o [[BPEL]] define a ordem das chamadas em um processo.', ['UDDI', 'XSD', 'WS-Security']],
            ['O [[WS-Security]] protege a própria mensagem de ponta a ponta, enquanto o [[TLS]] protege só o canal entre dois pontos.', ['UDDI', 'BPEL', 'WSDL']],
            ['Na [[orquestração]], um processo central comanda as chamadas; na [[coreografia]], cada serviço sabe quando agir.', ['serialização', 'replicação', 'virtualização']],
            ['No WSDL 1.1, o [[portType]] reúne as operações abstratas, e o [[binding]] liga essas operações a um protocolo concreto.', ['types', 'message', 'service']],
            ['O [[ESB]] roteia mensagens, transforma dados e faz a mediação entre protocolos.', ['UDDI', 'XSD', 'WSDL']],
          ],
        }),
        licao({
          titulo: 'REST e maturidade de Richardson', rotulo: 'REST e Richardson', incidencia: 'alta', edital: ['AR6'],
          dicas: ['O que o servidor lembra entre duas chamadas?', 'Suba os níveis: endereço, verbo, link.'],
          resumo: `
**REST** é um **estilo de arquitetura**, descrito por Roy Fielding. Não é protocolo nem formato: a resposta pode ser JSON, XML ou outro tipo.

## As restrições
1. **Cliente-servidor**: separa a interface do armazenamento de dados.
2. **Stateless**: cada requisição leva **tudo** o que o servidor precisa. A sessão fica no cliente.
3. **Cache**: a resposta diz se pode ser reaproveitada.
4. **Interface uniforme**: recursos com URI, manipulação por representações, mensagens autodescritivas e hipermídia (HATEOAS).
5. **Sistema em camadas**: o cliente não sabe se fala com o servidor final, um proxy ou um gateway.
6. **Código sob demanda**: o servidor envia código ao cliente. É a única **opcional**.

## Modelo de maturidade de Richardson

| Nível | O que aparece |
| 0 | um só endereço, HTTP usado como túnel |
| 1 | **recursos**, cada um com sua URI |
| 2 | **verbos e códigos** HTTP com o sentido correto |
| 3 | **hipermídia**: a resposta traz links com as próximas ações |

Muita API chamada de REST para no nível 2. Para Fielding, a hipermídia do nível 3 é condição para ser REST.

## Verbos

| Método | Seguro | Idempotente |
| GET, HEAD | sim | sim |
| PUT, DELETE | não | sim |
| POST, PATCH | não | não garantido |

**Idempotente**: repetir o pedido deixa o servidor no **mesmo estado** que enviá-lo uma vez. Por isso o cliente pode reenviar um PUT após queda da rede.

## Códigos mais cobrados
- \`201 Created\` com \`Location\`; \`202 Accepted\` para tarefa ainda em andamento; \`204 No Content\`.
- \`400\` pedido malformado; \`401\` sem autenticação válida; \`403\` sem permissão; \`404\` não encontrado; \`409\` conflito; \`429\` excesso de pedidos.
- \`500\` erro interno; \`503\` serviço indisponível.

\`\`\`json
{ "id": 15, "situacao": "concluso",
  "_links": { "movimentos": { "href": "/processos/15/movimentos" } } }
\`\`\`

> Pegadinha FGV: achar que usar JSON e vários verbos já leva ao nível 3. Sem links que guiem o cliente, a API está no nível 2.
`,
          lacunas: [
            ['Na restrição [[stateless]], cada requisição traz tudo o que o servidor precisa, sem sessão guardada entre chamadas.', ['cache', 'sistema em camadas', 'cliente-servidor']],
            ['A única restrição opcional é [[código sob demanda]].', ['cache', 'interface uniforme', 'sistema em camadas'], { titulo: 'Restrições do REST' }],
            ['No modelo de Richardson, o nível 1 introduz [[recursos]], o nível 2 usa [[verbos e códigos HTTP]] e o nível 3 acrescenta [[hipermídia]].', ['sessões', 'filas', 'contratos WSDL']],
            ['Uma resposta HATEOAS traz [[links]] com as próximas ações possíveis.', ['tokens', 'esquemas XSD', 'cookies']],
            ['O [[PUT]] substitui o recurso inteiro e pode ser repetido sem novo efeito; o [[POST]] pode criar outro recurso a cada repetição.', ['GET', 'HEAD', 'DELETE']],
            ['A criação de um recurso responde [[201 Created]] e informa a nova URI no cabeçalho [[Location]].', ['204 No Content', '409 Conflict', 'Accept', 'ETag']],
          ],
        }),
        missao({
          titulo: 'SOA, SOAP e REST', rotulo: 'Web services em casos', nivel: 'Médio', dicas: ['Em troca HTTP, olhe a URI, o verbo, o código e procure links.'],
          questoes: [
            {
              licoes: [6],
              enunciado: 'Um serviço SOAP de emissão de guias recebe um pedido com número de processo inexistente. O serviço precisa informar a falha ao consumidor da forma prevista no protocolo.',
              comando: 'O servidor deve incluir na mensagem de resposta o elemento',
              alternativas: ['Fault, dentro do Header.', 'Error, dentro do Body.', 'Fault, fora do Envelope.', 'Fault, dentro do Body.', 'Error, dentro do Header.'],
              certa: 'D',
              porque: 'O SOAP define o elemento Fault para erros, e ele é transportado no Body do envelope. O Header é opcional e leva dados de controle, como segurança. Não há elemento Error na especificação, e nada pode ficar fora do Envelope, que é a raiz da mensagem.',
            },
            {
              licoes: [6],
              enunciado: 'Mensagens SOAP com dados sigilosos saem do TJPB, passam por um barramento mantido por terceiro e chegam a outro tribunal. O barramento encerra a conexão TLS e abre outra. A equipe exige que o terceiro não consiga ler nem alterar o conteúdo sem que o destino perceba.',
              comando: 'Para isso, a equipe deve adotar',
              alternativas: [
                'WS-Security, com assinatura e cifra aplicadas à mensagem.',
                'TLS com autenticação mútua entre cada par de servidores.',
                'UDDI, com registro privado e consulta autenticada.',
                'WSDL, com binding separado para dados sigilosos.',
                'BPEL, com processo que ignora o barramento.',
              ],
              certa: 'A',
              porque: 'O WS-Security protege a própria mensagem, então o conteúdo segue cifrado e assinado ao passar pelo intermediário. O TLS, mesmo mútuo, protege só cada trecho: ao encerrar a conexão, o barramento vê o texto aberto. UDDI, WSDL e BPEL cuidam de registro, descrição e fluxo, e não de sigilo.',
            },
            {
              licoes: [7],
              enunciado: 'Analise as trocas HTTP a seguir, representativas de toda a API.',
              codigo: 'POST /processos            -> 201 Created\n                              Location: /processos/15\n\nGET /processos/15          -> 200 OK\n                              {"id": 15, "situacao": "concluso"}\n\nDELETE /processos/99       -> 404 Not Found',
              comando: 'No modelo de maturidade de Richardson, essa API está no',
              alternativas: [
                'nível 0, pois usa o HTTP apenas como transporte.',
                'nível 1, pois tem recursos, mas um único verbo.',
                'nível 2, pois usa verbos e códigos, mas não traz hipermídia.',
                'nível 3, pois o corpo da resposta usa o formato JSON.',
                'nível 3, pois emprega mais de um verbo do HTTP.',
              ],
              certa: 'C',
              porque: 'Há recursos com URI própria e uso correto de verbos e códigos, o que caracteriza o nível 2. As representações não trazem links com as próximas ações possíveis, exigência do nível 3. Formato JSON e variedade de verbos não levam ao nível 3. No nível 0 haveria um único endereço para tudo.',
            },
            {
              licoes: [7],
              enunciado: 'Uma API guarda na memória do servidor o filtro de pesquisa do usuário, e as chamadas seguintes dependem dele. Com três servidores atrás de um balanceador, parte das chamadas falha porque cai em um servidor que não conhece o filtro.',
              comando: 'A restrição REST violada é a que determina',
              alternativas: [
                'sistema em camadas, em que o cliente ignora os intermediários.',
                'código sob demanda, em que o servidor envia código ao cliente.',
                'cache, em que a resposta informa se pode ser reaproveitada.',
                'cliente-servidor, em que interface e dados ficam separados.',
                'ausência de estado, em que cada requisição se basta.',
              ],
              certa: 'E',
              porque: 'A restrição stateless exige que cada requisição leve tudo o que é preciso para ser atendida. Com o filtro na própria chamada, qualquer servidor responde. As camadas estão presentes e não causam a falha: o problema é o estado preso a um servidor.',
            },
            {
              licoes: [6],
              enunciado: [
                'Relacione os elementos da pilha de web services às respectivas funções.',
                '1. UDDI',
                '2. WSDL',
                '3. BPEL',
                '( ) Descreve as operações, os formatos de mensagem e o endereço do serviço.',
                '( ) Define o fluxo de um processo que invoca vários serviços.',
                '( ) Permite publicar e localizar serviços em um registro.',
              ],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['1 – 2 – 3.', '2 – 3 – 1.', '2 – 1 – 3.', '3 – 2 – 1.', '3 – 1 – 2.'],
              certa: 'B',
              porque: 'O WSDL (2) é o contrato que descreve o serviço. O BPEL (3) orquestra chamadas a vários serviços em um processo executável. O UDDI (1) é o registro para publicação e descoberta. A troca mais comum é atribuir ao WSDL a definição do fluxo.',
            },
            {
              licoes: [7],
              enunciado: 'O cliente HTTP de um aplicativo reenvia automaticamente a requisição quando a conexão cai antes da resposta. Não há chave de idempotência nem outro controle de repetição no servidor.',
              comando: 'Pela semântica dos métodos HTTP, o reenvio automático é seguro quanto à duplicação de efeitos em',
              alternativas: [
                'POST /processos/10/movimentos',
                'POST /guias/88/pagamentos',
                'PATCH /contas/7, com a instrução de somar 50 ao saldo',
                'PUT /processos/10/classe, com a classe completa no corpo',
                'POST /processos/10/peticoes',
              ],
              certa: 'D',
              porque: 'O PUT substitui o recurso pelo conteúdo enviado. Repeti-lo deixa o mesmo estado, então é idempotente. Cada POST pode criar outro movimento, pagamento ou petição. O PATCH não tem garantia de idempotência, e somar 50 duas vezes muda o resultado.',
            },
            {
              licoes: [6],
              enunciado: [
                'Avalie se as afirmativas a seguir, sobre SOA, são verdadeiras (V) ou falsas (F).',
                '( ) O contrato do serviço permite que o consumidor o utilize sem conhecer sua implementação.',
                '( ) Um ESB exige que todos os serviços ligados a ele usem o mesmo protocolo.',
                '( ) Na orquestração, um processo central comanda a ordem das chamadas aos serviços.',
              ],
              comando: 'A sequência correta é',
              alternativas: ['V – F – V.', 'V – V – F.', 'F – F – V.', 'V – F – F.', 'F – V – V.'],
              certa: 'A',
              porque: 'O contrato esconde a implementação e reduz o acoplamento. A segunda é falsa: uma das funções do ESB é fazer a mediação entre protocolos e formatos diferentes. A terceira descreve bem a orquestração, em contraste com a coreografia, que não tem comando central.',
            },
          ],
        }),
        licao({
          titulo: 'Microsserviços e decomposição', rotulo: 'Saga, Outbox e Strangler Fig', incidencia: 'alta', edital: ['AR7'],
          dicas: ['Sem transação única, como desfazer o que já foi confirmado?', 'Banco e mensageria são dois sistemas: o que acontece se um deles falhar no meio?'],
          resumo: `
**Microsserviços** são serviços pequenos, com **implantação independente**, organizados em torno do negócio. Ganha-se autonomia e escala por partes. Paga-se com rede, consistência eventual e operação mais difícil.

## Como decompor
- Por **capacidade de negócio**: distribuição, custas, intimações.
- Por **subdomínio** do DDD, com um contexto delimitado para cada serviço.
- Evite separar por camada técnica (serviço de tela, serviço de banco): toda mudança atravessaria todos.

## Banco por serviço
Cada serviço é dono dos seus dados. Os outros chegam a eles pela **API** ou por **eventos**, nunca por \`JOIN\` direto. Para consultas que juntam dados, há duas saídas: **composição de API** (um componente chama os serviços e monta a resposta) ou uma **visão de leitura** mantida por eventos (CQRS).

## Saga
Sequência de **transações locais**. Se uma falha, executam-se **transações compensatórias** para as etapas já confirmadas, em geral na ordem inversa. Não há bloqueio global nem isolamento entre sagas.

| Coordenação | Como funciona |
| Coreografia | cada serviço reage a eventos dos outros |
| Orquestração | um orquestrador manda comandos e trata as falhas |

## Outbox
Gravar no banco e publicar na mensageria são **duas escritas**: uma pode falhar sem a outra. No Outbox, o evento é gravado em uma **tabela do mesmo banco, na mesma transação**. Depois, um processo o publica, por consulta periódica ou leitura do log do banco (CDC). Como pode publicar duas vezes, o consumidor deve ser **idempotente**.

## Strangler Fig
Troca o legado **aos poucos**. Uma fachada recebe as chamadas e desvia as funções já migradas para os serviços novos, até o legado sumir.

## Resiliência
- **Circuit breaker**: fechado deixa passar; aberto falha rápido; meio aberto libera poucas chamadas de teste.
- **Bulkhead**: separa recursos para que uma falha não derrube o resto.
- **Service discovery**: registra e localiza as instâncias.

> Pegadinha FGV: dizer que a saga faz rollback. O que já teve commit não volta: é compensado por outra transação.
`,
          lacunas: [
            ['O padrão [[Saga]] encadeia transações locais e, se uma falha, executa [[transações compensatórias]].', ['Outbox', 'Bulkhead', 'bloqueios globais', 'cópias de segurança']],
            ['O padrão [[Strangler Fig]] substitui o legado aos poucos, desviando chamadas para os serviços novos.', ['Saga', 'Circuit Breaker', 'Bulkhead']],
            ['No [[Outbox]], o evento é gravado em tabela na mesma transação do dado e publicado depois por outro processo.', ['Saga', 'Bulkhead', 'Strangler Fig']],
            ['O [[circuit breaker]] aberto falha rápido; no estado [[meio aberto]], libera poucas chamadas de teste.', ['bulkhead', 'service discovery', 'fechado', 'suspenso']],
            ['Decompor por [[capacidade de negócio]] segue o que a organização faz, e não as [[camadas técnicas]] do sistema.', ['linha de código', 'tamanho de equipe', 'réplicas de leitura']],
          ],
        }),
        licao({
          titulo: 'API gateway, BFF, service mesh e serverless', rotulo: 'Gateway, mesh e serverless', incidencia: 'média', edital: ['AR8'],
          dicas: ['O tráfego vem de fora ou corre entre os serviços?', 'Quem cuida do servidor e quanto tempo o processo vive?'],
          resumo: `
## API gateway
**Porta de entrada** única para os clientes externos. Faz roteamento, autenticação, limite de requisições, encerramento de TLS e, se preciso, agrega respostas. Deve ficar **sem regra de negócio** e em alta disponibilidade, para não virar ponto único de falha.

## BFF (Backend for Frontend)
Um back-end de apresentação **para cada tipo de cliente**: um para o app móvel, outro para o portal web. Cada um entrega só os dados da sua tela e costuma ser mantido pela equipe do front-end. Evita um gateway único cheio de exceções.

## Service mesh
Camada de infraestrutura para a comunicação **entre serviços**.

| Plano | Papel |
| Dados | proxies que **interceptam** o tráfego, muitas vezes como **sidecar** ao lado de cada serviço |
| Controle | **distribui** configuração, certificados e políticas aos proxies |

Oferece mTLS, novas tentativas, tempo limite, divisão de tráfego e telemetria **sem mudar o código** do serviço. O Istio, com proxy Envoy, é o exemplo mais citado. Há também modos sem sidecar.

| | API gateway | Service mesh |
| Tráfego | norte-sul (entra e sai) | leste-oeste (entre serviços) |
| Foco | expor e proteger APIs | comunicação interna confiável |

Os dois se completam.

## Serverless
O provedor cuida dos servidores, escala sozinho e cobra pelo **uso**. Há servidor, mas ele não é problema seu.

- **FaaS**: funções acionadas por **eventos** (HTTP, fila, arquivo novo). Podem escalar até **zero**.
- **BaaS**: serviços prontos, como autenticação e banco gerenciado.
- **Sem estado**: a instância pode sumir. O que precisa durar vai para banco, cache ou armazenamento externo.
- **Cold start**: atraso da primeira chamada depois de um tempo parado, enquanto o ambiente é criado. Reduz-se com instâncias provisionadas ou pacote menor.
- Há **tempo máximo** de execução. Tarefa longa e carga constante costumam sair melhor em contêiner.

> Pegadinha FGV: dar ao service mesh a tarefa de publicar APIs para parceiros. Isso é do API gateway.
`,
          lacunas: [
            ['O [[API gateway]] é a porta de entrada dos clientes externos; o [[service mesh]] cuida da comunicação interna.', ['message broker', 'config server', 'container registry'], { titulo: 'Entrada e malha de serviços' }],
            ['No padrão [[BFF]], cada tipo de cliente tem seu próprio back-end de apresentação.', ['CQRS', 'DTO', 'ESB'], { titulo: 'Back-ends por cliente' }],
            ['Na malha, o plano de [[dados]] intercepta o tráfego com proxies, e o plano de [[controle]] distribui a configuração.', ['negócio', 'auditoria', 'apresentação']],
            ['Em FaaS, a primeira chamada depois de um período ocioso pode sofrer [[cold start]].', ['deadlock', 'split brain', 'retry storm']],
            ['A função deve ser [[sem estado]], e o que precisa durar vai para um [[serviço externo]].', ['monolítica', 'com sessão local', 'atributo estático', 'disco da instância'], { titulo: 'Funções como serviço' }],
            ['O tráfego que entra e sai da plataforma é o [[norte-sul]], e o que corre entre os serviços é o [[leste-oeste]].', ['centro-borda', 'topo-base', 'origem-destino']],
          ],
        }),
        missao({
          titulo: 'Microsserviços na prática', rotulo: 'Saga, Outbox, BFF e mesh', nivel: 'Difícil', dicas: ['Marque o que já teve commit antes da falha.', 'Pergunte de onde vem o tráfego e quem é o dono do dado.'],
          questoes: [
            {
              licoes: [8],
              enunciado: 'No leilão judicial eletrônico, uma saga orquestrada executa três transações locais, em serviços com bancos próprios: 1) reservar o bem; 2) cobrar o arrematante; 3) emitir o auto de arrematação. As duas primeiras foram confirmadas, e a terceira falhou de forma definitiva.',
              comando: 'O orquestrador deve',
              alternativas: [
                'executar um ROLLBACK distribuído, que reverte os commits nos três bancos.',
                'manter bloqueados os registros das etapas 1 e 2 até que a etapa 3 funcione.',
                'acionar o estorno da cobrança e a liberação da reserva do bem.',
                'acionar o estorno da cobrança e conservar a reserva, que já foi confirmada.',
                'repetir a saga desde o início, com nova reserva e nova cobrança.',
              ],
              certa: 'C',
              porque: 'Na saga, o que já teve commit é desfeito por transações compensatórias: estornar a cobrança e liberar a reserva. Não existe rollback de transação confirmada, e a saga não mantém bloqueio global. Conservar a reserva deixaria o bem preso, e repetir tudo geraria cobrança em dobro.',
            },
            {
              licoes: [8],
              enunciado: 'O serviço de custas grava a guia no PostgreSQL e, em seguida, publica o evento GuiaPaga no Kafka. Em uma queda entre as duas operações, a guia ficou paga no banco e nenhum outro serviço soube disso.',
              comando: 'Para que todo pagamento confirmado gere o evento, sem transação distribuída, a equipe deve',
              alternativas: [
                'publicar o evento antes de gravar a guia e ignorar falhas do banco.',
                'aumentar o número de partições do tópico que recebe o evento.',
                'dar aos demais serviços acesso de leitura à tabela de guias.',
                'publicar o evento dentro da transação e fazer o commit no final.',
                'gravar o evento em uma tabela, na transação da guia, e publicá-lo depois por outro processo.',
              ],
              certa: 'E',
              porque: 'É o padrão Outbox: guia e evento entram na mesma transação local, e um processo separado publica o que estiver pendente. Publicar dentro da transação não resolve, porque o Kafka não participa do commit do banco: um rollback deixaria um evento falso. Publicar antes tem o mesmo defeito. Ler a tabela alheia quebra a posse dos dados.',
            },
            {
              licoes: [8],
              enunciado: 'Um sistema monolítico de vinte anos não pode parar. A gestora Teresa quer migrá-lo em partes: uma fachada receberá todas as chamadas e enviará aos serviços novos apenas as funções já migradas. O restante continuará no sistema antigo até que ele possa ser desligado.',
              comando: 'Essa estratégia corresponde ao padrão',
              alternativas: ['Bulkhead.', 'Strangler Fig.', 'Saga.', 'Circuit Breaker.', 'Outbox.'],
              certa: 'B',
              porque: 'O Strangler Fig troca o legado de forma gradual, com uma fachada que desvia as chamadas à medida que as funções são migradas. O Bulkhead isola recursos para conter falhas. O Circuit Breaker interrompe chamadas a um serviço com problema. Saga e Outbox tratam de consistência de dados.',
            },
            {
              licoes: [9],
              enunciado: 'O portal web do tribunal exibe a ficha completa do processo. O app móvel precisa de poucos campos e faz hoje seis chamadas para montar uma tela. As equipes dos dois clientes pedem mudanças conflitantes na mesma camada de APIs de apresentação.',
              comando: 'A solução arquitetural mais indicada é',
              alternativas: [
                'criar um back-end de apresentação para cada cliente, no padrão BFF.',
                'instalar um service mesh para reunir as chamadas do app.',
                'fazer o app consultar diretamente o banco de cada serviço.',
                'converter os serviços internos em funções serverless.',
                'aplicar o padrão Saga às seis chamadas feitas pelo app.',
              ],
              certa: 'A',
              porque: 'O BFF dá a cada cliente um back-end que agrega e recorta os dados da sua tela, com evolução independente. O service mesh cuida do tráfego interno e não monta respostas para telas. O acesso direto ao banco rompe o encapsulamento. A Saga coordena escritas em vários serviços, e aqui o caso é de leitura.',
            },
            {
              licoes: [9],
              enunciado: [
                'Sobre service mesh, considere as afirmativas a seguir.',
                'I. Os proxies do plano de dados interceptam o tráfego, e o plano de controle distribui a eles políticas e certificados.',
                'II. A malha tem como foco o tráfego leste-oeste, enquanto o API gateway atende sobretudo o tráfego norte-sul.',
                'III. Para ativar mTLS entre serviços em uma malha com sidecars, é preciso alterar o código de cada serviço.',
              ],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'III, apenas.', 'I e II, apenas.', 'I, II e III.'],
              certa: 'D',
              porque: 'I e II descrevem bem a divisão de planos e o foco de cada componente. A III é falsa: quem estabelece o mTLS são os proxies, com certificados distribuídos pelo plano de controle. O serviço segue falando com o proxy local sem mudança de código.',
            },
            {
              licoes: [9],
              enunciado: 'Uma função serverless de consulta de prazos responde em 80 ms durante o expediente. A primeira chamada da manhã, depois de horas sem uso, leva 4 segundos. As chamadas seguintes voltam ao tempo normal.',
              comando: 'A medida que ataca a causa desse atraso é',
              alternativas: [
                'aumentar o tempo máximo de execução da função.',
                'guardar o resultado das consultas no disco da instância.',
                'manter instâncias provisionadas e já inicializadas.',
                'ampliar o período de retenção dos registros de log.',
                'reduzir o limite de execuções simultâneas da função.',
              ],
              certa: 'C',
              porque: 'O atraso é o cold start: sem uso, a plataforma recolhe as instâncias e precisa criar o ambiente na chamada seguinte. Manter instâncias prontas evita essa criação. O tempo máximo maior só permite esperar mais. O disco da instância some com ela, e log e limite de simultaneidade não afetam a inicialização.',
            },
            {
              licoes: [8],
              enunciado: 'Os serviços de Processos e de Custas têm bancos separados. A corregedoria pede uma tela, muito acessada, que liste processos com suas custas em aberto e aceite alguns segundos de defasagem. Chamar os dois serviços a cada acesso ficou lento.',
              comando: 'Respeitando o padrão de banco por serviço, a equipe deve',
              alternativas: [
                'criar um usuário de banco que faça JOIN entre as duas bases.',
                'manter uma visão de leitura própria, atualizada pelos eventos dos dois serviços.',
                'unir os dois bancos e conservar os serviços separados.',
                'gravar as custas também no banco de Processos, por chave estrangeira.',
                'usar transação distribuída para ler os dois bancos ao mesmo tempo.',
              ],
              certa: 'B',
              porque: 'A visão de leitura alimentada por eventos responde rápido e aceita a defasagem informada, sem acesso direto às tabelas alheias. O JOIN entre bases e a união dos bancos recriam o acoplamento que o padrão evita. Chave estrangeira não funciona entre bancos de serviços distintos. A transação distribuída tornaria a leitura ainda mais lenta.',
            },
            {
              licoes: [8],
              enunciado: 'As afirmativas a seguir sobre microsserviços estão corretas, à exceção de uma. Assinale-a.',
              alternativas: [
                'A saga coreografada dispensa um componente central de coordenação.',
                'O Bulkhead separa recursos para conter o alcance de uma falha.',
                'A decomposição por subdomínio aproveita os contextos delimitados do DDD.',
                'O relay do Outbox pode publicar o mesmo evento mais de uma vez.',
                'O circuit breaker meio aberto libera de uma vez todo o tráfego represado.',
              ],
              certa: 'E',
              porque: 'No estado meio aberto, o circuit breaker deixa passar só algumas chamadas de teste. Se elas funcionam, ele fecha; se falham, volta a abrir. As demais frases estão certas, inclusive a do Outbox: uma queda entre publicar e marcar como publicado leva a reenvio, e por isso o consumidor precisa ser idempotente.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Eventos e mensageria', tituloCurto: 'Eventos',
      fases: [
        licao({
          titulo: 'Arquitetura orientada a eventos', rotulo: 'EDA, event sourcing e CQRS', incidencia: 'média', edital: ['AR9'],
          dicas: ['Pedido ou fato consumado?', 'Se a mensagem chegar duas vezes, o que acontece com o dado?'],
          resumo: `
Na **EDA**, um serviço publica o que aconteceu e outros reagem. O **produtor não conhece** os consumidores. Isso reduz o acoplamento e permite incluir novos interessados sem mexer em quem publica.

| | Comando | Evento |
| Sentido | “faça isto” | “isto aconteceu” |
| Nome | verbo no imperativo: EmitirGuia | fato no passado: GuiaEmitida |
| Destino | em geral, um responsável | zero, um ou vários interessados |
| Pode ser recusado? | sim | não, já ocorreu |

O preço é a **consistência eventual** e o rastreio mais difícil do fluxo.

## Event sourcing
Em vez de guardar só o estado atual, guarda a **sequência de eventos**, em registro que **só recebe acréscimos**. O estado sai da reaplicação dos eventos, na ordem.

- Vantagens: histórico completo, auditoria e possibilidade de reconstruir o passado.
- **Snapshot**: retrato do estado em certa versão. Parte-se dele e aplicam-se só os eventos **posteriores**.
- Correção se faz com **evento novo**, e não editando o antigo.

Exemplo: snapshot na versão 10 com saldo 500. Eventos 11 (+80) e 12 (−30). Saldo atual: 500 + 80 − 30 = **550**.

## CQRS
Separa o **modelo de escrita** (comandos) do **modelo de leitura** (consultas). Cada lado pode ter estrutura e escala próprias.

- CQRS **não exige** event sourcing, embora combinem bem.
- **Não exige** dois bancos. Quando há dois, a leitura pode ficar alguns instantes atrasada.

## Garantias de entrega

| Garantia | Risco |
| At-most-once | pode **perder**, não repete |
| At-least-once | não perde, pode **repetir** |
| Exactly-once | sem perda nem repetição, mas só dentro de limites definidos |

A opção mais comum é at-least-once com **consumidor idempotente**: grava-se o identificador da mensagem na **mesma transação** do efeito. Se o identificador já existe, a mensagem repetida é descartada.

> Pegadinha FGV: afirmar que CQRS obriga a usar event sourcing ou bancos separados. São decisões independentes.
`,
          lacunas: [
            ['Um [[comando]] pede que algo seja feito e pode ser recusado; um [[evento]] registra algo que já ocorreu.', ['snapshot', 'tópico', 'consumidor']],
            ['No [[event sourcing]], o estado atual é obtido pela reaplicação da sequência de fatos gravados.', ['CQRS', 'cache-aside', 'two-phase commit']],
            ['O [[CQRS]] separa o modelo que altera os dados do modelo que os consulta.', ['event sourcing', 'BFF', 'Outbox']],
            ['Na garantia [[at-least-once]], a mensagem pode chegar repetida; na [[at-most-once]], pode se perder.', ['exactly-once', 'read-committed', 'first-in-first-out']],
            ['O consumidor [[idempotente]] recebe a mesma mensagem duas vezes sem duplicar o efeito.', ['síncrono', 'durável', 'exclusivo']],
            ['O [[snapshot]] evita reler todo o histórico para reconstruir o estado.', ['offset', 'tópico', 'comando']],
          ],
        }),
        licao({
          titulo: 'Kafka e RabbitMQ', rotulo: 'Kafka e RabbitMQ', incidencia: 'alta', edital: ['AR10'],
          dicas: ['No Kafka, conte partições antes de contar consumidores.', 'No RabbitMQ, ninguém publica direto na fila: olhe a exchange e o binding.'],
          resumo: `
## Kafka: um registro distribuído
- O **tópico** se divide em **partições**. A **ordem só vale dentro da partição**.
- Mensagens com a **mesma chave** caem na mesma partição, enquanto o número de partições não mudar.
- **Offset** é a posição na partição. O grupo grava até onde leu.
- Ler **não apaga**: a mensagem fica pelo tempo de **retenção** e pode ser relida.
- **Consumer group** clássico: cada partição vai para **um só** consumidor do grupo. Consumidor a mais fica **ocioso**. Grupos diferentes recebem, cada um, todas as mensagens.

| acks | O produtor espera |
| 0 | ninguém |
| 1 | a gravação no líder |
| all | todas as réplicas em sincronia (ISR) |

O padrão atual é \`acks=all\` com produtor idempotente. Com \`min.insync.replicas=2\`, a escrita é **recusada** se sobrar só uma réplica em sincronia. Desde a versão 4.0, o Kafka usa só o **KRaft**, sem ZooKeeper.

## RabbitMQ: um roteador de mensagens
O produtor publica na **exchange**, que encaminha às **filas** conforme os **bindings**.

| Exchange | Encaminha para |
| direct | binding com chave **igual** |
| topic | binding cujo **padrão** casa com a chave |
| fanout | **todas** as filas ligadas |
| headers | comparação de cabeçalhos |

Na topic, a chave tem palavras separadas por ponto: \`*\` vale **uma** palavra e \`#\` vale **zero ou mais**. Assim, \`pb.*.urgente\` casa com \`pb.civel.urgente\`, mas não com \`pb.urgente\`.

## Confirmações
- **ack**: processada, a fila pode apagar. Consumidor que cai sem ack devolve a mensagem.
- **nack** ou **reject**: com \`requeue=true\`, volta à fila; com \`requeue=false\`, é descartada ou vai para a **DLX**.
- **DLX** (dead letter exchange): recebe a mensagem recusada sem requeue, vencida por TTL, expulsa por limite da fila ou que passou do limite de entregas em fila quorum.
- Para não perder: **publisher confirms**, fila **durável**, mensagem **persistente** e ack manual.
- **Prefetch**: limite de mensagens entregues e ainda sem ack.

> Pegadinha FGV: devolver à fila, com requeue, uma mensagem que sempre falha. Ela volta sem parar. Mande para a DLX.
`,
          lacunas: [
            ['No Kafka, a ordem é garantida dentro de cada [[partição]], e a posição da mensagem nela é o [[offset]].', ['tópico', 'broker', 'binding']],
            ['Em um consumer group clássico, cada partição é lida por [[um só]] consumidor, e os excedentes ficam [[ociosos]].', ['todo', 'mais de um', 'replicados', 'duplicados']],
            ['No produtor, [[acks=all]] espera as réplicas em sincronia, e [[acks=1]] espera só o líder.', ['acks=0', 'acks=2', 'acks=none']],
            ['A exchange [[fanout]] copia a mensagem para todas as filas ligadas, e a [[direct]] exige chave igual à do binding.', ['topic', 'headers', 'dead letter']],
            ['Na exchange topic, [[*]] vale exatamente uma palavra, e [[#]] vale zero ou mais.', ['?', '%', '+']],
            ['Recusar com [[requeue=false]] envia a mensagem para a [[DLX]], se a fila tiver uma configurada.', ['requeue=true', 'autoAck=true', 'ISR', 'TTL']],
          ],
        }),
        missao({
          titulo: 'Eventos, Kafka e RabbitMQ', rotulo: 'Mensageria em casos', nivel: 'Difícil', dicas: ['Desenhe partições e consumidores no papel.', 'Case o padrão do binding palavra por palavra.'],
          questoes: [
            {
              licoes: [11],
              enunciado: 'Um tópico Kafka tem 4 partições. O consumer group G1, do tipo clássico, tem 6 consumidores ativos, e o G2 tem 2. Todos assinam apenas esse tópico.',
              comando: 'Nesse cenário, é correto afirmar que',
              alternativas: [
                'dois consumidores de G1 ficam ociosos, e G2 recebe todas as mensagens.',
                'os seis consumidores de G1 leem, e dois deles dividem uma partição.',
                'G1 e G2 repartem as mensagens, e cada uma vai para um só grupo.',
                'dois consumidores de G1 ficam ociosos, e G2 lê só duas partições.',
                'o Kafka cria mais duas partições para atender todo o grupo G1.',
              ],
              certa: 'A',
              porque: 'Em um grupo clássico, cada partição tem um só consumidor. Com 4 partições, dois dos seis de G1 ficam sem trabalho. Os grupos são independentes: G2 recebe todas as mensagens, com duas partições para cada consumidor. O Kafka não cria partições por causa do tamanho do grupo.',
            },
            {
              licoes: [11],
              enunciado: 'Uma exchange do tipo topic no RabbitMQ tem quatro filas ligadas pelos bindings a seguir. Um produtor publica uma mensagem com a routing key pb.campina.civel.urgente.',
              codigo: 'fila Q1 -> pb.*.civel\nfila Q2 -> pb.#\nfila Q3 -> *.campina.*.urgente\nfila Q4 -> #.criminal.#',
              comando: 'A mensagem será entregue',
              alternativas: ['apenas à fila Q2.', 'às filas Q1 e Q2.', 'às filas Q1, Q2 e Q3.', 'às filas Q2 e Q3.', 'às quatro filas.'],
              certa: 'D',
              porque: 'O padrão pb.# aceita qualquer chave iniciada por pb. Em *.campina.*.urgente, cada asterisco vale uma palavra: pb e civel. Q1 não casa, porque pb.*.civel exige três palavras e a chave tem quatro. Q4 exige a palavra criminal, que não aparece.',
            },
            {
              licoes: [10],
              enunciado: 'A conta judicial 77 usa event sourcing. O repositório tem um snapshot e os eventos a seguir.',
              codigo: 'v1  Depositado   100\nv2  Depositado   150\nv3  Retirado      50\n--- snapshot na v3: saldo = 200\nv4  Depositado    50\nv5  Retirado      80\nv6  Depositado    10',
              comando: 'O saldo atual, reconstruído a partir do snapshot, é',
              alternativas: ['130', '180', '200', '340', '380'],
              certa: 'B',
              porque: 'O snapshot já resume os eventos v1 a v3. Aplicam-se só os posteriores: 200 + 50 − 80 + 10 = 180. O valor 200 ignora os eventos recentes. O valor 380 soma o snapshot com o histórico inteiro e conta duas vezes os três primeiros eventos.',
            },
            {
              licoes: [10],
              enunciado: 'Um serviço consome a fila de alvarás com garantia at-least-once e efetua o pagamento. Depois de pagar, caiu antes de confirmar a mensagem. Ao voltar, recebeu a mesma mensagem e pagou de novo.',
              comando: 'A correção que elimina o pagamento em dobro sem abrir risco de perda é',
              alternativas: [
                'confirmar a mensagem assim que ela chega, antes do pagamento.',
                'aumentar o número de consumidores para reduzir o tempo na fila.',
                'gravar o id da mensagem na transação do pagamento e descartar repetidas.',
                'reduzir o tempo de vida da mensagem para que ela expire na fila.',
                'publicar cada alvará em duas filas e pagar quando as duas coincidirem.',
              ],
              certa: 'C',
              porque: 'O consumidor precisa ser idempotente. Com o identificador gravado na mesma transação do pagamento, a repetição é reconhecida e descartada. Confirmar antes de pagar troca o problema: uma queda perderia o alvará, como em at-most-once. Mais consumidores ou tempo de vida menor não evitam a reentrega.',
            },
            {
              licoes: [11],
              enunciado: 'Em uma fila clássica do RabbitMQ, uma mensagem com JSON inválido faz o consumidor lançar exceção. O código responde com nack e requeue=true. A mensagem volta à fila, é entregue de novo, falha outra vez e o ciclo consome toda a CPU.',
              comando: 'Para tirar a mensagem do ciclo e guardá-la para análise, a equipe deve',
              alternativas: [
                'mudar a fila para durável e a mensagem para persistente.',
                'ativar publisher confirms no serviço que publica a mensagem.',
                'trocar a exchange da fila de direct para fanout.',
                'aumentar o prefetch do consumidor que lança a exceção.',
                'recusar com requeue=false e configurar uma DLX na fila.',
              ],
              certa: 'E',
              porque: 'Com requeue=false, a mensagem recusada segue para a dead letter exchange e pode ser estudada sem travar a fila. Durabilidade, persistência e publisher confirms protegem contra perda, e não contra mensagem defeituosa. Mais prefetch só entregaria mais mensagens de uma vez.',
            },
            {
              licoes: [11],
              enunciado: 'Os eventos de um mesmo processo judicial (autuado, distribuído, concluso) devem ser tratados na ordem em que foram publicados. Processos diferentes podem ser tratados em paralelo. O tópico Kafka tem 12 partições, e hoje as mensagens são enviadas sem chave.',
              comando: 'Para atender ao requisito, o produtor deve',
              alternativas: [
                'usar o número do processo como chave das mensagens.',
                'usar o tipo do evento como chave das mensagens.',
                'enviar as mensagens com acks=0 para manter o ritmo.',
                'dobrar o número de partições do tópico para 24.',
                'gerar uma chave aleatória para cada mensagem enviada.',
              ],
              certa: 'A',
              porque: 'O Kafka garante ordem só dentro da partição, e mensagens com a mesma chave vão para a mesma partição. Com o número do processo como chave, a ordem de cada processo se mantém e o paralelismo continua. A chave pelo tipo de evento espalharia os eventos de um processo por partições diferentes.',
            },
            {
              licoes: [10],
              enunciado: [
                'Avalie se as afirmativas a seguir, sobre CQRS, são verdadeiras (V) ou falsas (F).',
                '( ) O modelo usado para gravar pode ser diferente do modelo usado para consultar.',
                '( ) A adoção de CQRS obriga a guardar o estado como sequência de eventos.',
                '( ) O lado de leitura pode apresentar dados com algum atraso.',
                '( ) A separação só existe se houver um banco de dados físico para cada lado.',
              ],
              comando: 'A sequência correta é',
              alternativas: ['V – V – V – F.', 'F – F – V – V.', 'V – F – F – V.', 'V – F – V – F.', 'F – V – F – V.'],
              certa: 'D',
              porque: 'O CQRS separa os modelos de escrita e de leitura, e a leitura pode ter consistência eventual. A segunda é falsa: event sourcing combina com CQRS, mas não é obrigatório. A quarta é falsa, porque a separação pode ser só de modelos e classes, sobre o mesmo banco.',
            },
            {
              licoes: [11],
              enunciado: 'Um tópico Kafka tem fator de replicação 3 e min.insync.replicas=2. O produtor usa acks=all. Dois dos três brokers com réplicas de uma partição caem, e a réplica restante, que estava em sincronia, é a líder.',
              comando: 'Ao enviar uma nova mensagem para essa partição, o produtor',
              alternativas: [
                'recebe a confirmação, pois o líder gravou a mensagem.',
                'recebe a confirmação, mas a mensagem fica só em memória.',
                'recebe erro, pois há menos réplicas em sincronia que o mínimo.',
                'recebe erro, pois acks=all exige as três réplicas ativas.',
                'tem a mensagem desviada para outra partição do tópico.',
              ],
              certa: 'C',
              porque: 'Com acks=all, a escrita só é aceita se o número de réplicas em sincronia for ao menos min.insync.replicas. Restou uma, e o mínimo é duas, então a gravação é recusada. Não é preciso ter as três ativas: com duas em sincronia, a escrita funcionaria. A confirmação só pelo líder corresponde a acks=1.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Desenho do domínio e métricas', tituloCurto: 'Domínio e métricas',
      fases: [
        licao({
          titulo: 'Arquitetura Limpa e hexagonal', rotulo: 'Clean e portas e adaptadores', incidencia: 'média', edital: ['AR11'],
          dicas: ['Olhe os imports: para que lado eles apontam?', 'Quem é dono da interface: quem usa ou quem implementa?'],
          resumo: `
A **Arquitetura Limpa** (Robert C. Martin) separa a regra de negócio dos detalhes técnicos. Banco, web e framework são **detalhes** e ficam na borda.

## As camadas, de dentro para fora

| Camada | Conteúdo |
| Entidades | regras de negócio **da organização** |
| Casos de uso | regras **da aplicação**: o passo a passo de cada operação |
| Adaptadores de interface | controladores, apresentadores, gateways: **convertem** formatos |
| Frameworks e drivers | banco, web, dispositivos, bibliotecas |

## Regra de dependência
O código-fonte só pode depender de algo **mais interno**. Nada de dentro cita nome de classe, função ou formato de fora. O número de camadas pode variar; a regra, não.

## E quando o caso de uso precisa do banco?
O **fluxo de execução** vai para fora, mas a **dependência de código** aponta para dentro. O caso de uso **declara a interface**, e a camada externa a **implementa**. É o princípio da inversão de dependência.

\`\`\`java
package casosdeuso;
public interface ProcessoRepository { Processo buscar(String numero); }

package infra;
import casosdeuso.ProcessoRepository;       // aponta para dentro
class ProcessoRepositoryJpa implements ProcessoRepository { /* ... */ }
\`\`\`

Pelas fronteiras passam **estruturas simples** (DTO), e não a linha do banco nem a entidade do ORM.

## Arquitetura hexagonal
Também chamada de **portas e adaptadores**, de Alistair Cockburn.

- **Porta**: interface que pertence ao **núcleo**.
- **Adaptador**: liga a porta a uma tecnologia.
- Lado **condutor** (primário): **aciona** o núcleo. Ex.: controlador REST, tela, teste automatizado.
- Lado **conduzido** (secundário): é **acionado** pelo núcleo. Ex.: repositório em PostgreSQL, envio de e-mail.

As duas têm o mesmo objetivo: testar a regra de negócio **sem** banco nem servidor web e trocar a tecnologia sem mexer no centro.

> Pegadinha FGV: colocar a interface do repositório na camada de infraestrutura. Assim o caso de uso importaria algo de fora e a regra seria quebrada.
`,
          lacunas: [
            ['Pela regra de dependência, o código-fonte só aponta para [[dentro]], rumo às regras de [[alto]] nível.', ['fora', 'baixo', 'médio']],
            ['No centro ficam as [[entidades]], e logo em volta delas os [[casos de uso]].', ['bibliotecas', 'telas', 'controladores', 'frameworks']],
            ['Na visão hexagonal, a [[porta]] é a interface que pertence ao núcleo, e o [[adaptador]] a liga a uma tecnologia.', ['entidade', 'barramento', 'agregado'], { titulo: 'Núcleo e borda' }],
            ['O controlador REST é adaptador [[condutor]], pois aciona o núcleo; o repositório em PostgreSQL é adaptador [[conduzido]].', ['central', 'abstrato', 'genérico']],
            ['O caso de uso declara a [[interface]] do repositório, e a camada externa fornece a [[implementação]].', ['tabela', 'tela', 'entidade']],
          ],
        }),
        licao({
          titulo: 'Domain-Driven Design', rotulo: 'DDD estratégico e tático', incidencia: 'alta', edital: ['AR12'],
          dicas: ['O objeto importa por quem ele é ou pelo que ele vale?', 'Antes de responder, veja quem tem permissão para mudar o agregado.'],
          resumo: `
O **DDD** (Eric Evans) põe o **modelo do domínio** no centro e aproxima desenvolvedores e especialistas do negócio.

## Estratégico: dividir o problema
- **Linguagem onipresente**: os mesmos termos na conversa, no modelo e no **código**.
- **Bounded context**: fronteira em que cada termo tem **um só** significado. “Parte” pode ser uma coisa em Custas e outra em Intimações.
- **Subdomínios**: principal (diferencial da organização), de suporte (necessário, mas sem diferencial) e genérico (igual em todo lugar, pode ser comprado).

| Relação entre contextos | Ideia |
| Shared Kernel | parte do modelo **compartilhada** e mudada de comum acordo |
| Customer/Supplier | o cliente negocia suas necessidades com o fornecedor |
| Conformist | aceita o modelo do outro **como é** |
| Anticorruption Layer | **traduz** o modelo do outro para proteger o seu |
| Open Host Service | protocolo aberto e estável para vários consumidores |
| Separate Ways | não integrar |

## Tático: montar o modelo

| Elemento | Característica |
| Entidade | tem **identidade** que continua a mesma, ainda que os atributos mudem |
| Objeto de valor | definido **só pelos atributos**; imutável, se troca por inteiro |
| Agregado | grupo tratado como **unidade de consistência** |
| Raiz do agregado | **única** porta de entrada; garante as invariantes |
| Repositório | recupera e guarda **agregados** |
| Fábrica | cria agregados complexos já válidos |
| Serviço de domínio | operação que não cabe em uma entidade ou valor |
| Evento de domínio | fato passado, **imutável** |

## Regras do agregado
1. Objetos de fora só guardam referência à **raiz**.
2. Um agregado cita outro pelo **identificador**.
3. Em geral, uma transação altera **um** agregado; o resto se acerta por eventos.
4. Prefira agregados **pequenos**.

> Pegadinha FGV: tratar bounded context como sinônimo de subdomínio. Subdomínio é parte do problema; bounded context é fronteira da solução.
`,
          lacunas: [
            ['O [[bounded context]] é a fronteira dentro da qual cada termo do modelo tem um só significado.', ['agregado', 'subdomínio genérico', 'shared kernel']],
            ['A [[entidade]] tem identidade que se mantém no tempo; o [[objeto de valor]] é definido só pelos atributos.', ['fábrica', 'repositório', 'serviço de domínio']],
            ['De fora, só se guarda referência à [[raiz do agregado]], que garante as [[invariantes]].', ['entidade interna', 'fábrica', 'credenciais', 'migrações']],
            ['A [[camada anticorrupção]] traduz o modelo de outro sistema para não contaminar o seu.', ['linguagem onipresente', 'fábrica', 'raiz do agregado']],
            ['O subdomínio [[principal]] traz o diferencial da organização, e o [[genérico]] pode ser comprado pronto.', ['compartilhado', 'conformista', 'anêmico']],
            ['O evento de domínio é [[imutável]] e recebe nome no [[passado]].', ['editável', 'futuro', 'imperativo']],
          ],
        }),
        licao({
          titulo: 'Métricas de qualidade de código', rotulo: 'Complexidade, cobertura, defeitos', incidencia: 'média', edital: ['AR13'],
          dicas: ['Conte decisões, não linhas.', 'Na densidade, confira a unidade do tamanho.'],
          resumo: `
## Complexidade ciclomática (McCabe)
Mede o número de **caminhos independentes** do código. Três contas chegam ao mesmo valor:

1. V(G) = E − N + 2, com E arestas e N nós, para um grafo conexo.
2. V(G) = número de **decisões simples + 1**.
3. V(G) = número de regiões do grafo plano.

Contam como decisão: \`if\`, \`for\`, \`while\`, cada \`case\` e o operador ternário. O \`else\` **não** soma. Muitas ferramentas também somam cada \`&&\` e \`||\`.

\`\`\`java
int f(int a, int b) {
  if (a > 0) b++;            // +1
  for (int i = 0; i < b; i++) // +1
    if (i == a) return i;    // +1
  return b;
}                            // V(G) = 3 + 1 = 4
\`\`\`

O valor também indica quantos testes bastam para cobrir um **conjunto básico** de caminhos. McCabe sugeriu 10 como limite por módulo.

## Densidade de defeitos
**Densidade = defeitos ÷ tamanho**, em geral por KLOC (mil linhas) ou por ponto de função.

Exemplo: 30 defeitos em 20.000 linhas dão 30 ÷ 20 = **1,5 defeito por KLOC**. Serve para comparar módulos de tamanhos diferentes.

## Cobertura de testes

| Cobertura | O que foi exercitado |
| Comandos | cada instrução executada ao menos uma vez |
| Desvios (branches) | cada saída verdadeira e falsa das decisões |
| Caminhos | cada combinação de caminhos |

100% de desvios garante 100% de comandos. O contrário **não** vale: um \`if\` sem \`else\`, testado só com verdadeiro, cobre os comandos e deixa a saída falsa de fora. Cobertura alta mostra código **executado**, e não ausência de defeitos.

## Acoplamento e coesão
Procura-se **baixo acoplamento** e **alta coesão**.

- **Aferente (Ca)**: quantos dependem do módulo.
- **Eferente (Ce)**: de quantos ele depende.
- **Instabilidade** = Ce ÷ (Ca + Ce). Perto de 0 é estável; perto de 1 é instável.

Ex.: Ca = 6 e Ce = 2 dão 2 ÷ 8 = 0,25.

> Pegadinha FGV: somar 1 pelo \`else\` ou esquecer o +1 do final. Quatro decisões simples dão complexidade 5.
`,
          lacunas: [
            ['Na fórmula de McCabe para um grafo conexo, V(G) = arestas − nós + [[2]].', ['0', '1', '3']],
            ['Um método com seis decisões simples tem complexidade ciclomática [[7]].', ['5', '6', '12']],
            ['Um módulo com 18 defeitos em 12.000 linhas tem densidade de [[1,5]] defeito por KLOC.', ['0,67', '6', '2,16']],
            ['Cobrir 100% dos [[desvios]] garante cobrir 100% dos [[comandos]], mas o contrário não vale.', ['requisitos', 'defeitos', 'usuários']],
            ['O acoplamento [[aferente]] conta quem depende do módulo; o [[eferente]] conta de quem ele depende.', ['temporal', 'lógico', 'cíclico']],
            ['O bom desenho busca [[baixo]] acoplamento e [[alta]] coesão.', ['alto', 'baixa', 'nula']],
          ],
        }),
        licao({
          titulo: 'Métricas de entrega e de satisfação', rotulo: 'DORA, MTTR, bugs e NPS', incidencia: 'média', edital: ['AR14', 'AR15'],
          dicas: ['Separe o que mede velocidade do que mede problema.', 'No NPS, quem deu 7 ou 8 não entra na conta de subtrair.'],
          resumo: `
## MTTR
**Tempo médio de reparo** (ou de recuperação) = soma dos tempos de recuperação ÷ número de falhas. Três quedas de 20, 40 e 90 minutos: 150 ÷ 3 = **50 minutos**.

## Métricas DORA
O programa DORA mede o desempenho da entrega de software. O modelo ficou famoso com quatro métricas e, desde 2024, tem **cinco**, em dois fatores.

| Métrica | O que mede | Fator |
| Prazo para alterações (change lead time) | do **commit** até a produção | vazão |
| Frequência de implantação | quantas vezes se publica em produção | vazão |
| Tempo de recuperação de implantação com falha | da falha da implantação até voltar ao normal | vazão |
| Taxa de falha de mudança | % de implantações que exigem intervenção imediata | instabilidade |
| Taxa de retrabalho de implantação | % de implantações **não planejadas**, feitas por causa de incidente em produção | instabilidade |

## O que mudou
- Em **2023**, o MTTR do DORA virou failed deployment recovery time. Agora conta só a falha **causada por uma mudança em produção**. Queda de energia no data center não entra.
- Em **2024**, entrou a taxa de retrabalho, e o tempo de recuperação passou para o fator vazão.
- Textos antigos, e muitas provas, ainda falam em quatro métricas, com MTTR e taxa de falha como medidas de **estabilidade**.

Taxa de falha: 6 implantações com problema em 50 dão 6 ÷ 50 = **12%**.

## Bugs relatados
- **Defeito escapado**: passou pelos testes e apareceu em produção.
- **Taxa de reabertura**: correções que não resolveram.
- **Severidade** é o impacto técnico; **prioridade** é a urgência de corrigir.
- O total sozinho engana: mais usuários geram mais relatos. Compare por versão, tamanho ou número de usuários.

## Satisfação do usuário

| Índice | Conta |
| NPS | % de **promotores** (9 e 10) − % de **detratores** (0 a 6) |
| CSAT | respostas satisfeitas ÷ total de respostas |

No NPS, notas 7 e 8 são **neutras**: contam no total, mas não na subtração. O índice vai de −100 a +100. Com 60% de promotores e 15% de detratores, o NPS é **45**.

> Pegadinha FGV: contar o prazo para alterações desde o pedido do usuário. Na definição do DORA, ele começa no commit.
`,
          lacunas: [
            ['Quatro incidentes que somaram 6 horas de reparo dão MTTR de [[1,5 hora]].', ['24 horas', '4 horas', '40 minutos']],
            ['O DORA renomeou o MTTR para failed deployment [[recovery]] time e passou a contar só falhas causadas por [[mudança em produção]].', ['lead', 'rework', 'queda de energia', 'erro do usuário']],
            ['Na classificação atual, a taxa de falha de mudança e a taxa de [[retrabalho]] de implantação medem [[instabilidade]].', ['reabertura', 'vazão', 'cobertura']],
            ['O NPS é o percentual de [[promotores]] menos o percentual de [[detratores]].', ['neutros', 'usuários ativos', 'chamados abertos']],
            ['O prazo para alterações do DORA vai do [[commit]] até a [[produção]].', ['requisito', 'homologação', 'orçamento']],
            ['O defeito [[escapado]] é o que passou pelos testes e apareceu em produção.', ['reaberto', 'duplicado', 'rejeitado']],
          ],
        }),
        missao({
          titulo: 'Domínio e métricas', rotulo: 'Clean, DDD e cálculos', nivel: 'Difícil', dicas: ['Nas contas, escreva a fórmula antes de substituir os valores.', 'No desenho, siga a direção dos imports e das referências.'],
          questoes: [
            {
              licoes: [12],
              enunciado: 'Em um projeto que segue a Arquitetura Limpa, o revisor encontrou o código a seguir.',
              codigo: 'package casosdeuso;\n\nimport infra.ProcessoRepositoryPostgres;\n\npublic class DistribuirProcesso {\n  private final ProcessoRepositoryPostgres repo;\n\n  public DistribuirProcesso(ProcessoRepositoryPostgres repo) {\n    this.repo = repo;\n  }\n}',
              comando: 'Para respeitar a regra de dependência e manter o caso de uso alheio ao banco, deve-se',
              alternativas: [
                'mover DistribuirProcesso para infra, junto da classe que ele usa.',
                'declarar em casosdeuso uma interface de repositório e implementá-la em infra.',
                'declarar em infra uma interface de repositório e importá-la em casosdeuso.',
                'criar ProcessoRepositoryPostgres com new dentro de DistribuirProcesso.',
                'trocar o import pelo nome completo da classe na declaração do campo.',
              ],
              certa: 'B',
              porque: 'O caso de uso não pode citar nada mais externo. Com a interface no pacote dele, a infraestrutura passa a depender de dentro, e o import se inverte. Na visão hexagonal, a interface é a porta e a classe do Postgres é o adaptador conduzido. Deixar a interface em infra mantém a dependência para fora. Mover o caso de uso leva a regra de negócio para a borda.',
            },
            {
              licoes: [15],
              enunciado: 'A secretaria de TI vai adotar as métricas de entrega do programa DORA, na classificação em vigor desde 2024.',
              comando: 'Sobre essas métricas, é correto afirmar que',
              alternativas: [
                'o prazo para alterações começa no registro do pedido do usuário e termina na produção.',
                'a taxa de falha de mudança mede vazão, ao lado da frequência de implantação.',
                'o tempo de recuperação inclui paradas sem relação com mudança, como falta de energia.',
                'a frequência de implantação conta também as publicações em homologação.',
                'a taxa de retrabalho mede implantações não planejadas, motivadas por incidente em produção.',
              ],
              certa: 'E',
              porque: 'A taxa de retrabalho entrou em 2024 e compõe o fator instabilidade, com a taxa de falha de mudança. O prazo para alterações começa no commit. O antigo MTTR foi renomeado e restrito a falhas causadas por implantação, então falta de energia não conta. A frequência considera a publicação em produção.',
            },
            {
              licoes: [13],
              enunciado: 'No modelo do sistema de execuções, Pena é a raiz de um agregado que contém objetos Remicao. Uma regra diz que o total de dias remidos não pode passar da pena restante. Um desenvolvedor criou uma tela que carrega um objeto Remicao direto do banco, altera os dias e salva.',
              comando: 'Segundo o DDD, a alteração deve ser feita',
              alternativas: [
                'por um repositório próprio de Remicao, com a regra repetida na tela.',
                'por um serviço de aplicação que grave em Remicao e depois recalcule a pena.',
                'por uma fábrica de Remicao, que devolva o objeto já alterado para a tela.',
                'por uma operação de Pena, que confere a regra antes de aceitar a mudança.',
                'por um evento de domínio editado pela tela e reaplicado sobre Remicao.',
              ],
              certa: 'D',
              porque: 'A raiz é a única porta de entrada do agregado e responde pelas invariantes. Por isso a mudança passa por um método de Pena. Um repositório de Remicao ou um serviço que grave direto nela contorna a raiz e permite estado inválido. Eventos de domínio são imutáveis, e a fábrica serve para criar.',
            },
            {
              licoes: [13],
              enunciado: 'O novo sistema de precatórios precisa consumir um cadastro antigo, de outro órgão, com nomes e estruturas confusos. A equipe não pode influenciar esse cadastro e decidiu que os conceitos dele não entrarão no seu modelo. Toda troca de dados será convertida em um ponto único.',
              comando: 'No mapa de contextos, a relação adotada é',
              alternativas: ['Shared Kernel.', 'Conformist.', 'Anticorruption Layer.', 'Separate Ways.', 'Customer/Supplier.'],
              certa: 'C',
              porque: 'A Anticorruption Layer traduz o modelo externo e impede que ele contamine o seu. No Conformist, a equipe adotaria o modelo do outro como é. O Shared Kernel e o Customer/Supplier exigem acordo entre as equipes, o que o caso exclui. No Separate Ways, não haveria integração.',
            },
            {
              licoes: [14],
              enunciado: 'Considere o método Java a seguir. Conte uma decisão para cada if, for e while.',
              codigo: 'static int triar(int[] prazos, int limite) {\n  int urgentes = 0;\n  for (int p : prazos) {\n    if (p < 0) {\n      continue;\n    } else if (p <= limite) {\n      urgentes++;\n    }\n  }\n  while (urgentes > 100) {\n    urgentes -= 100;\n  }\n  return urgentes;\n}',
              comando: 'A complexidade ciclomática do método é',
              alternativas: ['5', '6', '7', '8', '9'],
              certa: 'A',
              porque: 'Há quatro decisões: o for, o primeiro if, o if que vem depois do else e o while. A complexidade é 4 + 1 = 5. O else em si não cria decisão, então quem o soma chega a 6. O continue e o return final também não contam.',
            },
            {
              licoes: [14],
              enunciado: 'No último semestre, o módulo Alfa teve 24 defeitos em 48.000 linhas de código, e o módulo Beta teve 18 defeitos em 12.000 linhas.',
              comando: 'Com base na densidade de defeitos por KLOC, é correto concluir que',
              alternativas: [
                'Alfa tem 2,0 e Beta tem 0,67, então Alfa é o mais crítico.',
                'Alfa tem 0,5 e Beta tem 1,5, então Beta tem o triplo da densidade.',
                'Alfa tem 24 e Beta tem 18, então Alfa tem um terço a mais.',
                'Alfa tem 0,5 e Beta tem 0,15, então Alfa é o mais crítico.',
                'Alfa tem 5,0 e Beta tem 15,0, então Beta tem o triplo da densidade.',
              ],
              certa: 'B',
              porque: 'Densidade é defeitos divididos pelo tamanho em mil linhas. Alfa: 24 ÷ 48 = 0,5. Beta: 18 ÷ 12 = 1,5, três vezes maior, embora tenha menos defeitos no total. Os valores 2,0 e 0,67 saem da divisão invertida. Comparar 24 com 18 ignora o tamanho dos módulos.',
            },
            {
              licoes: [15],
              enunciado: 'Em um mês, a equipe do PJe local fez 40 implantações em produção. Quatro delas causaram falha e exigiram intervenção imediata. Os tempos de recuperação foram de 30, 90, 45 e 75 minutos.',
              comando: 'O tempo médio de recuperação e a taxa de falha de mudança foram, respectivamente,',
              alternativas: ['24 minutos e 10%.', '60 minutos e 4%.', '40 minutos e 10%.', '60 minutos e 10%.', '240 minutos e 4%.'],
              certa: 'D',
              porque: 'A soma dos tempos é 240 minutos. Dividida por 4 falhas, dá 60 minutos. A taxa de falha é 4 ÷ 40 = 10%. O valor de 4% confunde a quantidade de falhas com o percentual. O total de 240 minutos ainda não é a média.',
            },
            {
              licoes: [15],
              enunciado: 'Uma pesquisa com 200 usuários do novo portal perguntou, de 0 a 10, se recomendariam o serviço. O resultado: 110 deram nota 9 ou 10; 50 deram nota 7 ou 8; e 40 deram nota de 0 a 6.',
              comando: 'O NPS do portal é',
              alternativas: ['15', '20', '25', '30', '35'],
              certa: 'E',
              porque: 'Os promotores são 110 ÷ 200 = 55% e os detratores são 40 ÷ 200 = 20%. O NPS é 55 − 20 = 35. As notas 7 e 8 são neutras: entram no total de respostas, mas não são subtraídas. O valor 30 surge quando se descontam os 25% de neutros no lugar dos detratores.',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha

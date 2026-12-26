import type { TreinoEscrito } from '../construtor'

const treino: TreinoEscrito[] = [
  {
    nivel: 'Médio', licoes: [1, 2],
    enunciado: 'O analista Ciro comparou duas funções Python que devolvem os itens de a que também estão em b. As duas entradas são listas com n números inteiros cada.',
    codigo: `def v1(a, b):
    return [x for x in a if x in b]

def v2(a, b):
    s = set(b)
    return [x for x in a if x in s]`,
    comando: 'Considere o pior caso para a busca em lista e o custo médio para a busca em conjunto, que usa tabela hash. As complexidades de tempo de v1 e v2 são, respectivamente,',
    alternativas: ['O(n) e O(1).', 'O(n) e O(n).', 'O(n²) e O(n).', 'O(n²) e O(n log n).', 'O(n log n) e O(n).'],
    certa: 'C',
    porque: 'Em v1, cada um dos n itens provoca uma busca sequencial em b, que custa O(n): o total é O(n²), mesmo com um só laço visível. Em v2, montar o conjunto custa O(n), e cada busca nele custa O(1) em média. São etapas em sequência, então a soma fica em O(n). O valor O(n log n) apareceria se v2 ordenasse os dados, o que não ocorre.',
  },
  {
    nivel: 'Médio', licoes: [2],
    enunciado: 'Uma tabela hash tem 7 posições, numeradas de 0 a 6. A posição de cada chave é o resto da divisão dela por 7. As colisões são resolvidas por encadeamento, e cada chave nova entra no fim da lista da sua posição. Foram inseridas, nessa ordem, as chaves 15, 22, 10, 8, 3 e 29.',
    comando: 'Na busca pela chave 29, o número de chaves da tabela comparadas com ela, incluindo a própria, é',
    alternativas: ['1.', '2.', '3.', '4.', '6.'],
    certa: 'D',
    porque: 'As chaves 15, 22, 8 e 29 deixam resto 1 e caem na mesma lista, nessa ordem. A busca percorre 15, 22 e 8 até chegar a 29, o que dá 4 comparações. As chaves 10 e 3 deixam resto 3 e ficam em outra lista, por isso a busca não passa pelas 6. O valor 1 só valeria se não houvesse colisão.',
  },
  {
    nivel: 'Fácil', licoes: [3, 1],
    enunciado: 'Uma lista com 50 mil processos está em ordem crescente de número, exceto por dois itens recém-incluídos no fim. A equipe quer reordenar a lista inteira com um método clássico, sem adaptações, em tempo próximo do linear.',
    comando: 'Entre os métodos a seguir, o que atende a esse objetivo é',
    alternativas: ['a seleção.', 'a inserção.', 'o heap sort.', 'o merge sort.', 'o quick sort com pivô no primeiro item.'],
    certa: 'B',
    porque: 'A inserção encaixa cada item na parte já ordenada. Quando quase tudo está no lugar, cada encaixe custa pouco e o total fica perto de O(n). A seleção faz O(n²) comparações em qualquer situação, e o merge sort e o heap sort clássicos ficam em O(n log n). O quick sort com pivô no primeiro item se aproxima do pior caso justamente em listas quase ordenadas.',
  },
  {
    nivel: 'Médio', licoes: [4],
    enunciado: 'Considere as classes Java a seguir.',
    codigo: `class Ato {
    static String sigla() { return "ATO"; }
    String nome() { return "ato"; }
    String rotulo() {
        return sigla() + ":" + nome();
    }
}
class Despacho extends Ato {
    static String sigla() { return "DSP"; }
    @Override
    String nome() { return "despacho"; }
}`,
    comando: 'A execução de System.out.println(new Despacho().rotulo())',
    alternativas: ['imprime ATO:despacho.', 'imprime ATO:ato.', 'imprime DSP:despacho.', 'imprime DSP:ato.', 'não ocorre, pois redeclarar sigla é erro de compilação.'],
    certa: 'A',
    porque: 'O método nome é de instância: a versão executada é a do objeto real, Despacho. Já sigla é static e não é polimórfico, então a chamada feita dentro de Ato usa a versão de Ato. Por isso DSP não aparece. Declarar na subclasse um static de mesma assinatura é permitido: ele apenas oculta o da superclasse.',
  },
  {
    nivel: 'Difícil', licoes: [4],
    enunciado: 'A classe Documento, em Java, declara o método a seguir. A classe Oficio, de outro pacote, estende Documento e vai sobrescrever esse método.',
    codigo: `protected void assinar() throws IOException {
    // ...
}`,
    comando: 'A assinatura que o compilador aceita em Oficio é',
    alternativas: ['void assinar() throws IOException', 'private void assinar()', 'protected int assinar() throws IOException', 'protected void assinar() throws Exception', 'public void assinar()'],
    certa: 'E',
    porque: 'A sobrescrita pode ampliar a visibilidade, de protected para public, e pode deixar de declarar a exceção. As versões sem modificador e private reduzem a visibilidade, o que é proibido. Declarar Exception amplia a exceção verificada em relação a IOException. Trocar o retorno de void para int, com os mesmos parâmetros, também é erro.',
  },
  {
    nivel: 'Médio', licoes: [5],
    enunciado: [
      'Relacione os princípios SOLID às situações que os contrariam de forma mais direta.',
      '1. Responsabilidade única',
      '2. Aberto/Fechado',
      '3. Segregação de interfaces',
      '4. Inversão de dependência',
      '( ) A classe Leitor só consulta dados, mas teve de escrever um método gravar vazio, exigido pela interface que implementa.',
      '( ) A regra de negócio cria, com new, um objeto da classe OracleDao e só funciona com ela.',
      '( ) A mesma classe é alterada quando muda a lei das custas e quando muda o layout do PDF.',
      '( ) Cada formato novo de exportação exige mais um else if em um método já testado.',
    ],
    comando: 'A relação correta, na ordem apresentada, é',
    alternativas: ['4 – 3 – 1 – 2.', '3 – 4 – 1 – 2.', '3 – 4 – 2 – 1.', '2 – 4 – 1 – 3.', '3 – 1 – 4 – 2.'],
    certa: 'B',
    porque: 'O método vazio, imposto por uma interface ampla demais, contraria a segregação de interfaces. Criar o OracleDao dentro da regra a prende a um detalhe, contra a inversão de dependência. Dois motivos de mudança na mesma classe ferem a responsabilidade única. O else if que cresce a cada formato mostra que é preciso editar o que já funciona, contra o Aberto/Fechado.',
  },
  {
    nivel: 'Médio', licoes: [6],
    enunciado: 'A desenvolvedora Selma contou termos com o trecho Java a seguir, com os imports necessários.',
    codigo: `Map<String, Integer> m = new TreeMap<>();
for (String s : List.of("penal", "cível", "penal"))
    m.merge(s, 1, Integer::sum);
m.putIfAbsent("penal", 9);
m.putIfAbsent("júri", 5);
int n = m.getOrDefault("eca", 0);
System.out.println(m + " " + n);`,
    comando: 'A saída impressa será',
    alternativas: ['{penal=2, cível=1, júri=5} 0', '{cível=1, júri=5, penal=9} 0', '{cível=1, eca=0, júri=5, penal=2} 0', '{cível=1, júri=5, penal=2} 0', '{cível=1, penal=2} 0'],
    certa: 'D',
    porque: 'O merge soma 1 a cada repetição, e penal chega a 2. O putIfAbsent não troca esse valor, porque a chave já existe, mas inclui júri, que faltava. O getOrDefault devolve 0 sem gravar a chave eca. O TreeMap mostra as chaves em ordem natural, e não na ordem de inserção.',
  },
  {
    nivel: 'Médio', licoes: [6],
    enunciado: 'Um serviço em Java guarda as partes de um processo em um HashSet, para evitar repetições. Mesmo assim, dois objetos com o mesmo CPF aparecem no conjunto.',
    codigo: `class Parte {
    private final String cpf;
    Parte(String cpf) { this.cpf = cpf; }

    @Override
    public boolean equals(Object o) {
        return o instanceof Parte p
            && cpf.equals(p.cpf);
    }
}`,
    comando: 'A causa do problema é que a classe Parte',
    alternativas: ['não sobrescreve hashCode de forma coerente com equals.', 'não implementa Comparable para ordenar os objetos.', 'usa equals entre textos, em vez do operador ==.', 'usa instanceof, que não funciona dentro de coleções.', 'declara o cpf como final, o que impede a comparação.'],
    certa: 'A',
    porque: 'O HashSet usa primeiro o hashCode e só depois o equals. Sem sobrescrever hashCode, dois objetos iguais costumam ter códigos diferentes, e o conjunto aceita os dois. Comparable importa para coleções Tree, não para as Hash. Comparar textos com equals está certo: o operador == compararia referências.',
  },
  {
    nivel: 'Médio', licoes: [7],
    enunciado: 'Considere o trecho Java a seguir, com os imports necessários.',
    codigo: `String r = Stream.of("b,a", "c", "a,d")
    .flatMap(s -> Arrays.stream(s.split(",")))
    .distinct()
    .sorted(Comparator.reverseOrder())
    .limit(3)
    .collect(Collectors.joining("-"));
System.out.println(r);`,
    comando: 'A saída impressa será',
    alternativas: ['b-a-c-d', 'c-b-a', 'd-c-b', 'd-c-b-a', 'b-a-c'],
    certa: 'C',
    porque: 'O flatMap separa os textos e reúne tudo em um só stream: b, a, c, a, d. O distinct tira o segundo a, e o sorted com ordem inversa produz d, c, b, a. O limit(3) vem depois da ordenação e deixa só os três primeiros. Sem a ordenação, os três primeiros seriam b, a e c.',
  },
  {
    nivel: 'Fácil', licoes: [7],
    enunciado: 'A estagiária Vera estuda quais interfaces funcionais do Java correspondem às lambdas passadas aos métodos filter e map, de Stream, e orElseGet, de Optional.',
    comando: 'As interfaces são, respectivamente,',
    alternativas: ['Function, Predicate e Supplier.', 'Predicate, Function e Supplier.', 'Predicate, Supplier e Consumer.', 'Consumer, Function e Predicate.', 'Supplier, Function e Consumer.'],
    certa: 'B',
    porque: 'O filter precisa de um teste que devolve boolean, papel do Predicate. O map transforma um valor em outro, papel da Function. O orElseGet recebe uma lambda sem parâmetro que fornece o valor, papel do Supplier. O Consumer recebe um valor e não devolve nada, como no forEach.',
  },
  {
    nivel: 'Médio', licoes: [8],
    enunciado: 'Uma rotina em Java 21 calcula o hash de milhares de arquivos já carregados na memória. Ela usa 8 threads de plataforma em um servidor de 8 núcleos e mantém todos ocupados. A analista Nara trocou o pool por uma thread virtual por arquivo, e o tempo total não caiu.',
    comando: 'A explicação correta é que',
    alternativas: ['as threads virtuais só rodam em paralelo dentro de um pool.', 'o cálculo precisaria ficar em um bloco synchronized.', 'cada thread virtual ocupa uma thread própria do sistema operacional.', 'o limite é o processador, e o ganho aparece em tarefas que esperam.', 'as threads virtuais são daemon e, por isso, recebem menos processador.'],
    certa: 'D',
    porque: 'As threads virtuais liberam a portadora quando a tarefa bloqueia em E/S. Aqui não há espera: os 8 núcleos já estavam ocupados com cálculo, e nenhuma thread a mais cria núcleo novo. Elas não precisam de pool, e a recomendação é criar uma por tarefa. Muitas threads virtuais dividem poucas threads do sistema operacional, e ser daemon não reduz o tempo de processador.',
  },
  {
    nivel: 'Difícil', licoes: [8],
    enunciado: 'O analista Otávio escreveu em Java 21 o código a seguir.',
    codigo: `sealed interface Prazo permits Util, Corrido {}
record Util(int dias) implements Prazo {}
record Corrido(int dias) implements Prazo {}

static String texto(Prazo p) {
  return switch (p) {
    case Util(int d) when d > 10 -> "longo";
    case Util u -> "util" + u.dias();
    case Corrido(int d) -> "corrido" + (d + 1);
  };
}`,
    comando: 'As chamadas texto(new Util(10)), texto(new Util(15)) e texto(new Corrido(15)) têm como resultado, respectivamente,',
    alternativas: ['util10, longo e corrido16.', 'longo, longo e corrido16.', 'util10, util15 e corrido16.', 'util10, longo e longo.', 'erro de compilação, pois falta o caso default.'],
    certa: 'A',
    porque: 'Com 10 dias, a condição d > 10 é falsa, e o segundo caso devolve util10. Com 15, a condição é verdadeira, e o primeiro caso devolve longo. A condição só vale para Util, então Corrido(15) cai no terceiro caso e devolve corrido16. O tipo é selado e todos os subtipos estão cobertos, por isso o default é dispensável.',
  },
  {
    nivel: 'Médio', licoes: [9],
    enunciado: [
      'Sobre o Spring e o Spring Boot 3, assinale (V) para a afirmativa verdadeira e (F) para a falsa.',
      '( ) As classes de Servlet e de JPA usadas pelo Spring Boot 3 ficam em pacotes jakarta, e não javax.',
      '( ) Quando a equipe declara o próprio bean DataSource, a autoconfiguração desse bean recua.',
      '( ) O contêiner executa o método @PreDestroy de todos os beans, inclusive os de escopo prototype.',
    ],
    comando: 'A sequência correta é',
    alternativas: ['F – V – V.', 'V – F – V.', 'V – F – F.', 'F – V – F.', 'V – V – F.'],
    certa: 'E',
    porque: 'O Spring Boot 3 adotou o Jakarta EE com os pacotes jakarta, e a autoconfiguração só cria o bean que a equipe não definiu. A última afirmativa é falsa: no escopo prototype, o Spring cria e entrega o objeto, mas não cuida da destruição dele. A chamada de @PreDestroy vale para beans que o contêiner acompanha até o fim, como os singleton.',
  },
  {
    nivel: 'Fácil', licoes: [10],
    enunciado: 'Ao acessar /status, o desenvolvedor Igor esperava receber o texto ok no corpo da resposta. O Spring, porém, procura uma página chamada ok.',
    codigo: `@Controller
class StatusController {
    @GetMapping("/status")
    String status() { return "ok"; }
}`,
    comando: 'Para obter o resultado esperado, Igor pode',
    alternativas: ['trocar @GetMapping por @PostMapping.', 'anotar o método com @Transactional.', 'trocar @Controller por @RestController.', 'anotar o método com @Async.', 'trocar @Controller por @Service.'],
    certa: 'C',
    porque: 'O @RestController equivale a @Controller mais @ResponseBody, e com ele o retorno do método vira o corpo da resposta. Só com @Controller, o texto devolvido é tratado como nome de uma página. O @Service registra o bean, mas não o torna um controlador web. Trocar o verbo HTTP ou incluir @Async ou @Transactional não muda a forma de tratar o retorno.',
  },
  {
    nivel: 'Difícil', licoes: [10],
    enunciado: 'No método a seguir, gateway é um cliente HTTP comum, sem transação própria. O projeto usa a configuração padrão do Spring, e baixar é chamado por outro bean, que não tem transação aberta. Em uma execução, confirmar lançou RuntimeException.',
    codigo: `@Transactional
public void baixar(Guia g) {
    repo.save(g);
    try {
        gateway.confirmar(g);
    } catch (RuntimeException e) {
        log.warn("falha na confirmação", e);
    }
}`,
    comando: 'Sobre a guia salva por repo.save, é correto afirmar que ela',
    alternativas: ['é desfeita, pois RuntimeException sempre causa rollback.', 'é desfeita, pois o log de aviso encerra a transação.', 'fica gravada, pois RuntimeException é exceção verificada.', 'fica gravada, pois a exceção capturada não chega ao proxy.', 'fica pendente até outro método confirmar a transação.'],
    certa: 'D',
    porque: 'O proxy decide pelo rollback quando a exceção sai do método. Aqui ela foi capturada e não foi relançada, então o método termina normalmente e a transação é confirmada. O rollback padrão vale para RuntimeException, mas só se o proxy a perceber. RuntimeException não é verificada: o motivo da gravação é a captura.',
  },
  {
    nivel: 'Difícil', licoes: [11],
    enunciado: 'A entidade Servidor não tem relações, e o registro de id 1 existe no banco. O contexto de persistência começa vazio, e não há cache de segundo nível. O trecho a seguir roda em uma única transação, com Hibernate.',
    codigo: `Servidor a = em.find(Servidor.class, 1L);
Servidor b = em.find(Servidor.class, 1L);
em.clear();
Servidor c = em.find(Servidor.class, 1L);
System.out.println((a == b) + " " + (a == c));`,
    comando: 'O texto impresso e o número de consultas SELECT enviadas ao banco são, respectivamente,',
    alternativas: ['true true e 1.', 'true false e 2.', 'true false e 3.', 'false false e 3.', 'true true e 2.'],
    certa: 'B',
    porque: 'O primeiro find consulta o banco e guarda o objeto no contexto. O segundo encontra o objeto no cache de primeiro nível e devolve a mesma referência, sem nova consulta. O clear esvazia o contexto e deixa o objeto antigo destacado. O terceiro find precisa de outro SELECT e cria um objeto novo, diferente do primeiro.',
  },
  {
    nivel: 'Médio', licoes: [11],
    enunciado: 'Na entidade Processo, o atributo vara tem @ManyToOne e @JoinColumn(name = "vara_id"). O trecho a seguir mostra o outro lado da relação e o código do serviço. Após o commit, o processo foi gravado, mas com vara_id nulo.',
    codigo: `@OneToMany(mappedBy = "vara",
           cascade = CascadeType.ALL)
private List<Processo> processos =
    new ArrayList<>();

// no serviço, com a vara gerenciada:
Processo p = new Processo("10");
vara.getProcessos().add(p);`,
    comando: 'A causa do valor nulo é que',
    alternativas: ['o lado inverso não grava o vínculo, e faltou p.setVara(vara).', 'a coleção só grava o vínculo se for carregada como EAGER.', 'faltou chamar merge na vara depois de alterar a coleção.', 'faltou orphanRemoval = true para preencher a chave estrangeira.', 'o mappedBy deveria trazer o nome da coluna, vara_id.'],
    certa: 'A',
    porque: 'Só o lado dono, que tem @JoinColumn, grava a chave estrangeira. O cascade propagou a gravação do processo, mas o atributo vara dele continuou nulo. A vara já está gerenciada, então o merge nada acrescenta. O orphanRemoval trata da retirada de filhos, e o mappedBy usa o nome do atributo do outro lado, não o da coluna.',
  },
  {
    nivel: 'Médio', licoes: [12],
    enunciado: 'Na reserva de salas de audiência, dezenas de servidores disputam a mesma linha da tabela ao mesmo tempo. Com @Version, quase todas as tentativas terminam em OptimisticLockException. A equipe prefere que cada transação espere a sua vez.',
    comando: 'Para isso, com a JPA, a equipe deve',
    alternativas: ['mudar a relação da entidade para EAGER.', 'anotar um segundo atributo com @Version.', 'trocar o find por uma consulta com JOIN FETCH.', 'chamar flush antes de alterar a entidade.', 'ler a linha com LockModeType.PESSIMISTIC_WRITE.'],
    certa: 'E',
    porque: 'O bloqueio pessimista trava a linha no banco, e as outras transações esperam a liberação. Ele é indicado quando o conflito é frequente. O bloqueio otimista não faz ninguém esperar: quem chega depois recebe o erro. EAGER e JOIN FETCH tratam do carregamento de relações, e o flush apenas envia os comandos pendentes.',
  },
  {
    nivel: 'Difícil', licoes: [12, 11],
    enunciado: 'No banco, o processo de id 1 tem a situação ATIVO, em um atributo do tipo String. O trecho a seguir roda em uma transação, que depois é confirmada sem nenhuma outra operação. O provedor é o Hibernate.',
    codigo: `Processo p = em.find(Processo.class, 1L);
em.createQuery("""
    UPDATE Processo x
    SET x.situacao = 'BAIXADO'
    WHERE x.id = 1""").executeUpdate();
System.out.println(p.getSituacao());`,
    comando: 'O texto impresso e a situação gravada no banco após o commit são, respectivamente,',
    alternativas: ['BAIXADO e BAIXADO.', 'BAIXADO e ATIVO.', 'ATIVO e BAIXADO.', 'ATIVO e ATIVO.', 'null e BAIXADO.'],
    certa: 'C',
    porque: 'O UPDATE em JPQL vai direto ao banco e não atualiza os objetos já carregados, por isso p continua com ATIVO na memória. O objeto não foi alterado pelo código, então o dirty checking não gera um UPDATE que desfaça a mudança. No banco, o valor final é BAIXADO. Para ver o valor novo, seria preciso recarregar a entidade.',
  },
  {
    nivel: 'Difícil', licoes: [13],
    enunciado: 'O arquivo a seguir foi executado no Node.js.',
    codigo: `const vara = {
  nome: '1ª Vara',
  comum() { return this?.nome; },
  seta: () => this?.nome,
};
const solta = vara.comum;
console.log(vara.comum(), vara.seta(), solta());`,
    comando: 'A saída impressa será',
    alternativas: ['1ª Vara 1ª Vara 1ª Vara', '1ª Vara 1ª Vara undefined', '1ª Vara undefined 1ª Vara', '1ª Vara undefined undefined', 'undefined undefined undefined'],
    certa: 'D',
    porque: 'Em vara.comum(), a função comum é chamada pelo objeto, e this é vara. A arrow function não tem this próprio: usa o do escopo do arquivo, que não tem a propriedade nome. A variável solta guarda a função, mas a chamada sem o objeto perde a ligação com vara. O operador ?. evita o erro quando this é undefined.',
  },
  {
    nivel: 'Médio', licoes: [13],
    enunciado: 'A desenvolvedora Lia quer descartar os valores falsy de uma lista em JavaScript.',
    codigo: `const itens = [0, '', '0', null, [], NaN];
console.log(itens.filter(x => x).length);`,
    comando: 'O número impresso será',
    alternativas: ['1.', '2.', '3.', '4.', '5.'],
    certa: 'B',
    porque: 'O filter mantém os itens cujo teste é verdadeiro. São truthy o texto com o caractere zero, porque não está vazio, e o vetor vazio, porque é um objeto. O número 0, o texto vazio, null e NaN são falsy e saem. O erro comum é tratar o texto \'0\' como o número zero, o que levaria a 1.',
  },
  {
    nivel: 'Difícil', licoes: [14],
    enunciado: 'Considere o código a seguir, executado em uma versão atual do Node.js.',
    codigo: `setTimeout(() => {
  console.log('1');
  Promise.resolve()
    .then(() => console.log('2'));
}, 0);
setTimeout(() => console.log('3'), 0);
Promise.resolve().then(() => console.log('4'));
console.log('5');`,
    comando: 'Os números serão impressos na ordem',
    alternativas: ['5, 4, 1, 3, 2.', '5, 1, 2, 3, 4.', '4, 5, 1, 2, 3.', '1, 2, 3, 4, 5.', '5, 4, 1, 2, 3.'],
    certa: 'E',
    porque: 'Primeiro roda o código síncrono, que imprime 5. Depois vem a microtarefa pendente, que imprime 4. A primeira macrotarefa imprime 1 e cria uma nova microtarefa. A fila de microtarefas é esvaziada antes da próxima macrotarefa, então 2 sai antes de 3.',
  },
  {
    nivel: 'Fácil', licoes: [15],
    enunciado: 'Em um template Angular, o botão deve ficar desabilitado enquanto salvando() devolver true. Ao ser clicado, deve chamar enviar().',
    codigo: `<button
  __1__="salvando()"
  __2__="enviar()">
  Enviar
</button>`,
    comando: 'As lacunas 1 e 2 devem ser preenchidas, respectivamente, com',
    alternativas: ['[disabled] e (click)', '(disabled) e [click]', '[(disabled)] e (click)', '{{disabled}} e {{click}}', '[disabled] e routerLink'],
    certa: 'A',
    porque: 'Os colchetes ligam uma propriedade do elemento a uma expressão, e os parênteses ligam um evento a uma ação. A forma combinada serve para ligação de duas vias, como em ngModel, e exige um valor que possa ser gravado. As chaves duplas mostram texto e não são nome de atributo. O routerLink navega para uma rota, em vez de chamar um método.',
  },
  {
    nivel: 'Médio', licoes: [15],
    enunciado: [
      'Sobre o sistema de tipos do TypeScript, com a opção strict, analise as afirmativas a seguir.',
      'I. Um objeto que tem os campos exigidos por uma interface pode ser passado a uma função que espera essa interface, mesmo sem declarar que a implementa.',
      'II. Se um campo declarado como number chegar como texto em um JSON, o próprio TypeScript lança um erro durante a execução.',
      'III. O compilador recusa a chamada v.trim() quando v é do tipo unknown e o tipo dela ainda não foi verificado.',
    ],
    comando: 'Está correto o que se afirma em',
    alternativas: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
    certa: 'C',
    porque: 'A tipagem é estrutural, então basta o formato do objeto. O tipo unknown obriga a testar antes de usar, ao contrário de any. A segunda afirmativa é falsa: os tipos somem na compilação, e nada confere o JSON em execução. Essa validação precisa ser escrita pela equipe ou feita com uma biblioteca.',
  },
  {
    nivel: 'Fácil', licoes: [16],
    enunciado: 'Em um componente React, a função a seguir é chamada ao clicar em um botão. O item novo não aparece na tela.',
    codigo: `const [itens, setItens] = useState([]);

function adicionar(item) {
  itens.push(item);
  setItens(itens);
}`,
    comando: 'A causa e a correção são, respectivamente,',
    alternativas: ['a lista usa o índice como key, e basta trocá-lo por um id.', 'o push é assíncrono, e basta usar await antes de setItens.', 'a função não foi memorizada, e basta envolvê-la em useCallback.', 'a referência da lista é a mesma, e basta usar setItens([...itens, item]).', 'o estado inicial está vazio, e basta começar com useState(null).'],
    certa: 'D',
    porque: 'O push altera a lista no lugar, e setItens recebe a mesma referência. O React entende que nada mudou e não atualiza a tela. Criar outra lista com o operador de espalhamento resolve. O push é síncrono, e o useCallback só evita recriar a função entre renderizações.',
  },
  {
    nivel: 'Difícil', licoes: [16, 13],
    enunciado: 'O componente React a seguir foi montado em produção e ficou na tela por 10 segundos, sem nenhuma outra atualização.',
    codigo: `function Relogio() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setN(n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <p>{n}</p>;
}`,
    comando: 'Ao fim desse período, o número exibido será',
    alternativas: ['0.', '1.', '2.', '5.', '10.'],
    certa: 'B',
    porque: 'Com a lista de dependências vazia, o efeito roda uma vez, e a função do intervalo guarda o n da primeira renderização, que é 0. A cada segundo ela pede setN(0 + 1), e o valor fica em 1. Para contar os segundos, o certo é setN(x => x + 1), que recebe o valor mais recente. O 0 não permanece, porque a primeira chamada muda o estado.',
  },
  {
    nivel: 'Fácil', licoes: [17],
    enunciado: 'O servidor Abel testou operadores de divisão em Python 3.',
    codigo: `print(-9 // 2, 9 // 2, 9 / 3)`,
    comando: 'A saída impressa será',
    alternativas: ['-4 4 3', '-5 4 3.0', '-4 4 3.0', '-5 4 3', '-4.5 4.5 3.0'],
    certa: 'B',
    porque: 'O operador // arredonda para baixo. Como -9 dividido por 2 é -4,5, o inteiro logo abaixo é -5, e não -4. Já 9 // 2 é 4. O operador / sempre devolve float, mesmo em divisão exata, e por isso aparece 3.0.',
  },
  {
    nivel: 'Médio', licoes: [17],
    enunciado: 'Considere o código Python a seguir.',
    codigo: `g = (x * x for x in range(1, 5) if x % 2 == 0)
a = sum(g)
b = list(g)
print(a, b)`,
    comando: 'A saída impressa será',
    alternativas: ['20 [4, 16]', '30 []', '20 []', '20 None', '4 [16]'],
    certa: 'C',
    porque: 'Os parênteses criam um gerador, que produz os quadrados de 2 e 4. O sum consome tudo e devolve 4 + 16 = 20. Como o gerador só pode ser percorrido uma vez, o list seguinte não encontra mais nada e devolve uma lista vazia. Com colchetes no lugar dos parênteses, seria uma lista, e a saída traria [4, 16].',
  },
  {
    nivel: 'Médio', licoes: [18],
    enunciado: 'Em um projeto Django, cada Processo tem uma chave estrangeira para Vara, com related_name igual a processos. O banco tem 30 varas, com 10 processos cada.',
    codigo: `varas = Vara.objects.prefetch_related('processos')
for v in varas:
    print(v.nome, len(v.processos.all()))`,
    comando: 'O número de consultas enviadas ao banco pelo trecho é',
    alternativas: ['1.', '2.', '30.', '31.', '300.'],
    certa: 'B',
    porque: 'O prefetch_related faz uma consulta para as varas e outra para todos os processos delas, e junta os dados em Python. Dentro do laço, all() usa o que já foi carregado. Sem ele, seriam 31 consultas, o clássico N+1. Uma única consulta com junção é o caso do select_related, que serve para chave estrangeira, e não para coleções.',
  },
  {
    nivel: 'Médio', licoes: [19],
    enunciado: 'A equipe do aplicativo do TJPB preparou um material sobre assincronismo em Dart. As afirmativas a seguir estão corretas, à exceção de uma.',
    comando: 'Assinale-a.',
    alternativas: ['Uma Stream comum aceita um só ouvinte, e a do tipo broadcast aceita vários.', 'Um Future entrega um único resultado, enquanto uma Stream pode entregar vários.', 'Future.wait permite aguardar em conjunto vários Futures já iniciados.', 'Um isolate tem memória própria e troca dados com outros por mensagens.', 'O corpo de uma função marcada com async é executado em outro isolate.'],
    certa: 'E',
    porque: 'A palavra async não cria thread nem isolate: o código continua no mesmo isolate e apenas devolve o controle ao chegar ao primeiro await. Por isso um cálculo pesado em função async ainda trava a tela, e a saída é levá-lo a outro isolate. As demais afirmativas descrevem corretamente Future, Stream e isolates.',
  },
  {
    nivel: 'Fácil', licoes: [20],
    enunciado: 'Uma tela Flutter usa um TextEditingController criado e mantido pelo próprio objeto State. O controlador deve ser iniciado uma única vez e liberado quando o State for descartado de forma definitiva.',
    comando: 'Os métodos do State adequados para iniciar e liberar o controlador são, respectivamente,',
    alternativas: ['build e deactivate.', 'didUpdateWidget e dispose.', 'initState e dispose.', 'build e dispose.', 'initState e deactivate.'],
    certa: 'C',
    porque: 'O initState roda uma vez, quando o State entra na árvore, e o dispose roda uma vez, no descarte definitivo. O build pode rodar muitas vezes e recriaria o controlador, perdendo o texto digitado. O deactivate indica que o widget saiu da árvore, mas não é o ponto de liberar recursos. O didUpdateWidget só roda quando o pai envia nova configuração.',
  },
  {
    nivel: 'Fácil', licoes: [21],
    enunciado: 'Em um app Flutter com BLoC, a tela deve mostrar um aviso temporário uma vez, quando o estado passar a ser de erro. Nenhuma parte da tela precisa ser redesenhada por isso.',
    comando: 'O widget indicado para reagir a essa mudança é o',
    alternativas: ['BlocProvider.', 'BlocBuilder.', 'ProviderScope.', 'BlocListener.', 'ChangeNotifierProvider.'],
    certa: 'D',
    porque: 'O BlocListener executa um efeito único a cada mudança de estado, como mostrar aviso ou navegar, sem desenhar nada. O BlocBuilder serve para desenhar, e seu builder pode rodar várias vezes. O BlocProvider só fornece a instância do bloc. O ProviderScope é do Riverpod, e o ChangeNotifierProvider é do pacote Provider.',
  },
]

export default treino

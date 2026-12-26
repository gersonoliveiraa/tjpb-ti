import { licao, missao, type TrilhaEscrita } from '../construtor'

const trilha: TrilhaEscrita = {
  id: 'pg',
  modulos: [
    {
      titulo: 'Algoritmos e estruturas de dados', tituloCurto: 'Algoritmos',
      fases: [
        licao({
          titulo: 'Complexidade e notação Big-O', rotulo: 'Big-O sem susto', incidencia: 'média', edital: ['PG1'],
          dicas: ['Conte quantas vezes a linha mais interna roda.', 'O laço soma uma constante ou multiplica o contador?'],
          resumo: `
**Big-O** descreve como o custo cresce quando a entrada **n** aumenta. Não mede segundos. Mede crescimento.

## Duas regras de simplificação
- Descarte constantes: 3n + 10 vira O(n).
- Fique com o termo dominante: n² + n vira O(n²).

## Da mais barata para a mais cara
| Classe | Nome | Exemplo |
| O(1) | constante | acessar \`v[i]\` em um vetor |
| O(log n) | logarítmica | busca binária |
| O(n) | linear | percorrer uma lista |
| O(n log n) | linearítmica | merge sort |
| O(n²) | quadrática | dois laços aninhados até n |
| O(2ⁿ) | exponencial | testar todos os subconjuntos |

## Como ler código
- Blocos em **sequência**: some e fique com o maior.
- Laços **aninhados**: multiplique.
- Contador que **soma** 1 até n: O(n).
- Contador que **dobra** ou **cai pela metade**: O(log n).

\`\`\`java
for (int i = 0; i < n; i++) {        // n vezes
    for (int j = 1; j < n; j *= 2) { // log n vezes
        total++;
    }
}
\`\`\`

O laço externo roda n vezes e o interno roda log n vezes. O custo é O(n log n).

\`\`\`java
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++)
        comparar(v[i], v[j]);
\`\`\`

Aqui são n(n − 1)/2 comparações. A constante 1/2 e o termo menor saem, e sobra O(n²).

## Pior, médio e melhor caso
A busca sequencial acha o item na primeira posição no **melhor caso**, O(1), e percorre tudo no **pior caso**, O(n). Sem outra indicação, a prova costuma pedir o pior caso.

## Custo amortizado
Inserir no fim de um \`ArrayList\` custa O(1) **amortizado**. De vez em quando o vetor interno enche e é copiado, o que custa O(n), mas essa conta se dilui entre muitas inserções.

## Espaço também conta
Um algoritmo pode ser rápido e gastar memória. O merge sort em vetor usa O(n) de memória auxiliar. A recursão também consome espaço: cada chamada pendente ocupa um quadro da pilha.

> Pegadinha FGV: dois laços não significam sempre O(n²). Se vierem um depois do outro, o custo é O(n). Se o interno multiplicar o contador, é O(n log n).
`,
          lacunas: [
            ['Um laço cujo contador dobra a cada volta, de 1 até n, tem custo [[O(log n)]].', ['O(1)', 'O(n)', 'O(n²)', 'O(2ⁿ)']],
            ['Quando dois laços até n vêm um depois do outro, o custo total é [[O(n)]]. Quando um está dentro do outro, é [[O(n²)]].', ['O(1)', 'O(log n)', 'O(2ⁿ)']],
            ['Na simplificação de 5n² + 3n + 20, descartam-se as [[constantes]] e fica apenas o termo [[dominante]].', ['variáveis', 'exponenciais', 'recursivo', 'inicial']],
            ['A inserção no fim de um ArrayList tem custo [[amortizado]] O(1), porque a cópia do vetor interno ocorre só de vez em quando.', ['exponencial', 'quadrático', 'garantido', 'logarítmico']],
            ['A busca sequencial percorre a lista inteira no [[pior]] caso e acha o item na primeira posição no [[melhor]] caso.', ['médio', 'amortizado', 'típico']],
          ],
        }),
        licao({
          titulo: 'Listas, pilhas, filas, árvores e hash', rotulo: 'Estruturas de dados', incidencia: 'média', edital: ['PG2'],
          dicas: ['Pergunte sempre: quem sai primeiro?', 'Desenhe a árvore antes de percorrer.', 'Pense em qual operação precisa ser rápida.'],
          resumo: `
Cada estrutura deixa uma operação barata e cobra o preço em outra.

| Estrutura | Regra | Uso típico |
| Pilha | LIFO: o último a entrar sai primeiro | desfazer, chamadas de método |
| Fila | FIFO: o primeiro a entrar sai primeiro | atendimento por ordem de chegada |
| Heap | sai o de maior prioridade | fila de prioridade |
| Tabela hash | posição calculada pela chave | busca exata |

## Vetor e lista encadeada
- **Vetor**: acesso por índice em O(1). Inserir no meio exige deslocar elementos, O(n).
- **Lista encadeada**: chegar à posição i custa O(n). Com a referência do nó em mãos, inserir ao lado custa O(1).

\`\`\`java
Deque<Integer> pilha = new ArrayDeque<>();
pilha.push(1); pilha.push(2);
pilha.pop();              // 2
Queue<Integer> fila = new ArrayDeque<>();
fila.offer(1); fila.offer(2);
fila.poll();              // 1
\`\`\`

## Árvore binária de busca
Menores ficam à esquerda e maiores à direita. Inserindo 8, 3, 10, 1 e 6, a raiz é 8, o 3 tem filhos 1 e 6, e o 10 fica à direita.

| Percurso | Ordem de visita | Resultado |
| Pré-ordem | raiz, esquerda, direita | 8 3 1 6 10 |
| Em ordem | esquerda, raiz, direita | 1 3 6 8 10 |
| Pós-ordem | esquerda, direita, raiz | 1 6 3 10 8 |

- O percurso **em ordem** de uma árvore de busca sai **ordenado**.
- Buscar custa O(log n) se a árvore estiver equilibrada e O(n) se virar uma lista, como ao inserir valores já ordenados.
- **AVL** e **rubro-negra** se reequilibram e garantem O(log n).
- **Árvore B** e **B+** têm muitos filhos por nó e são usadas em índices de banco.

No **heap mínimo**, o menor valor fica na raiz. Consultar custa O(1). Inserir e retirar custam O(log n).

## Tabela hash
A função de dispersão transforma a chave em posição. Busca, inserção e remoção custam O(1) **em média**. Chaves diferentes podem cair na mesma posição: é a **colisão**. Ela se resolve por **encadeamento** (lista na posição) ou **endereçamento aberto** (procura outra posição livre). Se tudo colidir em uma lista, a busca cai para O(n).

> Pegadinha FGV: tabela hash não mantém as chaves em ordem. Para consultar por faixa, como de 100 a 200, a escolha é uma árvore de busca equilibrada.
`,
          lacunas: [
            ['A [[pilha]] segue a regra LIFO, enquanto a [[fila]] segue a regra FIFO.', ['árvore', 'tabela hash', 'lista circular'], { titulo: 'Ordem de saída' }],
            ['O percurso [[em ordem]] de uma árvore binária de busca visita os valores do menor para o maior.', ['pré-ordem', 'pós-ordem', 'em largura'], { titulo: 'Percursos' }],
            ['Quando duas chaves diferentes recebem a mesma posição na tabela, ocorre uma [[colisão]].', ['rotação', 'recursão', 'indexação', 'fragmentação'], { titulo: 'Dispersão' }],
            ['Em um vetor, acessar a posição i custa [[O(1)]], mas inserir no início custa [[O(n)]], por causa do deslocamento.', ['O(log n)', 'O(n²)', 'O(n log n)'], { titulo: 'Custos' }],
            ['Uma árvore binária de busca que recebe valores já ordenados, sem reequilíbrio, passa a ter busca em [[O(n)]]. A [[AVL]] evita isso com rotações.', ['O(1)', 'O(log n)', 'fila de prioridade', 'pilha'], { titulo: 'Equilíbrio' }],
            ['No heap mínimo, o menor valor fica sempre na [[raiz]].', ['folha mais à esquerda', 'folha mais à direita', 'última posição'], { titulo: 'Fila de prioridade' }],
          ],
        }),
        licao({
          titulo: 'Algoritmos de busca e ordenação', rotulo: 'Busca e ordenação', incidencia: 'média', edital: ['PG3', 'PG1'],
          dicas: ['Simule com cinco números no papel.', 'Estável é quem não troca empates de lugar.'],
          resumo: `
## Busca
- **Sequencial**: olha item por item. O(n). Funciona em qualquer lista.
- **Binária**: exige dados **ordenados** e acesso por índice. Compara com o meio e descarta metade. O(log n).

\`\`\`java
int ini = 0, fim = v.length - 1;
while (ini <= fim) {
    int meio = ini + (fim - ini) / 2;
    if (v[meio] == alvo) return meio;
    if (v[meio] < alvo) ini = meio + 1;
    else fim = meio - 1;
}
return -1;
\`\`\`

Em um milhão de itens, bastam cerca de 20 comparações, pois 2²⁰ passa de um milhão.

## Ordenação
| Algoritmo | Melhor | Médio | Pior | Estável |
| Bolha (com parada) | O(n) | O(n²) | O(n²) | sim |
| Inserção | O(n) | O(n²) | O(n²) | sim |
| Seleção | O(n²) | O(n²) | O(n²) | não |
| Merge sort | O(n log n) | O(n log n) | O(n log n) | sim |
| Quick sort | O(n log n) | O(n log n) | O(n²) | não |
| Heap sort | O(n log n) | O(n log n) | O(n log n) | não |

**Estável** é o algoritmo que mantém a ordem relativa de itens com a mesma chave. Se dois processos têm a mesma prioridade, o que vinha antes continua antes.

## A ideia de cada um
- **Bolha**: compara vizinhos e troca. Ao fim da primeira passada, o **maior** está no final.
- **Seleção**: procura o **menor** e o coloca no início.
- **Inserção**: encaixa cada item na parte já ordenada. Ótimo para listas quase prontas.
- **Merge sort**: divide ao meio, ordena cada parte e **intercala**. Em vetor, usa O(n) de memória extra.
- **Quick sort**: escolhe um **pivô** e particiona em menores e maiores. O pior caso vem de pivôs ruins, como o primeiro item de uma lista já ordenada.
- **Heap sort**: monta um heap e retira o maior repetidas vezes. Ordena no próprio vetor.

Uma passada de bolha em 5, 2, 9, 1 produz 2, 5, 1, 9. Uma passada de seleção produz 1, 2, 9, 5.

## Nas linguagens
Em Java, \`Collections.sort\` e a ordenação de vetores de objetos são estáveis. Em Python, \`sorted\` e \`list.sort\` também.

> Pegadinha FGV: o quick sort é rápido na média, mas seu pior caso é O(n²). Se o enunciado exige O(n log n) garantido **e** estabilidade, a resposta é merge sort. O heap sort garante o tempo, mas não é estável.
`,
          lacunas: [
            ['A busca [[binária]] só funciona se os dados estiverem [[ordenados]].', ['sequencial', 'em profundidade', 'encadeados', 'criptografados'], { titulo: 'Busca em vetor' }],
            ['O [[quick sort]] particiona a lista em torno de um pivô e tem pior caso O(n²).', ['merge sort', 'heap sort', 'insertion sort'], { titulo: 'Divisão e conquista' }],
            ['O algoritmo que preserva a ordem relativa de itens com chaves iguais é chamado de [[estável]].', ['recursivo', 'adaptativo', 'balanceado', 'linear']],
            ['O [[merge sort]] é estável e garante O(n log n) no pior caso. O [[heap sort]] garante o mesmo tempo, mas pode trocar empates de lugar.', ['quick sort', 'bubble sort', 'selection sort'], { titulo: 'Garantias' }],
            ['Ao fim da primeira passada do método da bolha, em ordem crescente, o [[maior]] elemento está na última posição.', ['menor', 'primeiro', 'mediano']],
            ['A ordenação por [[inserção]] chega a O(n) quando a lista já está pronta, enquanto a ordenação por [[seleção]] é O(n²) até nesse caso.', ['intercalação', 'partição', 'heap']],
          ],
        }),
        missao({
          titulo: 'Algoritmos e estruturas', rotulo: 'Missão: estruturas', nivel: 'Médio', dicas: ['Simule no papel, passo a passo.', 'Cuidado com a ordem em que os itens saem.'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'O analista Davi, do TJPB, precisa estimar o custo do trecho a seguir em função de n.',
              codigo: `int total = 0;
for (int i = 0; i < n; i++) {
    for (int j = 1; j < n; j = j * 2) {
        total++;
    }
}
for (int k = 0; k < n; k++) {
    total--;
}`,
              comando: 'A complexidade de tempo do trecho completo é',
              alternativas: ['O(log n).', 'O(n).', 'O(n log n).', 'O(n²).', 'O(n² log n).'],
              certa: 'C',
              porque: 'O laço interno dobra o contador, então roda cerca de log n vezes. Ele está dentro de um laço que roda n vezes, o que dá n log n. O laço final vem em sequência e soma só n, que é menor e sai da conta. Seria O(n²) se o contador interno somasse 1 a cada volta.',
            },
            {
              licoes: [2],
              enunciado: 'A desenvolvedora Lívia escreveu o código Java a seguir para reordenar senhas de atendimento. Todos os imports necessários foram feitos.',
              codigo: `Deque<Integer> pilha = new ArrayDeque<>();
Queue<Integer> fila = new ArrayDeque<>();
for (int i = 1; i <= 4; i++) {
    pilha.push(i);
}
while (pilha.size() > 1) {
    fila.offer(pilha.pop());
}
pilha.push(fila.poll());
System.out.println(pilha + " " + fila);`,
              comando: 'A saída impressa será',
              alternativas: ['[4, 1] [3, 2]', '[1, 4] [2, 3]', '[1, 4] [3, 2]', '[2, 1] [4, 3]', '[4, 1] [2, 3]'],
              certa: 'A',
              porque: 'A pilha recebe 1, 2, 3 e 4, com o 4 no topo. O while retira 4, 3 e 2, que entram na fila nessa ordem, e sobra o 1. O poll retira o primeiro da fila, o 4, que vai para o topo da pilha. O ArrayDeque usado como pilha é impresso a partir do topo, por isso sai [4, 1], e não [1, 4].',
            },
            {
              licoes: [2],
              enunciado: 'Os valores 8, 3, 10, 1, 6, 14 e 4 foram inseridos, nessa ordem, em uma árvore binária de busca inicialmente vazia e sem reequilíbrio.',
              comando: 'O percurso em pós-ordem dessa árvore visita os valores na sequência',
              alternativas: ['1, 3, 4, 6, 8, 10, 14.', '8, 3, 1, 6, 4, 10, 14.', '1, 4, 3, 6, 10, 14, 8.', '1, 4, 6, 3, 14, 10, 8.', '14, 10, 8, 6, 4, 3, 1.'],
              certa: 'D',
              porque: 'Na pós-ordem, visitam-se a subárvore esquerda, a direita e só então a raiz. À esquerda do 8 está o 3, com filhos 1 e 6, e o 4 é filho esquerdo do 6: sai 1, 4, 6, 3. À direita está o 10, com filho 14: sai 14, 10. A raiz 8 fecha. A sequência crescente é o percurso em ordem, e a que começa por 8 é a pré-ordem.',
            },
            {
              licoes: [2],
              enunciado: [
                'A respeito de tabelas hash, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.',
                '( ) Chaves distintas podem receber a mesma posição, situação que o encadeamento resolve com uma lista por posição.',
                '( ) A estrutura mantém as chaves em ordem crescente, o que favorece consultas por faixa de valores.',
                '( ) Se todas as chaves caírem na mesma lista encadeada, a busca passa a custar O(n).',
              ],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'V – F – V.', 'F – F – V.', 'V – F – F.', 'F – V – V.'],
              certa: 'B',
              porque: 'A colisão é normal e o encadeamento guarda os itens da mesma posição em uma lista. A segunda afirmativa é falsa: a posição depende da função de dispersão, e não da ordem das chaves. Para faixas, usa-se árvore de busca equilibrada. A terceira é verdadeira, porque nesse extremo a busca vira uma varredura da lista.',
            },
            {
              licoes: [3],
              enunciado: 'O servidor Caio executou uma busca binária pelo número 52 no vetor a seguir, com índices de 0 a 14. O índice do meio é calculado por (início + fim) / 2, com divisão inteira.',
              codigo: '{3, 7, 12, 18, 21, 25, 30, 34, 41, 47, 52, 58, 63, 70, 77}',
              comando: 'Os valores comparados com 52, na ordem, foram',
              alternativas: ['34, 47 e 52.', '34, 41, 47 e 52.', '30, 58, 47 e 52.', '34, 63, 47 e 52.', '34, 58, 47 e 52.'],
              certa: 'E',
              porque: 'O primeiro meio é o índice 7, valor 34. Como 52 é maior, a busca segue de 8 a 14 e o meio é 11, valor 58. Agora 52 é menor: a faixa vai de 8 a 10, com meio 9, valor 47. Por fim, resta o índice 10, que é o 52. São quatro comparações, contra onze da busca sequencial.',
            },
            {
              licoes: [3],
              enunciado: 'A equipe da analista Nina ordena milhões de processos por prioridade. Há dois requisitos: processos de mesma prioridade devem continuar na ordem em que chegaram, e o tempo deve ser O(n log n) mesmo no pior caso.',
              comando: 'Entre os algoritmos clássicos, o que atende aos dois requisitos é o',
              alternativas: ['quick sort.', 'heap sort.', 'merge sort.', 'insertion sort.', 'selection sort.'],
              certa: 'C',
              porque: 'O merge sort é estável e custa O(n log n) em qualquer caso. O heap sort garante o tempo, mas não preserva a ordem dos empates. O quick sort não é estável na forma clássica e chega a O(n²). A ordenação por inserção é estável, porém quadrática no pior caso.',
            },
            {
              licoes: [3],
              enunciado: 'Um programa aplica o método da bolha (bubble sort), em ordem crescente e da esquerda para a direita, à lista 9, 4, 7, 1, 6.',
              comando: 'Ao final da primeira passada completa, a lista estará na ordem',
              alternativas: ['4, 7, 1, 6, 9.', '1, 4, 7, 9, 6.', '4, 9, 7, 1, 6.', '4, 7, 1, 9, 6.', '1, 4, 6, 7, 9.'],
              certa: 'A',
              porque: 'Cada par vizinho fora de ordem é trocado. O 9 é maior que todos e vai sendo empurrado até o fim: 4, 7, 1, 6, 9. A sequência 1, 4, 7, 9, 6 é o resultado da primeira passada da seleção, que troca o menor com o primeiro. A lista toda ordenada exigiria mais passadas.',
            },
            {
              licoes: [2],
              enunciado: [
                'Associe cada estrutura de dados à necessidade que ela atende de forma mais direta.',
                '1. Fila',
                '2. Pilha',
                '3. Heap',
                '4. Árvore de busca equilibrada',
                '( ) Desfazer a última ação feita em um editor de minutas.',
                '( ) Retirar sempre a tarefa de maior prioridade, sem manter o restante todo ordenado.',
                '( ) Atender pedidos na ordem de chegada.',
                '( ) Listar, em ordem, os processos com número entre dois limites.',
              ],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['1 – 3 – 2 – 4.', '2 – 4 – 1 – 3.', '3 – 2 – 1 – 4.', '2 – 3 – 1 – 4.', '2 – 1 – 3 – 4.'],
              certa: 'D',
              porque: 'Desfazer usa a pilha, pois a última ação é a primeira a voltar. O heap entrega o item de maior prioridade em O(log n) sem ordenar tudo. A ordem de chegada é a fila. A árvore de busca equilibrada mantém as chaves em ordem e permite percorrer só a faixa pedida, o que o heap não faz.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Orientação a objetos e SOLID', tituloCurto: 'OO e SOLID',
      fases: [
        licao({
          titulo: 'Orientação a objetos em Java', rotulo: 'Objetos na prática', incidencia: 'alta', edital: ['PG4'],
          dicas: ['Separe o tipo da variável do tipo do objeto.', 'O construtor da superclasse roda antes.', 'Método de instância se resolve em execução.'],
          resumo: `
## Os quatro pilares
- **Encapsulamento**: esconder o estado e expor só o necessário. Atributo \`private\`, acesso por métodos.
- **Herança**: a subclasse reaproveita e especializa a superclasse com \`extends\`.
- **Polimorfismo**: a mesma chamada executa o método do objeto real.
- **Abstração**: mostrar o essencial e ocultar o detalhe, com interfaces e classes abstratas.

## Sobrescrita e sobrecarga
| Aspecto | Sobrescrita (override) | Sobrecarga (overload) |
| Onde | subclasse | mesma classe ou subclasse |
| Assinatura | mesmos parâmetros | parâmetros diferentes |
| Quem decide | tipo do **objeto**, em execução | tipo da **variável**, na compilação |

\`\`\`java
class Peca {
    String tipo = "peça";
    String titulo() { return "Peça"; }
}
class Peticao extends Peca {
    String tipo = "petição";
    @Override String titulo() { return "Petição"; }
}
Peca p = new Peticao();
p.titulo(); // "Petição": método olha o objeto
p.tipo;     // "peça": atributo olha a variável
\`\`\`

Atributos e métodos \`static\` **não** são polimórficos. A sobrescrita não pode reduzir a visibilidade nem declarar exceção verificada nova.

## Construtores
O construtor da superclasse roda **antes** do corpo da subclasse. Se nada for escrito, o compilador insere \`super()\`. Os atributos da subclasse só recebem seus valores iniciais depois disso. Por isso, chamar no construtor um método que pode ser sobrescrito é perigoso: ele pode enxergar \`null\`.

## Classe abstrata e interface
| Aspecto | Classe abstrata | Interface |
| Construtor | tem | não tem |
| Atributo de instância | permite | só constantes (\`public static final\`) |
| Métodos com corpo | sim | \`default\`, \`static\` e \`private\` |
| Quantas por classe | uma | várias |

## Visibilidade
\`private\` (só a classe), sem modificador (o pacote), \`protected\` (pacote e subclasses) e \`public\` (todos).

- Classe \`final\` não tem subclasses. Método \`final\` não é sobrescrito.
- **Composição** (“tem um”) costuma ser melhor que herança (“é um”) quando só se quer reaproveitar código.

> Pegadinha FGV: na sobrecarga, vale o tipo declarado do argumento. Uma \`String\` guardada em variável \`Object\` aciona o método que recebe \`Object\`.
`,
          lacunas: [
            ['Na [[sobrescrita]], o método executado depende do objeto real. Na [[sobrecarga]], a escolha é feita na compilação, pelos parâmetros.', ['composição', 'abstração', 'instanciação']],
            ['Declarar atributos como private e expor apenas os métodos necessários é aplicar o [[encapsulamento]].', ['polimorfismo', 'acoplamento', 'paralelismo']],
            ['Uma classe pode implementar [[várias]] interfaces, mas estender [[uma única]] classe.', ['nenhuma', 'exatamente duas', 'no máximo cinco']],
            ['abstract class Recurso {\n  [[abstract]] int prazo();\n}\nclass Agravo [[extends]] Recurso {\n  @Override int prazo() { return 15; }\n}', ['implements', 'static', 'final', 'private'], { codigo: true }],
            ['O construtor da [[superclasse]] é executado antes do corpo do construtor da subclasse.', ['interface', 'classe interna', 'classe anônima']],
            ['Atributos declarados em uma interface são sempre [[constantes]], e um método com corpo herdado pelas classes usa o modificador [[default]].', ['variáveis de instância', 'protected', 'private', 'abstract']],
          ],
        }),
        licao({
          titulo: 'SOLID com código Java', rotulo: 'Cinco princípios', incidencia: 'média', edital: ['PG5'],
          dicas: ['Procure o que obriga a mexer no código.', 'Um subtipo que surpreende quebra algum princípio.'],
          resumo: `
**SOLID** reúne cinco princípios para código fácil de mudar.

| Letra | Princípio | Pergunta de prova |
| S | Responsabilidade única | Quantos motivos a classe tem para mudar? |
| O | Aberto/Fechado | Para estender, preciso editar o que já funciona? |
| L | Substituição de Liskov | O subtipo cumpre o contrato do tipo base? |
| I | Segregação de interfaces | O cliente depende de métodos que não usa? |
| D | Inversão de dependência | A regra depende de abstração ou de detalhe? |

## S: responsabilidade única
Uma classe que calcula custas, gera PDF e envia e-mail tem três motivos para mudar. Separe em três classes.

## O: aberto para extensão, fechado para modificação
\`\`\`java
interface RegraDeCusta { BigDecimal calcular(Processo p); }
class CustaCivel implements RegraDeCusta { /* ... */ }
class CustaFiscal implements RegraDeCusta { /* ... */ }
\`\`\`
Um tipo novo vira uma classe nova. O sinal de violação é o \`switch\` por tipo que cresce a cada demanda.

## L: Liskov
Quem usa o tipo base deve poder receber qualquer subtipo sem surpresa. O subtipo não pode exigir mais nem entregar menos.
\`\`\`java
class ArquivoSomenteLeitura extends Arquivo {
    @Override void gravar(byte[] b) {
        throw new UnsupportedOperationException();
    }
}
\`\`\`
O contrato de \`Arquivo\` prometia gravação, e o subtipo quebra a promessa.

## I: interfaces pequenas
Em vez de uma interface com \`imprimir\`, \`digitalizar\` e \`enviarFax\`, crie três. A classe implementa só o que faz.

## D: inversão de dependência
Módulos de alto nível não dependem de módulos de baixo nível. Ambos dependem de **abstrações**.
\`\`\`java
class ProtocoloService {
    private final RepositorioDeProcessos repo; // interface
    ProtocoloService(RepositorioDeProcessos repo) {
        this.repo = repo;
    }
}
\`\`\`

## Não confunda
- **Inversão de dependência** é o princípio. **Injeção de dependência** é uma técnica que ajuda a cumpri-lo: alguém de fora entrega o objeto.

> Pegadinha FGV: \`UnsupportedOperationException\` em um subtipo aponta para Liskov. Já a interface “gorda”, que obriga a classe a ter métodos vazios, aponta para segregação de interfaces.
`,
          lacunas: [
            ['Uma classe com vários motivos para mudar viola o princípio da [[responsabilidade única]].', ['substituição de Liskov', 'segregação de interfaces', 'inversão de dependência'], { titulo: 'Letra S' }],
            ['Pelo princípio Aberto/Fechado, o código fica aberto para [[extensão]] e fechado para [[modificação]].', ['compilação', 'leitura', 'instanciação'], { titulo: 'Letra O' }],
            ['Um subtipo que lança exceção em operação prometida pelo tipo base viola a [[substituição de Liskov]].', ['responsabilidade única', 'segregação de interfaces', 'inversão de dependência'], { titulo: 'Letra L' }],
            ['Na inversão de dependência, módulos de alto e de baixo nível dependem de [[abstrações]].', ['classes concretas', 'métodos estáticos', 'atributos públicos', 'variáveis globais'], { titulo: 'Letra D' }],
            ['Dividir uma interface grande em contratos menores, para que o cliente não dependa do que não usa, é aplicar a [[segregação de interfaces]].', ['responsabilidade única', 'substituição de Liskov', 'inversão de dependência'], { titulo: 'Letra I' }],
          ],
        }),
        missao({
          titulo: 'Orientação a objetos e SOLID', rotulo: 'Missão: OO e SOLID', nivel: 'Médio', dicas: ['Pergunte qual é o tipo da variável e qual é o do objeto.', 'Nos princípios, procure o sintoma descrito.'],
          questoes: [
            {
              licoes: [4],
              enunciado: 'A desenvolvedora Teresa executou o programa Java a seguir.',
              codigo: `class Peca {
    String tipo = "peça";
    String titulo() { return "Peça"; }
    void mostrar() {
        System.out.println(titulo() + " " + tipo);
    }
}
class Peticao extends Peca {
    String tipo = "petição";
    @Override String titulo() { return "Petição"; }
}
class Main {
    public static void main(String[] args) {
        Peca p = new Peticao();
        p.mostrar();
        System.out.println(p.tipo);
    }
}`,
              comando: 'As duas linhas impressas serão, respectivamente,',
              alternativas: ['“Petição petição” e “petição”.', '“Petição peça” e “peça”.', '“Peça peça” e “peça”.', '“Petição peça” e “petição”.', '“Peça petição” e “peça”.'],
              certa: 'B',
              porque: 'O método titulo() foi sobrescrito, então vale o do objeto real: “Petição”. Atributo não é polimórfico: dentro de mostrar(), escrito em Peca, tipo é o de Peca. Em p.tipo, vale o tipo da variável, que também é Peca. Por isso “petição” em minúsculas não aparece.',
            },
            {
              licoes: [4],
              enunciado: 'O analista Rui estuda a ordem de inicialização de objetos em Java com o código a seguir.',
              codigo: `abstract class Documento {
    Documento() {
        System.out.print("A");
        preparar();
    }
    void preparar() { System.out.print("B"); }
}
class Sentenca extends Documento {
    private String texto = "X";
    Sentenca() { System.out.print("C"); }
    @Override void preparar() {
        System.out.print(texto == null ? "N" : texto);
    }
}`,
              comando: 'A execução de new Sentenca() imprime',
              alternativas: ['ABC', 'AXC', 'CAN', 'CAX', 'ANC'],
              certa: 'E',
              porque: 'O construtor de Documento roda primeiro e imprime A. A chamada a preparar() é polimórfica e cai na versão de Sentenca. Nesse momento, texto ainda não recebeu “X”, pois os atributos da subclasse são iniciados depois de super(). Sai N e, por fim, C. O B não aparece porque o método foi sobrescrito.',
            },
            {
              licoes: [4],
              enunciado: 'Considere os métodos sobrecarregados e as chamadas a seguir, em Java.',
              codigo: `static void registrar(Object o)  { System.out.print("objeto "); }
static void registrar(String s)  { System.out.print("texto "); }
static void registrar(Integer i) { System.out.print("inteiro "); }

public static void main(String[] args) {
    Object valor = "TJPB";
    registrar(valor);
    registrar("TJPB");
    registrar(10);
}`,
              comando: 'A saída impressa será',
              alternativas: ['objeto texto inteiro', 'texto texto inteiro', 'objeto texto objeto', 'objeto objeto objeto', 'texto texto objeto'],
              certa: 'A',
              porque: 'A sobrecarga é resolvida na compilação, pelo tipo declarado do argumento. A variável valor é do tipo Object, então vale a versão com Object, mesmo guardando uma String. O literal “TJPB” aciona a versão com String. O literal 10 é convertido para Integer, tipo mais específico que Object.',
            },
            {
              licoes: [5],
              enunciado: 'Na classe Calculadora, a cada novo tipo de custa a equipe do analista Omar edita o switch do método calcular, testa tudo de novo e reimplanta a classe.',
              codigo: `class Calculadora {
    BigDecimal calcular(Processo p) {
        return switch (p.tipoDeCusta()) {
            case "CIVEL"  -> p.valor().multiply(TAXA_CIVEL);
            case "FISCAL" -> p.valor().multiply(TAXA_FISCAL);
            default -> BigDecimal.ZERO;
        };
    }
}`,
              comando: 'Para que novos tipos sejam incluídos sem alterar a classe, em conformidade com o princípio Aberto/Fechado, a equipe deve',
              alternativas: [
                'mover o switch para um método estático de uma classe utilitária, chamada por todos os serviços.',
                'trocar o switch por uma cadeia de if e else no próprio método calcular.',
                'declarar Calculadora como final e manter uma cópia da classe para cada tipo de custa.',
                'criar a interface RegraDeCusta, com uma implementação por tipo, e delegar o cálculo a ela.',
                'tornar públicas as constantes de taxa, para que cada chamador faça a sua própria conta.',
              ],
              certa: 'D',
              porque: 'Com a interface, um tipo novo vira uma classe nova e a Calculadora continua intacta: aberta para extensão e fechada para modificação. Mover o switch ou trocá-lo por if mantém o mesmo ponto de edição. Copiar classes ou expor as taxas espalha a regra em vez de isolá-la.',
            },
            {
              licoes: [5],
              enunciado: 'A classe Arquivo oferece os métodos ler e gravar. A analista Júlia criou a subclasse ArquivoSomenteLeitura, cujo método gravar lança UnsupportedOperationException. Rotinas que recebiam qualquer Arquivo passaram a falhar em produção.',
              comando: 'O princípio SOLID violado diretamente pela subclasse é o da',
              alternativas: ['responsabilidade única.', 'inversão de dependência.', 'substituição de Liskov.', 'separação entre comando e consulta.', 'composição no lugar de herança.'],
              certa: 'C',
              porque: 'O subtipo não cumpre o contrato do tipo base: onde se espera um Arquivo que grava, recebe-se um que falha. Isso é violação de Liskov. Responsabilidade única trata de motivos para mudar, e inversão de dependência trata de depender de abstrações. As outras duas ideias são boas práticas, mas não são letras de SOLID.',
            },
            {
              licoes: [5, 4],
              enunciado: [
                'A respeito dos princípios SOLID, analise as afirmativas a seguir.',
                'I. Um serviço que recebe no construtor a interface RepositorioDeProcessos, e não a classe RepositorioOracle, está alinhado à inversão de dependência.',
                'II. A segregação de interfaces recomenda uma interface ampla por módulo, para que todo cliente encontre nela qualquer operação.',
                'III. Uma classe que calcula custas, gera o PDF da guia e envia o e-mail contraria a responsabilidade única.',
              ],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I e II, apenas.', 'I, II e III.'],
              certa: 'B',
              porque: 'A afirmativa I está certa: o serviço depende da abstração, e não do detalhe de banco. A III também, pois a classe tem três motivos para mudar. A II inverte o princípio: a segregação pede interfaces pequenas, para que ninguém dependa de métodos que não usa.',
            },
            {
              licoes: [4],
              enunciado: 'A equipe do TJPB revisa um material sobre classes abstratas e interfaces em Java 21. As afirmativas a seguir estão corretas, à exceção de uma. Assinale-a.',
              alternativas: [
                'Uma classe abstrata pode ter construtor, chamado pelas subclasses por meio de super.',
                'Uma interface pode ter métodos privados com corpo, usados por seus métodos default.',
                'Uma classe pode implementar várias interfaces e estender uma única classe.',
                'Uma classe abstrata pode ter métodos com corpo e métodos sem corpo.',
                'Uma interface pode declarar atributos de instância mutáveis, herdados por quem a implementa.',
              ],
              certa: 'E',
              porque: 'Todo atributo de interface é public, static e final, ou seja, uma constante. Estado de instância mutável só existe em classe. As demais estão certas: métodos privados em interface existem desde o Java 9, e a classe abstrata tem construtor, embora não possa ser instanciada diretamente.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Java: coleções, streams e recursos modernos', tituloCurto: 'Java moderno',
      fases: [
        licao({
          titulo: 'Coleções em Java', rotulo: 'Collections', incidencia: 'alta', edital: ['PG6'],
          dicas: ['Aceita repetição? Mantém ordem? Qual ordem?', 'Remover durante o laço pede cuidado.'],
          resumo: `
## Mapa da família
| Interface | Característica | Implementações |
| \`List\` | tem índice e aceita repetição | \`ArrayList\`, \`LinkedList\` |
| \`Set\` | não aceita repetição | \`HashSet\`, \`LinkedHashSet\`, \`TreeSet\` |
| \`Queue\` / \`Deque\` | saída pelas pontas | \`ArrayDeque\`, \`PriorityQueue\` |
| \`Map\` | chave única e valor | \`HashMap\`, \`LinkedHashMap\`, \`TreeMap\` |

\`Map\` **não** estende \`Collection\`.

## O prefixo diz a ordem
- **Hash**: sem ordem garantida. Operações em O(1) na média.
- **Linked** (\`LinkedHashSet\`, \`LinkedHashMap\`): ordem de **inserção**.
- **Tree**: ordem **natural** ou do \`Comparator\`. Operações em O(log n).

## Igualdade
- Coleções Hash usam \`hashCode\` e depois \`equals\`. Quem sobrescreve \`equals\` deve sobrescrever \`hashCode\`: objetos iguais precisam ter o mesmo código.
- Coleções Tree usam a **comparação**. Se ela devolver 0, os itens são tratados como repetidos.

\`\`\`java
Set<String> s = new TreeSet<>(Comparator.comparing(String::length));
s.add("oi"); s.add("lei"); s.add("tu");
// [oi, lei]: "tu" empata com "oi" e fica de fora
\`\`\`

## Duas armadilhas de remoção
\`\`\`java
List<Integer> l = new ArrayList<>(List.of(9, 8, 1));
l.remove(1);                  // índice 1: sai o 8
l.remove(Integer.valueOf(1)); // objeto: sai o 1
\`\`\`

Remover com \`lista.remove\` dentro de um for-each tende a lançar \`ConcurrentModificationException\`. Use \`removeIf\` ou o \`remove\` do \`Iterator\`.

## Coleções imutáveis
\`List.of\`, \`Set.of\` e \`Map.of\` criam coleções **imutáveis** e recusam \`null\`. Alterá-las lança \`UnsupportedOperationException\`.

## Métodos úteis de Map
- \`getOrDefault(k, 0)\`: devolve o padrão se a chave não existir, sem gravar nada.
- \`putIfAbsent(k, v)\`: grava só se faltar.
- \`merge(k, 1, Integer::sum)\`: ótimo para contar.
- \`entrySet()\`: percorre pares.

Para acesso concorrente, use \`ConcurrentHashMap\`. O \`HashMap\` comum não é seguro entre threads.

> Pegadinha FGV: \`LinkedHashSet\` guarda a ordem de inserção. \`TreeSet\` guarda a ordem dos valores. \`HashSet\` não promete ordem.
`,
          lacunas: [
            ['O [[LinkedHashSet]] mantém a ordem de inserção, enquanto o [[TreeSet]] mantém os elementos ordenados pelo valor.', ['HashSet', 'HashMap', 'IdentityHashMap']],
            ['Quem sobrescreve equals também deve sobrescrever [[hashCode]], para que coleções baseadas em dispersão funcionem.', ['toString', 'compareTo', 'clone', 'finalize']],
            ['Alterar uma lista criada com List.of lança [[UnsupportedOperationException]]. Remover itens pela lista dentro de um for-each tende a lançar [[ConcurrentModificationException]].', ['NullPointerException', 'ClassCastException', 'IndexOutOfBoundsException']],
            ['Map<String, Integer> total = new HashMap<>();\nfor (String v : varas) {\n  total.[[merge]](v, 1, Integer::sum);\n}\nint civel = total.[[getOrDefault]]("cível", 0);', ['containsKey', 'remove', 'keySet'], { codigo: true }],
            ['No TreeSet, dois elementos são considerados repetidos quando a [[comparação]] entre eles devolve zero.', ['concatenação', 'subtração dos índices', 'conversão em texto']],
          ],
        }),
        licao({
          titulo: 'Lambdas e Streams', rotulo: 'Streams e lambdas', incidencia: 'alta', edital: ['PG6', 'PG7'],
          dicas: ['Nada roda sem operação terminal.', 'Acompanhe um elemento por vez pelo caminho todo.'],
          resumo: `
Uma **lambda** é uma função curta. Ela só cabe onde se espera uma **interface funcional**, aquela com um único método abstrato.

| Interface | Recebe | Devolve | Método |
| \`Predicate<T>\` | T | boolean | \`test\` |
| \`Function<T,R>\` | T | R | \`apply\` |
| \`Consumer<T>\` | T | nada | \`accept\` |
| \`Supplier<T>\` | nada | T | \`get\` |

A lambda só usa variável local **final ou efetivamente final**. Somar em um \`int\` local dentro de \`forEach\` não compila.

## Anatomia de um stream
Fonte, operações **intermediárias** e uma operação **terminal**.

- Intermediárias, que são **preguiçosas**: \`filter\`, \`map\`, \`flatMap\`, \`sorted\`, \`distinct\`, \`limit\`.
- Terminais, que disparam tudo: \`forEach\`, \`collect\`, \`toList\`, \`count\`, \`reduce\`, \`findFirst\`, \`anyMatch\`.

\`\`\`java
List<String> nomes = processos.stream()
    .filter(p -> p.ano() >= 2024)
    .map(Processo::numero)
    .sorted()
    .toList();
\`\`\`

## Um elemento por vez
Sem \`sorted\`, cada elemento atravessa o caminho inteiro antes do próximo. E \`limit(2)\` encerra o trabalho assim que dois elementos passam. Os demais nem são filtrados.

## map e flatMap
- \`map\`: um elemento vira **um** resultado.
- \`flatMap\`: cada elemento vira um stream, e todos são **achatados** em um só.

## Agrupar
\`\`\`java
Map<String, Long> porVara = processos.stream()
    .collect(Collectors.groupingBy(
        Processo::vara, TreeMap::new, Collectors.counting()));
\`\`\`
Com \`TreeMap::new\`, as chaves saem em ordem. Sem ele, não há ordem garantida. \`Collectors.joining(", ")\` junta textos.

## Cuidados
- Um stream só pode ser usado **uma vez**. Reusar lança \`IllegalStateException\`.
- \`Stream.toList()\` devolve lista que não aceita alteração.
- O stream não altera a coleção de origem.

## Optional
\`orElse(valor())\` **sempre** avalia o argumento, mesmo com valor presente. \`orElseGet(() -> valor())\` só avalia se estiver vazio. \`orElseThrow()\` lança exceção se estiver vazio.

> Pegadinha FGV: pipeline só com \`filter\` e \`map\`, sem operação terminal, não imprime nem processa nada.
`,
          lacunas: [
            ['Operações como filter e map são [[intermediárias]] e só executam quando há uma operação [[terminal]].', ['paralelas', 'estáticas', 'recursiva', 'inicial']],
            ['A operação [[flatMap]] achata em um só stream os streams gerados por cada elemento, enquanto [[map]] produz um resultado por elemento.', ['filter', 'reduce', 'peek']],
            ['List<String> ativos = processos.[[stream]]()\n  .[[filter]](p -> p.ativo())\n  .[[map]](p -> p.numero())\n  .toList();', ['collect', 'count', 'forEach'], { codigo: true }],
            ['A interface funcional [[Predicate]] recebe um valor e devolve boolean. A [[Supplier]] não recebe nada e devolve um valor.', ['Consumer', 'BiConsumer', 'Runnable']],
            ['Uma lambda só pode usar variável local que seja final ou [[efetivamente final]].', ['declarada como static', 'do tipo primitivo', 'volatile']],
            ['Em Optional, o método [[orElseGet]] só executa a função alternativa se não houver valor, ao contrário de [[orElse]], que sempre avalia o argumento.', ['isEmpty', 'isPresent', 'ifPresent']],
          ],
        }),
        missao({
          titulo: 'Coleções e streams', rotulo: 'Missão: coleções e streams', nivel: 'Médio', dicas: ['Escreva o conteúdo da coleção a cada linha.', 'No stream, siga um elemento de cada vez.'],
          questoes: [
            {
              licoes: [6],
              enunciado: 'O desenvolvedor Elias executou o trecho Java a seguir, com os imports necessários.',
              codigo: `Set<String> termos =
    new TreeSet<>(Comparator.comparing(String::length));
termos.add("vara");
termos.add("ata");
termos.add("juiz");
termos.add("réu");
termos.add("autos");
System.out.println(termos);`,
              comando: 'A saída impressa será',
              alternativas: ['[vara, ata, juiz, réu, autos]', '[ata, réu, juiz, vara, autos]', '[ata, autos, juiz, réu, vara]', '[ata, vara, autos]', '[réu, juiz, autos]'],
              certa: 'D',
              porque: 'O TreeSet usa o comparador tanto para ordenar quanto para decidir o que é repetido. Como ele compara só o tamanho, “juiz” empata com “vara” e “réu” empata com “ata”. Os dois são recusados, pois o primeiro a entrar permanece. Restam os tamanhos 3, 4 e 5, em ordem crescente.',
            },
            {
              licoes: [6],
              enunciado: 'Considere o trecho Java a seguir.',
              codigo: `List<Integer> prazos = new ArrayList<>(List.of(5, 3, 1, 2));
prazos.remove(2);
prazos.remove(Integer.valueOf(2));
System.out.println(prazos);`,
              comando: 'A saída impressa será',
              alternativas: ['[5, 3]', '[5, 3, 1]', '[5, 1]', '[3, 1]', '[5, 3, 2]'],
              certa: 'A',
              porque: 'Com um int, remove(2) apaga a posição 2, que guarda o valor 1. Sobra [5, 3, 2]. Com um Integer, a remoção é por objeto, e sai o valor 2. O resultado [5, 3, 1] só ocorreria se a primeira chamada também procurasse pelo valor 2.',
            },
            {
              licoes: [7],
              enunciado: 'A analista Bruna quer entender a ordem de execução de um stream e rodou o código a seguir.',
              codigo: `Stream.of(1, 2, 3, 4, 5, 6)
    .filter(n -> {
        System.out.print("f" + n + " ");
        return n % 2 == 0;
    })
    .map(n -> {
        System.out.print("m" + n + " ");
        return n * 10;
    })
    .limit(2)
    .forEach(n -> System.out.print(n + " "));`,
              comando: 'A saída impressa será',
              alternativas: [
                'f1 f2 f3 f4 f5 f6 m2 m4 20 40',
                'f1 f2 f3 f4 m2 m4 20 40',
                'f1 f2 m2 20 f3 f4 m4 40',
                'f1 f2 m2 20 f3 f4 m4 40 f5 f6',
                'f2 m2 20 f4 m4 40',
              ],
              certa: 'C',
              porque: 'Cada elemento percorre o caminho inteiro antes do próximo. O 1 para no filtro. O 2 passa, é mapeado e impresso como 20. O mesmo ocorre com 3 e 4. Quando o segundo resultado passa pelo limit, o processamento termina, e por isso 5 e 6 nem chegam ao filtro. O filtro também imprime os elementos que recusa.',
            },
            {
              licoes: [7, 6],
              enunciado: 'O servidor Ivo agrupou termos pelo tamanho com o código Java a seguir.',
              codigo: `List<String> termos = List.of("mandado", "ata", "juiz",
    "autor", "reu", "vara", "prazo");
Map<Integer, Long> m = termos.stream()
    .collect(Collectors.groupingBy(
        String::length, TreeMap::new, Collectors.counting()));
System.out.println(m);`,
              comando: 'A saída impressa será',
              alternativas: [
                '{7=1, 3=2, 4=2, 5=2}',
                '{3=[ata, reu], 4=[juiz, vara], 5=[autor, prazo], 7=[mandado]}',
                '{1=7, 2=3, 2=4, 2=5}',
                '{ata=1, autor=1, juiz=1, mandado=1, prazo=1, reu=1, vara=1}',
                '{3=2, 4=2, 5=2, 7=1}',
              ],
              certa: 'E',
              porque: 'A chave do grupo é o tamanho e o valor é a contagem feita por counting(). O TreeMap põe as chaves em ordem crescente, e por isso o 7 vai para o fim, mesmo sendo o primeiro da lista. As listas de termos apareceriam se counting() não fosse usado.',
            },
            {
              licoes: [6],
              enunciado: 'A rotina a seguir deveria apagar da lista os códigos iniciados por x, mas lança ConcurrentModificationException.',
              codigo: `List<String> lista =
    new ArrayList<>(List.of("ok", "x1", "x2", "ok2"));
for (String s : lista) {
    if (s.startsWith("x")) {
        lista.remove(s);
    }
}`,
              comando: 'Para que a rotina termine sem erro e apague todos esses códigos, o desenvolvedor deve',
              alternativas: [
                'trocar ArrayList por LinkedList, mantendo o laço.',
                'substituir o laço por lista.removeIf(s -> s.startsWith("x")).',
                'trocar lista.remove(s) por lista.remove(lista.indexOf(s)), mantendo o laço.',
                'usar for com índice crescente de 0 a size(), chamando lista.remove(i) no if.',
                'declarar a variável lista como final, mantendo o laço.',
              ],
              certa: 'B',
              porque: 'O removeIf percorre e remove com segurança. No for-each, qualquer remoção feita pela lista invalida o iterador, seja ela ArrayList ou LinkedList, por objeto ou por índice. O for com índice crescente não lança a exceção, mas pula o item que ocupa o lugar do removido: x2 ficaria na lista. O final só impede trocar a referência.',
            },
            {
              licoes: [7],
              enunciado: [
                'Sobre a API de Streams do Java 21, analise as afirmativas a seguir.',
                'I. O método map converte cada elemento em um resultado, enquanto flatMap reúne em um único stream os streams gerados pelos elementos.',
                'II. As operações filter e map são executadas assim que declaradas, mesmo sem operação terminal.',
                'III. A lista devolvida por Stream.toList() não aceita chamadas de add nem de remove.',
              ],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'I, II e III.'],
              certa: 'D',
              porque: 'A afirmativa I descreve bem a diferença entre os dois métodos. A III está certa: alterar essa lista lança UnsupportedOperationException. A II é falsa, porque filter e map são intermediárias e preguiçosas. Elas só executam quando uma operação terminal, como collect ou forEach, é chamada.',
            },
            {
              licoes: [6],
              enunciado: 'Um serviço do TJPB recebe números de processo, com repetições. A própria coleção deve recusar os repetidos e, ao ser percorrida, devolver os números na ordem em que chegaram.',
              comando: 'A implementação adequada da API de coleções do Java é',
              alternativas: ['LinkedHashSet.', 'HashSet.', 'TreeSet.', 'LinkedList.', 'PriorityQueue.'],
              certa: 'A',
              porque: 'O LinkedHashSet é um conjunto, então não guarda repetidos, e mantém a ordem de inserção. O HashSet não garante ordem alguma e o TreeSet ordena pelo valor. A LinkedList preserva a chegada, mas aceita repetição. A PriorityQueue também aceita repetidos e entrega primeiro o menor.',
            },
            {
              licoes: [7],
              enunciado: 'A desenvolvedora Alba executou as linhas a seguir em Java.',
              codigo: `Stream<String> s = Stream.of("a", "b", "c");
System.out.println(s.count());
s.forEach(System.out::print);`,
              comando: 'O resultado da execução é que o programa',
              alternativas: [
                'imprime 3 e, na linha seguinte, abc.',
                'não compila, pois s não foi declarada como final.',
                'imprime 3 e lança IllegalStateException.',
                'imprime 0 e, na linha seguinte, abc.',
                'imprime 3 e termina normalmente, sem mais nada.',
              ],
              certa: 'C',
              porque: 'O count é uma operação terminal e consome o stream. Ao chamar forEach no mesmo objeto, a API lança IllegalStateException, com aviso de que o stream já foi usado. Para percorrer de novo, é preciso criar outro stream a partir da fonte. Não há erro de compilação, porque s não é usada dentro de lambda.',
            },
          ],
        }),
        licao({
          titulo: 'Java 21: records, sealed, padrões e threads virtuais', rotulo: 'Java 21 em diante', incidencia: 'alta', edital: ['PG7'],
          fonte: { nome: 'Oracle: Virtual Threads (Java 21)', url: 'https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html' },
          dicas: ['O compilador sabe quais subtipos existem?', 'A tarefa espera ou calcula?'],
          resumo: `
## Records
Um **record** é uma classe para carregar dados. O compilador gera construtor, acessores, \`equals\`, \`hashCode\` e \`toString\`.

\`\`\`java
record Processo(String numero, int ano) {
    Processo {                       // construtor compacto
        if (ano < 1900) throw new IllegalArgumentException();
        numero = numero.strip();
    }
}
var p = new Processo(" 10 ", 2026);
p.numero();  // "10": acessor sem get
\`\`\`

- Os componentes são \`final\`. O record é implicitamente \`final\`.
- Não estende outra classe, mas **implementa interfaces**.
- Não aceita atributo de instância extra.

## Sealed
Limita quem pode estender ou implementar. Cada subtipo permitido deve ser \`final\`, \`sealed\` ou \`non-sealed\`. Records já são \`final\`.

\`\`\`java
sealed interface Recurso permits Apelacao, Agravo {}
record Apelacao(int dias) implements Recurso {}
record Agravo(int dias, boolean urgente) implements Recurso {}
\`\`\`

## Switch com padrões
\`\`\`java
String s = switch (recurso) {
    case Agravo(int d, boolean u) when u -> "urgente " + d;
    case Agravo a -> "agravo " + a.dias();
    case Apelacao a -> "apelação " + a.dias();
};
\`\`\`

- A **seta** não cai no caso seguinte. Com dois-pontos e sem \`break\`, cai.
- Bloco com chaves devolve valor com \`yield\`.
- O \`switch\` que devolve valor precisa ser **exaustivo**. Com tipo sealed, dispensa \`default\`: se surgir um subtipo novo, o código **não compila** até ser tratado.
- \`if (o instanceof String t)\` testa e já converte.

## Threads virtuais
São threads leves, gerenciadas pela JVM. Ao bloquear em **E/S**, a thread virtual solta a **portadora**, que é uma thread de plataforma, e outra ocupa o lugar. Milhares delas dividem poucas portadoras.

\`\`\`java
try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {
    ex.submit(() -> consultarTribunal());
}
\`\`\`

- Boas para muitas tarefas que **esperam**. Não aceleram cálculo pesado.
- **Não use pool**: crie uma por tarefa. Para limitar o acesso a um recurso, use \`Semaphore\`.
- São sempre threads daemon.
- Até o Java 23, bloquear dentro de \`synchronized\` prendia a portadora. O Java 24 resolveu esse caso.

> Pegadinha FGV: thread virtual aumenta a **vazão**, não a velocidade de cada tarefa. E não há uma thread do sistema operacional para cada thread virtual.
`,
          lacunas: [
            ['sealed interface Recurso [[permits]] Apelacao, Agravo {}\n[[record]] Apelacao(int dias) [[implements]] Recurso {}', ['extends', 'throws', 'enum', 'non-sealed'], { codigo: true, titulo: 'Hierarquia fechada' }],
            ['String s = switch (dia) {\n  case 6, 7 -> "fim de semana";\n  default -> {\n    registrar(dia);\n    [[yield]] "útil";\n  }\n};', ['return', 'break', 'continue', 'case'], { codigo: true, titulo: 'Switch como expressão' }],
            ['Uma classe comum permitida por um tipo sealed deve ser declarada final, sealed ou [[non-sealed]].', ['abstract', 'static', 'protected', 'default'], { titulo: 'Tipos selados' }],
            ['A thread virtual libera a thread [[portadora]] quando bloqueia em operação de [[E/S]].', ['daemon', 'principal', 'cálculo intensivo', 'ordenação em memória'], { titulo: 'Concorrência leve' }],
            ['Todo record é implicitamente [[final]] e pode implementar [[interfaces]].', ['abstract', 'sealed', 'superclasses', 'pacotes'], { titulo: 'Classe de dados' }],
            ['O switch que devolve valor precisa ser [[exaustivo]], ou seja, cobrir todos os casos possíveis.', ['assíncrono', 'recursivo', 'estático', 'numérico'], { titulo: 'Cobertura de casos' }],
          ],
        }),
        missao({
          titulo: 'Recursos modernos do Java', rotulo: 'Missão: Java moderno', nivel: 'Difícil', dicas: ['Pergunte se o erro aparece na compilação ou na execução.', 'Leia cada caso do switch até achar um break.'],
          questoes: [
            {
              licoes: [8],
              enunciado: 'O analista Gustavo modelou processos com um record e executou o código a seguir em Java 21.',
              codigo: `record Processo(String numero, int ano) {
    Processo {
        numero = numero.strip();
    }
    Processo(String numero) { this(numero, 2026); }
}

var a = new Processo(" 10 ");
var b = new Processo("10", 2026);
System.out.println(a.equals(b) + " " + (a == b) + " " + a);`,
              comando: 'A saída impressa será',
              alternativas: [
                'false false Processo[numero= 10 , ano=2026]',
                'true false Processo[numero=10, ano=2026]',
                'true true Processo[numero=10, ano=2026]',
                'false false Processo[numero=10, ano=2026]',
                'true false Processo(numero=10, ano=2026)',
              ],
              certa: 'B',
              porque: 'O construtor de um argumento chama o principal, e o construtor compacto retira os espaços. Os dois objetos ficam com os mesmos valores, e o equals gerado compara componente por componente: true. O operador == compara referências, que são diferentes: false. O toString gerado usa colchetes, e não parênteses.',
            },
            {
              licoes: [8],
              enunciado: 'Em um sistema em Java 21, há o tipo selado e o switch a seguir. A equipe acrescentou o record Embargos à cláusula permits e o declarou como implementação de Recurso, sem mexer no método prazo.',
              codigo: `sealed interface Recurso permits Apelacao, Agravo {}
record Apelacao(int dias) implements Recurso {}
record Agravo(int dias) implements Recurso {}

static String prazo(Recurso r) {
    return switch (r) {
        case Apelacao a -> "apelação " + a.dias();
        case Agravo a -> "agravo " + a.dias();
    };
}`,
              comando: 'Ao recompilar todo o código, é correto afirmar que',
              alternativas: [
                'o método compila e devolve null quando recebe Embargos.',
                'o método compila e executa o último caso quando recebe Embargos.',
                'o record Embargos é recusado, pois records não implementam interfaces seladas.',
                'ocorre erro de compilação no switch, que deixou de cobrir todos os casos.',
                'ocorre erro de compilação na interface, que admite no máximo dois subtipos.',
              ],
              certa: 'D',
              porque: 'O switch que devolve valor precisa ser exaustivo. Como o tipo é selado, o compilador conhece todos os subtipos e acusa a falta de Embargos. Essa é a vantagem de não escrever default. Records podem implementar interface selada, pois são implicitamente final, e não há limite de dois subtipos.',
            },
            {
              licoes: [8],
              enunciado: 'Uma aplicação do TJPB em Java 21 recebe picos de 10.000 tarefas simultâneas. Cada tarefa faz chamadas HTTP bloqueantes a outros tribunais e passa quase todo o tempo esperando a resposta.',
              comando: 'Para aproveitar bem as threads virtuais, a equipe deve',
              alternativas: [
                'criar uma thread virtual por tarefa e manter o código bloqueante simples.',
                'manter um pool fixo de 200 threads virtuais e reaproveitá-las entre as tarefas.',
                'limitar a quantidade de threads virtuais ao número de núcleos do processador.',
                'reservar uma thread de plataforma exclusiva para cada thread virtual criada.',
                'trocar as chamadas HTTP por assíncronas, pois thread virtual não pode bloquear.',
              ],
              certa: 'A',
              porque: 'Threads virtuais são baratas e foram feitas para o modelo de uma por tarefa. Ao bloquear em E/S, elas liberam a thread portadora, então o código bloqueante continua simples. A documentação orienta a não usar pool. Limitar aos núcleos faz sentido para cálculo pesado, e reservar uma thread de plataforma para cada uma anularia o ganho.',
            },
            {
              licoes: [8],
              enunciado: 'Considere o trecho Java a seguir, que mistura as duas formas de switch.',
              codigo: `int dia = 2;
String r = "";
switch (dia) {
    case 1: r += "a";
    case 2: r += "b";
    case 3: r += "c"; break;
    default: r += "d";
}
String s = switch (dia) {
    case 1, 2 -> {
        String t = "x";
        yield t + r;
    }
    default -> "z";
};
System.out.println(s);`,
              comando: 'A saída impressa será',
              alternativas: ['xb', 'xbcd', 'z', 'xabc', 'xbc'],
              certa: 'E',
              porque: 'No switch com dois-pontos, a execução entra no caso 2, soma b e, sem break, cai no caso 3, soma c e para. Assim, r vale “bc”. No switch com seta, não há queda: o caso 1, 2 devolve, com yield, “x” seguido de r. O “d” só entraria se faltasse também o break do caso 3.',
            },
            {
              licoes: [7, 8],
              enunciado: 'A desenvolvedora Marta tentou somar prazos com o código Java a seguir, que não compila.',
              codigo: `int total = 0;
List.of(15, 5, 10).forEach(n -> total += n);
System.out.println(total);`,
              comando: 'A causa do erro é que',
              alternativas: [
                'List.of devolve uma lista imutável, que não pode ser percorrida com forEach.',
                'o parâmetro n precisa ter o tipo declarado explicitamente na lambda.',
                'a variável local total é modificada na lambda e não é efetivamente final.',
                'o método forEach exige uma lambda que devolva valor, e total += n não devolve.',
                'a variável total deveria ser do tipo Integer para ser usada em uma lambda.',
              ],
              certa: 'C',
              porque: 'Uma lambda só captura variáveis locais finais ou efetivamente finais. Como total é alterada, o compilador recusa. Trocar por Integer não muda nada. A lista imutável pode ser percorrida, só não pode ser alterada. Uma saída correta é usar stream com mapToInt e sum.',
            },
            {
              licoes: [8],
              enunciado: [
                'Sobre recursos do Java 21, assinale (V) para a afirmativa verdadeira e (F) para a falsa.',
                '( ) Um record pode estender uma classe abstrata, desde que ela não tenha atributos.',
                '( ) Uma classe comum que implementa diretamente uma interface selada precisa ser declarada final, sealed ou non-sealed.',
                '( ) As threads virtuais são sempre threads daemon.',
              ],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'F – V – V.', 'F – F – V.', 'V – F – V.', 'F – V – F.'],
              certa: 'B',
              porque: 'O record já estende java.lang.Record e não aceita extends, com ou sem atributos na outra classe. A segunda afirmativa é a regra dos subtipos de um tipo selado, e quem a descumpre recebe erro de compilação. A terceira também vale: tentar mudar uma thread virtual para não daemon lança IllegalArgumentException.',
            },
            {
              licoes: [7],
              enunciado: 'O analista Saulo comparou dois métodos de Optional com o código Java a seguir.',
              codigo: `static String padrao() {
    System.out.print("P");
    return "x";
}

public static void main(String[] args) {
    Optional<String> o = Optional.of("v");
    System.out.print(o.orElse(padrao()));
    System.out.print(o.orElseGet(() -> padrao()));
}`,
              comando: 'A saída impressa será',
              alternativas: ['vv', 'PxPx', 'PvPv', 'Pvv', 'vPv'],
              certa: 'D',
              porque: 'O argumento de orElse é avaliado antes da chamada, mesmo com valor presente. Por isso o P sai primeiro, seguido de v. O orElseGet recebe uma função, que só roda se o Optional estiver vazio. Como há valor, imprime apenas v. O x nunca aparece, porque o valor presente sempre vence.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Jakarta EE, Spring e JPA', tituloCurto: 'Spring e JPA',
      fases: [
        licao({
          titulo: 'Jakarta EE e o contêiner do Spring', rotulo: 'Jakarta EE e Spring Boot', incidencia: 'alta', edital: ['PG8', 'PG9'],
          fonte: { nome: 'Spring Boot: documentação de referência', url: 'https://docs.spring.io/spring-boot/reference/using/auto-configuration.html' },
          dicas: ['Quantas instâncias do bean existem?', 'Quem cria o objeto: você ou o contêiner?'],
          resumo: `
## Jakarta EE
É um conjunto de **especificações** para aplicações corporativas, antes chamado Java EE. Desde o Jakarta EE 9, os pacotes trocaram \`javax\` por \`jakarta\`. O Spring Boot 3 e os seguintes usam o nome novo.

| Especificação | Para quê | Sinais no código |
| Servlet | tratar requisições HTTP | \`HttpServletRequest\`, filtros |
| Jakarta REST (JAX-RS) | serviços REST | \`@Path\`, \`@GET\` |
| CDI | injeção, escopos e eventos | \`@Inject\`, \`@ApplicationScoped\`, \`@Observes\` |
| Persistence (JPA) | mapeamento objeto-relacional | \`@Entity\`, \`EntityManager\` |
| Bean Validation | validar dados | \`@NotNull\`, \`@Size\` |
| Enterprise Beans (EJB) | componentes de negócio | \`@Stateless\` |
| Faces (JSF) | telas no servidor | componentes de página e beans |

No CDI, o escopo padrão é \`@Dependent\`.

## Injeção no Spring
O contêiner cria os objetos, chamados **beans**, e entrega as dependências. É a **inversão de controle**.

\`\`\`java
@Service
class ProtocoloService {
    private final ProcessoRepository repo;
    ProtocoloService(ProcessoRepository repo) { // injeção por construtor
        this.repo = repo;
    }
}
\`\`\`

- \`@Component\`, \`@Service\`, \`@Repository\` e \`@Controller\` registram a classe. \`@Bean\` registra o retorno de um método em classe \`@Configuration\`.
- Com um único construtor, \`@Autowired\` é dispensável.
- Dois beans do mesmo tipo geram \`NoUniqueBeanDefinitionException\`. Resolva com \`@Primary\` em **um** deles ou \`@Qualifier\` no ponto de injeção.

## Escopos
| Escopo | Instâncias |
| singleton (**padrão**) | uma por contêiner |
| prototype | uma nova a cada pedido |
| request | uma por requisição HTTP |
| session | uma por sessão HTTP |

O singleton é compartilhado entre threads. Não guarde dado de requisição em atributo.

## Spring Boot
- \`@SpringBootApplication\` reúne \`@Configuration\`, \`@EnableAutoConfiguration\` e \`@ComponentScan\`.
- A **autoconfiguração** cria beans conforme as bibliotecas presentes e **recua** quando você define o seu. Para ver o relatório, inicie com \`--debug\`.
- Os **starters** são pacotes de dependências combinadas.
- O **Actuator** expõe saúde, métricas e outros dados em \`/actuator\`. Por padrão, só \`health\` aparece via HTTP. Os demais entram por \`management.endpoints.web.exposure.include\`.

> Pegadinha FGV: no prototype, o Spring cria e entrega, mas **não** executa os métodos de destruição, como \`@PreDestroy\`.
`,
          lacunas: [
            ['O escopo padrão de um bean do Spring é [[singleton]]. O escopo que entrega uma instância nova a cada pedido é [[prototype]].', ['request', 'session', 'application'], { titulo: 'Escopos de beans' }],
            ['Quando há dois beans do mesmo tipo, a anotação [[@Qualifier]] indica no ponto de injeção qual deles usar.', ['@Bean', '@Component', '@Service', '@Scope']],
            ['A [[autoconfiguração]] do Boot cria beans conforme as bibliotecas presentes e recua se a equipe definir o próprio bean.', ['compilação antecipada', 'serialização', 'internacionalização'], { titulo: 'Spring Boot' }],
            ['No Jakarta EE, a especificação [[CDI]] cuida da injeção de dependência e a [[JAX-RS]] define anotações como @Path e @GET.', ['JPA', 'JMS', 'JSF'], { titulo: 'Especificações' }],
            ['@Service\nclass CustaService {\n  private final TabelaRepository repo;\n  [[CustaService]](TabelaRepository repo) {\n    [[this]].repo = repo;\n  }\n}', ['super', 'TabelaRepository', '@Bean', 'new'], { codigo: true, titulo: 'Injeção por construtor' }],
            ['Por padrão, o único endpoint do Actuator exposto via HTTP é o [[health]].', ['metrics', 'env', 'beans', 'shutdown'], { titulo: 'Monitoramento' }],
          ],
        }),
        licao({
          titulo: 'Spring Web, transações e tarefas assíncronas', rotulo: 'REST, @Transactional e @Async', incidencia: 'alta', edital: ['PG9'],
          fonte: { nome: 'Spring Framework: uso de @Transactional', url: 'https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html' },
          dicas: ['De onde vem cada dado da requisição?', 'A chamada passou pelo proxy?'],
          resumo: `
## Controlador REST
\`@RestController\` equivale a \`@Controller\` mais \`@ResponseBody\`: o retorno vira o corpo da resposta, em geral JSON.

\`\`\`java
@RestController
@RequestMapping("/varas")
class VaraController {
    @GetMapping("/{id}")
    Vara buscar(@PathVariable Long id) { ... }

    @GetMapping
    List<Vara> listar(@RequestParam(defaultValue = "0") int pagina) { ... }

    @PostMapping
    ResponseEntity<Vara> criar(@Valid @RequestBody NovaVara dados) { ... }
}
\`\`\`

| Anotação | Origem do dado |
| \`@PathVariable\` | trecho do caminho: \`/varas/3\` |
| \`@RequestParam\` | parâmetro da consulta: \`?pagina=2\` |
| \`@RequestBody\` | corpo da requisição, convertido de JSON |
| \`@RequestHeader\` | cabeçalho HTTP |

\`@RestControllerAdvice\` com \`@ExceptionHandler\` centraliza o tratamento de erros.

## @Transactional
O Spring envolve o bean em um **proxy**, que abre a transação antes do método e confirma ou desfaz no fim.

- **Rollback padrão**: só para \`RuntimeException\` e \`Error\`. Exceção **verificada**, como \`IOException\`, resulta em commit. Mude com \`rollbackFor\`.
- **Propagação padrão**: \`REQUIRED\`, que entra na transação atual ou cria uma. \`REQUIRES_NEW\` suspende a atual e abre outra.
- Se o método capturar a exceção e não relançar, o proxy não a vê e confirma a transação.
- \`readOnly = true\` é uma dica de otimização para leitura.

## A armadilha da chamada interna
\`\`\`java
public void importar(List<Peca> pecas) {
    pecas.forEach(this::gravar); // não passa pelo proxy
}
@Transactional
public void gravar(Peca p) { ... }
\`\`\`
Chamar pelo \`this\` ignora o proxy, e a anotação não tem efeito. A solução usual é mover o método para **outro bean**.

## @Async
- \`@EnableAsync\` em uma classe de configuração liga o recurso. \`@Async\` marca o método.
- O retorno é \`void\` ou do tipo \`Future\`, como \`CompletableFuture\`.
- Exceção em método \`void\` não chega a quem chamou. Trate com \`AsyncUncaughtExceptionHandler\`.
- \`@Async("nome")\` escolhe o executor.
- Também usa proxy, então a chamada interna roda na **mesma thread**.

> Pegadinha FGV: \`@Transactional\` não desfaz tudo em qualquer erro. Sem \`rollbackFor\`, a exceção verificada confirma o que já foi gravado.
`,
          lacunas: [
            ['A anotação [[@RequestBody]] converte o corpo JSON em objeto, enquanto [[@PathVariable]] lê um trecho do caminho da URL.', ['@RequestParam', '@RequestHeader', '@ResponseBody']],
            ['Por padrão, o Spring desfaz a transação em caso de [[RuntimeException]] ou Error, mas a confirma se a exceção lançada for [[verificada]].', ['Throwable', 'não verificada', 'encadeada'], { titulo: 'Desfazer a transação' }],
            ['@[[GetMapping]]("/{id}")\nVara buscar(@[[PathVariable]] Long id) {\n  return servico.buscar(id);\n}', ['PostMapping', 'RequestBody', 'RequestHeader', 'Autowired'], { codigo: true, titulo: 'Leitura por identificador' }],
            ['Chamar um método @Transactional pelo this, na mesma classe, não abre transação porque a chamada não passa pelo [[proxy]].', ['compilador', 'repositório', 'controlador', 'cache'], { titulo: 'Chamada interna' }],
            ['A anotação [[@EnableAsync]] liga o suporte a execução assíncrona, e a [[@Async]] marca o método que será executado em outra thread.', ['@Component', '@EnableCaching', '@Transactional'], { titulo: 'Execução em segundo plano' }],
            ['A propagação [[REQUIRED]] participa da transação atual ou cria uma. A propagação [[REQUIRES_NEW]] suspende a atual e abre outra.', ['MANDATORY', 'NEVER', 'SUPPORTS'], { titulo: 'Propagação' }],
          ],
        }),
        missao({
          titulo: 'Spring e Jakarta EE', rotulo: 'Missão: Spring', nivel: 'Médio', dicas: ['Lembre do que o proxy enxerga.', 'Um bean, muitas requisições ao mesmo tempo.'],
          questoes: [
            {
              licoes: [10],
              enunciado: 'O analista Breno criou o método a seguir para atender à requisição POST /varas/3/processos?urgente=true, que traz no corpo um JSON com os dados do processo.',
              codigo: `@RestController
@RequestMapping("/varas")
class ProcessoController {
    @PostMapping("/{id}/processos")
    ResponseEntity<Void> criar(
            /* 1 */ Long id,
            /* 2 */ boolean urgente,
            /* 3 */ NovoProcesso dados) {
        servico.criar(id, urgente, dados);
        return ResponseEntity.status(201).build();
    }
}`,
              comando: 'As lacunas 1, 2 e 3 devem ser preenchidas, respectivamente, com',
              alternativas: [
                '@RequestParam, @PathVariable e @RequestBody.',
                '@PathVariable, @RequestBody e @RequestParam.',
                '@PathVariable, @RequestParam e @RequestBody.',
                '@RequestBody, @RequestParam e @PathVariable.',
                '@PathVariable, @RequestHeader e @RequestBody.',
              ],
              certa: 'C',
              porque: 'O id é um trecho do caminho, então usa @PathVariable. O parâmetro urgente vem depois do ponto de interrogação, e por isso é @RequestParam. O JSON do corpo é convertido em NovoProcesso com @RequestBody. O @RequestHeader leria um cabeçalho HTTP, que não é o caso de urgente.',
            },
            {
              licoes: [10],
              enunciado: 'A desenvolvedora Clara chama o método importar a partir de um controlador e percebe que a peça e o registro de auditoria não são gravados em uma mesma transação. O projeto usa a configuração padrão do Spring, baseada em proxy.',
              codigo: `@Service
class LoteService {
    public void importar(List<Peca> pecas) {
        for (Peca p : pecas) {
            gravar(p);
        }
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void gravar(Peca p) {
        repo.save(p);
        auditoria.save(new Registro(p));
    }
}`,
              comando: 'A causa do problema é que',
              alternativas: [
                'a chamada a gravar é interna à classe e não passa pelo proxy.',
                'a propagação REQUIRES_NEW só funciona dentro de uma transação já aberta.',
                'o método gravar precisaria ser privado para receber a transação.',
                'a anotação @Transactional só tem efeito em classes com @Repository.',
                'o laço for impede a abertura de mais de uma transação por requisição.',
              ],
              certa: 'A',
              porque: 'O proxy só intercepta chamadas que chegam de fora do objeto. Como importar chama gravar pelo próprio this, a anotação é ignorada. Mover gravar para outro bean resolve. REQUIRES_NEW cria uma transação mesmo sem outra aberta, e um método privado não seria interceptado pelo proxy.',
            },
            {
              licoes: [10],
              enunciado: 'No método a seguir, enviar lança IOException quando o armazenamento está fora do ar. O analista Heitor notou que, nesse caso, o registro da peça continua gravado no banco. O projeto usa a configuração padrão do Spring.',
              codigo: `@Transactional
public void protocolar(Peca p) throws IOException {
    repo.save(p);
    armazenamento.enviar(p.arquivo());
}`,
              comando: 'Para que a gravação seja desfeita quando enviar falhar, Heitor deve usar',
              alternativas: [
                '@Transactional(isolation = Isolation.SERIALIZABLE).',
                '@Transactional(propagation = Propagation.REQUIRES_NEW).',
                '@Transactional(noRollbackFor = IOException.class).',
                '@Transactional(timeout = 30).',
                '@Transactional(rollbackFor = IOException.class).',
              ],
              certa: 'E',
              porque: 'Por padrão, só RuntimeException e Error provocam rollback. IOException é verificada, então a transação é confirmada. O atributo rollbackFor inclui a exceção na regra. Já noRollbackFor faz o contrário, e mudar a propagação, o isolamento ou o tempo limite não altera quais exceções desfazem a transação.',
            },
            {
              licoes: [9],
              enunciado: 'Em produção, com muitos acessos simultâneos, usuários do controlador a seguir às vezes recebem dados do CPF consultado por outra pessoa.',
              codigo: `@RestController
class ConsultaController {
    private final CadastroService servico;
    private String cpfAtual;

    ConsultaController(CadastroService servico) {
        this.servico = servico;
    }

    @GetMapping("/consulta")
    Cadastro consultar(@RequestParam String cpf) {
        cpfAtual = cpf;
        return servico.buscar(cpfAtual);
    }
}`,
              comando: 'A respeito da causa e da correção, é correto afirmar que',
              alternativas: [
                'o Spring cria um controlador por requisição, e o atributo deve ser declarado como static.',
                'o controlador é singleton, e o valor deve ficar em variável local ou no próprio parâmetro.',
                'a injeção por construtor compartilha o CPF, e deve ser trocada por @Autowired no atributo.',
                'o @RequestParam reaproveita valores antigos, e deve ser trocado por @RequestBody.',
                'o atributo não é visível entre threads, e basta declará-lo como volatile.',
              ],
              certa: 'B',
              porque: 'O escopo padrão é singleton: uma só instância atende todas as requisições, em threads diferentes. Entre a atribuição e a busca, outra requisição pode trocar cpfAtual. Usar o parâmetro ou variável local isola o dado. O volatile torna a escrita visível, mas não impede a troca, e static manteria o valor compartilhado.',
            },
            {
              licoes: [9],
              enunciado: 'Uma aplicação tem duas classes anotadas com @Component, NotificadorEmail e NotificadorPush, que implementam a interface Notificador. A inicialização falha com NoUniqueBeanDefinitionException.',
              codigo: `@Service
class AvisoService {
    private final Notificador notificador;

    AvisoService(Notificador notificador) {
        this.notificador = notificador;
    }
}`,
              comando: 'Para que AvisoService receba sempre o NotificadorPush, a equipe pode',
              alternativas: [
                'anotar as duas implementações com @Primary.',
                'trocar @Component por @Service nas duas implementações.',
                'anotar o parâmetro do construtor com @Lazy.',
                'anotar o parâmetro do construtor com @Qualifier("notificadorPush").',
                'anotar a classe AvisoService com @Scope("prototype").',
              ],
              certa: 'D',
              porque: 'O @Qualifier diz ao contêiner qual bean usar, pelo nome. O nome padrão é o da classe com a inicial minúscula. Marcar as duas com @Primary mantém a dúvida, pois só uma pode ser a principal. @Service continua registrando dois candidatos, @Lazy apenas adia o erro e o escopo não interfere na escolha.',
            },
            {
              licoes: [9],
              enunciado: 'A equipe incluiu o Spring Boot Actuator em um serviço, com a configuração padrão. O endereço /actuator/health responde, mas /actuator/metrics devolve 404.',
              comando: 'Para expor também as métricas via HTTP, a equipe deve definir a propriedade',
              alternativas: [
                'management.endpoint.health.show-details=always',
                'management.endpoints.web.exposure.include=health,metrics',
                'spring.autoconfigure.exclude=metrics',
                'management.endpoints.web.exposure.exclude=metrics',
                'spring.profiles.active=metrics',
              ],
              certa: 'B',
              porque: 'Via HTTP, o Actuator expõe só o health por padrão. A lista em exposure.include define quais endpoints entram. O exclude faz o oposto e retira o endpoint. O show-details apenas aumenta o detalhe da resposta de saúde, e o perfil ativo não expõe nada por si só.',
            },
            {
              licoes: [9],
              enunciado: [
                'Associe cada especificação do Jakarta EE aos elementos de código que lhe são próprios.',
                '1. Jakarta Persistence',
                '2. Jakarta RESTful Web Services',
                '3. Contexts and Dependency Injection (CDI)',
                '4. Jakarta Servlet',
                '( ) @Path e @GET',
                '( ) @Entity e EntityManager',
                '( ) @ApplicationScoped e @Observes',
                '( ) HttpServletRequest e filtros',
              ],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['2 – 1 – 3 – 4.', '4 – 1 – 3 – 2.', '2 – 3 – 1 – 4.', '3 – 1 – 2 – 4.', '2 – 1 – 4 – 3.'],
              certa: 'A',
              porque: 'As anotações @Path e @GET são de Jakarta REST, o antigo JAX-RS. @Entity e EntityManager são de Persistence. @ApplicationScoped e @Observes são de CDI, que cuida dos escopos e dos eventos. HttpServletRequest e os filtros pertencem a Servlet, camada mais baixa, sobre a qual os serviços REST costumam rodar.',
            },
            {
              licoes: [10],
              enunciado: 'Sobre a execução assíncrona de métodos no Spring, em sua configuração padrão, as afirmativas a seguir estão corretas, à exceção de uma. Assinale-a.',
              alternativas: [
                'O suporte é ligado com @EnableAsync em uma classe de configuração.',
                'O método anotado pode devolver void ou CompletableFuture.',
                'A exceção lançada em método void não chega a quem o chamou.',
                'O executor usado pode ser indicado pelo nome, como em @Async("relatorios").',
                'A chamada feita pelo this, na mesma classe, também roda em outra thread.',
              ],
              certa: 'E',
              porque: 'O @Async funciona por proxy. A chamada interna não passa por ele e roda na mesma thread, de forma síncrona. As demais estão corretas: com retorno void, a exceção vai para um tratador próprio, e com CompletableFuture ela aparece quando o resultado é consultado.',
            },
          ],
        }),
        licao({
          titulo: 'JPA e Hibernate: mapeamento e estados', rotulo: 'Entidades e ciclo de vida', incidencia: 'alta', edital: ['PG10'],
          dicas: ['O objeto está sendo acompanhado agora?', 'Quem guarda a chave estrangeira?'],
          resumo: `
**JPA** (Jakarta Persistence) é a especificação. **Hibernate** é uma implementação. O \`EntityManager\` controla as entidades dentro do **contexto de persistência**.

## Mapeamento
\`\`\`java
@Entity
@Table(name = "tb_vara")
class Vara {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToMany(mappedBy = "vara",
               cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Processo> processos = new ArrayList<>();
}
@Entity
class Processo {
    @Id @GeneratedValue private Long id;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vara_id")
    private Vara vara;
}
\`\`\`

O lado **dono** tem a chave estrangeira (\`@JoinColumn\`). O lado **inverso** usa \`mappedBy\` com o nome do atributo do outro lado. Só o lado dono grava o vínculo.

## Estados da entidade
| Estado | O que é | Como chega nele |
| Nova (transient) | objeto comum, sem linha | \`new\` |
| Gerenciada (managed) | acompanhada pelo contexto | \`persist\`, \`find\`, retorno do \`merge\` |
| Destacada (detached) | tem linha, sem acompanhamento | \`detach\`, \`clear\`, fim do contexto |
| Removida (removed) | será apagada | \`remove\` |

- **Dirty checking**: mudar um atributo de entidade **gerenciada** gera UPDATE no flush, sem chamar \`save\` nem \`merge\`.
- \`merge\` **copia** o estado para uma instância gerenciada e a **devolve**. O objeto passado continua destacado.

\`\`\`java
Servidor g = em.merge(s);
em.contains(s); // false
em.contains(g); // true
\`\`\`

- O \`flush\` envia os comandos ao banco. O \`commit\` confirma a transação e faz o flush antes.
- Dentro do mesmo contexto, dois \`find\` do mesmo id devolvem o mesmo objeto. É o **cache de primeiro nível**.

## Cascade e orphanRemoval
- \`cascade\` propaga a operação do pai para os filhos: \`PERSIST\`, \`MERGE\`, \`REMOVE\`, \`ALL\`…
- \`orphanRemoval = true\` apaga o filho **retirado da coleção**, mesmo com o pai vivo.
- Com \`CascadeType.REMOVE\` apenas, o filho só é apagado quando o pai é removido.

> Pegadinha FGV: depois do \`merge\`, mude o objeto **devolvido**. Alterações no objeto antigo não vão para o banco.
`,
          lacunas: [
            ['A entidade [[gerenciada]] tem suas mudanças detectadas pelo contexto. A entidade [[destacada]] tem linha no banco, mas deixou de ser acompanhada.', ['nova', 'removida', 'serializada'], { titulo: 'Ciclo de vida' }],
            ['O método [[merge]] copia o estado do objeto recebido para uma instância acompanhada pelo contexto e a devolve.', ['persist', 'detach', 'remove', 'clear'], { titulo: 'EntityManager' }],
            ['No mapeamento bidirecional, o atributo [[mappedBy]] identifica o lado inverso, e a anotação [[@JoinColumn]] indica a chave estrangeira no lado dono.', ['orphanRemoval', 'cascade', '@GeneratedValue'], { titulo: 'Relacionamentos' }],
            ['A opção [[orphanRemoval]] apaga do banco o filho retirado da coleção, mesmo que o pai continue existindo.', ['mappedBy', 'optional', 'fetch', 'nullable'], { titulo: 'Filhos sem pai' }],
            ['@[[ManyToOne]](fetch = FetchType.LAZY)\n@[[JoinColumn]](name = "vara_id")\nprivate Vara vara;', ['OneToMany', 'ManyToMany', 'Table', 'Id'], { codigo: true, titulo: 'Muitos processos, uma vara' }],
            ['Mudar um atributo de entidade acompanhada gera um UPDATE no [[flush]], recurso chamado de [[dirty checking]].', ['detach', 'rollback', 'lazy loading', 'connection pool'], { titulo: 'Sincronização' }],
          ],
        }),
        licao({
          titulo: 'JPA: consultas, N+1 e concorrência', rotulo: 'JPQL, N+1 e @Version', incidencia: 'alta', edital: ['PG10'],
          dicas: ['Conte os SELECTs um a um.', 'JPQL fala de classes ou de tabelas?'],
          resumo: `
## Quando carregar
| Relação | Padrão da JPA |
| \`@ManyToOne\` e \`@OneToOne\` | EAGER |
| \`@OneToMany\` e \`@ManyToMany\` | LAZY |

- **EAGER**: carrega junto com a entidade.
- **LAZY**: carrega só no primeiro acesso. Se o contexto já fechou, o Hibernate lança \`LazyInitializationException\`.

## O problema N+1
\`\`\`java
List<Vara> varas = em
    .createQuery("SELECT v FROM Vara v", Vara.class)
    .getResultList();              // 1 consulta
for (Vara v : varas)
    v.getProcessos().size();       // +1 por vara
\`\`\`
Com 10 varas, são **11** consultas: 1 da lista e 10 das coleções.

A correção usual é buscar tudo na mesma consulta:
\`\`\`java
SELECT DISTINCT v FROM Vara v LEFT JOIN FETCH v.processos
\`\`\`

Outras saídas: \`@EntityGraph\`, busca em lote (\`@BatchSize\`, do Hibernate) ou projeção em DTO.

Trocar LAZY por EAGER **não** resolve: em uma JPQL sem \`JOIN FETCH\`, o Hibernate ainda dispara consultas extras para cumprir o EAGER.

## JPQL
Usa nomes de **classes e atributos**, e não de tabelas e colunas. Navega pelo ponto.

\`\`\`java
em.createQuery("""
    SELECT p FROM Processo p
    WHERE p.vara.nome = :nome
    ORDER BY p.numero""", Processo.class)
  .setParameter("nome", "1ª Vara")
  .getResultList();
\`\`\`

- Parâmetro nomeado (\`:nome\`) evita injeção de SQL.
- \`UPDATE\` e \`DELETE\` em JPQL vão direto ao banco e **não** atualizam os objetos já carregados.
- SQL puro usa \`createNativeQuery\`.
- No Spring Data JPA, \`findByVaraNome(String nome)\` gera a consulta a partir do nome do método.

## Concorrência
Bloqueio **otimista** com \`@Version\`:
\`\`\`java
@Version private int versao;
\`\`\`
O Hibernate executa \`UPDATE ... SET versao = 6 WHERE id = 1 AND versao = 5\`. Se outra transação já mudou a versão, nenhuma linha é atualizada e ocorre \`OptimisticLockException\`. Ninguém espera. Quem chega depois recebe o erro e decide o que fazer.

Bloqueio **pessimista** (\`LockModeType.PESSIMISTIC_WRITE\`) trava a linha no banco e faz os outros esperarem. Serve quando o conflito é frequente.

> Pegadinha FGV: \`JOIN FETCH\` carrega a relação. Um \`JOIN\` comum só filtra, e a coleção LAZY continua sem carregar.
`,
          lacunas: [
            ['Pelo padrão da JPA, @ManyToOne é [[EAGER]] e @OneToMany é [[LAZY]].', ['BATCH', 'STATIC', 'IDENTITY'], { titulo: 'Momento da carga' }],
            ['Uma consulta que lista 50 varas e depois acessa a coleção LAZY de cada uma gera [[51]] consultas no total.', ['1', '2', '50', '100'], { titulo: 'Contagem de consultas' }],
            ['SELECT DISTINCT v FROM Vara v\nLEFT [[JOIN FETCH]] v.processos\nWHERE v.nome = [[:nome]]', ['GROUP BY', 'UNION ALL', '$nome$', 'ORDER BY'], { codigo: true, titulo: 'Carga em uma consulta' }],
            ['A JPQL usa nomes de [[classes e atributos]], e não de tabelas e colunas.', ['índices e esquemas', 'visões e gatilhos', 'pacotes e módulos'], { titulo: 'Linguagem de consulta' }],
            ['A anotação [[@Version]] ativa o bloqueio [[otimista]], em que o conflito só aparece na hora da gravação.', ['@Id', '@Transient', 'pessimista', 'compartilhado'], { titulo: 'Conflito de gravação' }],
            ['Acessar uma coleção LAZY depois de fechado o contexto lança, no Hibernate, a [[LazyInitializationException]].', ['OptimisticLockException', 'EntityExistsException', 'NoResultException'], { titulo: 'Acesso tardio' }],
          ],
        }),
        missao({
          titulo: 'JPA e Hibernate', rotulo: 'Missão: JPA', nivel: 'Difícil', dicas: ['Conte as consultas uma a uma.', 'Veja qual objeto está gerenciado em cada linha.'],
          questoes: [
            {
              licoes: [12],
              enunciado: 'O banco tem 10 varas, cada uma com 3 processos. A relação processos é LAZY, sem carga em lote configurada nem cache de segundo nível. O código roda dentro de uma única transação.',
              codigo: `List<Vara> varas = em
    .createQuery("SELECT v FROM Vara v", Vara.class)
    .getResultList();
int total = 0;
for (Vara v : varas) {
    total += v.getProcessos().size();
}`,
              comando: 'O número de consultas SELECT enviadas ao banco pelo Hibernate é',
              alternativas: ['1.', '2.', '10.', '11.', '31.'],
              certa: 'D',
              porque: 'A primeira consulta traz as 10 varas. Depois, o acesso à coleção de cada vara dispara mais uma, que traz de uma vez os 3 processos daquela vara. São 1 + 10 = 11, o problema N+1. Seriam 31 se cada processo fosse buscado sozinho. Com JOIN FETCH, bastaria 1.',
            },
            {
              licoes: [11],
              enunciado: 'No banco, o servidor de id 1 tem o nome “Eva”. A analista Rosa executou o código a seguir, que terminou sem erro.',
              codigo: `em.getTransaction().begin();
Servidor s = em.find(Servidor.class, 1L);
em.detach(s);
s.setNome("Ana");
Servidor g = em.merge(s);
s.setNome("Bia");
em.getTransaction().commit();`,
              comando: 'Após o commit, o nome gravado no banco será',
              alternativas: [
                '“Eva”, pois o detach descarta as mudanças feitas no objeto.',
                '“Ana”, pois o merge copiou o estado de s para g antes da última alteração.',
                '“Bia”, pois o merge torna s novamente gerenciado.',
                '“Bia”, pois o commit sincroniza todos os objetos em memória.',
                '“Eva”, pois faltou chamar persist para o objeto g.',
              ],
              certa: 'B',
              porque: 'O merge copia o estado do objeto destacado para uma instância gerenciada, que é devolvida em g. Nesse momento, o nome era “Ana”. O objeto s continua destacado, então a troca para “Bia” é ignorada no commit. Não é preciso chamar persist, porque g já é gerenciado e o dirty checking gera o UPDATE.',
            },
            {
              licoes: [11],
              enunciado: 'A classe Processo tem o atributo vara, dono da relação. Na classe Vara, o mapeamento é o que segue. Dentro de uma transação, o código retira um processo da lista da vara, mas a linha não é apagada da tabela.',
              codigo: `@OneToMany(mappedBy = "vara", cascade = CascadeType.ALL)
private List<Processo> processos = new ArrayList<>();

// no serviço, com a vara gerenciada:
vara.getProcessos().remove(processo);`,
              comando: 'Para que a retirada da lista apague a linha do processo, a equipe deve',
              alternativas: [
                'incluir fetch = FetchType.EAGER na anotação.',
                'trocar CascadeType.ALL por CascadeType.REMOVE.',
                'retirar o atributo mappedBy da anotação.',
                'trocar o tipo List por Set no atributo.',
                'incluir orphanRemoval = true na anotação.',
              ],
              certa: 'E',
              porque: 'O orphanRemoval apaga o filho que perde o vínculo com o pai. O cascade ALL já inclui REMOVE, mas ele só age quando a própria vara é removida. O tipo de carga e o tipo da coleção não apagam linhas. Sem mappedBy, a relação passaria a ser mantida por outra estrutura, sem apagar o processo.',
            },
            {
              licoes: [12],
              enunciado: 'A entidade Minuta tem um atributo anotado com @Version. Os servidores Aldo e Beth abriram a mesma minuta, na versão 5. Aldo salvou primeiro, com sucesso. Em seguida, Beth tentou salvar a cópia que tinha aberto.',
              comando: 'Nesse cenário, é correto afirmar que',
              alternativas: [
                'a leitura feita por Aldo travou a linha, e por isso Beth não teria conseguido abrir a minuta.',
                'a gravação de Beth prevalece, e a versão passa de 6 para 7.',
                'a gravação de Beth falha com OptimisticLockException, pois a versão 5 não existe mais.',
                'o provedor JPA combina os textos das duas versões e grava o resultado.',
                'a gravação de Beth fica em espera até que Aldo encerre a sessão.',
              ],
              certa: 'C',
              porque: 'O UPDATE de Beth inclui a condição de versão igual a 5. Como Aldo já mudou para 6, nenhuma linha é atingida e o provedor lança OptimisticLockException. No bloqueio otimista ninguém trava a linha na leitura nem espera. Trava e espera são marcas do bloqueio pessimista. O provedor também não combina textos.',
            },
            {
              licoes: [12],
              enunciado: 'Um serviço busca uma vara e encerra o contexto de persistência. Depois, a tela percorre vara.getProcessos(), relação LAZY, e o Hibernate lança LazyInitializationException.',
              comando: 'Uma correção adequada, que mantém o mapeamento LAZY, é',
              alternativas: [
                'usar JOIN FETCH na consulta que busca a vara, para já trazer os processos.',
                'anotar a coleção com @Transient, para que ela não dependa do contexto.',
                'chamar em.clear() antes de devolver a vara para a tela.',
                'chamar em.detach(vara) logo depois da busca.',
                'trocar a JPQL por em.find, que ignora o tipo de carga da relação.',
              ],
              certa: 'A',
              porque: 'O JOIN FETCH traz a coleção na mesma consulta, e ela já está em memória quando a tela a percorre. O clear e o detach destacam a entidade, o que causa o próprio erro. O @Transient tira a coleção do mapeamento, e ela viria vazia. O find respeita o LAZY e deixa a coleção sem carregar.',
            },
            {
              licoes: [12, 11],
              enunciado: 'Considere as entidades a seguir. O parâmetro nome é uma String.',
              codigo: `@Entity @Table(name = "tb_processo")
class Processo {
    @Id private Long id;
    @Column(name = "nr_processo") private String numero;
    @ManyToOne @JoinColumn(name = "vara_id") private Vara vara;
}
@Entity
class Vara {
    @Id private Long id;
    private String nome;
}`,
              comando: 'A consulta JPQL que lista os processos de uma vara, pelo nome dela e em ordem de número, é',
              alternativas: [
                'SELECT p FROM tb_processo p WHERE p.vara.nome = :nome ORDER BY p.numero',
                'SELECT p FROM Processo p WHERE p.vara_id.nome = :nome ORDER BY p.numero',
                'SELECT p FROM Processo p WHERE p.vara.nome = :nome ORDER BY p.numero',
                'SELECT p FROM Processo p WHERE p.vara.nome = :nome ORDER BY p.nr_processo',
                'SELECT p FROM Processo p WHERE p.vara = :nome ORDER BY p.numero',
              ],
              certa: 'C',
              porque: 'A JPQL trabalha com a classe Processo e seus atributos vara e numero. tb_processo, vara_id e nr_processo são nomes do banco, que ela não reconhece. Comparar p.vara com uma String também falha, pois vara é uma entidade: é preciso navegar até p.vara.nome.',
            },
            {
              licoes: [11, 12],
              enunciado: [
                'Sobre o uso da JPA com Hibernate, analise as afirmativas a seguir.',
                'I. Sem configuração explícita, @ManyToOne é carregado como LAZY e @OneToMany, como EAGER.',
                'II. Alterar um atributo de entidade gerenciada, dentro da transação, basta para que o UPDATE seja enviado no flush.',
                'III. Em uma relação bidirecional entre Vara e Processo, a coleção com mappedBy é o lado inverso, e a chave estrangeira fica na tabela de Processo.',
              ],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'D',
              porque: 'A afirmativa I inverte os padrões: @ManyToOne é EAGER e @OneToMany é LAZY. A II descreve o dirty checking, que dispensa chamar save ou merge. A III está certa: o lado “muitos” guarda a chave estrangeira e é o dono da relação, enquanto mappedBy marca o lado que só reflete o vínculo.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'JavaScript, TypeScript, Node.js, Angular e React', tituloCurto: 'Web com JS',
      fases: [
        licao({
          titulo: 'JavaScript: escopo, closures e coerção', rotulo: 'JavaScript na ponta da língua', incidencia: 'alta', edital: ['PG11'],
          dicas: ['O sinal de mais gosta de texto.', 'Veja se a variável é uma só ou uma por volta.', 'Copiou o objeto ou a referência?'],
          resumo: `
## var, let e const
| Palavra | Escopo | Reatribuir | Uso antes da declaração |
| \`var\` | função | sim | vale \`undefined\` |
| \`let\` | bloco | sim | \`ReferenceError\` |
| \`const\` | bloco | não | \`ReferenceError\` |

\`const\` impede trocar a variável, mas o objeto continua **mutável**: \`const a = []; a.push(1)\` funciona.

Uma \`function\` declarada pode ser chamada antes da linha em que aparece. É o **hoisting**.

## Closure
Uma função **lembra** as variáveis do lugar onde foi criada.
\`\`\`js
function criar() {
  let n = 0;
  return () => ++n;
}
const a = criar(), b = criar();
a(); a(); b(); // 1, 2, 1: cada chamada de criar tem seu n
\`\`\`

No laço, \`var\` cria **uma** variável para todas as voltas. \`let\` cria uma **por volta**.
\`\`\`js
const fs = [];
for (var i = 0; i < 3; i++) fs.push(() => i);
fs.map(f => f()); // [3, 3, 3]; com let seria [0, 1, 2]
\`\`\`

## Coerção
| Expressão | Resultado | Motivo |
| \`'5' + 3\` | \`'53'\` | \`+\` com texto concatena |
| \`'5' - 3\` | \`2\` | \`-\` converte para número |
| \`1 + 2 + '3'\` | \`'33'\` | avalia da esquerda para a direita |
| \`null == undefined\` | \`true\` | regra especial do \`==\` |
| \`null === undefined\` | \`false\` | tipos diferentes |
| \`NaN === NaN\` | \`false\` | use \`Number.isNaN\` |
| \`typeof null\` | \`'object'\` | herança histórica |

São **falsy**: \`false\`, \`0\`, \`''\`, \`null\`, \`undefined\`, \`NaN\` e \`0n\`. O texto \`'0'\` e o vetor vazio são **truthy**.

- \`a || b\` devolve b se a for **falsy**.
- \`a ?? b\` devolve b só se a for \`null\` ou \`undefined\`. Assim, \`0 ?? 7\` é 0.
- \`obj?.x\` devolve \`undefined\` se \`obj\` for nulo.

## Cópia rasa
\`{ ...obj }\` e \`[...lista]\` copiam só o **primeiro nível**. Objetos internos continuam compartilhados. Para cópia profunda, use \`structuredClone\`.

## this
Em função comum, \`this\` depende de **como** ela é chamada. A **arrow function** não tem \`this\` próprio e usa o do escopo externo.

> Pegadinha FGV: \`sort()\` sem comparador ordena como **texto**. \`[10, 9, 1].sort()\` devolve \`[1, 10, 9]\`. Use \`sort((a, b) => a - b)\`.
`,
          lacunas: [
            ['Uma variável declarada com [[let]] tem escopo de bloco. A declarada com [[var]] tem escopo de função.', ['this', 'static', 'import']],
            ['O operador [[===]] compara valor e tipo, sem conversão. O operador [[==]] pode converter os operandos antes de comparar.', ['=', '=>', '??'], { titulo: 'Igualdade' }],
            ['A função que lembra as variáveis do escopo em que foi criada forma uma [[closure]].', ['promise', 'classe abstrata', 'coerção', 'thread'], { titulo: 'Funções com memória' }],
            ["'5' + 3   // [['53']]\n'5' - 3   // [[2]]\n0 ?? 7    // [[0]]", ['8', '7', 'NaN', 'undefined'], { codigo: true }],
            ['O operador de espalhamento (...) faz uma cópia [[rasa]] do objeto, em que os objetos internos continuam compartilhados.', ['profunda', 'imutável', 'assíncrona', 'congelada'], { titulo: 'Copiar objetos' }],
            ['A [[arrow function]] não tem this próprio e usa o do escopo externo.', ['função geradora', 'função construtora', 'function declarada'], { titulo: 'Valor de this' }],
          ],
        }),
        licao({
          titulo: 'Event loop, promises e Node.js', rotulo: 'Assíncrono e Node.js', incidencia: 'alta', edital: ['PG11', 'PG12'],
          fonte: { nome: 'Node.js: event loop', url: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick' },
          dicas: ['Primeiro o síncrono, depois as microtarefas.', 'Quem está ocupando a única thread?'],
          resumo: `
O código JavaScript roda em **uma thread**. O **event loop** decide o que executar quando a pilha de chamadas esvazia.

## A ordem de execução
1. Todo o código **síncrono**.
2. A fila de **microtarefas** inteira: \`then\`, \`catch\`, \`finally\` e a continuação após \`await\`.
3. **Uma** macrotarefa, como o callback de \`setTimeout\`. Depois, volta ao passo 2.

\`\`\`js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// 1, 4, 3, 2
\`\`\`

O zero no \`setTimeout\` não significa “agora”. O callback espera a pilha e as microtarefas.

## async e await
Uma função \`async\` roda de forma síncrona **até o primeiro** \`await\`. O que vem depois vira microtarefa. Ela sempre devolve uma promise. Erros se tratam com \`try\`/\`catch\`.

## Estados e combinadores
Uma promise está **pendente**, **cumprida** ou **rejeitada**. Depois de cumprida ou rejeitada, não muda mais.

| Método | Termina quando | Se uma falhar |
| \`Promise.all\` | todas cumprem | rejeita logo |
| \`Promise.allSettled\` | todas terminam | informa o estado de cada uma |
| \`Promise.race\` | a primeira **termina** | a rejeição também conta |
| \`Promise.any\` | a primeira **cumpre** | ignora, salvo se todas falharem |

## Node.js
Ambiente que executa JavaScript fora do navegador, com o motor **V8** e a biblioteca **libuv**. O modelo é de E/S **não bloqueante**, bom para muitas conexões simultâneas.

- Módulos: CommonJS (\`require\`, \`module.exports\`) e ES Modules (\`import\`, \`export\`).
- \`package.json\` descreve o projeto e \`package-lock.json\` fixa as versões exatas. \`npm ci\` instala pelo lock.
- Em \`^1.4.2\`, aceitam-se versões 1.x a partir dessa. Em \`~1.4.2\`, só 1.4.x.
- **Streams** processam dados em partes, sem carregar tudo na memória.
- \`process.nextTick\` roda antes das promises, em módulo CommonJS.

## Não trave a thread
Um laço pesado ou \`fs.readFileSync\` em uma rota trava **todas** as requisições. Colocar \`async\` na função não ajuda, porque o cálculo continua na mesma thread. Use \`worker_threads\` para cálculo pesado. O módulo \`cluster\` cria vários processos para usar mais núcleos.

> Pegadinha FGV: o Node é ótimo para E/S, e não para cálculo intensivo na thread principal.
`,
          lacunas: [
            ['Quando a pilha esvazia, o event loop executa primeiro as [[microtarefas]], como o then de uma promise, e só depois o callback de [[setTimeout]].', ['macrotarefas', 'requisições', 'catch', 'finally'], { titulo: 'Ordem de execução' }],
            ['O método [[Promise.allSettled]] espera todas terminarem e informa o estado de cada uma. O [[Promise.all]] rejeita assim que uma delas falha.', ['Promise.any', 'Promise.race', 'Promise.resolve'], { titulo: 'Várias promises' }],
            ['[[async]] function carregar() {\n  [[try]] {\n    const r = [[await]] fetch(url);\n    return await r.json();\n  } catch (e) {\n    registrar(e);\n  }\n}', ['yield', 'then', 'static', 'finally'], { codigo: true, titulo: 'Busca com tratamento de erro' }],
            ['No Node.js, um cálculo pesado deve ir para [[worker_threads]], pois ocupar a thread principal trava todas as requisições.', ['process.nextTick', 'setTimeout', 'Promise.all', 'EventEmitter'], { titulo: 'Cálculo pesado' }],
            ['O arquivo [[package-lock.json]] fixa as versões exatas das dependências, e o comando [[npm ci]] instala a partir dele.', ['package.json', 'tsconfig.json', 'npm init', 'npm publish'], { titulo: 'Dependências' }],
          ],
        }),
        missao({
          titulo: 'JavaScript e Node.js', rotulo: 'Missão: JS e Node', nivel: 'Médio', dicas: ['Separe em três colunas: síncrono, microtarefa e macrotarefa.', 'Confira se há texto na soma.'],
          questoes: [
            {
              licoes: [14],
              enunciado: 'A desenvolvedora Iara executou o código JavaScript a seguir no Node.js.',
              codigo: `console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
(async () => {
  console.log('D');
  await null;
  console.log('E');
})();
console.log('F');`,
              comando: 'A ordem das letras impressas será',
              alternativas: ['A, B, C, D, E, F.', 'A, D, F, C, E, B.', 'A, F, C, D, E, B.', 'A, D, F, B, C, E.', 'A, D, E, F, C, B.'],
              certa: 'B',
              porque: 'O código síncrono sai primeiro: A, D e F. A função async roda de imediato até o await, por isso o D vem antes do F. Depois vêm as microtarefas, na ordem em que foram enfileiradas: C e E. O callback do setTimeout é uma macrotarefa e fica por último, mesmo com tempo zero.',
            },
            {
              licoes: [13],
              enunciado: 'Considere o código JavaScript a seguir.',
              codigo: `const a = [], b = [];
for (var i = 0; i < 3; i++) a.push(() => i);
for (let j = 0; j < 3; j++) b.push(() => j);
console.log(a.map(f => f()).join(''), b.map(f => f()).join(''));`,
              comando: 'A saída impressa será',
              alternativas: ['012 012', '333 333', '222 012', '333 012', '012 333'],
              certa: 'D',
              porque: 'Com var, há uma única variável i para o laço todo. Quando as funções rodam, ela já vale 3, que é o valor que encerra o laço, e não 2. Com let, cada volta tem a sua própria variável j, e cada função guarda o valor da volta em que foi criada.',
            },
            {
              licoes: [13],
              enunciado: 'O analista Tomás testou a conversão de tipos do JavaScript com a linha a seguir.',
              codigo: "console.log('5' + 3, '5' - 3, 0 || 7, 0 ?? 7);",
              comando: 'A saída impressa será',
              alternativas: ['53 2 7 0', '8 2 7 0', '53 2 0 7', '53 NaN 7 0', '8 2 7 7'],
              certa: 'A',
              porque: 'O sinal de mais com um texto concatena: 53. O de menos converte para número: 2. O operador || troca qualquer valor falsy, e 0 é falsy: 7. O operador ?? só troca null e undefined, então mantém o 0. O NaN apareceria se o texto não fosse um número.',
            },
            {
              licoes: [13],
              enunciado: [
                'A respeito de comparações em JavaScript, assinale (V) para a afirmativa verdadeira e (F) para a falsa.',
                '( ) A expressão null == undefined resulta em true.',
                '( ) A expressão NaN === NaN resulta em true.',
                "( ) A expressão 0 == '' resulta em true.",
              ],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'F – F – V.', 'V – F – V.', 'V – F – F.', 'F – V – V.'],
              certa: 'C',
              porque: 'O == trata null e undefined como iguais entre si. O NaN é diferente de tudo, até dele mesmo, e se verifica com Number.isNaN. Na última comparação, o == converte o texto vazio para o número 0, e o resultado é true. Com ===, essa comparação daria false, pois os tipos são diferentes.',
            },
            {
              licoes: [13],
              enunciado: 'A estagiária Lena escreveu um contador em JavaScript.',
              codigo: `function criar() {
  let n = 0;
  return { mais: () => ++n, ver: () => n };
}
const a = criar();
const b = criar();
a.mais();
a.mais();
b.mais();
console.log(a.ver(), b.ver(), a.n);`,
              comando: 'A saída impressa será',
              alternativas: ['3 3 undefined', '2 1 2', '3 3 3', '2 1 0', '2 1 undefined'],
              certa: 'E',
              porque: 'Cada chamada de criar produz uma variável n própria, guardada na closure das funções devolvidas. Por isso a conta 2 e b conta 1, sem se misturarem. A variável n não é propriedade do objeto devolvido, então a.n é undefined. Só as funções mais e ver a enxergam.',
            },
            {
              licoes: [14],
              enunciado: 'Um painel do TJPB consulta a API de cinco tribunais ao mesmo tempo. A tela deve ser montada quando todas as consultas terminarem, mostrando os dados das que deram certo e um aviso para cada uma que falhou.',
              comando: 'O método mais adequado para reunir as promises é',
              alternativas: ['Promise.all.', 'Promise.allSettled.', 'Promise.race.', 'Promise.any.', 'Promise.resolve.'],
              certa: 'B',
              porque: 'O allSettled espera todas terminarem e devolve, para cada uma, o estado e o valor ou o motivo da falha. O all rejeita na primeira falha e perde os outros resultados. O race devolve a primeira que terminar, e o any, a primeira que cumprir. O resolve apenas cria uma promise já resolvida.',
            },
            {
              licoes: [14],
              enunciado: 'Em um servidor Node.js, a rota /relatorio executa um laço de cálculo que leva 20 segundos. Durante esse tempo, nenhuma outra rota responde.',
              codigo: `app.get('/relatorio', (req, res) => {
  let total = 0;
  for (let i = 0; i < LIMITE; i++) {
    total += calcular(i); // função síncrona
  }
  res.json({ total });
});`,
              comando: 'Para que as demais rotas continuem respondendo, a equipe deve',
              alternativas: [
                'declarar como async a função que atende a rota.',
                'colocar o laço dentro do construtor de uma Promise.',
                'chamar o laço por meio de process.nextTick.',
                'mover o cálculo para uma thread de worker_threads.',
                'trocar o laço for por reduce sobre um vetor.',
              ],
              certa: 'D',
              porque: 'O JavaScript do servidor roda em uma única thread, e o laço a ocupa. Um worker executa o cálculo em outra thread e libera o event loop. Marcar a função como async ou usar o construtor de Promise não muda a thread: o código síncrono continua bloqueando. O nextTick só adia o início, e o reduce faz o mesmo trabalho.',
            },
            {
              licoes: [13],
              enunciado: 'Considere o código JavaScript a seguir.',
              codigo: `const p = { nome: 'Ana', varas: [1, 2] };
const q = { ...p };
q.nome = 'Bia';
q.varas.push(3);
console.log(p.nome, p.varas.length);`,
              comando: 'A saída impressa será',
              alternativas: ['Ana 2', 'Bia 3', 'Ana 3', 'Bia 2', 'Ana undefined'],
              certa: 'C',
              porque: 'O espalhamento faz cópia rasa. O nome é copiado, então mudar q.nome não afeta p. Já varas é um objeto, e as duas variáveis apontam para o mesmo vetor: o push em q aparece em p. Para separar tudo, a cópia precisa ser profunda, como a de structuredClone.',
            },
          ],
        }),
        licao({
          titulo: 'TypeScript e Angular', rotulo: 'TypeScript e Angular', incidencia: 'alta', edital: ['PG11', 'PG13'],
          fonte: { nome: 'Angular: documentação oficial', url: 'https://angular.dev/guide/signals' },
          dicas: ['O tipo existe só até a compilação.', 'Procure onde o filho deveria aparecer.', 'Chegou pedido novo: cancela, enfileira ou ignora?'],
          resumo: `
## TypeScript
Acrescenta **tipos estáticos** ao JavaScript. Eles somem na compilação: não há checagem de tipo em execução.

\`\`\`ts
interface Processo { numero: string; ano?: number } // ano é opcional
type Situacao = 'ativo' | 'baixado';                // união de literais

function rotulo(v: string | number): string {
  if (typeof v === 'number') return v.toFixed(2); // aqui v é number
  return v.toUpperCase();                         // aqui v é string
}
\`\`\`

- Com \`strict\`, \`ano\` tem tipo \`number | undefined\`. Atribuir direto a \`number\` é erro. Use \`p.ano ?? 0\`.
- \`any\` desliga a checagem. \`unknown\` obriga a testar o tipo antes de usar.
- A tipagem é **estrutural**: vale o formato, e não o nome do tipo.
- \`interface\` não existe em execução, então \`instanceof\` não funciona com ela.
- **Generics**: \`function primeiro<T>(l: T[]): T | undefined\`.

## Angular: componentes
\`\`\`ts
@Component({
  selector: 'app-custas',
  template: '<p>{{ total() }}</p>',
})
export class Custas {
  valor = signal(100);
  qtd = signal(2);
  total = computed(() => this.valor() * this.qtd());
}
\`\`\`

| Ligação | Sintaxe |
| Interpolação | \`{{ nome }}\` |
| Propriedade | \`[disabled]="ocupado"\` |
| Evento | \`(click)="salvar()"\` |
| Duas vias | \`[(ngModel)]="nome"\` |

- **Signal**: lê com \`total()\`, grava com \`set\` ou \`update\`. O \`computed\` é só leitura, recalcula quando uma dependência muda e guarda o resultado.
- **Injeção**: \`@Injectable({ providedIn: 'root' })\` cria uma instância para a aplicação. Recebe-se pelo construtor ou com \`inject()\`.
- **Ciclo**: \`ngOnInit\` roda uma vez após as primeiras entradas. \`ngOnDestroy\` serve para limpeza.

## Rotas
\`<router-outlet>\` marca onde a rota atual aparece. \`routerLink\` navega. Rotas filhas (\`children\`) aparecem no \`router-outlet\` do **componente pai**. Guards, como \`canActivate\`, controlam o acesso.

## RxJS
Um **Observable** emite valores ao longo do tempo e só trabalha após \`subscribe\`.

| Operador | Ao chegar valor novo |
| \`switchMap\` | cancela o anterior |
| \`concatMap\` | enfileira |
| \`mergeMap\` | executa em paralelo |
| \`exhaustMap\` | ignora até o atual acabar |

> Pegadinha FGV: \`router-outlet\` **exibe** o componente da rota. \`routerLink\` só **navega**.
`,
          lacunas: [
            ['No TypeScript, o tipo [[unknown]] exige testar o valor antes do uso, enquanto [[any]] desliga a checagem.', ['never', 'void', 'string'], { titulo: 'Tipos amplos' }],
            ['A marcação [[router-outlet]] indica onde o componente da rota é exibido, e a diretiva [[routerLink]] faz a navegação.', ['ngOnInit', 'ngModel', 'canActivate'], { titulo: 'Rotas' }],
            ['O operador [[switchMap]] cancela a requisição anterior quando chega um valor novo. O [[concatMap]] coloca as requisições em fila.', ['mergeMap', 'exhaustMap', 'filter'], { titulo: 'Operadores do RxJS' }],
            ['valor = [[signal]](100);\nqtd = signal(2);\ntotal = [[computed]](() => this.valor() * this.qtd());', ['effect', 'inject', 'subscribe'], { codigo: true, titulo: 'Reatividade' }],
            ['Com @Injectable({ providedIn: [[root]] }), o serviço tem uma única instância para toda a aplicação.', ['component', 'module', 'self'], { titulo: 'Injeção de dependência' }],
            ['A ligação de [[evento]] usa parênteses, como em (click). A ligação de [[propriedade]] usa colchetes, como em [disabled].', ['duas vias', 'interpolação', 'rota'], { titulo: 'Ligações no template' }],
          ],
        }),
        licao({
          titulo: 'React: estado, efeitos e memorização', rotulo: 'React e hooks', incidencia: 'alta', edital: ['PG14'],
          fonte: { nome: 'React: referência', url: 'https://react.dev/reference/react' },
          dicas: ['Dentro de uma renderização, o estado é uma foto.', 'A função mudou ou só parece igual?'],
          resumo: `
Um componente é uma função que recebe **props** e devolve a interface em JSX. Quando o estado muda, o React chama a função de novo e aplica no DOM só as diferenças.

## Estado
\`\`\`jsx
const [n, setN] = useState(0);
\`\`\`

- O valor de \`n\` é fixo **durante** a renderização. É uma foto.
- \`setN(n + 1)\` chamado duas vezes no mesmo evento soma **1**, pois as duas leem a mesma foto.
- \`setN(x => x + 1)\` recebe o valor mais recente da fila. Duas chamadas somam **2**.
- Não altere objeto ou vetor no lugar. Crie outro: \`setLista([...lista, item])\`. Com a mesma referência, o React entende que nada mudou.

## Efeitos
\`\`\`jsx
useEffect(() => {
  const c = conectar(salaId);
  return () => c.fechar(); // limpeza
}, [salaId]);
\`\`\`

| Dependências | Quando roda |
| ausentes | após toda renderização |
| \`[]\` | após a montagem |
| \`[a, b]\` | após a montagem e quando a ou b mudar |

A **limpeza** roda antes do próximo efeito e na desmontagem. No desenvolvimento, o \`StrictMode\` monta, limpa e monta de novo para revelar limpezas esquecidas.

## Memorização
| Recurso | O que guarda |
| \`memo(Componente)\` | evita renderizar de novo se as props forem iguais |
| \`useMemo(() => calc(a), [a])\` | o **resultado** de um cálculo |
| \`useCallback(fn, [a])\` | a **própria função** |

O \`memo\` compara as props por referência. Uma função escrita direto no JSX é nova a cada renderização e anula o \`memo\`. É aí que entra o \`useCallback\`.

## Outros hooks
- \`useRef\`: guarda valor entre renderizações **sem** provocar outra. Também dá acesso a um nó do DOM.
- \`useContext\`: lê dados sem passar props por todos os níveis.
- \`useReducer\`: concentra mudanças de estado complexas.

**Regra dos hooks**: chame-os só no topo do componente ou de outro hook. Nunca em \`if\`, laço ou função aninhada.

## Chaves em listas
A prop \`key\` identifica cada item entre renderizações. Use um id **estável**. Com o **índice**, apagar o primeiro item faz o estado de um passar para outro, como o texto digitado em um campo.

> Pegadinha FGV: \`useCallback\` memoriza a **função** e \`useMemo\` memoriza o **valor** devolvido por ela.
`,
          lacunas: [
            ['O hook [[useCallback]] memoriza a própria função. O hook [[useMemo]] memoriza o resultado de um cálculo.', ['useState', 'useEffect', 'useRef'], { titulo: 'Memorizar' }],
            ['useEffect(() => {\n  const c = conectar(salaId);\n  [[return]] () => c.fechar();\n}, [ [[salaId]] ]);', ['yield', 'await', 'c', 'null'], { codigo: true, titulo: 'Efeito com limpeza' }],
            ['O hook [[useRef]] guarda um valor entre renderizações sem provocar uma nova.', ['useState', 'useReducer', 'useContext', 'useEffect'], { titulo: 'Valor persistente' }],
            ['Em listas, a prop [[key]] deve receber um identificador [[estável]], para que o React reconheça cada item.', ['ref', 'id', 'aleatório', 'provisório'], { titulo: 'Listas' }],
            ['Com dependências [[vazias]], o efeito roda só após a montagem. Com dependências [[ausentes]], roda após toda renderização.', ['duplicadas', 'assíncronas', 'numéricas'], { titulo: 'Quando o efeito roda' }],
            ['Para acrescentar um item, deve-se passar ao setter um vetor [[novo]], pois o React compara o estado por [[referência]].', ['ordenado', 'congelado', 'tamanho', 'conteúdo'], { titulo: 'Estado imutável' }],
          ],
        }),
        missao({
          titulo: 'TypeScript, Angular e React', rotulo: 'Missão: Angular e React', nivel: 'Difícil', dicas: ['Leia o estado como foto da renderização.', 'Pergunte o que mudou de referência.'],
          questoes: [
            {
              licoes: [15],
              enunciado: 'Um projeto usa TypeScript com a opção strict ativada. A desenvolvedora Noemi escreveu o trecho a seguir.',
              codigo: `interface Processo { numero: string; ano?: number }
type Situacao = 'ativo' | 'baixado';
const p: Processo = { numero: '10' };

const a: number = p.ano;                   // linha 1
const b: string = p.numero.toUpperCase();  // linha 2
const c: Situacao = 'baixado';             // linha 3
const d: number = p.ano ?? 2026;           // linha 4
const e: unknown = p;                      // linha 5`,
              comando: 'O compilador aponta erro na',
              alternativas: [
                'linha 1, pois ano pode ser undefined.',
                'linha 2, pois numero pode ser undefined.',
                'linha 3, pois falta converter o texto para Situacao.',
                'linha 4, pois ?? só aceita operandos do tipo string.',
                'linha 5, pois unknown não recebe objetos.',
              ],
              certa: 'A',
              porque: 'A interrogação torna ano opcional, com tipo number | undefined. No modo strict, undefined não cabe em number. Na linha 4, o operador ?? fornece um padrão e resolve o problema. O texto “baixado” faz parte da união Situacao, e unknown aceita qualquer valor: a restrição dele é no uso.',
            },
            {
              licoes: [16],
              enunciado: 'O componente React a seguir acabou de ser montado, e o usuário clicou uma única vez no botão.',
              codigo: `function Contador() {
  const [n, setN] = useState(0);
  function clicar() {
    setN(n + 1);
    setN(n + 1);
    setN(x => x + 1);
  }
  return <button onClick={clicar}>{n}</button>;
}`,
              comando: 'Após o clique, o botão mostrará o número',
              alternativas: ['0.', '1.', '3.', '4.', '2.'],
              certa: 'E',
              porque: 'Durante o clique, n vale 0. As duas primeiras chamadas pedem o mesmo valor, 1. A terceira recebe o valor mais recente da fila, que é 1, e soma 1: o resultado é 2. Só chegaria a 3 se as três usassem a forma com função.',
            },
            {
              licoes: [16],
              enunciado: 'O componente Tabela foi envolvido em memo, mas é renderizado de novo a cada letra digitada no filtro, embora a lista seja sempre a mesma referência.',
              codigo: `const Tabela = memo(function Tabela({ itens, aoAbrir }) {
  /* renderização cara */
});

function Painel({ itens, abrir }) {
  const [filtro, setFiltro] = useState('');
  return (
    <>
      <input value={filtro} onChange={e => setFiltro(e.target.value)} />
      <Tabela itens={itens} aoAbrir={id => abrir(id)} />
    </>
  );
}`,
              comando: 'Considerando que abrir também é estável, a mudança que evita a renderização repetida é',
              alternativas: [
                'mover a chamada de Tabela para dentro de um useEffect.',
                'passar para Tabela uma key gerada com Math.random().',
                'criar a função passada em aoAbrir com useCallback e dependência [abrir].',
                'guardar o filtro em uma variável comum, fora do useState.',
                'retirar o memo, pois ele força a comparação de todas as props.',
              ],
              certa: 'C',
              porque: 'A arrow function no JSX é criada de novo a cada renderização de Painel. Como o memo compara por referência, ele vê uma prop diferente. O useCallback mantém a mesma função enquanto abrir não mudar. Uma key aleatória remontaria a tabela sempre, e sem useState o campo deixaria de atualizar a tela.',
            },
            {
              licoes: [15],
              enunciado: 'Considere o componente Angular a seguir, já exibido na tela com o valor 200.',
              codigo: `@Component({
  selector: 'app-custas',
  template: \`
    <p>{{ total() }}</p>
    <button (click)="dobrar()">Dobrar</button>
  \`,
})
export class Custas {
  valor = signal(100);
  qtd = signal(2);
  total = computed(() => this.valor() * this.qtd());
  dobrar() { this.qtd.update(q => q * 2); }
}`,
              comando: 'Sobre o comportamento após um clique no botão, é correto afirmar que',
              alternativas: [
                'a tela continua com 200 até que total.set() seja chamado.',
                'a tela passa a mostrar 400, pois total depende de qtd.',
                'o código não compila, pois update só existe em computed.',
                'a tela só muda se dobrar também alterar o signal valor.',
                'a tela mostra 400 apenas se total for lido em ngOnInit.',
              ],
              certa: 'B',
              porque: 'O update calcula o novo valor de qtd a partir do atual: 4. O total, criado com computed, registra os signals que leu e é recalculado quando um deles muda: 100 vezes 4 dá 400. Um computed é só leitura e não tem set. Basta uma dependência mudar para o resultado ser refeito.',
            },
            {
              licoes: [15],
              enunciado: 'Em uma tela Angular, cada pausa na digitação da busca dispara uma chamada HTTP. Às vezes, a resposta de um termo antigo chega depois e sobrescreve a do termo atual.',
              codigo: `this.termo$.pipe(
  debounceTime(300),
  /* operador */(t => this.http.get<Processo[]>('/api/busca', { params: { t } }))
).subscribe(r => this.resultados = r);`,
              comando: 'Para que só o resultado do último termo seja aproveitado, o operador do RxJS indicado é o',
              alternativas: ['mergeMap.', 'concatMap.', 'exhaustMap.', 'switchMap.', 'forkJoin.'],
              certa: 'D',
              porque: 'O switchMap cancela a assinatura anterior quando chega um termo novo, e a resposta antiga é descartada. O mergeMap deixa todas em paralelo, que é a causa do defeito. O concatMap enfileira e exibe também os termos antigos. O exhaustMap ignora os termos novos enquanto há uma chamada em curso.',
            },
            {
              licoes: [15],
              enunciado: 'A desenvolvedora Aline configurou as rotas Angular a seguir. O endereço /ajustes funciona. Em /ajustes/perfil, a tela de Ajustes aparece, mas o conteúdo de Perfil não, e não há erro no console.',
              codigo: `export const routes: Routes = [
  {
    path: 'ajustes',
    component: Ajustes,
    children: [{ path: 'perfil', component: Perfil }],
  },
];`,
              comando: 'Para que Perfil seja exibido dentro da tela de Ajustes, Aline deve',
              alternativas: [
                'incluir um router-outlet no template de Ajustes.',
                'incluir um segundo router-outlet no componente raiz.',
                'trocar children por canActivate na configuração.',
                'incluir um routerLink para perfil no template de Perfil.',
                'declarar Perfil com providedIn: \'root\'.',
              ],
              certa: 'A',
              porque: 'A rota filha é exibida no router-outlet do componente pai. Como Ajustes não tem esse ponto de exibição, Perfil não tem onde aparecer. Um segundo outlet sem nome no componente raiz não atende às rotas filhas. O routerLink só navega, o canActivate controla acesso e o providedIn vale para serviços.',
            },
            {
              licoes: [16],
              enunciado: 'O componente a seguir é montado com id igual a 1. Depois, recebe id igual a 2 e, por fim, é retirado da tela. A aplicação roda em produção.',
              codigo: `function Sala({ id }) {
  useEffect(() => {
    console.log('abre ' + id);
    return () => console.log('fecha ' + id);
  }, [id]);
  return null;
}`,
              comando: 'As mensagens no console serão, na ordem,',
              alternativas: [
                'abre 1, abre 2, fecha 1, fecha 2.',
                'abre 1, abre 2, fecha 2.',
                'abre 1, fecha 2, abre 2, fecha 2.',
                'abre 1, fecha 1, abre 2.',
                'abre 1, fecha 1, abre 2, fecha 2.',
              ],
              certa: 'E',
              porque: 'Quando id muda, o React roda primeiro a limpeza do efeito anterior e depois o novo efeito. A limpeza guarda o id da renderização em que foi criada, por isso sai “fecha 1”, e não “fecha 2”. Na desmontagem, roda a última limpeza. Sem ela, a sala 2 ficaria aberta.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Python, Dart e Flutter', tituloCurto: 'Python e Flutter',
      fases: [
        licao({
          titulo: 'Python: tipos, estruturas e funções', rotulo: 'Python sem tropeço', incidencia: 'alta', edital: ['PG15'],
          fonte: { nome: 'Python: tutorial oficial', url: 'https://docs.python.org/pt-br/3/tutorial/' },
          dicas: ['O fim da fatia nunca entra.', 'Dois nomes podem apontar para o mesmo objeto.'],
          resumo: `
Python tem tipagem **dinâmica** (o tipo está no objeto) e **forte** (\`'1' + 1\` dá erro). O bloco é definido pela **indentação**.

## Tipos principais
| Tipo | Exemplo | Mutável | Observação |
| \`list\` | \`[1, 2]\` | sim | ordenada |
| \`tuple\` | \`(1, 2)\` | não | \`(1,)\` tem um item |
| \`dict\` | \`{'a': 1}\` | sim | mantém ordem de inserção |
| \`set\` | \`{1, 2}\` | sim | sem repetição |
| \`str\` | \`'oi'\` | não | |

\`{}\` é um **dicionário** vazio. Conjunto vazio é \`set()\`.

## Fatiamento: [início:fim:passo]
O fim **não** entra. Índice negativo conta do final.
\`\`\`python
s = 'PROCESSO'
s[1:4]    # 'ROC'
s[-3:]    # 'SSO'
s[::-1]   # 'OSSECORP'
s[::2]    # 'POES'
\`\`\`

## Compreensões
\`\`\`python
[x * x for x in range(5) if x % 2]   # [1, 9]
{n: len(n) for n in ['ana', 'jo']}   # {'ana': 3, 'jo': 2}
\`\`\`
Com parênteses, vira um **gerador**: produz sob demanda e só pode ser percorrido **uma vez**.

## Operadores
- \`/\` devolve float: \`7 / 2\` é 3.5. \`//\` arredonda para **baixo**: \`-7 // 2\` é -4. \`%\` é o resto e \`**\` é a potência.
- \`==\` compara valor. \`is\` compara identidade.
- São falsos: \`0\`, \`''\`, \`[]\`, \`{}\` e \`None\`.

## Mutabilidade
\`b = a\` **não copia** a lista: são dois nomes para o mesmo objeto. Copie com \`a[:]\` ou \`a.copy()\`. Da mesma forma, \`[[0]] * 3\` repete a **mesma** lista interna três vezes.

O valor padrão de um parâmetro é criado **uma vez**, na definição da função.
\`\`\`python
def somar(x, acc=[]):   # a mesma lista em toda chamada
    acc.append(x)
    return acc
somar(1); somar(2)      # [1, 2]
\`\`\`
Use \`acc=None\` e crie a lista dentro da função.

## Funções e exceções
- \`*args\` reúne posicionais em uma tupla. \`**kwargs\` reúne nomeados em um dicionário.
- \`try\`, \`except\`, \`else\` (só se não houve erro) e \`finally\` (sempre, mesmo com \`return\`).
- \`lista.sort()\` altera a lista e devolve \`None\`. \`sorted(lista)\` devolve uma nova.

> Pegadinha FGV: \`range(5)\` vai de 0 a 4, e \`range(4, 0, -1)\` vai de 4 a 1. O limite final fica de fora.
`,
          lacunas: [
            ["s = 'TRIBUNAL'\ns[0:3]   # [['TRI']]\ns[-2:]   # [['AL']]", ["'TRIB'", "'NAL'", "'RIB'", "'L'"], { codigo: true, titulo: 'Fatias' }],
            ['A lista é [[mutável]], enquanto a tupla é [[imutável]].', ['numérica', 'recursiva', 'assíncrona'], { titulo: 'Sequências' }],
            ['O valor padrão de um parâmetro é criado uma única vez, na [[definição]] da função.', ['primeira chamada', 'última chamada', 'importação do interpretador'], { titulo: 'Argumentos padrão' }],
            ['O operador [[//]] faz a divisão com arredondamento para baixo, enquanto [[%]] devolve o resto.', ['/', '**', '&&'], { titulo: 'Operadores' }],
            ['O operador [[is]] verifica se dois nomes apontam para o mesmo objeto, enquanto [[==]] compara os valores.', ['in', '=', 'not'], { titulo: 'Identidade e valor' }],
            ["def ler(caminho):\n    try:\n        f = open(caminho)\n    [[except]] FileNotFoundError:\n        return None\n    [[else]]:\n        with f:\n            return f.read()", ['catch', 'throw', 'elif', 'switch'], { codigo: true, titulo: 'Tratamento de erro' }],
          ],
        }),
        licao({
          titulo: 'FastAPI e Django', rotulo: 'Web com Python', incidencia: 'média', edital: ['PG16'],
          fonte: { nome: 'FastAPI: documentação oficial', url: 'https://fastapi.tiangolo.com/pt/' },
          dicas: ['O tipo do parâmetro faz a validação.', 'Conte as consultas do ORM.'],
          resumo: `
## FastAPI
Framework para **APIs**, baseado em anotações de tipo. Usa **Pydantic** para validar dados e **Starlette** para a parte web, no padrão **ASGI**.

\`\`\`python
app = FastAPI()

class Processo(BaseModel):
    numero: str
    ano: int
    sigiloso: bool = False

@app.get('/processos/{processo_id}')
def ler(processo_id: int, detalhes: bool = False):
    ...

@app.post('/processos', status_code=201)
def criar(p: Processo):
    return p
\`\`\`

| Parâmetro da função | Origem |
| está no caminho, como \`processo_id\` | URL |
| tipo simples fora do caminho, como \`detalhes\` | consulta (\`?detalhes=true\`) |
| modelo Pydantic, como \`p\` | corpo JSON |

- Dado inválido gera resposta **422**, e a função **não** é executada.
- Erro de negócio: \`raise HTTPException(status_code=404)\`.
- \`Depends\` faz **injeção de dependência**: sessão de banco, usuário autenticado.
- A documentação sai sozinha em \`/docs\` (Swagger UI) e \`/redoc\`, a partir do OpenAPI.
- Rota com \`def\` comum roda em um pool de threads. Em rota \`async def\`, não use chamada bloqueante.

## Django
Framework **completo**: ORM, painel administrativo, autenticação, formulários e proteção contra CSRF.

| MTV | Papel | Equivale no MVC a |
| Model | dados e regras de persistência | Model |
| Template | apresentação em HTML | View |
| View | recebe a requisição e devolve a resposta | Controller |

O \`urls.py\` liga cada endereço a uma view.

## Migrações
1. Altere o model.
2. \`python manage.py makemigrations\` **gera** o arquivo da migração.
3. \`python manage.py migrate\` **aplica** ao banco.

## ORM
\`\`\`python
Processo.objects.filter(ano__gte=2024).exclude(vara__nome='1ª')
Processo.objects.get(pk=1)  # erro DoesNotExist se não achar
\`\`\`

- O QuerySet é **preguiçoso**: só vai ao banco quando é percorrido ou avaliado.
- \`select_related('vara')\` resolve o N+1 em **chave estrangeira** com um JOIN, em **uma** consulta.
- \`prefetch_related('processos')\` serve para coleções. Faz uma consulta **a mais** e junta em Python.

O **Django REST Framework** acrescenta serializers e viewsets para criar APIs.

> Pegadinha FGV: a “View” do Django faz o papel do Controller. Quem cuida da tela é o **Template**.
`,
          lacunas: [
            ['No FastAPI, a validação do corpo da requisição é feita por modelos do [[Pydantic]], e o dado inválido gera resposta [[422]].', ['Jinja', 'Celery', '404', '500'], { titulo: 'Validação' }],
            ['O comando [[makemigrations]] gera o arquivo da migração, e o comando [[migrate]] a aplica ao banco.', ['runserver', 'collectstatic', 'startapp'], { titulo: 'Mudanças no esquema' }],
            ['O método [[select_related]] usa JOIN e serve para chave estrangeira. O método [[prefetch_related]] faz outra consulta e serve para coleções.', ['filter', 'exclude', 'aggregate'], { titulo: 'Menos consultas' }],
            ['No padrão MTV, a [[View]] recebe a requisição e devolve a resposta, e o [[Template]] cuida da apresentação.', ['Model', 'Middleware', 'Serializer'], { titulo: 'Arquitetura do framework' }],
            ["@app.[[post]]('/processos', status_code=201)\ndef criar(p: Processo, db=[[Depends]](obter_sessao)):\n    db.add(p)\n    return p", ['get', 'BaseModel', 'HTTPException', 'delete'], { codigo: true, titulo: 'Criar com injeção' }],
          ],
        }),
        missao({
          titulo: 'Python, FastAPI e Django', rotulo: 'Missão: Python', nivel: 'Médio', dicas: ['Anote o valor de cada variável linha a linha.', 'Pergunte se é cópia ou o mesmo objeto.'],
          questoes: [
            {
              licoes: [17],
              enunciado: 'O analista Célio executou o código Python a seguir.',
              codigo: `def anexar(item, lista=[]):
    lista.append(item)
    return lista

a = anexar(1)
b = anexar(2, [])
c = anexar(3)
print(a, b, c)`,
              comando: 'A saída impressa será',
              alternativas: ['[1] [2] [3]', '[1] [2] [1, 3]', '[1, 3] [2] [1, 3]', '[1, 2, 3] [1, 2, 3] [1, 2, 3]', '[1, 3] [2] [3]'],
              certa: 'C',
              porque: 'A lista padrão é criada uma vez, na definição da função. A primeira e a terceira chamadas usam essa mesma lista, então a e c são dois nomes para [1, 3]. A segunda chamada passou uma lista própria, que fica só com o 2. Quem espera a igual a [1] esquece que o objeto é compartilhado e o print vem no fim.',
            },
            {
              licoes: [17],
              enunciado: 'Considere o código Python a seguir.',
              codigo: "s = 'TRIBUNAL'\nprint(s[-3:], s[::-2], s[1:6:2])",
              comando: 'A saída impressa será',
              alternativas: ['UNA LNBR RBN', 'NAL LNBR RBNL', 'NAL LAUI RBN', 'NAL TIUA RBN', 'NAL LNBR RBN'],
              certa: 'E',
              porque: 'A fatia s[-3:] pega os três últimos: NAL. Em s[::-2], a leitura vai do fim para o início, de dois em dois: L, N, B, R. Em s[1:6:2], entram os índices 1, 3 e 5: R, B, N. O índice 6 é o limite e não entra, e por isso a sequência não vai além do N.',
            },
            {
              licoes: [17],
              enunciado: 'A servidora Dora criou uma matriz de 3 linhas e 2 colunas em Python e alterou uma única posição.',
              codigo: `m = [[0] * 2] * 3
m[0][0] = 1
print(m)`,
              comando: 'A saída impressa será',
              alternativas: [
                '[[1, 0], [0, 0], [0, 0]]',
                '[[1, 0], [1, 0], [1, 0]]',
                '[[1, 1], [0, 0], [0, 0]]',
                '[[1, 0, 0], [0, 0, 0]]',
                '[[1, 1], [1, 1], [1, 1]]',
              ],
              certa: 'B',
              porque: 'A multiplicação por 3 repete a referência à mesma lista interna. As três linhas são o mesmo objeto, e a mudança aparece em todas. Só a primeira linha mudaria se a matriz fosse criada com uma compreensão, como [[0] * 2 for _ in range(3)]. A coluna 1 não foi alterada e continua com 0.',
            },
            {
              licoes: [18],
              enunciado: 'Um serviço em FastAPI, com a configuração padrão, tem a rota a seguir e recebe a requisição GET /processos/abc.',
              codigo: `@app.get('/processos/{processo_id}')
def ler(processo_id: int):
    return {'id': processo_id}`,
              comando: 'A resposta será o código',
              alternativas: [
                '422, com o detalhe da validação, sem executar a função.',
                '404, pois a rota só existe para valores numéricos.',
                '500, com a exceção ValueError lançada dentro da função.',
                '200, com o corpo {"id": "abc"}.',
                '200, com o corpo {"id": null}.',
              ],
              certa: 'A',
              porque: 'O endereço casa com a rota, mas “abc” não pode ser convertido em int. O FastAPI valida os parâmetros antes de chamar a função e devolve 422 com a lista de erros. Não há 404, porque o caminho existe, nem 500, porque a função nem chega a rodar.',
            },
            {
              licoes: [18],
              enunciado: 'Em um projeto Django, Processo tem uma chave estrangeira para Vara. Com 200 processos, o código a seguir faz 201 consultas ao banco.',
              codigo: `for p in Processo.objects.all():
    print(p.numero, p.vara.nome)`,
              comando: 'Para obter os mesmos dados em uma única consulta, com junção, a equipe deve trocar a origem do laço por',
              alternativas: [
                "Processo.objects.prefetch_related('vara')",
                "Processo.objects.only('numero')",
                'Processo.objects.all().iterator()',
                "Processo.objects.order_by('vara')",
                "Processo.objects.select_related('vara')",
              ],
              certa: 'E',
              porque: 'O select_related faz a junção e traz a vara na mesma consulta. O prefetch_related também evita o N+1, mas usa duas consultas e junta os dados em Python. O only reduz as colunas carregadas, o iterator economiza memória e o order_by só ordena: nos três casos, cada acesso a p.vara continua indo ao banco.',
            },
            {
              licoes: [18],
              enunciado: 'A desenvolvedora Paula acrescentou o campo assunto a um model de um projeto Django e precisa refletir a mudança na tabela do banco.',
              comando: 'A sequência correta de comandos do manage.py é',
              alternativas: [
                'migrate, que gera o arquivo, e depois makemigrations, que o aplica ao banco.',
                'collectstatic, que lê os models, e depois migrate, que altera a tabela.',
                'sqlmigrate, que altera a tabela, e depois flush, que grava a mudança.',
                'makemigrations, que gera o arquivo, e depois migrate, que o aplica ao banco.',
                'makemigrations, que altera a tabela, e depois runserver, que confirma a mudança.',
              ],
              certa: 'D',
              porque: 'O makemigrations compara os models com as migrações existentes e escreve um arquivo novo. O migrate executa esse arquivo no banco. O sqlmigrate só mostra o SQL de uma migração, e o flush apaga os dados das tabelas. O collectstatic reúne arquivos estáticos e não tem relação com o esquema.',
            },
            {
              licoes: [17],
              enunciado: 'Considere o código Python a seguir.',
              codigo: `def f(x):
    try:
        r = 10 // x
    except ZeroDivisionError:
        print('E', end=' ')
        return 'X'
    else:
        print('L', end=' ')
        return r
    finally:
        print('F', end=' ')

print(f(0), f(5))`,
              comando: 'A saída impressa será',
              alternativas: ['E X L 2', 'E L F X 2', 'E F L F X 2', 'E F X L F 2', 'E L F L F X 2'],
              certa: 'C',
              porque: 'As duas chamadas são avaliadas antes de o print externo escrever. Em f(0), a divisão falha: sai E e, no finally, F. Em f(5), não há erro: roda o else, com L, e de novo o finally, com F. Só então aparecem os retornos X e 2. O finally executa mesmo quando já houve return.',
            },
          ],
        }),
        licao({
          titulo: 'Dart: tipos, erros e assincronismo', rotulo: 'Dart essencial', incidencia: 'baixa', edital: ['PG17'],
          fonte: { nome: 'Dart: documentação oficial', url: 'https://dart.dev/language' },
          dicas: ['O tipo aceita nulo? Olhe a interrogação.', 'O await devolve o controle a quem chamou.'],
          resumo: `
Dart é a linguagem do Flutter. Tem tipagem estática com inferência (\`var\`) e **null safety**.

## Variáveis
| Palavra | Significado |
| \`var\` | tipo inferido, pode mudar de valor |
| \`final\` | recebe valor uma vez, em execução |
| \`const\` | constante de compilação, objeto imutável |
| \`late\` | promete iniciar antes do primeiro uso |

Uma lista \`final\` ainda aceita \`add\`. Uma lista \`const\` lança erro.

## Null safety
\`String\` nunca é nula. \`String?\` pode ser.

| Operador | Efeito |
| \`a?.length\` | nulo se \`a\` for nulo |
| \`a ?? 'x'\` | valor padrão se \`a\` for nulo |
| \`a ??= 'x'\` | atribui só se \`a\` for nulo |
| \`a!\` | afirma que não é nulo e falha em execução se for |

Usar \`a.length\` com \`a\` do tipo \`String?\` não compila. Depois de um \`if (a != null)\`, o compilador **promove** a variável local para \`String\`.

## Funções e construtores
\`\`\`dart
class Processo {
  final String numero;
  final int? ano;
  const Processo({required this.numero, this.ano});
}
final p = Processo(numero: '10');
\`\`\`
Entre chaves, os parâmetros são **nomeados** e opcionais, salvo com \`required\`.

## Exceções
\`\`\`dart
try {
  return int.parse(texto);
} on FormatException catch (e) {  // tipo específico
  return -1;
} catch (e) {                     // qualquer outra
  rethrow;                        // relança
} finally {
  fechar();                       // sempre roda
}
\`\`\`

## Future e Stream
- **Future**: **um** resultado no futuro. Usa-se com \`async\` e \`await\`.
- **Stream**: **vários** valores ao longo do tempo. Usa-se com \`listen\` ou \`await for\`.

\`\`\`dart
Stream<int> contar(int n) async* {
  for (var i = 1; i <= n; i++) yield i;
}
\`\`\`

- Função \`async\` roda até o primeiro \`await\` e devolve o controle a quem chamou.
- \`Future.wait([a, b])\` espera vários ao mesmo tempo.
- Stream comum aceita **um** ouvinte. Para vários, use uma do tipo broadcast.
- Cálculo pesado vai para um **isolate**, que tem memória própria e troca mensagens.

> Pegadinha FGV: \`async\` não cria thread. O código continua no mesmo isolate. Quem executa em paralelo é outro **isolate**.
`,
          lacunas: [
            ['O operador [[??]] fornece um valor padrão quando a expressão é nula, e o operador [[!]] afirma que ela não é nula.', ['?.', '==', '&&'], { titulo: 'Operadores de nulo' }],
            ['Um [[Future]] entrega um único resultado, enquanto uma [[Stream]] entrega vários valores ao longo do tempo.', ['Isolate', 'Widget', 'Mixin'], { titulo: 'Assincronismo' }],
            ['try {\n  return int.parse(texto);\n} [[on]] FormatException {\n  return -1;\n} [[finally]] {\n  fechar();\n}', ['except', 'when', 'rethrow', 'await'], { codigo: true, titulo: 'Captura por tipo' }],
            ['A palavra [[const]] cria uma constante de compilação, enquanto [[final]] permite que o valor seja definido uma vez durante a execução.', ['var', 'required', 'dynamic'], { titulo: 'Valores fixos' }],
            ['Para executar um cálculo pesado em paralelo, com memória própria, o Dart usa um [[isolate]].', ['mixin', 'widget', 'await', 'broadcast'], { titulo: 'Paralelismo' }],
            ['[[Future]]<String> buscar() [[async]] {\n  final r = await api.ler();\n  return r.texto;\n}', ['Stream', 'async*', 'sync*', 'late'], { codigo: true, titulo: 'Função com espera' }],
          ],
        }),
        licao({
          titulo: 'Flutter: widgets e ciclo de vida', rotulo: 'Stateless e Stateful', incidencia: 'baixa', edital: ['PG18'],
          fonte: { nome: 'Flutter: classe State', url: 'https://api.flutter.dev/flutter/widgets/State-class.html' },
          dicas: ['O que foi aberto precisa ser fechado.', 'O widget ainda está na tela depois da espera?'],
          resumo: `
No Flutter, a tela é uma árvore de **widgets**. O widget é só uma **descrição** imutável. O Flutter compara descrições e atualiza o que mudou.

## Dois tipos
- **StatelessWidget**: não guarda estado próprio. Só tem \`build\`.
- **StatefulWidget**: cria um objeto **State**, que guarda dados mutáveis e sobrevive às reconstruções.

\`\`\`dart
class Contador extends StatefulWidget {
  const Contador({super.key});
  @override
  State<Contador> createState() => _ContadorState();
}
class _ContadorState extends State<Contador> {
  int n = 0;
  @override
  Widget build(BuildContext context) => TextButton(
        onPressed: () => setState(() => n++),
        child: Text('$n'),
      );
}
\`\`\`

O \`setState\` avisa que o estado mudou e agenda um novo \`build\`. Mudar \`n\` sem ele altera o valor, mas a tela não acompanha.

## Ciclo de vida do State
| Ordem | Método | Quando |
| 1 | \`createState\` | o widget entra na árvore |
| 2 | \`initState\` | **uma vez**: iniciar controladores e assinaturas |
| 3 | \`didChangeDependencies\` | após o initState e quando muda um InheritedWidget usado |
| 4 | \`build\` | a cada reconstrução |
| 5 | \`didUpdateWidget\` | o pai enviou nova configuração |
| 6 | \`deactivate\` | sai da árvore |
| 7 | \`dispose\` | **uma vez**: liberar recursos |

- \`initState\` não pode ser \`async\`. Chame outro método a partir dele.
- \`build\` pode rodar muitas vezes. Não faça requisição nele.
- Em \`initState\`, chame \`super.initState()\` primeiro. Em \`dispose\`, chame \`super.dispose()\` por último.

## Contexto depois de espera
\`\`\`dart
Future<void> carregar() async {
  final d = await api.buscar();
  if (!mounted) return;      // saiu da tela?
  setState(() => dados = d);
}
\`\`\`
Chamar \`setState\` depois do \`dispose\` lança erro. Verifique \`mounted\` após cada \`await\`.

## Chaves e const
- \`Key\` ajuda a casar o State com o widget certo quando itens de uma lista mudam de posição.
- Widget \`const\` é reaproveitado e evita reconstrução.
- \`FutureBuilder\` e \`StreamBuilder\` montam a tela a partir de um Future ou de uma Stream.

> Pegadinha FGV: o StatefulWidget também é **imutável**. Quem guarda o dado que muda é o objeto **State**.
`,
          lacunas: [
            ['O método [[initState]] roda uma vez, antes do primeiro build. O método [[dispose]] roda uma vez, para liberar recursos.', ['setState', 'didUpdateWidget', 'createElement'], { titulo: 'Início e fim' }],
            ['A chamada [[setState]] avisa que o estado mudou e agenda uma nova execução de [[build]].', ['initState', 'dispose', 'main', 'deactivate'], { titulo: 'Atualizar a tela' }],
            ['final d = await api.buscar();\nif (![[mounted]]) return;\n[[setState]](() => dados = d);', ['context', 'initState', 'dispose', 'late'], { codigo: true, titulo: 'Depois da espera' }],
            ['Quando o widget pai envia uma nova configuração, o State recebe a chamada [[didUpdateWidget]].', ['initState', 'dispose', 'createState', 'deactivate'], { titulo: 'Mudança vinda do pai' }],
            ['O widget com estado é uma descrição [[imutável]]. Os dados que mudam ficam no objeto [[State]].', ['mutável', 'global', 'BuildContext', 'Key'], { titulo: 'Onde mora o dado' }],
          ],
        }),
        licao({
          titulo: 'Flutter: gerência de estado', rotulo: 'Provider, BLoC, Riverpod', incidencia: 'baixa', edital: ['PG19'],
          fonte: { nome: 'Bloc: conceitos', url: 'https://bloclibrary.dev/bloc-concepts/' },
          dicas: ['Há classe de evento ou só método?', 'Quer reagir à mudança ou só ler agora?'],
          resumo: `
O \`setState\` serve para estado **local**, de um widget. Quando várias telas usam o mesmo dado, vale separar o estado da interface.

## Comparação
| Solução | Como o estado muda | Marca registrada |
| **Provider** | \`notifyListeners()\` em um \`ChangeNotifier\` | usa o \`BuildContext\` |
| **Cubit** | método público chama \`emit\` | sem classe de evento |
| **BLoC** | recebe **evento** e emite **estado** | \`add\` e \`on<Evento>\` |
| **Riverpod** | \`Notifier\` altera \`state\` | usa \`ref\`, sem depender do contexto |

## Provider
\`\`\`dart
class Carrinho extends ChangeNotifier {
  int total = 0;
  void somar() { total++; notifyListeners(); }
}
ChangeNotifierProvider(create: (_) => Carrinho(), child: App());
\`\`\`
- \`context.watch<Carrinho>()\`: lê e **reconstrói** quando muda. Use no \`build\`.
- \`context.read<Carrinho>()\`: lê **uma vez**, sem escutar. Use em cliques.
- \`Consumer\` limita a parte da tela reconstruída.

## Cubit e BLoC
\`\`\`dart
class ContadorCubit extends Cubit<int> {
  ContadorCubit() : super(0);          // estado inicial
  void mais() => emit(state + 1);
}
class ContadorBloc extends Bloc<Evento, int> {
  ContadorBloc() : super(0) {
    on<Somou>((e, emit) => emit(state + 1));
  }
}
bloc.add(Somou());
\`\`\`
- Os dois são do mesmo pacote. O Cubit tem menos código. O BLoC registra **qual evento** causou a mudança (\`onTransition\`) e permite tratar o fluxo de eventos, como com debounce.
- Emitir um estado **igual** ao atual não gera mudança.
- \`BlocProvider\` fornece a instância. \`BlocBuilder\` **desenha**. \`BlocListener\` executa **efeito único**, como mostrar aviso ou navegar. \`BlocConsumer\` faz os dois.

## Riverpod
\`\`\`dart
final contador = NotifierProvider<Contador, int>(Contador.new);
class Contador extends Notifier<int> {
  @override int build() => 0;
  void mais() => state++;
}
\`\`\`
- \`ProviderScope\` envolve o aplicativo.
- \`ConsumerWidget\` recebe \`ref\` no \`build\`.
- \`ref.watch\` escuta e reconstrói. \`ref.read\` lê uma vez, em cliques. \`ref.listen\` executa efeito.

> Pegadinha FGV: \`watch\` no \`build\` e \`read\` no clique. Trocar os dois deixa a tela parada ou causa erro.
`,
          lacunas: [
            ['No [[BLoC]], a interface envia eventos com add. No [[Cubit]], ela chama métodos que usam emit, sem classe de evento.', ['Provider', 'Riverpod', 'InheritedWidget'], { titulo: 'Eventos ou métodos' }],
            ['class Carrinho extends [[ChangeNotifier]] {\n  int total = 0;\n  void somar() {\n    total++;\n    [[notifyListeners]]();\n  }\n}', ['StatelessWidget', 'setState', 'emit', 'Cubit'], { codigo: true, titulo: 'Estado com Provider' }],
            ['No Provider, context.[[watch]] reconstrói o widget quando o valor muda, e context.[[read]] só lê o valor uma vez.', ['listen', 'emit', 'push'], { titulo: 'Escutar ou apenas ler' }],
            ['O widget [[BlocBuilder]] desenha a tela a partir do estado, e o [[BlocListener]] executa um efeito único, como abrir um aviso.', ['BlocProvider', 'FutureBuilder', 'LayoutBuilder'], { titulo: 'Widgets do pacote bloc' }],
            ['No Riverpod, o widget [[ProviderScope]] envolve o aplicativo, e o objeto [[ref]] dá acesso aos providers.', ['BlocProvider', 'context', 'setState', 'MultiProvider'], { titulo: 'Providers globais' }],
          ],
        }),
        licao({
          titulo: 'Flutter: layout, temas e navegação', rotulo: 'Layout e rotas', incidencia: 'baixa', edital: ['PG20', 'PG21'],
          fonte: { nome: 'Flutter: navegação e rotas', url: 'https://docs.flutter.dev/ui/navigation' },
          dicas: ['O tamanho vem da janela ou do pai?', 'Desenhe a pilha de telas.'],
          resumo: `
## Regra do layout
As **restrições** descem, os **tamanhos** sobem e o **pai** define a posição.

| Widget | Papel |
| \`Row\` / \`Column\` | filhos na horizontal / vertical |
| \`Expanded\` | ocupa todo o espaço que sobra |
| \`Flexible\` | pode ocupar menos que a sua parte |
| \`Stack\` | sobrepõe filhos |
| \`Wrap\` | quebra para a próxima linha |
| \`ListView.builder\` | cria os itens sob demanda |

- \`Row\` com filhos largos demais causa **overflow**. Envolva um deles em \`Expanded\` ou use \`Wrap\`.
- \`ListView\` direto em \`Column\` dá erro de altura sem limite. Envolva em \`Expanded\`.
- Com \`flex: 1\` e \`flex: 2\`, a sobra é dividida em um terço e dois terços.

## Material e Cupertino
| Material (Google) | Cupertino (estilo iOS) |
| \`MaterialApp\` | \`CupertinoApp\` |
| \`Scaffold\` com \`AppBar\` | \`CupertinoPageScaffold\` |
| \`ElevatedButton\` | \`CupertinoButton\` |
| \`Switch\` | \`CupertinoSwitch\` |

As duas bibliotecas funcionam em qualquer plataforma. \`Switch.adaptive\` escolhe a aparência conforme o sistema. O tema fica em \`ThemeData\` e é lido com \`Theme.of(context)\`.

## Layout responsivo
- \`MediaQuery.sizeOf(context)\`: tamanho da **janela** do app.
- \`LayoutBuilder\`: espaço que o **pai** oferece ao widget.
- \`SafeArea\`: evita recorte da câmera e barras do sistema.

\`\`\`dart
LayoutBuilder(
  builder: (context, c) =>
      c.maxWidth >= 600 ? const DuasColunas() : const UmaColuna(),
)
\`\`\`
Decida pelo **espaço disponível**, e não pelo tipo de aparelho.

## Navegação
O \`Navigator\` guarda as telas em uma **pilha**.

\`\`\`dart
MaterialApp(
  initialRoute: '/',
  routes: {
    '/': (_) => const Inicio(),
    '/detalhe': (_) => const Detalhe(),
  },
);
final r = await Navigator.pushNamed(context, '/detalhe', arguments: 42);
\`\`\`

| Método | Efeito na pilha |
| \`pushNamed\` | empilha |
| \`pop(valor)\` | desempilha e devolve o valor |
| \`pushReplacementNamed\` | troca a tela do topo |
| \`pushNamedAndRemoveUntil\` | empilha e remove as de baixo até a condição ser verdadeira |

- O argumento é lido com \`ModalRoute.of(context)!.settings.arguments\`.
- A documentação do Flutter não recomenda rotas nomeadas para a maioria dos apps. Para links diretos e web, indica pacotes como o \`go_router\`, no qual \`context.go\` troca a localização e \`context.push\` empilha.

> Pegadinha FGV: \`pushReplacementNamed\` troca só a tela do topo. Para limpar a pilha após o login, use \`pushNamedAndRemoveUntil\` com condição que devolve \`false\`.
`,
          lacunas: [
            ['O widget [[LayoutBuilder]] informa o espaço que o pai oferece, enquanto [[MediaQuery]] informa o tamanho da janela do app.', ['SafeArea', 'Scaffold', 'Navigator'], { titulo: 'Responsividade' }],
            ['Dentro de uma Row, o widget [[Expanded]] faz o filho ocupar todo o espaço que sobra.', ['Stack', 'Padding', 'Center', 'SafeArea'], { titulo: 'Distribuir espaço' }],
            ['O método [[pushNamed]] empilha uma nova tela, e o método [[pop]] retira a do topo.', ['pushReplacementNamed', 'setState', 'canPop'], { titulo: 'Pilha de telas' }],
            ['A biblioteca [[Material]] segue o design do Google, e a [[Cupertino]] imita os componentes do iOS.', ['Riverpod', 'Skia', 'Impeller'], { titulo: 'Bibliotecas visuais' }],
            ["MaterialApp(\n  [[initialRoute]]: '/',\n  [[routes]]: {\n    '/': (_) => const Inicio(),\n    '/detalhe': (_) => const Detalhe(),\n  },\n)", ['home', 'theme', 'arguments', 'children'], { codigo: true, titulo: 'Rotas nomeadas' }],
            ['Uma ListView colocada direto em uma Column falha por falta de limite de [[altura]].', ['largura', 'cor', 'memória', 'profundidade'], { titulo: 'Rolagem dentro de coluna' }],
          ],
        }),
        missao({
          titulo: 'Dart e Flutter', rotulo: 'Missão: Dart e Flutter', nivel: 'Médio', dicas: ['No Dart, siga até o primeiro await.', 'Na navegação, desenhe a pilha de telas.'],
          questoes: [
            {
              licoes: [19],
              enunciado: 'A desenvolvedora Mirela executou o programa Dart a seguir.',
              codigo: `Future<String> buscar() async {
  print('B');
  await Future.delayed(Duration.zero);
  print('C');
  return 'D';
}

void main() async {
  print('A');
  final f = buscar();
  print('E');
  print(await f);
  print('F');
}`,
              comando: 'As letras serão impressas na ordem',
              alternativas: ['A, B, C, D, E, F.', 'A, B, E, C, D, F.', 'A, E, B, C, D, F.', 'A, B, E, D, C, F.', 'A, B, E, F, C, D.'],
              certa: 'B',
              porque: 'A função buscar roda de imediato até o primeiro await, por isso o B sai antes do E. O controle volta para main, que imprime E e espera f. Quando a espera termina, sai C, e o valor D é entregue ao print. O F só aparece depois, porque main também aguardou. O E viria antes do B se o corpo não começasse na chamada.',
            },
            {
              licoes: [19],
              enunciado: 'Considere o código Dart a seguir, com null safety.',
              codigo: `void exibir(String? apelido) {
  final nomes = <String>['Ana'];
  final a = apelido?.length;       // linha 1
  final b = apelido ?? 'sem nome'; // linha 2
  nomes.add('Bia');                // linha 3
  final String c = b;              // linha 4
  final int d = apelido.length;    // linha 5
  print('$a $c $d $nomes');
}`,
              comando: 'O compilador aponta erro na',
              alternativas: [
                'linha 1, pois ?. só pode ser usado com listas.',
                'linha 2, pois ?? exige que apelido seja do tipo String.',
                'linha 3, pois uma lista final não aceita novos itens.',
                'linha 4, pois b tem o tipo String?.',
                'linha 5, pois apelido pode ser nulo.',
              ],
              certa: 'E',
              porque: 'A variável apelido é do tipo String?, e acessar length direto não é permitido. Seria preciso usar ?., testar antes ou afirmar com !. O final impede trocar a lista, mas não impede add. Com o operador ??, o resultado nunca é nulo, então b é String e cabe em c.',
            },
            {
              licoes: [20],
              enunciado: 'No Flutter, o State de um widget imprime o próprio nome em initState, didChangeDependencies, build e dispose. O widget é inserido na tela, chama setState uma vez e, depois do novo quadro, é retirado da árvore. O pai não é reconstruído e nenhuma dependência muda.',
              comando: 'A sequência impressa será',
              alternativas: [
                'initState, didChangeDependencies, build, build, dispose.',
                'didChangeDependencies, initState, build, build, dispose.',
                'initState, build, didChangeDependencies, build, dispose.',
                'initState, didChangeDependencies, build, initState, build, dispose.',
                'initState, didChangeDependencies, build, dispose, build.',
              ],
              certa: 'A',
              porque: 'O initState roda uma única vez, seguido de didChangeDependencies e do primeiro build. O setState agenda só um novo build, sem repetir o initState. Ao sair da árvore de vez, o State recebe dispose e não é mais reconstruído.',
            },
            {
              licoes: [20],
              enunciado: 'O aplicativo do TJPB às vezes registra o erro “setState() called after dispose()”. Ocorre quando o usuário volta da tela antes de a resposta da API chegar.',
              codigo: `Future<void> carregar() async {
  final d = await api.buscarProcessos();
  setState(() => processos = d);
}`,
              comando: 'A correção adequada nesse método é',
              alternativas: [
                'chamar super.dispose() antes do await.',
                'trocar setState por uma chamada direta a build(context).',
                'mover a chamada da API para dentro do método build.',
                'incluir if (!mounted) return; entre o await e o setState.',
                'incluir um segundo await antes do setState.',
              ],
              certa: 'D',
              porque: 'Durante a espera, o State pode ter sido descartado. A propriedade mounted informa se ele ainda está na árvore, e o retorno antecipado evita o setState indevido. Chamar build à mão não é o caminho para atualizar a tela, e pôr a requisição no build a repetiria a cada reconstrução. Outro await só aumenta a espera.',
            },
            {
              licoes: [21],
              enunciado: [
                'Associe cada solução de gerência de estado do Flutter à sua característica.',
                '1. Provider',
                '2. BLoC',
                '3. Riverpod',
                '4. Cubit',
                '( ) A interface envia eventos com add, tratados em on<Evento>.',
                '( ) A classe expõe métodos que chamam emit, sem eventos.',
                '( ) Um ChangeNotifier avisa os ouvintes, lidos por context.watch.',
                '( ) Um ProviderScope envolve o app, e o acesso é feito por ref.',
              ],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['4 – 2 – 1 – 3.', '2 – 4 – 3 – 1.', '2 – 4 – 1 – 3.', '2 – 1 – 4 – 3.', '3 – 4 – 1 – 2.'],
              certa: 'C',
              porque: 'O BLoC separa evento e estado, com add na entrada. O Cubit, do mesmo pacote, dispensa os eventos e emite o estado direto dos métodos. O Provider é usado com ChangeNotifier e depende do BuildContext. O Riverpod usa ref e ProviderScope. Trocar BLoC por Cubit é a confusão mais comum: só o BLoC tem classe de evento.',
            },
            {
              licoes: [22],
              enunciado: 'Um cartão de processo é usado em tela cheia no celular e em um painel lateral estreito no tablet. O cartão deve mostrar duas colunas quando o espaço que recebe do widget pai tiver pelo menos 600 pixels lógicos, seja qual for o tamanho da janela.',
              comando: 'O widget do Flutter indicado para essa decisão é o',
              alternativas: ['SafeArea.', 'Expanded.', 'Stack.', 'MediaQuery.', 'LayoutBuilder.'],
              certa: 'E',
              porque: 'O LayoutBuilder entrega as restrições recebidas do pai, e basta comparar maxWidth com 600. O MediaQuery informa o tamanho da janela inteira: no tablet, o cartão receberia duas colunas mesmo no painel estreito. SafeArea trata recortes da tela, Expanded distribui a sobra e Stack sobrepõe filhos.',
            },
            {
              licoes: [22],
              enunciado: 'Em um app Flutter, a pilha de navegação tem as telas de boas-vindas, termos e login. Após o login, o app deve abrir /painel sem deixar nenhuma tela anterior na pilha.',
              comando: 'A chamada que atende a esse requisito é',
              alternativas: [
                "Navigator.pushNamed(context, '/painel')",
                "Navigator.pushNamedAndRemoveUntil(context, '/painel', (r) => false)",
                "Navigator.pushReplacementNamed(context, '/painel')",
                "Navigator.popUntil(context, ModalRoute.withName('/painel'))",
                "Navigator.popAndPushNamed(context, '/painel')",
              ],
              certa: 'B',
              porque: 'O método empilha /painel e remove as telas de baixo até a condição ser verdadeira. Como ela sempre devolve false, todas saem. O pushReplacementNamed e o popAndPushNamed trocam só a tela de login, e termos e boas-vindas continuariam na pilha. O popUntil só desempilha, e /painel ainda não está lá.',
            },
            {
              licoes: [19],
              enunciado: 'Considere o código Dart a seguir.',
              codigo: `int ler(String t) {
  try {
    return int.parse(t);
  } on FormatException {
    print('formato');
    return -1;
  } catch (e) {
    print('outro');
    return -2;
  } finally {
    print('fim');
  }
}

void main() {
  print(ler('7x'));
}`,
              comando: 'As linhas impressas, na ordem, serão',
              alternativas: ['formato, fim e -1.', 'formato, -1 e fim.', 'outro, fim e -2.', 'formato, outro, fim e -2.', 'fim, formato e -1.'],
              certa: 'A',
              porque: 'O texto 7x não é um inteiro, e int.parse lança FormatException. O bloco on correspondente imprime “formato” e prepara o retorno -1. Antes de a função devolver o valor, o finally imprime “fim”. Só depois o main imprime -1. O catch genérico não roda, pois apenas um tratador é escolhido.',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha

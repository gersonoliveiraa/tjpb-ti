import { licao, missao, type TrilhaEscrita } from '../construtor'

const trilha: TrilhaEscrita = {
  id: 'ia',
  modulos: [
    {
      titulo: 'Fundamentos de aprendizado e de texto', tituloCurto: 'Fundamentos',
      fases: [
        licao({
          titulo: 'Fundamentos de aprendizado de máquina', rotulo: 'Aprendizado e métricas', incidencia: 'alta', edital: ['FT26'],
          dicas: ['Existe resposta conhecida nos dados de treino?', 'Pergunte qual erro custa mais caro.'],
          resumo: `
A **IA fraca** resolve tarefas específicas. A **IA forte** teria inteligência geral, como a humana, e segue no campo da hipótese. O **aprendizado de máquina** é a parte da IA em que o sistema aprende padrões a partir de dados. A **IA generativa** produz conteúdo novo, como texto e imagem.

## Tipos de aprendizado
| Tipo | Dados | Exemplo |
| Supervisionado | com rótulo | classificar petições, prever duração |
| Não supervisionado | sem rótulo | agrupar processos parecidos |
| Por reforço | recompensa por ação | agente que aprende por tentativa |

No supervisionado, **classificação** prevê categoria e **regressão** prevê número. No não supervisionado, o caso típico é o **agrupamento** (clustering), como o k-means.

## Treino, validação e teste
- **Treino**: ajusta os parâmetros para reduzir a função de perda.
- **Validação**: escolhe hiperparâmetros e o momento de parar.
- **Teste**: mede o desempenho final, com dados nunca usados.

A **validação cruzada** divide os dados em k partes e reveza a parte de validação.

## Sobreajuste e subajuste
**Sobreajuste** (overfitting): ótimo no treino e ruim em dados novos. Combate-se com mais dados, regularização, modelo mais simples ou parada antecipada. **Subajuste** (underfitting): ruim até no treino. Pede modelo mais capaz ou atributos melhores.

## Métricas de classificação
VP = verdadeiro positivo, FP = falso positivo, FN = falso negativo, VN = verdadeiro negativo.

| Métrica | Fórmula | Pergunta |
| Acurácia | (VP + VN) / total | quanto acertou no geral? |
| Precisão | VP / (VP + FP) | do que apontou, quanto era? |
| Revocação | VP / (VP + FN) | do que existia, quanto achou? |
| F1 | 2PR / (P + R) | equilíbrio entre as duas |

Com VP = 30, FP = 20, FN = 10 e VN = 140: precisão 30/50 = 60%, revocação 30/40 = 75%, F1 cerca de 67% e acurácia 170/200 = 85%.

Se deixar passar um caso é grave, priorize a **revocação**. Se o alarme falso é caro, priorize a **precisão**.

> Pegadinha FGV: acurácia alta com classes desbalanceadas. Se só 1% dos casos é positivo, responder sempre “não” acerta 99% e não encontra nada.
`,
          lacunas: [
            ['O aprendizado [[supervisionado]] usa exemplos com rótulo. O aprendizado [[por reforço]] ajusta o comportamento por recompensas.', ['não supervisionado', 'por transferência', 'por agrupamento']],
            ['O modelo com 99% de acerto no treino e 60% em dados novos sofre de [[sobreajuste]].', ['subajuste', 'desbalanceamento', 'convergência']],
            ['A [[precisão]] mede, entre os casos apontados como positivos, quantos eram de fato. A [[revocação]] mede, entre os positivos existentes, quantos foram encontrados.', ['acurácia', 'especificidade', 'perda']],
            ['Com 20 verdadeiros positivos, 5 falsos positivos e 20 falsos negativos, a precisão é de [[80%]] e a revocação é de [[50%]].', ['20%', '62%', '44%', '100%']],
            ['O conjunto de [[validação]] serve para escolher hiperparâmetros. O conjunto de [[teste]] mede o desempenho final, com dados nunca usados.', ['treino', 'produção', 'rotulagem']],
            ['Prever a duração de um processo em dias é um problema de [[regressão]]. Prever a classe processual é um problema de [[classificação]].', ['agrupamento', 'associação', 'redução de dimensionalidade']],
          ],
        }),
        licao({
          titulo: 'Pré-processamento de texto', rotulo: 'Tokens, stemming e lematização', incidencia: 'alta', edital: ['IA1'],
          dicas: ['O resultado é uma palavra do dicionário ou só um pedaço?', 'Nem toda palavra comum é inútil.'],
          resumo: `
O computador trabalha com números. Antes de virar número, o texto passa por preparação.

## Etapas comuns
1. **Limpeza e normalização**: retirar marcação, uniformizar maiúsculas e espaços.
2. **Tokenização**: dividir o texto em unidades, os **tokens**.
3. **Remoção de stop words**: tirar palavras muito frequentes e de pouco conteúdo, como “de”, “a”, “que”.
4. **Stemming ou lematização**: juntar variações da mesma palavra.
5. **Vetorização**: transformar em números.

## Tipos de token
- **Palavra**: simples, mas sofre com palavras fora do vocabulário.
- **Subpalavra** (BPE, WordPiece): divide palavras raras em pedaços conhecidos. É o que os LLMs usam.
- **Caractere**: vocabulário mínimo, sequências longas.

Um token não é sempre uma palavra. “Inconstitucionalidade” pode virar vários.

## Stemming e lematização
| Aspecto | Stemming | Lematização |
| Como faz | corta sufixos por regra | usa vocabulário e classe gramatical |
| Resultado | radical, que pode não ser palavra | lema, a forma do dicionário |
| “julgaram” | julg | julgar |
| Custo | menor | maior |

O radical pode juntar palavras de sentidos diferentes. A lematização é mais precisa e resolve formas irregulares: “foi” pode virar “ser” ou “ir”, conforme o contexto.

## Cuidado com o que se remove
“Não” costuma estar nas listas de stop words. Sem ele, “pedido não deferido” vira “pedido deferido”. Em análise de sentido ou de decisão, a lista precisa ser revista.

Modelos do tipo Transformer recebem o texto quase inteiro. Neles, **não** se costuma remover stop words nem fazer stemming, porque o contexto ajuda.

## Outras tarefas
- **n-gramas**: sequências de n tokens, como “tutela antecipada”.
- **NER**: reconhecer entidades, como nomes, órgãos e datas.
- **POS tagging**: marcar a classe gramatical.

## Vazamento de dados
Separe treino e teste **antes** de ajustar qualquer etapa que aprenda com os dados, como o vocabulário e os pesos do TF-IDF. Caso contrário, o teste influencia o treino e a nota sai otimista.

> Pegadinha FGV: atribuir ao stemming a forma do dicionário. Quem devolve o lema é a lematização.
`,
          lacunas: [
            ['A divisão do texto em unidades menores, como palavras ou subpalavras, é a [[tokenização]].', ['vetorização', 'lematização', 'normalização', 'rotulagem']],
            ['O [[stemming]] corta sufixos por regra e pode gerar algo que não é palavra. A [[lematização]] devolve a forma do dicionário.', ['n-grama', 'tokenização', 'vetorização'], { titulo: 'Redução de palavras' }],
            ['Palavras muito frequentes e de pouco conteúdo, como “de” e “que”, são as [[stop words]].', ['entidades', 'subpalavras', 'palavras-chave', 'raízes']],
            ['A técnica BPE divide palavras raras em [[subpalavras]] que já estão no vocabulário.', ['frases', 'parágrafos', 'sinônimos', 'lemas']],
            ['O reconhecimento de [[entidades]] localiza nomes de pessoas, órgãos e datas em um texto.', ['sentimentos', 'sufixos', 'tópicos', 'duplicatas']],
            ['Para evitar vazamento de dados, a base é dividida [[antes]] do ajuste do vocabulário, que deve usar só a parte de [[treino]].', ['depois', 'teste', 'validação']],
          ],
        }),
        missao({
          titulo: 'Aprendizado de máquina e texto', rotulo: 'Métricas e preparo de texto', nivel: 'Fácil',
          dicas: ['Monte a matriz de confusão antes de calcular.', 'Imagine o texto antes e depois de cada etapa.'],
          questoes: [
            {
              licoes: [1],
              enunciado: ['O laboratório de inovação do TJPB tem três demandas. Associe cada uma ao tipo de problema.', '1. Classificação', '2. Regressão', '3. Agrupamento', '( ) Estimar quantos dias um processo levará até a sentença, com base em processos já encerrados.', '( ) Separar petições em conjuntos por semelhança, sem categorias definidas de antemão.', '( ) Indicar o assunto de uma petição, com base em petições já rotuladas pelos servidores.'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['1 – 2 – 3.', '2 – 1 – 3.', '3 – 2 – 1.', '2 – 3 – 1.', '1 – 3 – 2.'],
              certa: 'D',
              porque: 'O número de dias é um valor numérico, logo é regressão. Separar por semelhança sem rótulo é agrupamento, um caso de aprendizado não supervisionado. Indicar o assunto a partir de exemplos rotulados é classificação. Regressão e classificação são supervisionadas e diferem pelo tipo de saída.',
            },
            {
              licoes: [1],
              enunciado: 'Um classificador de petições atingiu 99% de acerto nos dados de treino e 71% nos dados de validação. A analista Nina quer reduzir essa diferença.',
              comando: 'Uma medida adequada é',
              alternativas: ['aplicar regularização e parar o treino quando a validação deixar de melhorar.', 'aumentar o número de camadas até o acerto no treino chegar a 100%.', 'juntar os dados de validação ao treino e medir o acerto nos mesmos dados.', 'treinar por mais épocas com os mesmos dados, sem outra mudança.', 'retirar metade dos exemplos de treino para acelerar o ajuste.'],
              certa: 'A',
              porque: 'A distância entre treino e validação indica sobreajuste. Regularização e parada antecipada limitam a memorização dos exemplos. Mais camadas, mais épocas ou menos dados tendem a piorar o quadro. Medir nos mesmos dados do treino só esconde o problema.',
            },
            {
              licoes: [1],
              enunciado: 'Um modelo analisou 1.000 petições para apontar as urgentes. O resultado está na tabela.',
              codigo: '                      | urgente de fato | não urgente de fato\napontada como urgente | 40              | 10\napontada como comum   | 40              | 910',
              comando: 'A precisão e a revocação do modelo para a classe urgente são, respectivamente,',
              alternativas: ['50% e 80%.', '95% e 50%.', '80% e 50%.', '80% e 95%.', '40% e 80%.'],
              certa: 'C',
              porque: 'A precisão usa as 50 apontadas como urgentes: 40 / 50 = 80%. A revocação usa as 80 urgentes de fato: 40 / 80 = 50%. O valor 95% é a acurácia, (40 + 910) / 1.000. Inverter os dois primeiros valores é trocar falso positivo por falso negativo.',
            },
            {
              licoes: [1],
              enunciado: 'Em uma base, 2% das petições pedem prioridade por doença grave. Um modelo obteve 98% de acurácia. Ao examinar as saídas, o analista Vítor viu que ele responde “sem prioridade” para todas as petições.',
              comando: 'Nesse caso, é correto afirmar que',
              alternativas: ['a revocação da classe prioritária é de 98%.', 'a acurácia alta mostra que o modelo é adequado ao uso.', 'o erro do modelo está em gerar falsos positivos demais.', 'a precisão da classe prioritária é de 100%.', 'a revocação da classe prioritária é igual a zero.'],
              certa: 'E',
              porque: 'O modelo não encontrou nenhuma petição prioritária, logo VP = 0 e a revocação é zero. A acurácia de 98% só reflete a classe majoritária. Não há falsos positivos, porque nada foi apontado como prioritário. Pelo mesmo motivo, a precisão dessa classe nem chega a ser definida.',
            },
            {
              licoes: [2],
              enunciado: 'Uma etapa de pré-processamento recebeu “julgamos”, “julgaram” e “julgando”. A rotina 1 devolveu “julg” para as três. A rotina 2 devolveu “julgar” para as três.',
              comando: 'As rotinas 1 e 2 realizam, respectivamente,',
              alternativas: ['tokenização e stemming.', 'stemming e lematização.', 'lematização e stemming.', 'remoção de stop words e lematização.', 'stemming e tokenização.'],
              certa: 'B',
              porque: 'O stemming corta sufixos e deixa um radical, que pode não ser palavra, como “julg”. A lematização devolve a forma do dicionário, no caso o infinitivo “julgar”. A tokenização só divide o texto em unidades, e a remoção de stop words exclui palavras inteiras.',
            },
            {
              licoes: [2],
              enunciado: 'Um classificador de decisões passou a tratar “o pedido não foi deferido” e “o pedido foi deferido” como textos iguais. O pré-processamento tem limpeza, tokenização por palavra, remoção de stop words com lista padrão e lematização.',
              comando: 'A etapa que mais provavelmente causou o problema é a',
              alternativas: ['limpeza, por retirar os espaços duplicados.', 'tokenização, por separar as palavras da frase.', 'lematização, por reduzir “deferido” a “deferir”.', 'remoção de stop words, por excluir a palavra “não”.', 'lematização, por unir as formas do verbo “ser”.'],
              certa: 'D',
              porque: 'Listas padrão de stop words costumam incluir “não”. Sem essa palavra, as duas frases ficam iguais. A lematização age do mesmo modo nas duas frases e manteria o “não”. A tokenização também o manteria como token próprio. A saída é retirar “não” da lista.',
            },
            {
              licoes: [2],
              enunciado: ['Sobre a tokenização, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.', '( ) A tokenização por subpalavras ajuda a representar palavras que não apareceram no treino.', '( ) Em um LLM, o número de tokens de um texto é sempre igual ao número de palavras.', '( ) A tokenização por caractere gera sequências mais longas que a tokenização por palavra.'],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F.', 'F – F – V.', 'V – F – V.', 'V – V – V.', 'F – V – F.'],
              certa: 'C',
              porque: 'Uma palavra nova pode ser montada com subpalavras conhecidas, então a primeira é verdadeira. A segunda é falsa: uma palavra pode gerar vários tokens, e a pontuação também conta. A terceira é verdadeira, porque cada letra vira uma unidade.',
            },
            {
              licoes: [2, 1],
              enunciado: 'O analista Samir ajustou o vocabulário e os pesos de TF-IDF com a base completa. Depois, separou 20% dela para teste e treinou o classificador com o restante. O resultado no teste foi muito bom, mas caiu em produção.',
              comando: 'A falha no procedimento é chamada de',
              alternativas: ['subajuste, e se corrige com um modelo mais complexo.', 'desbalanceamento, e se corrige ao igualar as classes.', 'alucinação, e se corrige com temperatura menor.', 'subamostragem, e se corrige com um teste maior.', 'vazamento de dados, e se corrige ao separar o teste antes do ajuste.'],
              certa: 'E',
              porque: 'Os textos de teste influenciaram o vocabulário e os pesos usados no treino. Isso é vazamento de dados e deixa a avaliação otimista. O teste deve ser separado primeiro, e o ajuste deve usar só o treino. Subajuste daria resultado ruim já no treino, e nada no caso trata de classes desiguais.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Representação de texto, Transformer e LLMs', tituloCurto: 'Transformer e LLMs',
      fases: [
        licao({
          titulo: 'TF-IDF e embeddings', rotulo: 'TF-IDF e word embeddings', incidencia: 'média', edital: ['IA2'],
          dicas: ['O que acontece com uma palavra que está em todos os documentos?', 'O vetor muda quando a frase muda?'],
          resumo: `
## Saco de palavras
O **bag of words** conta quantas vezes cada termo aparece e ignora a ordem. O vetor tem uma posição por termo do vocabulário, quase todas zero: é um vetor **esparso**.

## TF-IDF
Dá peso alto ao termo frequente **no documento** e raro **na coleção**.

- **TF**: frequência do termo no documento.
- **IDF**: log(N / df), em que N é o total de documentos e df é o número de documentos com o termo.
- **Peso** = TF × IDF.

Exemplo com N = 4 e logaritmo na base 2:

| Termo | TF | df | IDF | TF-IDF |
| usucapião | 2 | 1 | log(4/1) = 2 | 4 |
| recurso | 1 | 2 | log(4/2) = 1 | 1 |
| processo | 3 | 4 | log(4/4) = 0 | 0 |

O termo presente em todos os documentos recebe zero nessa fórmula, por mais que se repita. Bibliotecas usam variações com suavização, então siga a fórmula do enunciado.

O TF-IDF não entende sentido: “advogado” e “causídico” são colunas sem relação.

## Embeddings de palavras
São vetores **densos**, com algumas centenas de posições, aprendidos de grandes textos. Palavras usadas em contextos parecidos ficam próximas.

| Modelo | Como aprende |
| Word2Vec CBOW | prevê a palavra central a partir das vizinhas |
| Word2Vec Skip-gram | prevê as vizinhas a partir da palavra central |
| GloVe | usa a contagem global de coocorrência das palavras |
| FastText | usa pedaços da palavra; lida com palavras novas |

Todos esses são **estáticos**: cada palavra tem um só vetor. “Banco” de praça e “banco” de dados ficam iguais.

## Embeddings contextuais
Modelos como o BERT calculam o vetor **conforme a frase**. A mesma palavra recebe vetores diferentes em contextos diferentes. Há também modelos que geram um vetor para a frase ou o trecho inteiro, usados em busca semântica.

A proximidade costuma ser medida pela **similaridade de cosseno**: 1 indica mesma direção e 0 indica vetores perpendiculares.

> Pegadinha FGV: dizer que o Word2Vec resolve palavras com vários sentidos. Ele dá um único vetor por palavra.
`,
          lacunas: [
            ['No TF-IDF, a parte IDF [[reduz]] o peso dos termos que aparecem em muitos documentos.', ['aumenta', 'dobra', 'ignora']],
            ['Com N = 8 documentos, IDF = log na base 2 de N/df e termo presente em 2 documentos com frequência 3, o peso TF-IDF é [[6]].', ['12', '4', '1,5', '24']],
            ['No Word2Vec, o [[CBOW]] prevê a palavra central a partir das vizinhas, e o [[Skip-gram]] prevê as vizinhas a partir da central.', ['GloVe', 'BERT', 'FastText']],
            ['O [[GloVe]] parte da contagem global de coocorrência das palavras no corpus.', ['CBOW', 'BPE', 'Skip-gram', 'BERT']],
            ['O vetor de TF-IDF é [[esparso]], com a maioria das posições em zero. O vetor de embedding é [[denso]].', ['binário', 'contextual', 'vazio']],
            ['No embedding [[contextual]], a mesma palavra recebe vetores diferentes conforme a frase. No embedding [[estático]], o vetor é sempre o mesmo.', ['esparso', 'aleatório', 'simbólico']],
          ],
        }),
        licao({
          titulo: 'Transformer e grandes modelos de linguagem', rotulo: 'Transformer e LLMs', incidencia: 'média', edital: ['IA3', 'FT26'],
          dicas: ['Pense em consulta, etiqueta e conteúdo.', 'O modelo prevê o próximo token, não consulta a verdade.'],
          resumo: `
O **Transformer** (2017) processa os tokens em paralelo e usa **atenção** para relacionar uns com os outros. Dispensou a recorrência das RNNs.

## Atenção
Cada token gera três vetores: **Q** (consulta), **K** (chave) e **V** (valor).

\`\`\`
Atenção(Q, K, V) = softmax(Q · Kᵀ / √dₖ) · V
\`\`\`

1. O produto Q · K mede a afinidade entre tokens.
2. A divisão por √dₖ evita valores grandes demais.
3. A **softmax** transforma em pesos que somam 1.
4. A saída é a média dos V ponderada por esses pesos.

- **Multi-head**: várias atenções em paralelo, cada uma captando um tipo de relação.
- **Codificação posicional**: informa a ordem, que a atenção sozinha não percebe.
- **Máscara causal**: no decoder, impede olhar tokens futuros.

## Arquiteturas
| Tipo | Exemplo | Uso típico |
| Só encoder | BERT | entender: classificar, gerar embeddings |
| Só decoder | família GPT | gerar texto |
| Encoder e decoder | T5 | converter texto em texto, como traduzir |

## Como um LLM é treinado
1. **Pré-treino**: prever o próximo token em grande volume de texto.
2. **Ajuste fino por instruções**: exemplos de pergunta e resposta.
3. **Alinhamento**: no **RLHF**, pessoas comparam respostas, um modelo de recompensa aprende a preferência e orienta o ajuste.

O **LoRA** faz ajuste fino treinando poucos parâmetros adicionais.

## Uso
- **Janela de contexto**: limite de tokens que o modelo considera por vez. Em geral inclui a entrada e a saída.
- **Temperatura**: baixa concentra a escolha nos tokens mais prováveis; alta espalha. Para escores 2, 1 e 0, o primeiro token tem 87% de chance com temperatura 0,5 e 51% com temperatura 2.
- **Top-p**: sorteia só entre os tokens que somam a probabilidade p.
- **Alucinação**: afirmação falsa em tom convincente. Reduz-se com fontes no contexto e conferência, mas não se elimina.

> Pegadinha FGV: temperatura baixa deixa a resposta mais previsível, não mais verdadeira.
`,
          lacunas: [
            ['Na atenção, a função [[softmax]] transforma as afinidades em pesos que somam 1. Esses pesos ponderam os vetores de [[valor]].', ['sigmoide', 'consulta', 'posição', 'argmax']],
            ['Como a atenção não percebe a ordem dos tokens, o Transformer soma uma codificação [[posicional]].', ['causal', 'binária', 'esparsa', 'lexical']],
            ['O [[BERT]] usa só o encoder e serve bem para classificar textos. O [[GPT]] usa só o decoder e serve para gerar texto.', ['T5', 'Word2Vec', 'GloVe']],
            ['Uma [[temperatura]] baixa torna a escolha do próximo token mais previsível.', ['janela de contexto', 'dimensão', 'máscara', 'camada']],
            ['No [[RLHF]], comparações feitas por pessoas treinam um modelo de [[recompensa]], que orienta o ajuste do LLM.', ['pré-treino', 'linguagem', 'tokenização', 'RAG']],
            ['A afirmação falsa que o modelo apresenta em tom convincente é chamada de [[alucinação]].', ['sobreajuste', 'atenção', 'regressão', 'destilação']],
          ],
        }),
        missao({
          titulo: 'Embeddings, atenção e LLMs', rotulo: 'Vetores, atenção e LLMs', nivel: 'Médio',
          dicas: ['Use a fórmula do enunciado, sem adaptar.', 'Lembre o que cada parte da arquitetura faz.'],
          questoes: [
            {
              licoes: [3],
              enunciado: 'Uma coleção tem 8 documentos. O peso de cada termo em um deles é TF × log₂(8 / df), em que TF é o número de ocorrências nesse documento e df é o número de documentos que contêm o termo.',
              codigo: 'termo     | TF | df\nsentença  | 4  | 8\nusucapião | 3  | 1\nprazo     | 5  | 4\nrecurso   | 2  | 2\nimóvel    | 4  | 2',
              comando: 'Os termos de maior e de menor peso são, respectivamente,',
              alternativas: ['prazo e recurso.', 'usucapião e sentença.', 'prazo e usucapião.', 'imóvel e sentença.', 'usucapião e recurso.'],
              certa: 'B',
              porque: 'Os pesos são: sentença 4 × 0 = 0, usucapião 3 × 3 = 9, prazo 5 × 1 = 5, recurso 2 × 2 = 4 e imóvel 4 × 2 = 8. O termo sentença zera porque está em todos os documentos. Prazo tem o maior TF, mas aparece em metade da coleção e por isso perde peso.',
            },
            {
              licoes: [3],
              enunciado: ['Associe cada técnica à sua característica.', '1. CBOW', '2. Skip-gram', '3. GloVe', '4. TF-IDF', '( ) Aprende vetores a partir da coocorrência global das palavras no corpus.', '( ) Pondera a frequência no documento pela raridade na coleção.', '( ) Aprende a prever as palavras vizinhas a partir da palavra central.', '( ) Aprende a prever a palavra central a partir das vizinhas.'],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['3 – 4 – 1 – 2.', '4 – 3 – 2 – 1.', '1 – 4 – 2 – 3.', '2 – 4 – 3 – 1.', '3 – 4 – 2 – 1.'],
              certa: 'E',
              porque: 'O GloVe usa a coocorrência global. O TF-IDF combina frequência no documento e raridade na coleção, sem aprender sentido. No Skip-gram, a palavra central prevê as vizinhas. No CBOW, ocorre o contrário. Trocar CBOW e Skip-gram é o erro mais comum.',
            },
            {
              licoes: [3],
              enunciado: 'Uma busca do tribunal confunde “vara” de pesca com “vara” judicial. Ela representa cada palavra por um vetor fixo de Word2Vec.',
              comando: 'A mudança que ataca diretamente essa confusão é',
              alternativas: ['usar um modelo do tipo BERT, que calcula o vetor conforme a frase.', 'trocar o Word2Vec pelo GloVe, que usa contagem global.', 'aumentar o número de dimensões do vetor de Word2Vec.', 'trocar o CBOW pelo Skip-gram no treino do Word2Vec.', 'trocar os vetores densos por contagem simples de palavras.'],
              certa: 'A',
              porque: 'Word2Vec e GloVe dão um único vetor por palavra, qualquer que seja a frase. Mudar a dimensão ou a variante de treino não altera isso. O BERT gera vetores contextuais, e “vara” recebe representações diferentes em cada uso. A contagem de palavras também trata as duas como o mesmo termo.',
            },
            {
              licoes: [4],
              enunciado: 'Em um exemplo simplificado de atenção, os valores (V) de três tokens são os números 10, 20 e 30. Para certo token, a softmax resultou nos pesos 0,7, 0,2 e 0,1, nessa ordem.',
              comando: 'A saída da atenção para esse token é',
              alternativas: ['10.', '20.', '60.', '14.', '7.'],
              certa: 'D',
              porque: 'A saída é a soma dos valores ponderada pelos pesos: 0,7 × 10 + 0,2 × 20 + 0,1 × 30 = 7 + 4 + 3 = 14. O valor 20 seria a média simples. O valor 10 seria pegar só o token de maior peso, o que a atenção não faz. O valor 7 é só a primeira parcela.',
            },
            {
              licoes: [4],
              enunciado: 'A equipe do TJPB precisa escolher arquiteturas para duas tarefas. A tarefa 1 é classificar petições por assunto, lendo o texto inteiro nos dois sentidos. A tarefa 2 é redigir minutas, token a token, sem acesso aos tokens futuros.',
              comando: 'As arquiteturas mais típicas para as tarefas 1 e 2 são, respectivamente,',
              alternativas: ['só decoder, como o GPT, e só encoder, como o BERT.', 'só encoder, como o BERT, e encoder sem atenção, como o Word2Vec.', 'só encoder, como o BERT, e só decoder, como o GPT.', 'encoder e decoder, como o T5, e só encoder, como o BERT.', 'só decoder, como o GPT, e encoder e decoder, como o BERT.'],
              certa: 'C',
              porque: 'O encoder do BERT olha o texto nos dois sentidos e gera boas representações para classificar. O decoder do GPT usa máscara causal e gera um token por vez, a partir dos anteriores. O BERT não tem decoder, e o Word2Vec não é um Transformer.',
            },
            {
              licoes: [4],
              enunciado: ['Sobre os parâmetros de geração e os limites dos LLMs, analise as afirmativas a seguir.', 'I. Reduzir a temperatura concentra a escolha nos tokens mais prováveis.', 'II. Com temperatura zero, o modelo deixa de alucinar.', 'III. Um texto maior que a janela de contexto precisa ser dividido, resumido ou filtrado antes do envio.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I e III, apenas.'],
              certa: 'E',
              porque: 'A temperatura baixa deixa a saída mais previsível, como diz a I. Isso não garante verdade: se o token mais provável estiver errado, o erro se repete, e a II é falsa. A III é correta, porque o modelo só considera o que cabe na janela.',
            },
            {
              licoes: [4],
              enunciado: 'Um modelo tem janela de contexto de 8.000 tokens, que soma entrada e saída. O sistema reserva 1.000 tokens para a resposta. As instruções ocupam 500 tokens e a pergunta ocupa 100. Cada trecho de documento tem 800 tokens.',
              comando: 'O número máximo de trechos completos que podem ser enviados é',
              alternativas: ['7.', '8.', '9.', '10.', '12.'],
              certa: 'B',
              porque: 'Restam 8.000 − 1.000 − 500 − 100 = 6.400 tokens. Divididos por 800, dão exatamente 8 trechos. A resposta 9 aparece quando se esquece a reserva para a saída: 7.400 / 800 = 9,25. A resposta 10 vem de dividir a janela inteira por 800.',
            },
            {
              licoes: [4],
              enunciado: 'As etapas a seguir fazem parte da criação de um assistente baseado em LLM.',
              codigo: '1. Treinar um modelo de recompensa com comparações feitas por pessoas\n2. Prever o próximo token em um grande volume de textos\n3. Ajustar o LLM para obter notas maiores do modelo de recompensa\n4. Ajustar o modelo com exemplos de instrução e resposta',
              comando: 'A ordem usual dessas etapas é',
              alternativas: ['2 – 4 – 1 – 3.', '4 – 2 – 1 – 3.', '2 – 1 – 4 – 3.', '1 – 3 – 2 – 4.', '2 – 4 – 3 – 1.'],
              certa: 'A',
              porque: 'O pré-treino vem primeiro e ensina a língua. Depois vem o ajuste fino por instruções. O RLHF fecha o ciclo: as comparações humanas treinam o modelo de recompensa, e só então ele pode orientar o ajuste do LLM. Por isso a etapa 3 nunca vem antes da 1.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Prompts e APIs de IA', tituloCurto: 'Prompts e APIs',
      fases: [
        licao({
          titulo: 'Engenharia de prompt para desenvolvimento', rotulo: 'Engenharia de prompt', incidencia: 'média', edital: ['IA4'],
          dicas: ['Conte quantos exemplos o prompt traz.', 'Pedir um formato é diferente de garantir um formato.'],
          resumo: `
Prompt é a entrada que orienta o modelo. Um bom prompt de desenvolvimento diz: **objetivo**, **contexto** (linguagem, versão, trecho de código), **restrições**, **formato da saída** e **critério de aceite**, como os testes que devem passar.

## Quantidade de exemplos
| Técnica | O que vai no prompt |
| Zero-shot | só a instrução |
| One-shot | um exemplo resolvido |
| Few-shot | alguns exemplos resolvidos |

O few-shot ensina o padrão **dentro do prompt**. Os pesos do modelo não mudam, ao contrário do ajuste fino.

## Raciocínio
- **Chain-of-thought**: levar o modelo a resolver por etapas antes da resposta. Ajuda em lógica e cálculo, mas gasta mais tokens. Os modelos de raciocínio já fazem isso internamente.
- **Autoconsistência**: gerar várias soluções e ficar com a resposta mais frequente.
- **ReAct**: alternar raciocínio e ação, como chamar uma ferramenta e observar o retorno.
- **Encadeamento**: dividir a tarefa em prompts menores, em que a saída de um alimenta o outro.

## Papéis
- **System** ou **developer**: regras gerais, tom e limites definidos por quem criou a aplicação.
- **User**: o pedido.
- **Assistant**: as respostas anteriores do modelo.

## Saída estruturada
Pedir “responda em JSON” não garante o formato. Quando a API oferece saída estruturada, envie um **JSON Schema** e o modelo fica restrito aos campos e tipos definidos. O formato fica certo, mas o **conteúdo ainda pode estar errado**. Valide sempre no código.

## Boas práticas
1. Separe instrução e dados com marcadores, como \`<documento>\`.
2. Diga o que fazer quando faltar informação: “responda que não encontrou”.
3. Dê exemplos dos casos difíceis, não só dos fáceis.
4. Versione os prompts e teste cada mudança com um conjunto fixo de casos.
5. Revise e teste o código gerado antes de usar.

Marcadores ajudam a organizar, mas não bastam contra **injeção de prompt**, quando um texto lido pelo modelo traz ordens escondidas.

> Pegadinha FGV: few-shot não é treinar o modelo de novo. Os exemplos valem só para aquela chamada.
`,
          lacunas: [
            ['O prompt só com a instrução, sem exemplo resolvido, usa a técnica [[zero-shot]]. Com alguns exemplos resolvidos, usa a técnica [[few-shot]].', ['one-shot', 'fine-tuning', 'chain-of-thought']],
            ['A técnica [[chain-of-thought]] leva o modelo a resolver o problema por etapas antes de dar a resposta final.', ['zero-shot', 'saída estruturada', 'top-p', 'stop word']],
            ['As regras gerais definidas por quem criou a aplicação vão na mensagem de papel [[system]]. As respostas anteriores do modelo têm o papel [[assistant]].', ['user', 'tool', 'guest']],
            ['Para restringir os campos e os tipos da resposta, a API recebe um [[JSON Schema]], e não só o pedido em texto.', ['token de acesso', 'modelo de recompensa', 'arquivo CSV', 'embedding']],
            ['A técnica [[ReAct]] alterna raciocínio e ação, com a observação do retorno de cada ferramenta.', ['zero-shot', 'autoconsistência', 'GloVe', 'BPE']],
            ['Os exemplos do few-shot atuam só [[naquela chamada]] e não alteram os [[pesos]] do modelo.', ['para sempre', 'em todas as sessões', 'tokens', 'papéis']],
          ],
        }),
        licao({
          titulo: 'APIs de IA e chamada de ferramentas', rotulo: 'OpenAI, Hugging Face e tools', incidencia: 'baixa', edital: ['IA5'],
          dicas: ['Quem executa a função: o modelo ou o seu programa?', 'A API lembra da conversa anterior?'],
          resumo: `
## API da OpenAI
Há duas interfaces de texto. A **Chat Completions** recebe a lista \`messages\`. A **Responses** recebe \`input\` e é a recomendada pela OpenAI para projetos novos.

\`\`\`python
from openai import OpenAI
client = OpenAI()   # lê a chave de OPENAI_API_KEY

r = client.chat.completions.create(
    model=MODELO,
    messages=[
        {"role": "system", "content": "Responda em uma frase."},
        {"role": "user", "content": "O que é revelia?"},
    ],
)
print(r.choices[0].message.content)
\`\`\`

A Chat Completions **não guarda a conversa** para a chamada seguinte: o programa reenvia o histórico. Na Responses, dá para encadear com \`previous_response_id\`.

A chave fica em variável de ambiente ou cofre, nunca no código nem no navegador. O custo é por token de entrada e de saída. Trate limite de requisições (HTTP 429) com espera crescente entre tentativas.

## Chamada de ferramentas
O modelo **não executa** a função. Ele devolve o nome e os argumentos.

1. O programa envia a pergunta e a descrição das funções, com JSON Schema dos parâmetros.
2. O modelo responde com o nome da função e os argumentos, em um texto JSON.
3. O programa valida, **executa** a função e devolve o resultado com o mesmo \`call_id\` (\`tool_call_id\` na Chat Completions).
4. O modelo usa o resultado para responder ou pedir outra chamada.

\`tool_choice\` controla o uso: \`auto\` deixa o modelo decidir, \`required\` obriga alguma chamada e \`none\` proíbe.

## Hugging Face
O **Hub** hospeda modelos e bases. A biblioteca **Transformers** carrega e executa os modelos, inclusive na máquina local.

\`\`\`python
from transformers import pipeline
clf = pipeline("zero-shot-classification", model=MODELO)
clf("Pede revisão da pensão", candidate_labels=["família", "tributário"])
\`\`\`

O \`pipeline\` junta três passos: **pré-processamento** (tokenizar), **modelo** e **pós-processamento**. Tarefas comuns: \`text-classification\`, \`token-classification\` (entidades), \`text-generation\`, \`fill-mask\` e \`zero-shot-classification\`, que usa rótulos dados na hora, sem treino próprio. A versão 5 da biblioteca retirou os pipelines próprios de resumo, tradução e perguntas e respostas, que ainda aparecem em material antigo.

Para mais controle, use \`AutoTokenizer.from_pretrained\` e uma classe \`AutoModelFor…\`. O tokenizador deve ser o do próprio modelo.

> Pegadinha FGV: afirmar que o modelo acessa o banco ao chamar a função. Quem acessa é a aplicação.
`,
          fonte: { nome: 'Documentação da OpenAI: function calling', url: 'https://developers.openai.com/api/docs/guides/function-calling' },
          lacunas: [
            ['Na chamada de ferramentas, o modelo devolve o nome da função e os [[argumentos]]. Quem executa a função é [[a aplicação]].', ['o próprio modelo', 'o tokenizador', 'pesos', 'resultados']],
            ['Na Chat Completions, para o modelo considerar a conversa anterior, o programa precisa [[reenviar o histórico]].', ['aumentar a temperatura', 'trocar a chave da API', 'refazer o ajuste fino']],
            ['clf = pipeline("[[zero-shot-classification]]", model=MODELO)\nclf(texto, [[candidate_labels]]=["cível", "penal"])', ['fill-mask', 'text-generation', 'messages', 'tool_choice'], { codigo: true, titulo: 'Classificação com rótulos dados na hora' }],
            ['Com tool_choice igual a [[required]], o modelo é obrigado a chamar alguma ferramenta. Com o valor [[none]], não pode chamar nenhuma.', ['auto', 'strict', 'parallel']],
            ['O [[Hub]] da Hugging Face hospeda modelos e bases de dados. A biblioteca [[Transformers]] carrega e executa os modelos.', ['LangChain', 'Playground', 'Neo4j']],
            ['A chave da API deve ficar em [[variável de ambiente]] ou cofre de segredos.', ['código do navegador', 'comentário do código', 'mensagem de sistema', 'repositório público']],
          ],
        }),
        missao({
          titulo: 'Prompts, APIs e ferramentas', rotulo: 'Prompts e chamadas de API', nivel: 'Médio',
          dicas: ['Separe o que o modelo faz do que o programa faz.', 'Releia o que foi enviado em cada chamada.'],
          questoes: [
            {
              licoes: [5],
              enunciado: 'A desenvolvedora Iara usa o prompt a seguir para classificar mensagens recebidas pela ouvidoria.',
              codigo: 'Classifique a mensagem em ELOGIO, RECLAMAÇÃO ou DÚVIDA.\n\nMensagem: "O balcão virtual resolveu tudo em minutos."\nClasse: ELOGIO\n\nMensagem: "Espero resposta há três semanas."\nClasse: RECLAMAÇÃO\n\nMensagem: "Como emito a certidão negativa?"\nClasse: DÚVIDA\n\nMensagem: "O sistema caiu durante o meu protocolo."\nClasse:',
              comando: 'A técnica empregada é denominada',
              alternativas: ['zero-shot.', 'fine-tuning.', 'few-shot.', 'autoconsistência.', 'chain-of-thought.'],
              certa: 'C',
              porque: 'O prompt traz três exemplos resolvidos e deixa o quarto para o modelo completar. Isso é few-shot. No zero-shot haveria só a instrução. Não é fine-tuning, porque os pesos do modelo não mudam. Também não há pedido de raciocínio por etapas nem votação entre várias respostas.',
            },
            {
              licoes: [5],
              enunciado: 'Um sistema do TJPB grava em banco a saída de um LLM, que deve ter os campos numero (texto) e valor (número). O prompt diz “responda somente em JSON”, mas às vezes faltam campos ou vem texto antes do JSON.',
              comando: 'A solução mais adequada é',
              alternativas: ['aumentar a temperatura, para o modelo variar mais o formato.', 'usar a saída estruturada da API com JSON Schema e validar os valores no código.', 'repetir no prompt, em letras maiúsculas, que a saída deve ser em JSON.', 'gravar o texto bruto na coluna numero e deixar valor sempre nulo.', 'pedir raciocínio por etapas antes do JSON, na mesma resposta de texto.'],
              certa: 'B',
              porque: 'A saída estruturada restringe a resposta aos campos e tipos do esquema. A validação no código continua necessária, porque um valor pode ter o tipo certo e estar errado. Repetir a ordem no prompt ajuda, mas não garante. Raciocínio por etapas no mesmo texto traria ainda mais conteúdo fora do JSON.',
            },
            {
              licoes: [5],
              enunciado: 'O desenvolvedor Breno quer que um LLM corrija uma função Python que calcula prazos em dias úteis. A função falha quando o prazo começa em feriado.',
              comando: 'O prompt mais adequado para obter uma correção verificável é o que',
              alternativas: ['pede uma função de prazos melhor e mais moderna, sem citar a atual.', 'envia todo o repositório e pede que o modelo ache qualquer problema.', 'envia só a mensagem “não funciona” e pede três versões diferentes.', 'pede que o modelo confirme se a função está correta, com sim ou não.', 'traz a função, a versão do Python, o caso que falha, o resultado esperado e os testes a passar.'],
              certa: 'E',
              porque: 'Contexto, caso de falha, resultado esperado e testes dizem ao modelo o que corrigir e dão a Breno um critério de aceite. Pedidos vagos deixam o modelo adivinhar a regra. Enviar o repositório inteiro mistura informação sem relação com o problema. A resposta sim ou não não corrige nada.',
            },
            {
              licoes: [6],
              enunciado: 'Um assistente usa a função consultar_prazo(numero), registrada como ferramenta em uma API de LLM. As etapas de uma pergunta estão fora de ordem.',
              codigo: '1. O modelo devolve o nome consultar_prazo e os argumentos em JSON\n2. O modelo redige a resposta final com base no resultado\n3. A aplicação envia a pergunta e a descrição da função\n4. A aplicação devolve o resultado, com o identificador da chamada\n5. A aplicação valida os argumentos e executa a função',
              comando: 'A ordem correta é',
              alternativas: ['3 – 1 – 5 – 4 – 2.', '3 – 5 – 1 – 4 – 2.', '1 – 3 – 5 – 4 – 2.', '3 – 1 – 4 – 5 – 2.', '3 – 1 – 5 – 2 – 4.'],
              certa: 'A',
              porque: 'A aplicação envia a pergunta com a descrição da ferramenta. O modelo pede a chamada, com nome e argumentos. A aplicação valida, executa e devolve o resultado, ligado pelo identificador. Só então o modelo redige a resposta. Em nenhum momento o modelo executa a função.',
            },
            {
              licoes: [6],
              enunciado: 'O trecho a seguir usa a Chat Completions da OpenAI. As duas chamadas funcionam sem erro.',
              codigo: 'client.chat.completions.create(\n  model=MODELO,\n  messages=[{"role": "user", "content": "Meu processo é o 77."}])\n\nr = client.chat.completions.create(\n  model=MODELO,\n  messages=[{"role": "user", "content": "Qual é o meu processo?"}])',
              comando: 'Na segunda chamada, é correto afirmar que o modelo',
              alternativas: ['recebe o número 77, pois a chave da API identifica a conversa.', 'recebe o número 77, pois usa o mesmo objeto client.', 'aprende o número 77, pois a primeira chamada ajusta os seus pesos.', 'não recebe o número 77, pois só a segunda mensagem foi enviada.', 'não recebe o número 77, pois faltou o parâmetro temperature.'],
              certa: 'D',
              porque: 'Na Chat Completions, cada chamada considera apenas as mensagens enviadas nela. Para o modelo saber o número, o programa precisa reenviar a primeira mensagem e a resposta. Nem a chave nem o objeto client guardam a conversa. Usar a API não altera os pesos do modelo durante a chamada.',
            },
            {
              licoes: [6, 5],
              enunciado: 'Sem base rotulada, a equipe precisa separar petições entre “família”, “tributário” e “consumidor”, com um modelo da Hugging Face executado no servidor do tribunal. Os rótulos podem mudar a cada semana.',
              codigo: 'from transformers import pipeline\nclf = pipeline("________", model=MODELO)\nclf(texto, candidate_labels=["família", "tributário", "consumidor"])',
              comando: 'A tarefa que completa corretamente o código é',
              alternativas: ['fill-mask.', 'token-classification.', 'zero-shot-classification.', 'text-generation.', 'feature-extraction.'],
              certa: 'C',
              porque: 'A tarefa zero-shot-classification recebe os rótulos em candidate_labels, no momento da chamada, e dispensa treino próprio. O fill-mask completa uma palavra oculta. O token-classification rotula cada token, como no reconhecimento de entidades. O text-generation continua o texto, e o feature-extraction devolve vetores.',
            },
            {
              licoes: [5, 6],
              enunciado: ['Sobre o uso de LLMs por meio de API, analise as afirmativas a seguir.', 'I. A saída que segue um JSON Schema pode ter o formato certo e um valor falso.', 'II. A chave da API pode ficar no JavaScript da página, desde que o tráfego use HTTPS.', 'III. Exemplos incluídos no prompt orientam a resposta sem alterar os pesos do modelo.'],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'I e III, apenas.', 'II, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'B',
              porque: 'O esquema controla formato e tipos, não a verdade do conteúdo, como diz a I. A III descreve o few-shot. A II é falsa: o HTTPS protege o tráfego, mas qualquer visitante pode ler o JavaScript da página e copiar a chave. A chamada deve passar por um serviço no servidor.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'LangChain e RAG', tituloCurto: 'LangChain e RAG',
      fases: [
        licao({
          titulo: 'Orquestração com LangChain', rotulo: 'LCEL, agentes e memória', incidencia: 'baixa', edital: ['IA6'],
          dicas: ['O caminho é fixo ou o modelo decide o próximo passo?', 'A saída de uma etapa é a entrada da seguinte.'],
          resumo: `
O **LangChain** é um framework para montar aplicações com LLM. Oferece uma interface comum para modelos, prompts, ferramentas e buscas. Este resumo segue a **versão 1.x**.

## Componentes
| Peça | Papel |
| Prompt template | texto com variáveis a preencher |
| Chat model | chama o LLM e devolve uma mensagem |
| Output parser | converte a saída, como para texto ou objeto |
| Document loader | lê arquivos e devolve documentos |
| Text splitter | divide documentos em trechos |
| Vector store | guarda e pesquisa vetores |
| Retriever | recebe uma pergunta e devolve documentos |

## LCEL
A LangChain Expression Language liga peças com o operador \`|\`. Todas são **Runnables** e têm \`invoke\` (uma entrada), \`batch\` (várias) e \`stream\` (saída aos poucos).

\`\`\`python
chain = (
    {"contexto": retriever | juntar, "pergunta": RunnablePassthrough()}
    | prompt | llm | StrOutputParser()
)
chain.invoke("Qual é o prazo?")
\`\`\`

O dicionário vira um passo **paralelo**: cada chave recebe a mesma entrada. O \`RunnablePassthrough\` repassa a entrada sem mudar. O \`StrOutputParser\` extrai o texto da mensagem do modelo.

## Chain ou agente
- **Chain**: a sequência é fixa no código. É previsível.
- **Agente**: o LLM decide, em ciclo, que ferramenta chamar e quando parar. É flexível, com custo e tempo variáveis.

\`\`\`python
from langchain.agents import create_agent
from langgraph.checkpoint.memory import InMemorySaver

agente = create_agent(modelo, tools=[consultar_prazo],
                      system_prompt="Seja breve.",
                      checkpointer=InMemorySaver())
agente.invoke({"messages": [{"role": "user", "content": "Oi"}]},
              {"configurable": {"thread_id": "sessao-1"}})
\`\`\`

O \`create_agent\` roda sobre o **LangGraph**, que modela o fluxo como grafo com estado.

## Memória
- **Curto prazo**: histórico de uma conversa, guardado pelo **checkpointer** e separado por \`thread_id\`. O InMemorySaver some quando o programa termina; em produção, usa-se um banco.
- **Longo prazo**: dados que valem entre conversas.

Histórico longo pode ser cortado ou resumido para caber na janela.

Na versão 1, as chains antigas (como \`LLMChain\`) e as classes de memória antigas foram para o pacote \`langchain-classic\`.

> Pegadinha FGV: retriever não gera resposta. Ele só devolve documentos; quem redige é o modelo.
`,
          fonte: { nome: 'Documentação do LangChain', url: 'https://docs.langchain.com/oss/python/langchain/overview' },
          lacunas: [
            ['chain = prompt [[|]] llm\nchain.[[invoke]]({"tema": "prazo"})  # executa para uma entrada', ['&', '->', 'batch', 'compile'], { codigo: true, titulo: 'Composição em LCEL' }],
            ['O [[retriever]] recebe uma pergunta e devolve documentos, sem redigir a resposta.', ['output parser', 'chat model', 'prompt template', 'agente']],
            ['Na [[chain]], a sequência de passos é fixa no código. No [[agente]], o modelo decide que ferramenta chamar e quando parar.', ['retriever', 'text splitter', 'tokenizador'], { titulo: 'Controle do fluxo' }],
            ['O [[checkpointer]] guarda o histórico da conversa, separado pelo identificador [[thread_id]].', ['output parser', 'call_id', 'text splitter', 'model_id']],
            ['O método [[batch]] processa várias entradas. O método [[stream]] entrega a saída aos poucos.', ['invoke', 'compile', 'split']],
            ['Na versão 1 do LangChain, a função [[create_agent]] monta o agente e roda sobre o [[LangGraph]].', ['LLMChain', 'pipeline', 'Neo4j', 'pgvector']],
          ],
        }),
        licao({
          titulo: 'RAG: geração aumentada por recuperação', rotulo: 'RAG de ponta a ponta', incidencia: 'média', edital: ['IA7'],
          dicas: ['A falha está na busca ou na redação?', 'O índice e a pergunta usam o mesmo modelo de embedding?'],
          resumo: `
O **RAG** busca trechos em uma base própria e os coloca no prompt antes de gerar a resposta. O modelo passa a usar conteúdo atual e citável, **sem novo treino**.

## Preparação (antes das perguntas)
1. **Ingestão**: ler PDFs, páginas e bancos; limpar e extrair metadados.
2. **Chunking**: dividir em trechos.
3. **Embeddings**: gerar um vetor por trecho.
4. **Indexação**: gravar vetor, texto e metadados.

## Consulta
1. Gerar o vetor da pergunta com o **mesmo modelo** da indexação.
2. Recuperar os k trechos mais próximos.
3. Reordenar, se preciso.
4. Montar o prompt com pergunta e trechos.
5. Gerar a resposta com as fontes.

Trocar o modelo de embedding exige **refazer todos os vetores**.

## Chunking
Trecho grande mistura assuntos; trecho pequeno perde contexto. A **sobreposição** repete o fim de um trecho no começo do outro, para não cortar uma ideia. Com tamanho 300 e sobreposição 50, cada trecho começa 250 tokens depois do anterior.

## Recuperação híbrida
A busca **lexical** (BM25) acerta termos exatos, como número de lei. A **vetorial** acerta o sentido. A híbrida junta as duas listas, muitas vezes com **RRF**: cada documento soma 1 / (60 + posição) em cada lista. A constante 60 é a mais usada.

## Reranking
Um modelo **cross-encoder** lê pergunta e trecho juntos e dá uma nota. É mais preciso e mais lento, por isso só avalia os primeiros candidatos da busca.

## Avaliação
| Métrica | Verifica |
| Fidelidade | a resposta se apoia nos trechos? |
| Relevância da resposta | ela responde ao que foi perguntado? |
| Precisão do contexto | os trechos trazidos são úteis? |
| Revocação do contexto | veio tudo o que era necessário? |

## RAG ou ajuste fino
RAG serve para **conhecimento** que muda e precisa de fonte. Ajuste fino serve para **comportamento**, como estilo e formato. Podem ser usados juntos.

As permissões de acesso devem ser aplicadas **na busca**. Documento sigiloso que entra no prompt pode sair na resposta.

> Pegadinha FGV: dizer que o RAG elimina a alucinação. Ele reduz, mas o modelo ainda pode afirmar algo fora dos trechos.
`,
          lacunas: [
            ['A divisão dos documentos em trechos é o [[chunking]]. A repetição do fim de um trecho no começo do seguinte é a [[sobreposição]].', ['reranking', 'indexação', 'tokenização']],
            ['O vetor da pergunta deve ser gerado com [[o mesmo modelo]] de embedding usado na indexação dos trechos.', ['um modelo maior', 'um modelo diferente', 'o modelo de reranking']],
            ['Na recuperação híbrida, a busca [[lexical]] acerta termos exatos, como o número de uma lei, e a busca [[vetorial]] aproxima textos de sentido parecido.', ['sequencial', 'recursiva', 'aleatória']],
            ['No [[reranking]], um modelo lê a pergunta e cada candidato juntos e reordena a lista recuperada.', ['chunking', 'pré-treino', 'embedding', 'stemming']],
            ['A métrica de [[fidelidade]] verifica se a resposta se apoia nos trechos recuperados. A de [[revocação do contexto]] verifica se veio tudo o que era necessário.', ['acurácia', 'relevância da resposta', 'latência']],
            ['Com trechos de 400 tokens e sobreposição de 80, cada trecho começa [[320]] tokens depois do anterior.', ['480', '400', '80', '160']],
          ],
        }),
        missao({
          titulo: 'LangChain e RAG na prática', rotulo: 'Orquestração e recuperação', nivel: 'Difícil',
          dicas: ['Siga o dado de etapa em etapa.', 'Antes de trocar o modelo, veja se o trecho certo foi recuperado.'],
          questoes: [
            {
              licoes: [7],
              enunciado: 'Considere o trecho a seguir, em LangChain 1.x. A função juntar une os textos dos documentos em um só, e os demais objetos já foram criados.',
              codigo: 'chain = (\n    {"contexto": retriever | juntar,\n     "pergunta": RunnablePassthrough()}\n    | prompt | llm | StrOutputParser()\n)\nx = chain.invoke("Qual é o prazo do recurso?")',
              comando: 'O valor que chega à variável pergunta do prompt e o tipo de x são, respectivamente,',
              alternativas: ['a lista de documentos recuperados e um objeto de mensagem.', 'o texto dos documentos recuperados e um texto.', 'o texto enviado ao invoke e um objeto de mensagem.', 'um dicionário com contexto e pergunta e um texto.', 'o texto enviado ao invoke e um texto.'],
              certa: 'E',
              porque: 'O dicionário vira um passo paralelo, e as duas chaves recebem a entrada do invoke. O RunnablePassthrough repassa essa entrada sem mudança. Já contexto recebe os documentos unidos. O StrOutputParser extrai o texto da mensagem do modelo. Sem ele, x seria um objeto de mensagem.',
            },
            {
              licoes: [7],
              enunciado: 'O trecho a seguir usa LangChain 1.x. As duas chamadas são feitas no mesmo programa, uma após a outra.',
              codigo: 'agente = create_agent(modelo, tools=[],\n                      checkpointer=InMemorySaver())\n\nagente.invoke(\n  {"messages": [{"role": "user", "content": "Meu nome é Rita."}]},\n  {"configurable": {"thread_id": "a"}})\n\nagente.invoke(\n  {"messages": [{"role": "user", "content": "Qual é o meu nome?"}]},\n  {"configurable": {"thread_id": "b"}})',
              comando: 'Sobre a segunda chamada, é correto afirmar que o modelo',
              alternativas: ['não recebe a primeira mensagem, pois o thread_id é outro.', 'recebe a primeira mensagem, pois o checkpointer é o mesmo.', 'não recebe a primeira mensagem, pois a lista de ferramentas está vazia.', 'recebe a primeira mensagem, pois o agente guarda memória de longo prazo.', 'não recebe a primeira mensagem, pois o InMemorySaver grava só em banco.'],
              certa: 'A',
              porque: 'O checkpointer separa o histórico por thread_id. A conversa b começa vazia, embora o objeto seja o mesmo. Com thread_id igual a “a”, a mensagem anterior seria incluída. A memória entre conversas é a de longo prazo, que não foi configurada. O InMemorySaver guarda na memória do programa, não em banco.',
            },
            {
              licoes: [8, 4],
              enunciado: 'O TJPB quer um assistente que responda sobre atos normativos internos. Os atos mudam toda semana, e cada resposta deve citar o ato e o artigo.',
              comando: 'A abordagem mais adequada como base da solução é',
              alternativas: ['fazer ajuste fino semanal do modelo com os textos dos atos.', 'aumentar a temperatura para o modelo buscar mais possibilidades.', 'treinar um modelo do zero só com os atos do tribunal.', 'indexar os atos com metadados e usar RAG, atualizando o índice a cada mudança.', 'incluir no prompt a ordem de responder só com atos vigentes.'],
              certa: 'D',
              porque: 'O RAG busca o texto vigente na hora da pergunta, e os metadados permitem citar ato e artigo. Basta atualizar o índice quando a norma muda. O ajuste fino ensina comportamento e não oferece citação confiável, além de exigir repetição. Só pedir atos vigentes no prompt não dá ao modelo acesso a eles.',
            },
            {
              licoes: [8],
              enunciado: 'Um documento de 2.900 tokens será dividido em trechos de 500 tokens, com sobreposição de 100 tokens entre trechos vizinhos. A divisão começa no início e para quando o fim do documento é alcançado.',
              comando: 'O número de trechos gerados é',
              alternativas: ['6.', '7.', '8.', '9.', '29.'],
              certa: 'B',
              porque: 'Cada trecho começa 400 tokens depois do anterior: 0, 400, 800, 1.200, 1.600, 2.000 e 2.400. O sétimo vai de 2.400 a 2.900 e alcança o fim. A resposta 6 esquece a sobreposição e só divide 2.900 por 500, com arredondamento para cima.',
            },
            {
              licoes: [8],
              enunciado: 'Uma busca híbrida combina duas listas com RRF. Cada documento recebe 1 / (60 + posição) por lista em que aparece, e os valores são somados.',
              codigo: 'Posição | Busca lexical | Busca vetorial\n1       | D4            | D5\n2       | D2            | D2\n3       | D1            | D3',
              comando: 'O documento em primeiro lugar na lista combinada é',
              alternativas: ['D1.', 'D3.', 'D2.', 'D4.', 'D5.'],
              certa: 'C',
              porque: 'D2 aparece nas duas listas e soma 1/62 + 1/62, cerca de 0,0323. D4 e D5 lideram uma lista cada, mas somam só 1/61, cerca de 0,0164. D1 e D3 ficam com 1/63. O RRF favorece quem vai bem nas duas buscas, mesmo sem liderar nenhuma.',
            },
            {
              licoes: [8],
              enunciado: 'Em um sistema de RAG, a busca vetorial traz 50 trechos rapidamente, e o trecho certo quase sempre está entre eles, mas em posições baixas. Só os 5 primeiros vão para o prompt, e as respostas saem incompletas.',
              comando: 'A medida que ataca diretamente esse problema é',
              alternativas: ['reduzir a sobreposição entre os trechos para zero.', 'trocar o LLM por outro com janela de contexto menor.', 'diminuir de 50 para 5 o número de trechos buscados.', 'gerar o vetor da pergunta com outro modelo de embedding.', 'reordenar os 50 trechos com um cross-encoder antes de escolher os 5.'],
              certa: 'E',
              porque: 'A busca já encontra o trecho certo, mas a ordem é ruim. O reranking com cross-encoder lê pergunta e trecho juntos e melhora a ordem dos candidatos. Buscar só 5 deixaria o trecho certo de fora. Usar outro modelo de embedding só na pergunta tornaria os vetores incomparáveis com os do índice.',
            },
            {
              licoes: [8],
              enunciado: 'Na avaliação de um RAG, os trechos recuperados eram pertinentes e continham tudo o que era preciso. Mesmo assim, a resposta trouxe um prazo que não aparece em nenhum deles.',
              comando: 'A métrica que melhor evidencia essa falha é a',
              alternativas: ['fidelidade da resposta aos trechos.', 'precisão do contexto recuperado.', 'revocação do contexto recuperado.', 'latência média da recuperação.', 'similaridade média entre os trechos.'],
              certa: 'A',
              porque: 'A fidelidade mede se as afirmações da resposta se apoiam nos trechos. O prazo inventado derruba essa nota. A precisão e a revocação do contexto avaliam a busca, que funcionou bem no caso. Latência mede tempo, e a semelhança entre trechos nada diz sobre a resposta.',
            },
            {
              licoes: [8, 3],
              enunciado: 'A equipe trocou o modelo de embedding do serviço de perguntas por outro mais novo, com a mesma dimensão. Os trechos já indexados continuaram com os vetores antigos. Não houve erro, mas os resultados passaram a ser quase aleatórios.',
              comando: 'Para corrigir a busca e manter o modelo novo, a equipe deve',
              alternativas: ['aumentar o número de trechos recuperados por pergunta.', 'trocar a distância de cosseno pela distância L2.', 'normalizar os vetores antigos para terem tamanho 1.', 'gerar de novo os vetores de todos os trechos com o modelo novo.', 'indexar com o modelo novo só os documentos que entrarem a partir de agora.'],
              certa: 'D',
              porque: 'Cada modelo cria o próprio espaço vetorial. Dimensão igual evita o erro técnico, mas não torna os vetores comparáveis. É preciso refazer a indexação completa com o modelo novo. Normalizar ou mudar a medida não alinha os dois espaços. Indexar só os documentos futuros deixa a base antiga inutilizada.',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha

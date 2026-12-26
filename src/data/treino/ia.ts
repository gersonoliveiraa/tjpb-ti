import type { TreinoEscrito } from '../construtor'

const treino: TreinoEscrito[] = [
  {
    nivel: 'Fácil', licoes: [1],
    enunciado: 'Um tribunal usa um sistema que identifica o assunto de petições com mais acertos do que a equipe humana. Um gestor afirmou que, por superar pessoas, o sistema é um caso de IA forte.',
    comando: 'Sobre essa afirmação, é correto dizer que ela está',
    alternativas: [
      'certa, pois a IA forte é a que supera pessoas em alguma tarefa.',
      'certa, pois todo sistema que aprende com dados é uma IA forte.',
      'errada, pois a IA forte é a que só segue regras escritas por pessoas.',
      'errada, pois o sistema resolve uma tarefa específica, o que é IA fraca.',
      'errada, pois só a IA generativa pode ser chamada de IA forte.',
    ],
    certa: 'D',
    porque: 'O que separa os dois conceitos é a generalidade, e não o desempenho. A IA fraca resolve tarefas específicas, mesmo que melhor do que pessoas. A IA forte teria inteligência geral, como a humana, e segue no campo da hipótese. Aprender com dados ou gerar conteúdo novo não torna um sistema uma IA forte.',
  },
  {
    nivel: 'Fácil', licoes: [2],
    enunciado: [
      'Relacione as técnicas de processamento de linguagem natural aos resultados obtidos em textos judiciais.',
      '1. POS tagging',
      '2. n-gramas',
      '3. Reconhecimento de entidades nomeadas (NER)',
      '( ) “João Pessoa” foi marcado como local, e “12/03/2026”, como data.',
      '( ) “recurso” foi marcado como substantivo, e “julgou”, como verbo.',
      '( ) “tutela antecipada” passou a ser contada como uma sequência de dois tokens.',
    ],
    comando: 'A relação correta, na ordem apresentada, é',
    alternativas: ['3 – 1 – 2.', '3 – 2 – 1.', '1 – 3 – 2.', '2 – 1 – 3.', '1 – 2 – 3.'],
    certa: 'A',
    porque: 'O NER reconhece entidades, como nomes, locais, órgãos e datas. O POS tagging marca a classe gramatical de cada palavra. Os n-gramas são sequências de n tokens, úteis para expressões cujo sentido depende do conjunto. A troca comum é entre os dois primeiros: um diz que tipo de coisa é citada, e o outro, a função gramatical da palavra.',
  },
  {
    nivel: 'Médio', licoes: [2, 4],
    enunciado: 'A equipe do analista Rui trocou um classificador baseado em TF-IDF por um modelo BERT ajustado para a mesma tarefa. O pré-processamento antigo foi mantido: remoção de stop words e stemming antes de enviar o texto ao modelo.',
    comando: 'A orientação mais adequada para o pré-processamento do novo modelo é',
    alternativas: [
      'manter as duas etapas, pois o BERT só aceita radicais de palavras.',
      'enviar o texto quase inteiro ao tokenizador do próprio modelo.',
      'trocar o tokenizador do modelo por uma divisão em palavras inteiras.',
      'enviar ao modelo os pesos de TF-IDF no lugar dos tokens.',
      'remover também os verbos, para que restem só os substantivos.',
    ],
    certa: 'B',
    porque: 'Modelos do tipo Transformer usam o contexto, e palavras como “não” e “de” ajudam a entender a frase. Por isso, em geral, não se removem stop words nem se faz stemming. O texto passa pelo tokenizador do próprio modelo, que divide em subpalavras. Outro tokenizador, ou pesos de TF-IDF, não corresponde ao que o modelo aprendeu a ler.',
  },
  {
    nivel: 'Médio', licoes: [4],
    enunciado: [
      'Sobre a arquitetura Transformer e o ajuste de grandes modelos de linguagem, assinale (V) para a afirmativa verdadeira e (F) para a falsa.',
      '( ) A codificação posicional informa a ordem dos tokens, que a atenção sozinha não percebe.',
      '( ) No cálculo da atenção, a softmax produz pesos que somam 1.',
      '( ) O LoRA faz o ajuste fino treinando de novo todos os parâmetros do modelo.',
    ],
    comando: 'A sequência correta é',
    alternativas: ['F – V – V.', 'V – F – F.', 'V – V – F.', 'V – F – V.', 'F – V – F.'],
    certa: 'C',
    porque: 'A atenção compara todos os tokens entre si sem saber a posição de cada um, por isso a ordem precisa ser informada à parte. A softmax transforma as afinidades em pesos positivos cuja soma é 1. O LoRA faz o oposto do que diz a última frase: treina poucos parâmetros adicionais, o que barateia o ajuste fino.',
  },
  {
    nivel: 'Médio', licoes: [5],
    enunciado: 'Para reduzir erros no cálculo de prazos, a desenvolvedora Lúcia envia o mesmo problema cinco vezes ao modelo, em chamadas independentes. Depois, o programa adota a resposta que mais se repetiu.',
    comando: 'Essa técnica é denominada',
    alternativas: [
      'encadeamento de prompts.',
      'few-shot.',
      'ReAct.',
      'ajuste fino.',
      'autoconsistência.',
    ],
    certa: 'E',
    porque: 'Na autoconsistência, o modelo gera várias soluções para o mesmo problema, e fica a mais frequente. No encadeamento, a saída de um prompt alimenta o seguinte, mas aqui as chamadas são independentes. O few-shot inclui exemplos resolvidos no prompt. O ReAct alterna raciocínio e uso de ferramentas, e o ajuste fino muda os pesos do modelo.',
  },
  {
    nivel: 'Médio', licoes: [6],
    enunciado: 'Um assistente tem uma única função registrada, consultar_prazo. Às vezes o modelo responde de memória, sem pedir a função. A equipe quer que, na primeira chamada à API, o modelo sempre peça a consulta.',
    codigo: `r = client.chat.completions.create(
    model=MODELO,
    messages=mensagens,
    tools=[consultar_prazo],
    tool_choice="auto",
)`,
    comando: 'Nessa chamada, a equipe deve',
    alternativas: [
      'trocar o valor de tool_choice para "required".',
      'trocar o valor de tool_choice para "none".',
      'retirar o parâmetro tools e manter "auto".',
      'reenviar a mesma pergunta duas vezes em messages.',
      'manter "auto" e reduzir a temperatura a zero.',
    ],
    certa: 'A',
    porque: 'Com “required”, o modelo é obrigado a pedir alguma ferramenta, e só há uma registrada. Com “auto”, ele decide se pede ou não, o que explica as respostas de memória; reduzir a temperatura não muda essa liberdade. O valor “none” proíbe o uso de ferramentas, e sem tools o modelo nem conhece a função.',
  },
  {
    nivel: 'Médio', licoes: [7],
    enunciado: [
      'Uma equipe usa LangChain em duas soluções.',
      'Solução 1: sempre busca trechos, monta o prompt e gera a resposta, nessa ordem, com custo previsível.',
      'Solução 2: o modelo escolhe, a cada passo, qual de seis ferramentas usar e decide quando já pode responder.',
    ],
    comando: 'As soluções 1 e 2 correspondem, respectivamente, a',
    alternativas: [
      'um agente e uma chain.',
      'duas chains, com modelos diferentes.',
      'uma chain e um agente.',
      'um retriever e um output parser.',
      'dois agentes, com ferramentas diferentes.',
    ],
    certa: 'C',
    porque: 'Na chain, a sequência de passos é fixada no código, o que dá previsibilidade. No agente, o modelo decide em ciclo que ferramenta chamar e quando parar, com custo e tempo variáveis. Retriever e output parser são peças menores: o primeiro devolve documentos, e o segundo converte a saída do modelo.',
  },
  {
    nivel: 'Difícil', licoes: [1],
    enunciado: 'Dois modelos foram testados nas mesmas 1.000 petições, das quais 50 traziam pedido de medida protetiva. Deixar passar um desses pedidos é o erro mais grave. Os alarmes falsos são revistos por servidores, a baixo custo.',
    codigo: `Modelo   VP   FP   FN    VN
  1      45   45    5   905
  2      35    5   15   945`,
    comando: 'Para esse uso, deve-se preferir o modelo',
    alternativas: [
      '1, porque sua precisão é de 90%, contra 70% do modelo 2.',
      '1, porque sua revocação é de 90%, contra 70% do modelo 2.',
      '1, porque sua acurácia é maior que a do modelo 2.',
      '2, porque sua revocação é maior que a do modelo 1.',
      '2, porque sua acurácia é de 98%, contra 95% do modelo 1.',
    ],
    certa: 'B',
    porque: 'Quando o pior erro é deixar passar um caso, a métrica que decide é a revocação: 45/50 = 90% no modelo 1 e 35/50 = 70% no modelo 2. A precisão do modelo 1 é de só 50% (45/90), mas o alarme falso custa pouco aqui. A acurácia do modelo 2 é mesmo maior, 98% contra 95%, mas ela esconde os 15 pedidos perdidos, porque a classe é rara.',
  },
  {
    nivel: 'Difícil', licoes: [3],
    enunciado: 'Uma busca semântica ordena documentos pela similaridade de cosseno com a pergunta. Em um exemplo didático com vetores de duas posições, a pergunta é (3, 4). A similaridade entre a e b é o produto escalar de a e b dividido pelo produto dos seus comprimentos.',
    codigo: `D1 = (3, 3)
D2 = (4, -3)
D3 = (6, 8)
D4 = (5, 0)`,
    comando: 'Os documentos de maior e de menor similaridade com a pergunta são, respectivamente,',
    alternativas: ['D1 e D2.', 'D1 e D4.', 'D3 e D4.', 'D3 e D1.', 'D3 e D2.'],
    certa: 'E',
    porque: 'D3 é o dobro da pergunta, logo tem a mesma direção e similaridade 1. Com D2, o produto escalar é 3×4 + 4×(−3) = 0: os vetores são perpendiculares, e a similaridade é zero. D4 fica em 15/25 = 0,6. D1 é o ponto mais próximo da pergunta em distância, mas a direção é um pouco diferente, e a similaridade é cerca de 0,99.',
  },
  {
    nivel: 'Difícil', licoes: [8],
    enunciado: 'Um assistente com RAG responde a todos os servidores com base em um único índice, que inclui peças sigilosas. Um servidor sem acesso a certo processo fez uma pergunta genérica, e a resposta citou dados desse processo.',
    comando: 'A medida que ataca diretamente a causa do vazamento é',
    alternativas: [
      'pedir, no prompt de sistema, que o modelo não cite dados sigilosos.',
      'reduzir a temperatura, para que o modelo siga melhor as regras.',
      'aumentar a sobreposição entre os trechos na indexação.',
      'filtrar os trechos pelas permissões do usuário já na busca.',
      'reordenar os trechos com um cross-encoder antes da geração.',
    ],
    certa: 'D',
    porque: 'O que entra no prompt pode sair na resposta. Por isso, o controle de acesso precisa agir na busca, para que o trecho proibido nem chegue ao modelo. Uma instrução no prompt pode falhar ou ser contornada. Temperatura, sobreposição e reordenação tratam de variação e de qualidade da recuperação, e não de quem pode ver o quê.',
  },
]

export default treino

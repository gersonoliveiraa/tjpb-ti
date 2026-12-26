import { licao, missao, type TrilhaEscrita } from '../construtor'

const trilha: TrilhaEscrita = {
  id: 'pt',
  modulos: [
    {
      titulo: 'Interpretação e tipologia textual', tituloCurto: 'Leitura',
      fases: [
        licao({
          titulo: 'Compreensão, inferência e argumentação', rotulo: 'Inferência e argumentação', incidencia: 'alta', edital: ['PT1'],
          dicas: ['Pergunte sempre: que palavra do texto me autoriza a dizer isso?', 'Separe o que está escrito do que você já pensa sobre o tema.'],
          resumo: `
**Compreender** é localizar o que o texto diz. **Interpretar** é concluir algo a partir do que ele diz. Essa conclusão se chama **inferência** e só vale quando o texto a sustenta.

## O que fica nas entrelinhas
| Conceito | Como reconhecer | Exemplo |
| Pressuposto | Uma palavra da frase marca a ideia | “Lia parou de fumar”: antes, ela fumava |
| Subentendido | Só a situação sugere, e o falante pode negar | “Que calor!”: talvez um pedido para abrir a janela |

Marcas comuns de pressuposto: “ainda”, “já”, “continuar”, “voltar a”, “deixar de”, “parar de”, “até”.

## Erros de leitura
- **Extrapolar**: acrescentar o que o texto não autoriza.
- **Reduzir**: tomar um detalhe como se fosse a ideia central.
- **Contradizer**: afirmar o oposto do que está escrito.

## Texto argumentativo
- **Tese**: a opinião defendida.
- **Argumento**: a razão que sustenta a tese. Pode vir de dados, de causa e consequência ou da palavra de um especialista (argumento de autoridade).
- **Exemplo**: um caso que ilustra o argumento, mas não é a tese.

## Dois caminhos do raciocínio
- **Indução**: vai de casos particulares para uma conclusão geral. “Três impressoras desta marca falharam. Logo, todas falham.”
- **Dedução**: vai de uma regra geral para um caso. “Todo prazo consta do edital. Este é um prazo. Logo, consta do edital.”

## Ironia
O autor diz uma coisa para comunicar o contrário. O contexto desfaz a leitura literal: “Que ótimo, perdi o ônibus de novo!”.

> Pegadinha FGV: a alternativa traz uma ideia verdadeira no mundo real, mas que o texto não autoriza. Se nenhuma palavra do texto a sustenta, descarte.
`,
          lacunas: [
            ['A frase “O sistema parou de falhar” traz como [[pressuposto]] a ideia de que ele falhava antes, porque o verbo “parou” marca isso na própria frase.', ['subentendido', 'exemplo', 'argumento', 'eufemismo']],
            ['“Está frio aqui”, dito para que alguém feche a janela, comunica um [[subentendido]]: a ideia depende da situação e o falante pode negá-la.', ['pressuposto', 'argumento', 'exemplo', 'paradoxo']],
            ['O raciocínio [[indutivo]] vai de casos particulares para uma conclusão geral; o [[dedutivo]] parte de uma regra geral e chega a um caso particular.', ['irônico', 'narrativo', 'contraditório']],
            ['No texto argumentativo, a [[tese]] é a opinião defendida, e o [[argumento]] é a razão apresentada para sustentá-la.', ['narrativa', 'enredo', 'cenário'], { titulo: 'Texto argumentativo' }],
            ['Na leitura de prova, [[extrapolar]] é acrescentar ao texto uma ideia que ele não autoriza; [[reduzir]] é tomar um detalhe como se fosse a ideia central.', ['parafrasear', 'inferir', 'comparar']],
            ['Dizer “Que pontualidade!” a quem chegou duas horas depois do combinado é [[ironia]]: as palavras afirmam o contrário do que se quer comunicar.', ['metonímia', 'comparação', 'dedução', 'redundância']],
          ],
        }),
        licao({
          titulo: 'Tipos e gêneros textuais e funções da linguagem', rotulo: 'Tipos, gêneros e funções', incidencia: 'alta', edital: ['PT1', 'PT2'],
          dicas: ['Olhe os verbos: há ação em sequência, retrato, explicação, opinião ou ordem?', 'Para a função da linguagem, veja em que elemento da comunicação o texto se concentra.'],
          resumo: `
**Tipo textual** é o modo de organizar o texto. São poucos. **Gênero textual** é a forma concreta que circula na sociedade: notícia, bula, ofício, conto, e-mail, resenha. São muitos, e surgem novos.

## Os tipos
| Tipo | O que faz | Marcas |
| Narrativo | Conta fatos em sequência | verbos de ação, passagem do tempo |
| Descritivo | Retrata um ser, lugar ou objeto | adjetivos, verbos de estado, tempo parado |
| Expositivo | Explica ou informa, sem defender opinião | definições, dados, presente |
| Argumentativo | Defende um ponto de vista | tese, razões, conectores lógicos |
| Injuntivo | Orienta uma ação | imperativo ou infinitivo |

Um mesmo gênero mistura tipos. O conto narra e descreve. Vale o tipo que **predomina** no trecho.

## Quem conta a história
- **Narrador-personagem**: participa da história, em 1ª pessoa.
- **Narrador observador**: conta de fora só o que se pode ver.
- **Narrador onisciente**: conhece até pensamentos e sentimentos.

## Funções da linguagem
| Função | Foco | Exemplo |
| Referencial | assunto | “A sessão começa às nove.” |
| Emotiva | quem fala | “Estou exausto!” |
| Conativa (apelativa) | quem recebe | “Garanta já a sua vaga.” |
| Fática | canal | “Alô, está me ouvindo?” |
| Metalinguística | a própria língua ou código | “Verbo é palavra que se conjuga.” |
| Poética | a forma da mensagem | jogos de som, ritmo e imagem |

O anúncio publicitário costuma usar a função conativa, porque quer levar o leitor a agir.

> Pegadinha FGV: verbo no passado não basta para ser narração. “A casa era antiga e tinha janelas azuis” descreve, porque nada acontece.
`,
          lacunas: [
            ['O tipo [[injuntivo]] orienta uma ação, como na receita e no manual; o tipo [[descritivo]] apresenta características de um ser, lugar ou objeto, sem avanço do tempo.', ['narrativo', 'argumentativo', 'expositivo']],
            ['A sequência de ações com passagem do tempo marca o tipo [[narrativo]]; a defesa de um ponto de vista marca o tipo [[argumentativo]].', ['injuntivo', 'descritivo', 'expositivo']],
            ['Um verbete de dicionário usa a língua para explicar a própria língua: nele predomina a função [[metalinguística]].', ['fática', 'emotiva', 'conativa', 'poética']],
            ['Em “Alô, está me ouvindo?”, predomina a função [[fática]], que testa o canal; em “Compre já o seu”, predomina a função [[conativa]], que busca agir sobre o receptor.', ['poética', 'emotiva', 'metalinguística']],
            ['Notícia, bula, ofício e conto são formas concretas de texto, com uso social reconhecido: cada uma delas é um [[gênero]] textual.', ['tipo', 'canal', 'código', 'narrador'], { titulo: 'Organização dos textos' }],
            ['O narrador [[onisciente]] conhece até os pensamentos dos personagens; o narrador [[observador]] conta de fora só o que se pode ver.', ['protagonista', 'publicitário', 'conativo']],
          ],
        }),
        missao({
          titulo: 'Leitura e tipologia textual', rotulo: 'Ler, inferir e classificar', nivel: 'Fácil',
          dicas: ['Procure no texto a palavra que sustenta cada alternativa.', 'Na dúvida entre dois tipos, pergunte o que predomina.'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'Certas palavras deixam marcada na frase uma informação sobre o que acontecia antes. Assinale a frase em que uma palavra ou expressão indica que a ação já estava em andamento.',
              alternativas: ['A vara recebeu três impressoras pela manhã.', 'O setor publicou a escala de plantão.', 'O tribunal continua digitalizando os autos em papel.', 'A analista abrirá o chamado depois do almoço.', 'O juiz assinou a decisão antes do meio-dia.'],
              certa: 'C',
              porque: 'O verbo “continua” traz um pressuposto: a digitalização já ocorria antes do momento da fala. Nas outras frases, os verbos “recebeu”, “publicou”, “abrirá” e “assinou” apresentam fatos pontuais, sem marcar que já estavam em andamento.',
            },
            {
              licoes: [1],
              enunciado: 'Cada frase a seguir vem acompanhada de uma inferência. Assinale a opção em que a inferência é inadequada.',
              alternativas: [
                'Meu irmão voltou a estudar para concursos. / Inferência: ele nunca havia estudado para concursos.',
                'Até o estagiário resolveu a falha. / Inferência: o emissor não esperava isso do estagiário.',
                'Se eu tivesse feito cópia dos arquivos, não estaria lamentando. / Inferência: a cópia não foi feita.',
                'Infelizmente, a palestra foi adiada. / Inferência: o adiamento desagradou ao emissor.',
                'Parei de tomar café à noite. / Inferência: o emissor tomava café à noite.',
              ],
              certa: 'A',
              porque: '“Voltar a” pressupõe que a ação já tinha ocorrido antes. Logo, o irmão já havia estudado para concursos, e a inferência diz o contrário. As demais têm apoio na frase: “até” marca algo inesperado, “se eu tivesse feito” indica fato que não ocorreu, “infelizmente” revela desagrado e “parei de” indica hábito anterior.',
            },
            {
              licoes: [2],
              enunciado: 'Assinale o fragmento em que predomina o tipo textual descritivo.',
              alternativas: [
                'O oficial bateu à porta, esperou um minuto e deixou o aviso com o vizinho.',
                'Antes de ligar o aparelho, retire o lacre e confira a voltagem.',
                'O trabalho remoto deveria ser mantido, pois reduz gastos e deslocamentos.',
                'A assinatura digital permite verificar a autoria e a integridade de um arquivo.',
                'A sala do arquivo é estreita, tem paredes amareladas e estantes de metal.',
              ],
              certa: 'E',
              porque: 'O trecho sobre a sala do arquivo só apresenta características, com verbos de estado e adjetivos, sem que nada aconteça. O do oficial narra ações em sequência. O do aparelho orienta com imperativo, o do trabalho remoto defende uma opinião e o da assinatura digital explica um conceito.',
            },
            {
              licoes: [2],
              enunciado: 'Assinale a frase em que predomina a função metalinguística da linguagem.',
              alternativas: ['Nossa, como estou cansado desta obra!', 'A palavra “saudade” é um substantivo feminino.', 'O fórum abre às oito horas nos dias úteis.', 'Inscreva-se hoje e garanta a sua vaga.', 'Alô? Você ainda está na linha?'],
              certa: 'B',
              porque: 'A função é metalinguística quando a língua fala dela mesma, como na classificação da palavra “saudade”. A frase sobre o cansaço é emotiva, a do horário do fórum é referencial, a da inscrição é conativa e a do telefone é fática, porque só testa o canal.',
            },
            {
              licoes: [2],
              enunciado: ['Sobre tipos e gêneros textuais, assinale V para a afirmativa verdadeira e F para a falsa.', '( ) Um mesmo gênero pode reunir mais de um tipo textual.', '( ) Na receita e no manual de instalação, predomina o tipo injuntivo.', '( ) A notícia é um tipo textual, enquanto a narração é um gênero.', 'As afirmativas são, respectivamente,'],
              alternativas: ['V – F – V.', 'F – V – F.', 'F – V – V.', 'V – V – F.', 'V – F – F.'],
              certa: 'D',
              porque: 'Um conto, por exemplo, narra e descreve, o que torna verdadeira a primeira afirmativa. Receitas e manuais orientam ações, marca do tipo injuntivo. A terceira troca os conceitos: notícia é gênero, porque circula socialmente com forma própria, e narração é tipo.',
            },
            {
              licoes: [1],
              enunciado: ['Um morador deixou no elevador o seguinte recado:', '“Parabéns ao vizinho que ouve música às três da manhã. Graças a ele, o prédio inteiro já conhece o repertório do momento.”', 'Sobre o recado, é correto afirmar que'],
              alternativas: [
                'a crítica é feita por meio de um elogio que não deve ser lido ao pé da letra.',
                'o autor agradece com sinceridade a divulgação das músicas atuais.',
                'a finalidade principal é informar os moradores sobre lançamentos musicais.',
                'o vizinho é criticado pelo gosto musical, e não pelo horário.',
                'a expressão “o prédio inteiro” informa com precisão quantas pessoas ouviram.',
              ],
              certa: 'A',
              porque: 'O horário citado, três da manhã, desfaz a leitura literal de “parabéns”: trata-se de ironia. O alvo da crítica é o barulho de madrugada, e não o gosto musical. “O prédio inteiro” é um exagero expressivo, não uma contagem.',
            },
            {
              licoes: [1, 2],
              enunciado: ['Leia o texto a seguir.', '“A leitura em papel ainda merece espaço nas escolas. Sem notificações por perto, o estudante se distrai menos. Além disso, as anotações na margem o ajudam a organizar as ideias. É por isso que muitos professores mantêm o livro impresso na lista de material.”', 'A tese defendida no texto é a de que'],
              alternativas: [
                'muitos professores ainda adotam livros impressos.',
                'as notificações causam o mau desempenho dos estudantes.',
                'as anotações na margem organizam as ideias do leitor.',
                'os livros digitais devem ser retirados das escolas.',
                'a leitura em papel deve continuar presente nas escolas.',
              ],
              certa: 'E',
              porque: 'A opinião defendida aparece no primeiro período, e o restante a sustenta. A menor distração e as anotações na margem são argumentos, não a tese. O texto não pede a retirada dos livros digitais nem trata de desempenho: essas alternativas extrapolam.',
            },
            {
              licoes: [1],
              enunciado: 'Assinale a opção que apresenta raciocínio indutivo.',
              alternativas: [
                'Todo servidor do setor tem crachá. Lia é servidora do setor. Logo, Lia tem crachá.',
                'Nenhum chamado urgente fica para depois. Este chamado é urgente. Logo, não ficará para depois.',
                'Os cinco chamados que abri foram resolvidos em um dia. Logo, todo chamado é resolvido em um dia.',
                'Todo processo sigiloso exige senha. Este processo é sigiloso. Logo, ele exige senha.',
                'Quem chega após as nove assina o livro. Caio chegou às dez. Logo, Caio deve assinar o livro.',
              ],
              certa: 'C',
              porque: 'A indução parte de casos particulares, os cinco chamados observados, e chega a uma regra geral. As outras opções fazem o caminho inverso: partem de uma regra que vale para todos e a aplicam a um caso, o que é dedução.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Coesão, sentido e reescrita', tituloCurto: 'Coesão e reescrita',
      fases: [
        licao({
          titulo: 'Coesão referencial: retomar e antecipar', rotulo: 'Referenciação', incidencia: 'alta', edital: ['PT4', 'PT15'],
          dicas: ['Diante de um pronome, ache o termo a que ele se refere.', 'O termo referido pode estar antes ou depois.'],
          resumo: `
Um texto coeso costura as partes. A **coesão referencial** liga uma palavra a outra já dita ou ainda por dizer.

## Direção
- **Anáfora**: retoma o que veio antes. “Vi **o edital** e **o** imprimi.”
- **Catáfora**: anuncia o que vem depois. “Só peço **isto**: atenção.”

## Formas de retomar
| Processo | Exemplo |
| Pronome | A juíza chegou. **Ela** abriu a sessão. |
| Sinônimo | O carro parou. O **automóvel** estava sem combustível. |
| Hiperônimo (termo mais geral) | Comprou um violino, mas o **instrumento** desafinava. |
| Repetição | O prazo acabou. Sem **prazo**, não há recurso. |
| Elipse (omissão) | O juiz leu e (o juiz) assinou. |
| Advérbio | Foi ao fórum e **lá** ficou. |
| Numeral | Vieram Rui e Bia. **Ambos** falaram. |
| Verbo vicário | Rui estudou, e Bia **fez** o mesmo. |

O **hipônimo** é o contrário do hiperônimo: o termo mais específico. “Violino” é hipônimo de “instrumento”.

Às vezes o termo aparece com artigo definido sem ter sido citado, porque o leitor o deduz: “Entrei no ônibus, e **o motorista** sorriu”. É o conhecimento de mundo que faz a ligação.

## Demonstrativos
- **Esse, essa, isso**: retomam o que já foi dito.
- **Este, esta, isto**: anunciam o que vem a seguir.
- Com dois termos citados: **este** retoma o último; **aquele**, o primeiro.

## Relativos
- **Cujo** indica posse e não aceita artigo depois: “a lei cujo texto mudou”.
- **Onde** só retoma lugar: “a sala onde trabalho”. Para tempo ou ideia, use “em que”.
- **Aonde** acompanha verbo que pede a preposição “a”: “aonde você vai?”.

> Pegadinha FGV: “onde” sem ideia de lugar, como em “uma época onde tudo era simples”. O correto é “em que”.
`,
          lacunas: [
            ['Em “A servidora chegou e ela abriu a sala”, o pronome retoma um termo anterior: é [[anáfora]]. Em “Só quero isto: silêncio”, o pronome anuncia o que vem depois: é [[catáfora]].', ['elipse', 'metáfora', 'redundância']],
            ['Em “Comprou um notebook, mas o aparelho falhou”, “aparelho” tem sentido mais amplo que “notebook” e o retoma como [[hiperônimo]].', ['hipônimo', 'antônimo', 'parônimo', 'homônimo']],
            ['Em “O edital saiu ontem; trouxe cinco vagas”, o sujeito de “trouxe” foi omitido porque é recuperável: a retomada se fez por [[elipse]].', ['repetição', 'sinonímia', 'catáfora', 'hiperonímia']],
            ['O analista e o juiz conversaram. [[Este]] elogiou o parecer; [[aquele]], que havia escrito o texto, agradeceu.', ['Esse', 'isso', 'aquilo'], { titulo: 'Uso dos demonstrativos' }],
            ['O relatório [[cujo]] autor se aposentou foi arquivado na sala [[onde]] ficam os processos antigos.', ['que', 'aonde', 'cujo o', 'o qual'], { titulo: 'Uso dos relativos' }],
            ['Em “Rui revisou o texto, e Bia fez o mesmo”, o verbo [[fazer]] evita repetir a ação já citada: atua como verbo vicário.', ['revisar', 'ser', 'haver']],
          ],
        }),
        licao({
          titulo: 'Conectores e relações de sentido', rotulo: 'Conectores', incidencia: 'alta', edital: ['PT4', 'PT7', 'PT8'],
          dicas: ['Antes de olhar o conector, descubra a relação lógica entre as ideias.', 'O mesmo conector pode ter valores diferentes. Teste a troca.'],
          resumo: `
Conectores ligam orações, períodos e parágrafos e mostram a **relação lógica** entre eles.

| Relação | Conectores |
| Adição | e, nem, além disso, não só… mas também |
| Oposição | mas, porém, contudo, todavia, entretanto |
| Concessão | embora, ainda que, mesmo que, por mais que, conquanto, apesar de |
| Causa | porque, já que, visto que, porquanto, como |
| Conclusão | logo, portanto, por isso, pois (depois do verbo) |
| Consequência | tão… que, de modo que |
| Condição | se, caso, desde que, a menos que |
| Finalidade | para que, a fim de que |
| Proporção | à medida que, quanto mais… mais |
| Conformidade | conforme, segundo, como |
| Tempo | quando, assim que, enquanto, desde que |

## Oposição ou concessão?
As duas mostram contraste, mas a estrutura muda. “Era caro, **mas** comprou.” “**Embora** fosse caro, comprou.” As concessivas com conjunção pedem **subjuntivo**.

## Conectores de vários valores
- **Como**: causa (“Como choveu, não fui”), comparação (“Age como criança”), conformidade (“Fiz como combinamos”).
- **Pois**: explicação, antes do verbo (“Entre, pois chove”); conclusão, depois do verbo (“Chove; entre, pois”).
- **Desde que**: tempo, com indicativo; condição, com subjuntivo.
- **À medida que** indica proporção. **Na medida em que** indica causa.

## Sem conector
A relação existe mesmo quando só há um ponto entre as frases. “Não saiu. Estava doente.” A segunda explica a primeira.

> Pegadinha FGV: “conquanto” (concessão) parece “porquanto” (causa), que parece “portanto” (conclusão). Decore os três juntos.
`,
          lacunas: [
            ['[[Embora]] o prazo fosse curto, a equipe terminou a migração; [[portanto]], o sistema entrou no ar na data prevista.', ['Porque', 'todavia', 'contudo', 'Assim que']],
            ['“Conquanto” tem valor de [[concessão]]; “porquanto” tem valor de [[causa]].', ['condição', 'conclusão', 'finalidade']],
            ['Em “Desde que haja senha, o acesso é liberado”, “desde que” exprime [[condição]]; em “Desde que cheguei, o sistema está fora do ar”, exprime [[tempo]].', ['concessão', 'causa', 'conclusão']],
            ['Quanto mais guichês abriam, menor ficava a fila. Em outras palavras: a fila diminuía [[à medida que]] os guichês abriam.', ['embora', 'a menos que', 'para que', 'ainda que']],
            ['A equipe documentou a rotina [[para que]] outros pudessem repeti-la, [[mas]] se esqueceu de um passo importante.', ['portanto', 'já que', 'logo que']],
            ['Em “Chove muito; leve, pois, o guarda-chuva”, o conector “pois” vem depois do verbo e indica [[conclusão]].', ['explicação', 'oposição', 'concessão', 'comparação']],
          ],
        }),
        missao({
          titulo: 'Coesão: referências e conectores', rotulo: 'Coesão na prática', nivel: 'Médio',
          dicas: ['Troque o pronome pelo termo a que ele se refere e releia.', 'Diga a relação com suas palavras antes de escolher o conector.'],
          questoes: [
            {
              licoes: [3],
              enunciado: 'Assinale a frase em que a palavra em maiúsculas se refere a um termo que só aparece depois.',
              alternativas: ['O edital saiu cedo, e ELE trouxe novidades.', 'Antes que ELA se sentasse, a desembargadora pediu silêncio.', 'Guardei os recibos, mas esqueci a pasta em que OS deixei.', 'O técnico trocou o cabo, mas ISSO não resolveu a falha.', 'Há duas impressoras na sala, e AMBAS estão sem tinta.'],
              certa: 'B',
              porque: '“Ela” antecipa “a desembargadora”, que só aparece na oração seguinte: é catáfora. Nas demais frases há anáfora: “ele” retoma o edital, “os” retoma os recibos, “isso” retoma a troca do cabo e “ambas” retoma as duas impressoras.',
            },
            {
              licoes: [3],
              enunciado: 'Em cada opção, o termo em maiúsculas retoma outro já citado. Assinale a opção em que o processo de retomada está corretamente indicado.',
              alternativas: [
                'O juiz visitou João Pessoa e elogiou a CAPITAL paraibana. / pronome demonstrativo',
                'A gestora leu o parecer e O devolveu com ressalvas. / elipse',
                'O setor trocou os computadores, e as MÁQUINAS antigas foram doadas. / repetição do termo',
                'O gato subiu no telhado, e o ANIMAL não quis descer. / termo de sentido mais geral',
                'Rui foi ao arquivo e LÁ encontrou o processo. / numeral',
              ],
              certa: 'D',
              porque: '“Animal” tem sentido mais amplo que “gato”: é um hiperônimo. “Capital” é um substantivo que retoma João Pessoa por conhecimento de mundo, “o” é pronome pessoal, “máquinas” é outra palavra, e não repetição, e “lá” é advérbio.',
            },
            {
              licoes: [3],
              enunciado: 'Assinale a frase em que a palavra “onde” foi empregada de acordo com a norma-padrão.',
              alternativas: ['Esta é a cidade onde a comarca foi instalada.', 'Vivemos uma época onde tudo precisa ser imediato.', 'O autor defende uma tese onde a forma vale mais que o conteúdo.', 'Ninguém soube dizer onde o perito foi depois da audiência.', 'Houve uma discussão onde os dois lados tinham razão.'],
              certa: 'A',
              porque: '“Onde” retoma lugar físico, como “cidade”. Época, tese e discussão não são lugares e pedem “em que”. Na frase do perito, o verbo “ir” exige a preposição “a”, e o correto é “aonde o perito foi”.',
            },
            {
              licoes: [4],
              enunciado: 'As frases a seguir têm dois períodos sem conector entre eles. Assinale a opção em que o conector proposto para iniciar o segundo período está de acordo com a relação lógica existente.',
              alternativas: ['O elevador quebrou. Subimos nove andares a pé. / porém', 'O café estava frio. Ninguém reclamou. / portanto', 'Feche a janela. Está chovendo na sala. / contudo', 'Estudou pouco. Foi aprovada em primeiro lugar. / por isso', 'O sistema caiu. Ninguém conseguiu emitir guias. / por isso'],
              certa: 'E',
              porque: 'A queda do sistema tem como resultado a falta de guias, relação que “por isso” expressa. Subir a pé é resultado da quebra, não oposição. Já o café frio sem reclamação e a aprovação com pouco estudo mostram contraste, e a chuva explica o pedido de fechar a janela.',
            },
            {
              licoes: [4],
              enunciado: 'A palavra “como” pode assumir vários valores. Assinale a frase em que ela tem valor de causa.',
              alternativas: ['Escreveu o relatório como o chefe pediu.', 'O narrador fala como um locutor de rádio.', 'Como a rede caiu, a audiência foi remarcada.', 'Não sei como a senha foi descoberta.', 'Ela trabalhou como perita durante dez anos.'],
              certa: 'C',
              porque: 'A queda da rede é a causa da remarcação, e “como” pode ser trocado por “já que”. Nas outras frases, a palavra indica conformidade (o que o chefe pediu), comparação (o locutor), modo (a senha descoberta) e função exercida (perita).',
            },
            {
              licoes: [3],
              enunciado: ['Observe o trecho a seguir.', '“O tribunal mantém um arquivo físico e um digital. Este cresce a cada dia; aquele deve ser desativado.”', 'Sobre o trecho, é correto afirmar que'],
              alternativas: [
                '“Este” e “aquele” retomam, juntos, a palavra “tribunal”.',
                '“Este” se refere ao arquivo físico, citado em primeiro lugar.',
                '“aquele” antecipa um termo que ainda será citado.',
                'o arquivo que deve ser desativado é o físico.',
                'trocar “Este” por “O primeiro” manteria o sentido.',
              ],
              certa: 'D',
              porque: 'Com dois termos citados, “este” retoma o mais próximo, o arquivo digital, e “aquele” retoma o mais distante, o arquivo físico. Por isso é o físico que será desativado. “O primeiro” apontaria para o arquivo físico e inverteria a informação.',
            },
            {
              licoes: [4],
              enunciado: 'Assinale a reescrita que mantém o sentido de “Ainda que o orçamento seja pequeno, o projeto será concluído”.',
              alternativas: ['O orçamento é pequeno, portanto o projeto será concluído.', 'O projeto será concluído, apesar de o orçamento ser pequeno.', 'O projeto será concluído, desde que o orçamento seja pequeno.', 'Como o orçamento é pequeno, o projeto será concluído.', 'O projeto será concluído para que o orçamento seja pequeno.'],
              certa: 'B',
              porque: '“Ainda que” e “apesar de” expressam concessão: o obstáculo existe, mas não impede o resultado. As outras versões mudam a relação para conclusão (“portanto”), condição (“desde que”), causa (“como”) e finalidade (“para que”).',
            },
            {
              licoes: [3],
              enunciado: ['Leia o trecho e as afirmativas a seguir.', '“A comissão recebeu 12 propostas. Três foram recusadas. As demais seguem em análise, e o presidente deve anunciar a vencedora na sexta-feira.”', 'I. Em “Três foram recusadas”, a palavra “propostas” foi omitida, mas pode ser recuperada.', 'II. A expressão “As demais” se refere a nove propostas.', 'III. O artigo em “o presidente” se explica porque essa pessoa já havia sido citada no trecho.', 'Está correto o que se afirma em'],
              alternativas: ['I e II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, apenas.', 'I, II e III.'],
              certa: 'A',
              porque: 'Há elipse de “propostas” depois de “Três”, e das 12 propostas sobram nove, retomadas por “As demais”. O presidente não havia sido citado: o artigo definido se justifica porque o leitor sabe que comissões costumam ter um presidente.',
            },
          ],
        }),
        licao({
          titulo: 'Sinônimos, parônimos, polissemia e figuras', rotulo: 'Sentido das palavras', incidencia: 'alta', edital: ['PT14', 'PT15'],
          dicas: ['O sinônimo certo é o que cabe naquela frase, não o do dicionário.', 'Duas palavras quase iguais? Lembre a família de cada uma.'],
          resumo: `
## Relações entre palavras
- **Sinônimos**: sentidos próximos. Dependem do contexto. “Seco” e “ríspido” combinam em “resposta seca”, mas não em “roupa seca”.
- **Antônimos**: sentidos opostos.
- **Homônimos**: som ou grafia iguais, sentidos diferentes (sessão, seção, cessão).
- **Parônimos**: grafia e som **parecidos**, sentidos diferentes.
- **Polissemia**: uma palavra com vários sentidos ligados entre si (cabeça do corpo, cabeça da equipe).

## Pares que mais confundem
| Palavra | Sentido | Não confunda com |
| ratificar | confirmar | retificar: corrigir |
| deferir | conceder | diferir: adiar ou ser diferente |
| infringir | violar | infligir: aplicar pena |
| eminente | ilustre | iminente: prestes a ocorrer |
| discrição | reserva | descrição: ato de descrever |
| mandado | ordem judicial | mandato: tempo de poder |
| sessão | reunião | seção: divisão; cessão: ato de ceder |
| tráfego | trânsito | tráfico: comércio ilegal |
| cavaleiro | quem anda a cavalo | cavalheiro: homem gentil |

## Sentido próprio e figurado
**Denotação** é o sentido literal. **Conotação** é o figurado.
- **Metáfora**: comparação sem conector (“A rede é um labirinto”).
- **Metonímia**: troca por proximidade (“Li Machado”).
- **Personificação**: traço de ser vivo em coisa (“O prazo corre”).
- **Hipérbole**: exagero. **Eufemismo**: suavização. **Antítese**: ideias opostas.

## Trocar sem estragar
- Verbo genérico por específico: “fazer um discurso” vira “proferir”; “ter um cargo” vira “ocupar”.
- Locução por adjetivo: “água da chuva” vira “pluvial”; “corpo de professores”, “docente”; “de alunos”, “discente”.

> Pegadinha FGV: a troca funciona fora do texto, mas não naquela frase. Releia o período inteiro com a palavra nova.
`,
          lacunas: [
            ['O juiz vai [[deferir]] o pedido, ou seja, aceitá-lo; mas vai [[diferir]] a data da audiência, ou seja, adiá-la.', ['desferir', 'aferir', 'divergir']],
            ['O edital saiu com erro na data: é preciso [[retificar]] o texto. Depois, o diretor vai [[ratificar]] a nova versão, confirmando-a.', ['gratificar', 'notificar', 'reificar']],
            ['Com o [[mandado]] de busca em mãos, o oficial procurou o vereador, cujo [[mandato]] termina em dezembro.', ['mandante', 'mandamento', 'demanda']],
            ['A [[sessão]] de julgamento começou tarde: a [[seção]] de protocolo estava sem rede, e a [[cessão]] do auditório por outro órgão ainda não tinha sido assinada.', ['sucessão', 'secessão', 'obsessão']],
            ['Em “Os tribunais abriram as portas à tecnologia”, “portas” está em sentido [[conotativo]]; em “O vigia abriu as portas às sete”, o sentido é [[denotativo]].', ['antônimo', 'parônimo', 'metalinguístico']],
            ['“Rede” de pesca e “rede” de computadores mostram uma só palavra com sentidos ligados entre si: é um caso de [[polissemia]].', ['paronímia', 'antonímia', 'sinonímia', 'hipérbole'], { titulo: 'Sentido das palavras' }],
          ],
        }),
        licao({
          titulo: 'Reescrita: reorganizar sem mudar o sentido', rotulo: 'Reescrita de períodos', incidencia: 'alta', edital: ['PT15', 'PT16'],
          dicas: ['Compare informação por informação: quem, o quê, quando, com que certeza.', 'Palavras pequenas, como “só” e “nem”, mudam tudo quando mudam de lugar.'],
          resumo: `
Uma boa reescrita muda a **forma** e mantém a **informação**.

## Mudanças que costumam manter o sentido
- **Ordem**: “Ontem o setor fechou” e “O setor fechou ontem”.
- **Voz**: “A perita **analisou** o disco” e “O disco **foi analisado** pela perita”. O auxiliar fica no tempo do verbo original.
- **Forma da oração**: “**Quando saiu**, avisou” e “**Ao sair**, avisou”.
- **Nome no lugar do verbo**: “Pediu **que revisassem** o texto” e “Pediu **a revisão** do texto”.

## Discurso direto e indireto
| Direto | Indireto |
| “Estou pronto.” | disse que estava pronto |
| “Terminei.” | disse que tinha terminado |
| “Voltarei amanhã.” | disse que voltaria no dia seguinte |
| “Assine aqui.” | pediu que assinasse ali |

## Mudanças que alteram o sentido
- “**Só** Ana leu a ata” (ninguém mais leu) e “Ana **só** leu a ata” (não fez mais nada).
- “**Nem todos** vieram” (alguns faltaram) e “**Ninguém** veio”.
- “**Alguma** pessoa” e “pessoa **alguma**” (nenhuma).

## Redundância
Repetir a ideia sem ganho: “há dois anos **atrás**”, “elo **de ligação**”, “encarar **de frente**”, “surpresa **inesperada**”, “planejar **antecipadamente**”.

## Ambiguidade
A frase aceita duas leituras. Causas comuns:
- **Seu, sua**: “Rui avisou Davi de que **seu** prazo acabou.” Prazo de quem?
- **Que** distante: “o filho do juiz **que** viajou”.
- **Gerúndio ou adjunto solto**: “Vi o guarda **saindo** do prédio.” Quem saía?

## Paralelismo
Itens coordenados pedem a mesma estrutura: “O plano prevê **reduzir** custos e **ampliar** o acesso”, e não “reduzir custos e a ampliação do acesso”.

> Pegadinha FGV: a reescrita está gramaticalmente perfeita, mas troca certeza por possibilidade ou todos por alguns.
`,
          lacunas: [
            ['Voz ativa: “A equipe corrigiu o erro”. Voz passiva: “O erro [[foi corrigido]] pela equipe”. Voz ativa: “A equipe corrigirá o erro”. Voz passiva: “O erro [[será corrigido]] pela equipe”.', ['era corrigido', 'tem corrigido', 'seria corrigido']],
            ['Discurso direto: Ela disse: “Volto amanhã”. Discurso indireto: Ela disse que [[voltaria]] no dia [[seguinte]].', ['voltara', 'voltasse', 'anterior']],
            ['“Há dez anos atrás” é exemplo de [[redundância]], porque “há” já indica tempo passado.', ['ambiguidade', 'elipse', 'ironia', 'catáfora']],
            ['“O gerente avisou o analista de que sua proposta venceu” é um caso de [[ambiguidade]]: a proposta pode ser de um ou do outro.', ['redundância', 'paralelismo', 'ironia', 'hipérbole']],
            ['Para manter o paralelismo: “O curso ensina a redigir atas, a revisar ofícios e a [[arquivar]] documentos”.', ['arquivando', 'arquivamento', 'arquivou', 'que arquive']],
            ['“Quando o prazo terminou, todos saíram” equivale, na forma reduzida, a “[[Terminado]] o prazo, todos saíram”.', ['Terminará', 'Terminaria', 'Terminava', 'Terminasse']],
          ],
        }),
        missao({
          titulo: 'Sentido, substituição e reescrita', rotulo: 'Reescrever sem errar', nivel: 'Difícil',
          dicas: ['Leia a frase nova sozinha e pergunte se ela informa o mesmo.', 'Tente achar uma segunda leitura para cada frase.'],
          questoes: [
            {
              licoes: [5],
              enunciado: 'Assinale a frase em que houve troca indevida entre parônimos.',
              alternativas: ['O ministro, jurista eminente, abriu o congresso.', 'O perito agiu com discrição e não comentou o caso.', 'O motorista infringiu a lei ao avançar o sinal.', 'O conselho vai ratificar o endereço, que saiu errado no aviso.', 'O juiz deferiu o pedido de prazo feito pela defesa.'],
              certa: 'D',
              porque: 'Se o endereço saiu errado, ele precisa ser corrigido, isto é, retificado. “Ratificar” significa confirmar. As demais estão corretas: “eminente” é ilustre, “discrição” é reserva, “infringir” é violar e “deferir” é conceder.',
            },
            {
              licoes: [6],
              enunciado: 'Quatro das frases a seguir admitem mais de uma leitura. Assinale a única que não é ambígua.',
              alternativas: ['O diretor conversou com o técnico em sua sala.', 'A pedido do diretor, o técnico revisou a planilha.', 'Conheci o filho do servidor que passou no concurso.', 'O guarda abordou o homem com um guarda-chuva.', 'Encontramos a secretária saindo do fórum.'],
              certa: 'B',
              porque: 'Na frase da planilha, fica claro quem pediu e quem revisou. Nas demais há dúvida: a sala pode ser do diretor ou do técnico, a aprovação pode ser do filho ou do servidor, o guarda-chuva pode estar com qualquer dos dois e quem saía do fórum pode ser a secretária ou quem a encontrou.',
            },
            {
              licoes: [6],
              enunciado: 'As frases a seguir apresentam redundância, à exceção de uma. Assinale-a.',
              alternativas: ['A comissão vai encarar de frente o problema dos prazos.', 'O elo de ligação entre os setores é a coordenadora.', 'O novo sistema foi uma surpresa inesperada para o público.', 'Convém planejar antecipadamente a mudança de sala.', 'O grupo retomou a reunião depois de um breve intervalo.'],
              certa: 'E',
              porque: '“Breve” acrescenta uma informação, porque um intervalo pode ser longo. Nas outras, o termo repete o que a palavra vizinha já diz: encarar é olhar de frente, elo já é ligação, surpresa é o que não se espera e planejar é pensar antes.',
            },
            {
              licoes: [6],
              enunciado: 'Assinale a opção em que a segunda frase altera o sentido da primeira.',
              alternativas: [
                'Só a diretora leu o parecer. / A diretora só leu o parecer.',
                'Concluída a votação, todos saíram. / Quando a votação foi concluída, todos saíram.',
                'O perito examinou os discos. / Os discos foram examinados pelo perito.',
                'É necessário que se revise o texto. / É necessária a revisão do texto.',
                'Com paciência, ela explicou o caso. / Ela explicou o caso pacientemente.',
              ],
              certa: 'A',
              porque: 'Em “Só a diretora leu”, ninguém mais leu. Em “A diretora só leu”, ela não fez outra coisa além de ler. As demais mudam apenas a forma: oração reduzida e desenvolvida, voz ativa e passiva, oração e nome equivalente, locução adverbial e advérbio.',
            },
            {
              licoes: [5],
              enunciado: 'Em cada opção, o verbo “fazer” foi substituído por outro mais específico. Assinale a opção em que a substituição é adequada ao contexto.',
              alternativas: ['O relator fez um discurso de dez minutos. / praticou', 'A construtora fez um prédio ao lado do fórum. / confeccionou', 'A moradora fez uma reclamação à ouvidoria. / apresentou', 'A câmara municipal fez uma lei sobre ruído. / proferiu', 'O perito fez o laudo em três dias. / decretou'],
              certa: 'C',
              porque: 'Reclamação se apresenta, se registra ou se formaliza. Nos outros casos, o verbo não combina com o objeto: discurso se profere, prédio se constrói, lei se elabora ou se aprova e laudo se redige ou se elabora.',
            },
            {
              licoes: [6],
              enunciado: 'O chefe disse ao analista: “Entregue o relatório hoje”. Ao passar a frase para o discurso indireto, com relato feito dias depois, a forma adequada é',
              alternativas: [
                'O chefe disse ao analista que entrega o relatório naquele dia.',
                'O chefe disse ao analista que entregasse o relatório naquele dia.',
                'O chefe disse ao analista que entregaria o relatório hoje.',
                'O chefe disse ao analista que entregou o relatório naquele dia.',
                'O chefe disse ao analista que tinha entregado o relatório na véspera.',
              ],
              certa: 'B',
              porque: 'O imperativo do discurso direto passa ao imperfeito do subjuntivo, “entregasse”, e “hoje” vira “naquele dia”. “Entregaria” corresponderia a “entregarei”. “Entregou” e “tinha entregado” transformam a ordem em relato de fato já ocorrido.',
            },
            {
              licoes: [5, 3],
              enunciado: ['Leia o trecho de uma crônica sobre informática.', '“Às três da manhã, a cidade dormia. Só o servidor do tribunal, esse insone de metal, continuava atendendo quem batia à sua porta.”', 'Sobre o trecho, é correto afirmar que'],
              alternativas: [
                '“esse insone de metal” antecipa um termo que ainda será citado.',
                '“a cidade dormia” está em sentido literal, pois informa um horário.',
                '“servidor” nomeia, sem outra leitura, um funcionário público.',
                '“insone” atribui a uma máquina um traço de ser vivo.',
                '“sua” se refere à cidade, dona da porta mencionada.',
              ],
              certa: 'D',
              porque: 'A expressão “de metal” mostra que o servidor é um computador, e “insone” lhe dá um traço de ser vivo: é personificação. O aposto retoma “servidor”, já citado. Quem dormia eram os moradores, não a cidade. O pronome “sua” se refere ao servidor.',
            },
            {
              licoes: [6],
              enunciado: 'Assinale a frase equivalente a “Nem todos os candidatos conferiram o gabarito antes de sair”.',
              alternativas: ['Todos os candidatos saíram antes de conferir o gabarito.', 'Nenhum candidato conferiu o gabarito antes de sair.', 'Todos os candidatos conferiram o gabarito ao sair.', 'Poucos candidatos conferiram o gabarito antes de sair.', 'Alguns candidatos não conferiram o gabarito antes de sair.'],
              certa: 'E',
              porque: 'Negar “todos” é dizer que pelo menos alguns não fizeram. A frase não informa que ninguém conferiu, nem que foram poucos os que conferiram: podem ter sido muitos. Trocar “nem todos” por “nenhum” é o erro mais comum.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Classes, verbos, período e pontuação', tituloCurto: 'Morfossintaxe',
      fases: [
        licao({
          titulo: 'Classes de palavras em uso', rotulo: 'Classes de palavras', incidencia: 'alta', edital: ['PT6'],
          dicas: ['A classe depende da frase, não da palavra solta.', 'Veja a que termo a palavra se liga: a um nome, a um verbo ou a outro termo?'],
          resumo: `
A classe de uma palavra se decide **na frase**. A mesma forma pode mudar de classe.

| Classe | Papel | Varia? |
| Substantivo | nomeia | sim |
| Adjetivo | caracteriza o substantivo | sim |
| Artigo | determina o substantivo | sim |
| Pronome | substitui ou acompanha o nome | em geral, sim |
| Numeral | indica quantidade ou ordem | alguns |
| Verbo | indica ação, estado ou fenômeno | sim |
| Advérbio | modifica verbo, adjetivo ou outro advérbio | não |
| Preposição | liga termos | não |
| Conjunção | liga orações ou termos | não |
| Interjeição | exprime emoção | não |

## Mudança de classe
- **Substantivação**: “O **jovem** saiu” (substantivo) e “O homem **jovem** saiu” (adjetivo). O artigo antes da palavra é a pista.
- **Bastante**: advérbio em “estudou bastante”; pronome em “bastantes livros” (muitos livros).
- **Meio**: advérbio em “meio tonta” (um pouco); numeral em “meia hora” (metade).
- **A**: artigo em “a sala”; pronome em “não a vi”; preposição em “fui a pé”.

## Locuções
- **Adjetiva**: “dia **de sol**” (ensolarado).
- **Adverbial**: “saiu **às pressas**” (apressadamente).

## Advérbio de opinião
Alguns advérbios mostram a avaliação de quem fala: “**Felizmente**, o prazo mudou”. Outros só informam modo, tempo ou lugar: “chegou **cedo**”. Os primeiros marcam a presença do autor no texto.

## Posição do adjetivo
Alguns adjetivos mudam de sentido conforme o lugar: “**grande** homem” (notável) e “homem **grande**” (alto); “**pobre** homem” (digno de pena) e “homem **pobre**” (sem dinheiro). Com outros, como “bonito”, muda só a ênfase.

> Pegadinha FGV: “muito” varia quando é pronome (“muitas pessoas”) e não varia quando é advérbio (“pessoas muito calmas”).
`,
          lacunas: [
            ['Em “Os bons estudam”, “bons” foi precedido de artigo e passou a funcionar como [[substantivo]].', ['adjetivo', 'advérbio', 'pronome', 'numeral']],
            ['A servidora estava [[meio]] cansada, pois já era uma hora e [[meia]] e ninguém havia almoçado.', ['meios', 'meias', 'metade']],
            ['Em “Eles falaram bastante”, “bastante” é [[advérbio]]; em “Eles fizeram bastantes perguntas”, “bastantes” é [[pronome]] indefinido.', ['substantivo', 'artigo', 'conjunção']],
            ['Em “Fui a pé”, “a” é [[preposição]]; em “Abri a sala”, “a” é [[artigo]]; em “Não a vi hoje”, “a” é [[pronome]].', ['numeral', 'conjunção', 'advérbio']],
            ['Em “Felizmente, o prazo foi prorrogado”, a primeira palavra mostra a opinião de quem fala sobre o fato e pertence à classe do [[advérbio]].', ['adjetivo', 'substantivo', 'verbo', 'pronome']],
            ['Em “noite de chuva”, “de chuva” é locução [[adjetiva]]; em “saiu às pressas”, “às pressas” é locução [[adverbial]].', ['prepositiva', 'conjuntiva', 'verbal']],
          ],
        }),
        licao({
          titulo: 'Tempos e modos verbais', rotulo: 'Tempos e modos', incidencia: 'média', edital: ['PT5'],
          dicas: ['Monte uma linha do tempo: o que aconteceu primeiro?', 'Depois de “se” e “quando” com ideia de futuro, o verbo muda de forma.'],
          resumo: `
## Modos
- **Indicativo**: apresenta o fato como certo.
- **Subjuntivo**: apresenta o fato como possível, desejado ou duvidoso.
- **Imperativo**: ordem, pedido ou conselho.

## Tempos do indicativo
| Tempo | Uso principal | Exemplo |
| Presente | hábito, verdade geral, fato atual | A Terra gira. |
| Pretérito perfeito | ação concluída | Li o edital. |
| Pretérito imperfeito | hábito ou ação em curso no passado | Eu lia todo dia. |
| Mais-que-perfeito | passado anterior a outro passado | Quando cheguei, ele já saíra (tinha saído). |
| Futuro do presente | fato posterior à fala | Lerei o edital. |
| Futuro do pretérito | futuro visto do passado | Disse que leria. |

O **presente histórico** narra o passado como se fosse agora: “Em 1888, a princesa assina a lei”.

## Outros usos do futuro do pretérito
- Hipótese: “Se pudesse, **iria**.”
- Polidez: “**Poderia** me ajudar?”
- Informação não garantida: “O réu **teria** fugido.”

## Correlação
- Se eu **puder** (futuro do subjuntivo), **irei** (futuro do presente).
- Se eu **pudesse** (imperfeito do subjuntivo), **iria** (futuro do pretérito).

## Formas que derrubam
| Verbo | Certo |
| ver | se eu **vir**, quando eles **virem** |
| vir | se eu **vier**, quando eles **vierem** |
| manter, deter, obter | se eu **mantiver**, **detiver**, **obtiver** |
| propor, dispor | se eu **propuser**, **dispuser** |
| intervir | ele **interveio**, eles **intervieram** |
| contradizer | ele **contradisse** |

Os derivados seguem o verbo de origem: “manter” segue “ter”, “propor” segue “pôr”, “intervir” segue “vir”.

> Pegadinha FGV: “se eu ver” e “quando ele manter” soam comuns na fala, mas a norma pede “se eu vir” e “quando ele mantiver”.
`,
          lacunas: [
            ['Quando você [[vir]] o diretor no corredor, entregue o ofício; quando ele [[vier]] à sala, peça a assinatura.', ['ver', 'vim', 'viesse']],
            ['Se a equipe [[mantiver]] o ritmo, o sistema [[ficará]] pronto em maio.', ['manter', 'manteria', 'ficaria']],
            ['Se eu [[tivesse]] tempo hoje, [[faria]] o curso completo.', ['tiver', 'tinha', 'fizesse']],
            ['O futuro do pretérito em “O acusado teria fugido” pode marcar [[incerteza]]: quem escreve não garante a informação.', ['ordem', 'hábito', 'repetição', 'conselho']],
            ['O pretérito [[imperfeito]] mostra ação habitual ou em curso no passado; o pretérito [[perfeito]] mostra ação concluída.', ['subjuntivo', 'imperativo', 'mais-que-perfeito']],
            ['O mediador [[interveio]] na discussão assim que as partes se [[desentenderam]].', ['interviu', 'intervim', 'desentendessem']],
          ],
        }),
        missao({
          titulo: 'Classes de palavras e verbos', rotulo: 'Palavras e verbos em uso', nivel: 'Médio',
          dicas: ['Pergunte a que palavra o termo destacado se refere.', 'Coloque os fatos em ordem antes de julgar o tempo verbal.'],
          questoes: [
            {
              licoes: [7],
              enunciado: 'Assinale a frase em que a palavra em maiúsculas funciona como substantivo.',
              alternativas: ['O DOENTE recusou o remédio amargo.', 'O rapaz DOENTE faltou à prova.', 'A criança continua DOENTE.', 'Cuidaram do cão DOENTE durante a noite.', 'Ele ficou DOENTE depois da viagem.'],
              certa: 'A',
              porque: 'Precedida de artigo e sem outro nome a que se ligue, “doente” nomeia a pessoa: é substantivo. Em “rapaz doente” e “cão doente”, caracteriza um substantivo. Depois de “continua” e “ficou”, também é adjetivo, porque atribui um estado ao sujeito.',
            },
            {
              licoes: [7],
              enunciado: 'Assinale a frase em que a palavra “muito” modifica um adjetivo.',
              alternativas: ['Choveu muito em João Pessoa.', 'Muito papel foi desperdiçado na obra.', 'A turma estudou muito para a prova.', 'O coral cantou muito bem.', 'O texto da ata ficou muito claro.'],
              certa: 'E',
              porque: '“Claro” é adjetivo, pois caracteriza “texto”, e “muito” o intensifica. Com “choveu” e “estudou”, modifica verbos. Em “muito bem”, modifica outro advérbio. Em “muito papel”, é pronome indefinido e acompanha um substantivo.',
            },
            {
              licoes: [8],
              enunciado: 'O futuro do pretérito tem usos variados. Assinale a opção em que o valor dessa forma verbal está corretamente indicado.',
              alternativas: [
                'Você poderia fechar a porta? / fato incerto, não confirmado',
                'Ela prometeu que voltaria cedo. / pedido feito com polidez',
                'O suspeito teria deixado o país. / informação que o autor não garante',
                'Se houvesse verba, compraríamos os livros. / fato já concluído',
                'Anos depois, ela seria eleita presidente. / ordem atenuada',
              ],
              certa: 'C',
              porque: '“Teria deixado” evita que o autor assuma a informação como certa, uso comum em notícias. “Poderia” é polidez, “voltaria” e “seria eleita” indicam futuro visto do passado, e “compraríamos” é hipótese que depende de uma condição.',
            },
            {
              licoes: [8],
              enunciado: 'Assinale a frase em que a forma verbal está de acordo com a norma-padrão.',
              alternativas: ['Se você ver o edital, confira o anexo.', 'Se a direção propuser outro prazo, aceitaremos.', 'Os fiscais interviram na obra parada.', 'Quando o sistema manter os dados, avise.', 'A testemunha se contradizeu no depoimento.'],
              certa: 'B',
              porque: '“Propor” segue “pôr”: se ela puser, se ela propuser. As demais formas corretas são “se você vir” (verbo ver), “intervieram” (como vieram), “mantiver” (como tiver) e “contradisse” (como disse).',
            },
            {
              licoes: [8],
              enunciado: 'Assinale a frase em que a forma verbal em maiúsculas indica ação anterior a outra ação passada.',
              alternativas: ['Quando cheguei, o porteiro ABRIU o portão.', 'O relator leu o voto e PEDIU licença.', 'Enquanto o técnico testava a rede, CHOVIA forte.', 'Quando a perita chegou, o réu já SAÍRA da sala.', 'O edital previa que a prova SERIA em janeiro.'],
              certa: 'D',
              porque: '“Saíra” está no mais-que-perfeito, equivale a “tinha saído” e indica fato anterior à chegada da perita, reforçado por “já”. “Abriu” e “pediu” vêm depois da outra ação, “chovia” é simultâneo ao teste e “seria” aponta para depois da previsão.',
            },
            {
              licoes: [7],
              enunciado: 'Assinale a frase em que o advérbio em maiúsculas revela a avaliação de quem escreve sobre o fato.',
              alternativas: ['O fórum abre DIARIAMENTE às oito horas.', 'A rede foi trocada ONTEM por outra equipe.', 'LAMENTAVELMENTE, o acervo se perdeu na enchente.', 'O relatório foi enviado ELETRONICAMENTE ao juiz.', 'A reunião ocorreu SIMULTANEAMENTE em três cidades.'],
              certa: 'C',
              porque: '“Lamentavelmente” não diz como o acervo se perdeu: mostra que o autor lamenta a perda. Os outros advérbios trazem dados sobre o fato: frequência (“diariamente”), tempo (“ontem”, “simultaneamente”) e meio (“eletronicamente”).',
            },
            {
              licoes: [7],
              enunciado: 'Assinale a opção em que a mudança de posição do adjetivo altera o seu significado.',
              alternativas: ['Um velho amigo me ligou. / Um amigo velho me ligou.', 'Fez uma linda apresentação. / Fez uma apresentação linda.', 'Enfrentou um difícil problema. / Enfrentou um problema difícil.', 'Deu uma rápida resposta. / Deu uma resposta rápida.', 'Viveu um triste episódio. / Viveu um episódio triste.'],
              certa: 'A',
              porque: '“Velho amigo” é amigo de longa data; “amigo velho” é amigo de idade avançada. Nos outros pares, o adjetivo mantém o significado e a troca de lugar muda no máximo a ênfase.',
            },
            {
              licoes: [8],
              enunciado: ['Leia o trecho e as afirmativas a seguir.', '“Em 1998, Dora mora em Campina Grande e estuda à noite. Um dia, recebe uma carta que mudará sua vida.”', 'I. As formas de presente narram fatos do passado.', 'II. A forma “mudará” indica fato posterior ao recebimento da carta.', 'III. Com os verbos no passado, uma versão adequada seria: “Em 1998, Dora morava em Campina Grande e estudava à noite. Um dia, recebeu uma carta que mudaria sua vida”.', 'Está correto o que se afirma em'],
              alternativas: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'E',
              porque: 'A data mostra que se trata de presente histórico, e o futuro aponta para depois da carta. Na versão no passado, o que era hábito vai para o imperfeito, o fato pontual vai para o perfeito e “mudará” passa a “mudaria”, futuro visto do passado.',
            },
          ],
        }),
        licao({
          titulo: 'Orações e termos do período', rotulo: 'Coordenação e subordinação', incidencia: 'média', edital: ['PT7', 'PT8'],
          dicas: ['Tente trocar a oração inteira por “isso”.', 'Teste o “que”: dá para trocar por “o qual”?'],
          resumo: `
**Coordenação** une partes de mesmo nível, sem que uma seja termo da outra. **Subordinação** encaixa uma parte dentro da outra. Isso vale para termos e para orações: em “leis e decretos”, os dois nomes estão coordenados; em “leis do estado”, “do estado” se subordina a “leis”.

## Coordenadas
| Tipo | Conectores |
| Aditiva | e, nem |
| Adversativa | mas, porém, contudo |
| Alternativa | ou, ora… ora |
| Conclusiva | logo, portanto |
| Explicativa | pois, porque (justifica o que se disse) |

O “e” pode ter valor adversativo: “Estudou muito, **e** não passou”.

## Subordinadas substantivas
Podem ser trocadas por **isso**. O “que” é **conjunção integrante**.
- Sujeito: “É preciso **que venhas**.”
- Objeto direto: “Sei **que vens**.”
- Objeto indireto: “Preciso **de que venhas**.”
- Complemento nominal: “Tenho medo **de que chova**.”
- Predicativo: “O problema é **que chove**.”
- Aposto: “Só quero isto: **que venhas**.”

## Subordinadas adjetivas
O “que” é **pronome relativo** e vale “o qual”.
- **Restritiva**, sem vírgula: “Os alunos **que estudaram** passaram.” Só uma parte.
- **Explicativa**, com vírgula: “Os alunos, **que estudaram**, passaram.” Todos.

## Subordinadas adverbiais
Indicam causa, consequência, condição, concessão, comparação, conformidade, finalidade, proporção ou tempo.

## Reduzidas
Vêm sem conector, com verbo no infinitivo, gerúndio ou particípio: “**Ao sair**, avise” equivale a “Quando sair, avise”.

## Onde está o sujeito
Ele pode vir depois do verbo: “Faltaram **dois livros**”. Com “haver” no sentido de existir não há sujeito: em “Há vagas”, “vagas” é objeto direto. Em “Precisa-se de técnicos”, o sujeito é indeterminado.

> Pegadinha FGV: “que” conjunção e “que” pronome na mesma questão. Trocou por “o qual”? É pronome. Trocou a oração por “isso”? É conjunção.
`,
          lacunas: [
            ['Em “Espero que o prazo mude”, a oração iniciada por “que” pode ser trocada por “isso”: é subordinada [[substantiva]], e o “que” é [[conjunção]] integrante.', ['adjetiva', 'adverbial', 'preposição'], { titulo: 'Período composto' }],
            ['Em “O servidor que revisou o texto saiu”, o “que” equivale a “o qual”: é [[pronome]] relativo e inicia oração subordinada [[adjetiva]].', ['conjunção', 'substantiva', 'adverbial'], { titulo: 'Período composto' }],
            ['A oração adjetiva [[explicativa]] vem entre vírgulas e se refere ao todo; a [[restritiva]] vem sem vírgulas e separa uma parte do grupo.', ['aditiva', 'conclusiva', 'alternativa'], { titulo: 'Período composto' }],
            ['Em “Não veio porque adoeceu”, a segunda oração é adverbial [[causal]]; em “Estudou tanto que passou”, a segunda oração é adverbial [[consecutiva]].', ['concessiva', 'condicional', 'comparativa']],
            ['Orações iniciadas por “mas” ou “porém” são coordenadas [[adversativas]]; as iniciadas por “logo” ou “portanto” são [[conclusivas]].', ['aditivas', 'alternativas', 'explicativas']],
            ['Em “É necessário revisar o texto”, a oração “revisar o texto” exerce a função de [[sujeito]].', ['objeto direto', 'predicativo', 'aposto', 'adjunto adverbial']],
          ],
        }),
        licao({
          titulo: 'Pontuação e efeitos de sentido', rotulo: 'Pontuação', incidencia: 'alta', edital: ['PT9'],
          dicas: ['Vírgula não marca respiração: marca estrutura.', 'Ache sujeito, verbo e complemento antes de julgar o sinal.'],
          resumo: `
## Onde a vírgula é proibida
- Entre sujeito e verbo: “Os autos da ação chegaram.”
- Entre verbo e complemento: “O juiz pediu os documentos.”
- Entre nome e complemento: “O acesso ao sistema caiu.”

## Onde a vírgula é usada
| Caso | Exemplo |
| Vocativo | **Rui**, venha cá. |
| Aposto explicativo | Ana, **a perita**, saiu. |
| Oração adjetiva explicativa | O Sol, **que é uma estrela**, brilha. |
| Adjunto adverbial deslocado | **No fim da tarde**, choveu. |
| Oração adverbial antes da principal | **Se chover**, avise. |
| Itens de uma lista | mesas, cadeiras e livros |
| Verbo omitido | Eu leio atas; ela, ofícios. |
| Expressão intercalada | O prazo, **por exemplo**, mudou. |
| Antes de “mas” e “porém” | Leu, mas não assinou. |

Com adjunto adverbial curto, como “ontem”, a vírgula é opcional.

## Antes do “e”
Em geral, não se usa. É usada quando os sujeitos são diferentes (“Ana leu, e Rui assinou”) ou quando o “e” tem valor de “mas”.

## Outros sinais
- **Ponto e vírgula**: separa partes que já têm vírgulas internas e itens de lista.
- **Dois-pontos**: anunciam citação, enumeração ou esclarecimento.
- **Travessões e parênteses**: isolam um comentário; o travessão dá mais destaque.
- **Aspas**: marcam citação, ironia ou termo estranho ao registro.
- **Reticências**: indicam interrupção ou ideia suspensa.

## Quando muda o sentido
- “Os peritos, **que viajaram**, assinaram” (todos viajaram) e “Os peritos **que viajaram** assinaram” (só alguns).
- “**Não, espere**” e “**Não espere**”.
- “Lia, **a diretora**, saiu” (Lia é a diretora) e “Lia, a diretora saiu” (alguém conta a Lia).

> Pegadinha FGV: sujeito longo seguido de vírgula. O tamanho não importa: entre sujeito e verbo, ela não entra.
`,
          lacunas: [
            ['Mesmo longo, o [[sujeito]] não pode ser separado do verbo por vírgula; já o [[vocativo]] deve sempre ser isolado por ela.', ['numeral', 'adjunto adverbial', 'artigo']],
            ['“Os alunos, que estudaram, passaram” afirma que [[todos]] passaram; sem as vírgulas, a frase afirma que só [[alguns]] passaram.', ['nenhum', 'ninguém', 'qualquer']],
            ['Em “O decreto trata dos casos gerais; a portaria, dos particulares”, a vírgula marca a [[omissão]] do verbo “trata”.', ['repetição', 'enumeração', 'negação', 'inversão']],
            ['Os [[dois-pontos]] anunciam uma enumeração, uma citação ou um esclarecimento; o [[ponto e vírgula]] separa partes que já têm vírgulas internas.', ['asterisco', 'apóstrofo', 'parênteses']],
            ['Em “No mês passado, o setor mudou de sala”, a vírgula isola um [[adjunto adverbial]] deslocado para o início.', ['vocativo', 'aposto', 'sujeito', 'objeto direto']],
            ['As [[aspas]] podem marcar citação ou palavra usada com ironia; as [[reticências]] indicam interrupção ou suspensão da ideia.', ['vírgulas', 'barras', 'chaves']],
          ],
        }),
        missao({
          titulo: 'Período composto e pontuação', rotulo: 'Período e pontuação', nivel: 'Difícil',
          dicas: ['Separe as orações e ache o verbo de cada uma.', 'Leia a frase com e sem a vírgula. O grupo de que se fala mudou?'],
          questoes: [
            {
              licoes: [10],
              enunciado: 'Assinale a frase pontuada de acordo com a norma-padrão.',
              alternativas: ['Os processos do setor antigo, foram levados ao depósito.', 'A diretora informou, que o prazo acabou.', 'Carlos venha assinar a ata da reunião.', 'O perito analisou, três discos rígidos.', 'Na semana passada, a equipe trocou o servidor.'],
              certa: 'E',
              porque: 'A vírgula isola o adjunto adverbial de tempo antecipado. As outras frases erram: a primeira separa sujeito e verbo, a segunda e a quarta separam verbo e objeto direto, e a terceira deixa sem vírgula o vocativo “Carlos”.',
            },
            {
              licoes: [10, 9],
              enunciado: 'Assinale a frase em que a retirada de todas as vírgulas mantém a correção gramatical, mas altera o sentido.',
              alternativas: ['Ontem, o fórum fechou mais cedo.', 'Em agosto, haverá nova inspeção.', 'Os analistas, que fizeram o curso, receberão certificado.', 'À tarde, o atendimento será remoto.', 'Amanhã, todos receberão a nova senha.'],
              certa: 'C',
              porque: 'Com vírgulas, todos os analistas fizeram o curso e todos receberão certificado. Sem elas, a oração passa a restritiva, e só receberá quem fez o curso. Nas demais, a vírgula isola um adjunto adverbial curto, e retirá-la não muda a informação.',
            },
            {
              licoes: [9],
              enunciado: 'Assinale a frase em que a palavra “que” introduz oração com função de objeto direto.',
              alternativas: ['O livro que comprei chegou ontem.', 'A perita afirmou que o arquivo foi alterado.', 'É provável que a sessão termine tarde.', 'Falou tão baixo que ninguém ouviu.', 'Tenho certeza de que o prazo mudou.'],
              certa: 'B',
              porque: 'A perita afirmou algo: “isso”, que é o objeto direto de “afirmou”. Em “o livro que comprei”, o “que” é pronome relativo. Em “é provável que…”, a oração é sujeito. “Tão… que” indica consequência, e “certeza de que” pede complemento nominal.',
            },
            {
              licoes: [9, 4],
              enunciado: 'A conjunção “e” pode ter valor adversativo. Assinale a frase em que isso ocorre.',
              alternativas: ['O juiz leu e assinou a decisão.', 'Compraram cadeiras e mesas novas.', 'A rede caiu, e o atendimento parou.', 'Estudou o mês inteiro, e não se lembrou de nada.', 'Ela redige e revisa os próprios textos.'],
              certa: 'D',
              porque: 'Quem estuda o mês inteiro deveria se lembrar da matéria. Há quebra de expectativa, e o “e” pode ser trocado por “mas”. Nas outras frases, a conjunção soma ações ou objetos. Em “a rede caiu, e o atendimento parou”, a segunda ideia é resultado esperado da primeira.',
            },
            {
              licoes: [9, 6],
              enunciado: 'Observe a frase: “Ao perceber a falha, a analista suspendeu a rotina”. Assinale a opção em que a oração reduzida foi desenvolvida sem mudança de sentido.',
              alternativas: ['Quando percebeu a falha, a analista suspendeu a rotina.', 'Embora percebesse a falha, a analista suspendeu a rotina.', 'Para que percebesse a falha, a analista suspendeu a rotina.', 'Caso percebesse a falha, a analista suspenderia a rotina.', 'Conforme percebeu a falha, a analista suspendia a rotina.'],
              certa: 'A',
              porque: '“Ao” seguido de infinitivo indica tempo e corresponde a “quando”. “Embora” criaria concessão e “para que”, finalidade. “Caso” transformaria um fato em hipótese. Na última, “suspendia” muda uma ação única para ação em curso ou habitual.',
            },
            {
              licoes: [10],
              enunciado: ['Leia o trecho e as afirmativas a seguir.', '“O projeto teve três fases: análise, construção e testes. A primeira, a mais curta, durou dois meses; a segunda, seis.”', 'I. Os dois-pontos introduzem uma enumeração.', 'II. A vírgula depois de “a segunda” separa o sujeito do verbo e constitui erro.', 'III. O ponto e vírgula separa orações que já contêm vírgulas internas.', 'Está correto o que se afirma em'],
              alternativas: ['I, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I e III, apenas.', 'I, II e III.'],
              certa: 'D',
              porque: 'Os dois-pontos anunciam as três fases, e o ponto e vírgula organiza orações que já têm vírgulas. A vírgula depois de “a segunda” está correta: ela marca a omissão do verbo “durou”, que o leitor recupera da oração anterior.',
            },
            {
              licoes: [9],
              enunciado: 'Assinale a frase em que o termo em maiúsculas exerce a função de sujeito.',
              alternativas: ['O porteiro recebeu DOIS PACOTES pela manhã.', 'Restam POUCAS VAGAS no curso de redação.', 'Havia MUITAS DÚVIDAS sobre o edital.', 'Precisa-se DE ANALISTAS com experiência.', 'A banca entregou AS PROVAS aos fiscais.'],
              certa: 'B',
              porque: '“Restam” está no plural porque concorda com “poucas vagas”, sujeito que vem depois do verbo. “Haver” no sentido de existir não tem sujeito, e “muitas dúvidas” é objeto direto, como “dois pacotes” e “as provas”. “De analistas” é objeto indireto.',
            },
            {
              licoes: [4, 9],
              enunciado: ['Associe cada oração em maiúsculas à sua classificação.', '1. Concessiva', '2. Final', '3. Condicional', '( ) Fale devagar A FIM DE QUE TODOS ANOTEM.', '( ) MESMO QUE CHOVA, haverá plantão.', '( ) A senha só muda SE O USUÁRIO PEDIR.', '( ) POR MAIS QUE TENTASSE, não abria o arquivo.', 'A relação correta, na ordem apresentada, é'],
              alternativas: ['1 – 2 – 3 – 1.', '2 – 3 – 1 – 3.', '2 – 1 – 3 – 1.', '3 – 1 – 2 – 1.', '2 – 1 – 3 – 3.'],
              certa: 'C',
              porque: '“A fim de que” indica finalidade. “Mesmo que” e “por mais que” apresentam um obstáculo que não impede o resultado, o que é concessão. “Se” introduz a condição para a senha mudar. Quem marca “por mais que” como condição ignora que a tentativa de fato ocorreu.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Concordância, regência, crase e colocação', tituloCurto: 'Norma-padrão',
      fases: [
        licao({
          titulo: 'Concordância verbal e nominal', rotulo: 'Concordância', incidencia: 'média', edital: ['PT10'],
          dicas: ['Ache o núcleo do sujeito, mesmo que ele venha depois do verbo.', 'Alguns verbos não têm sujeito. Lembre quais são.'],
          resumo: `
## Regra geral
O verbo concorda com o **núcleo do sujeito**, onde quer que ele esteja: “**Chegaram** ontem os novos **monitores**”; “A **lista** dos aprovados **saiu**”.

## Verbos sem sujeito
- **Haver** no sentido de existir: “**Havia** muitos erros.”
- **Fazer** com tempo decorrido: “**Faz** dois anos.”
- O auxiliar também fica no singular: “**Deve haver** falhas”; “**Vai fazer** dez dias”.

**Existir**, **faltar**, **restar** e **ocorrer** têm sujeito: “**Devem existir** falhas”; “**Faltam** dois dias”.

## Verbo com “se”
| Verbo | Concordância | Exemplo |
| Pede objeto direto (voz passiva) | com o sujeito | **Vendem-se** livros. |
| Pede preposição (sujeito indeterminado) | sempre no singular | **Precisa-se** de livros. **Trata-se** de fatos. |

## Casos especiais
- **A maioria de, parte de** + plural: singular ou plural. “A maioria dos votos **chegou** (ou **chegaram**) tarde.”
- **Mais de um**: verbo no singular. “Mais de um juiz **votou**.”
- **Sujeito composto antes do verbo**: plural. Depois do verbo: plural ou concordância com o mais próximo.
- **Pronomes de tratamento**: 3ª pessoa. “Vossa Senhoria **enviou seu** parecer.”

## Nominal
- **Anexo, incluso, obrigado, mesmo, próprio, quite**: concordam. “Seguem **anexas** as cartas”; “Ela disse: muito **obrigada**”.
- **Em anexo**: não varia.
- **Menos** e **alerta** (advérbio): não variam. “Menas” não existe.
- **É proibido, é necessário, é permitido**: só variam se houver artigo ou outro determinante. “É proibid**o** fumaça”; “É proibid**a** **a** fumaça”.
- **Bastante** varia quando equivale a “muitos”: “**bastantes** motivos”.

> Pegadinha FGV: “houveram problemas” e “tratam-se de casos”. Os dois verbos ficam no singular: “houve problemas” e “trata-se de casos”.
`,
          lacunas: [
            ['[[Faz]] dois anos que o sistema mudou, e ainda [[há]] erros no cadastro.', ['Fazem', 'hão', 'houveram']],
            ['Ainda [[restam]] cinco vagas no curso, mas só [[resta]] uma no turno da tarde.', ['restar', 'restamos', 'restarem']],
            ['[[Vendem-se]] computadores usados, mas [[precisa-se]] de autorização para a compra.', ['Vende-se', 'precisam-se', 'necessitam-se']],
            ['Seguem [[anexas]] as planilhas; o relatório também está [[anexo]] à mensagem.', ['anexa', 'anexos', 'em anexos']],
            ['“É [[necessária]] a revisão do texto”, disse a diretora, que também avisou: “É [[proibido]] entrada de estranhos”.', ['necessário', 'proibida', 'necessárias', 'proibidos']],
            ['Já [[devia]] haver muitos pedidos na fila quando [[chegaram]] os novos atendentes.', ['deviam', 'chegou', 'devíamos']],
          ],
        }),
        licao({
          titulo: 'Regência verbal e nominal', rotulo: 'Regência', incidencia: 'alta', edital: ['PT11'],
          dicas: ['Pergunte ao verbo: quem faz isso, faz o quê ou a quê?', 'A preposição não some quando aparece o “que”.'],
          resumo: `
**Regência** é a relação entre um verbo ou nome e o seu complemento: com ou sem preposição, e qual.

## Verbos mais cobrados
| Verbo | Sentido | Complemento |
| assistir | ver, presenciar | **a**: assisti **ao** filme |
| aspirar | desejar | **a**: aspira **ao** cargo |
| aspirar | respirar | direto: aspirou **o** pó |
| obedecer | cumprir | **a**: obedeça **às** normas |
| preferir | escolher | uma coisa **a** outra |
| implicar | acarretar | direto: implica **custos** |
| chegar, ir | deslocar-se | **a**: cheguei **ao** fórum |
| agradecer, pagar, perdoar | coisa / pessoa | coisa direta, **a** pessoa |
| informar, avisar | comunicar | alguém **de** algo ou algo **a** alguém |

**Esquecer** e **lembrar**: “esqueci **o** prazo” ou “esqueci-**me do** prazo”. O pronome e a preposição andam juntos.

Há pontos em que as gramáticas divergem. “Visar” no sentido de ter como meta pede “a” na regra tradicional, mas o uso sem preposição já é aceito por muitos. “Implicar em” é comum, porém evitado na norma-padrão. A FGV tende a cobrar a regra tradicional.

## O, a ou lhe?
- **O, a, os, as** substituem complemento **sem** preposição: “Vi o réu” vira “Vi-**o**”.
- **Lhe, lhes** substituem complemento com “a”, em geral pessoa: “Agradeci ao réu” vira “Agradeci-**lhe**”.
- **Assistir** (ver) e **aspirar** (desejar) não aceitam “lhe”: “assisti **a ele**”.

## Com pronome relativo
A preposição do verbo vai para antes do relativo: “o cargo **a que** aspiro”; “o livro **de que** gosto”; “a pessoa **em quem** confio”.

## Nomes
acesso **a**, alheio **a**, apto **a** ou **para**, ciente **de**, compatível **com**, favorável **a**, imune **a**, preferível **a**, residente **em**.

> Pegadinha FGV: “prefiro mais isto do que aquilo”. O certo é “prefiro isto **a** aquilo”, sem “mais” e sem “do que”.
`,
          lacunas: [
            ['Prefiro o texto curto [[ao]] texto longo.', ['do que o', 'que o', 'com o', 'pelo']],
            ['No sentido de acarretar, “implicar” é transitivo [[direto]]; no sentido de ver, “assistir” é transitivo [[indireto]].', ['reflexivo', 'impessoal', 'defectivo']],
            ['Obedecemos [[às]] normas e assistimos [[ao]] julgamento até o fim.', ['as', 'nas', 'aos', 'pelo']],
            ['O cargo [[a que]] ela aspira exige experiência, e o documento [[de que]] ela precisa está na pasta.', ['que', 'em que', 'com que', 'o qual']],
            ['O perito não cumpriu o prazo porque [[se esqueceu]] dele, mas [[lembrou]] o nome da testemunha.', ['esqueceu', 'se lembrou', 'recordou-se']],
            ['O acesso [[ao]] sistema deve ser compatível [[com]] o cargo, e o servidor precisa estar ciente [[de]] suas obrigações.', ['no', 'sobre', 'por']],
          ],
        }),
        missao({
          titulo: 'Concordância e regência', rotulo: 'Concordar e reger', nivel: 'Médio',
          dicas: ['Passe a frase para a ordem direta.', 'Monte o verbo com o complemento antes de olhar o “que”.'],
          questoes: [
            {
              licoes: [11],
              enunciado: 'Assinale a frase em que a concordância verbal está de acordo com a norma-padrão.',
              alternativas: ['Fazem três meses que o edital saiu.', 'Houveram muitas falhas no servidor.', 'Devem existir soluções mais simples.', 'Tratam-se de casos isolados.', 'Chegou ontem os novos computadores.'],
              certa: 'C',
              porque: '“Existir” tem sujeito, “soluções mais simples”, e leva o auxiliar ao plural. “Fazer” com tempo decorrido e “haver” no sentido de existir ficam no singular. “Tratar-se de” tem sujeito indeterminado e não varia. Em “chegou os computadores”, o sujeito está no plural e pede “chegaram”.',
            },
            {
              licoes: [11],
              enunciado: 'Na frase “Podem existir erros no relatório, e existem prazos a cumprir”, o verbo “existir” foi trocado por “haver” nas duas ocorrências. A forma correta é',
              alternativas: ['Pode haver erros no relatório, e há prazos a cumprir.', 'Podem haver erros no relatório, e há prazos a cumprir.', 'Podem haver erros no relatório, e hão prazos a cumprir.', 'Pode haver erros no relatório, e hão prazos a cumprir.', 'Pode haverem erros no relatório, e há prazos a cumprir.'],
              certa: 'A',
              porque: '“Haver” no sentido de existir não tem sujeito e fica na 3ª pessoa do singular. Ele transmite essa característica ao auxiliar, por isso “pode haver”. “Erros” e “prazos” são objetos diretos e não comandam a concordância.',
            },
            {
              licoes: [11],
              enunciado: 'Assinale a frase em que a concordância nominal está de acordo com a norma-padrão.',
              alternativas: ['Seguem anexo as cópias do contrato.', 'É proibido a entrada de estranhos.', 'A secretária disse “muito obrigado” a todos.', 'As servidoras mesmas revisaram o texto.', 'Havia menas pessoas na fila hoje.'],
              certa: 'D',
              porque: '“Mesmas” concorda com “servidoras”. As outras deveriam ser “seguem anexas as cópias”, “é proibida a entrada” (há artigo), “muito obrigada”, na fala de uma mulher, e “menos pessoas”, já que “menos” não varia.',
            },
            {
              licoes: [12],
              enunciado: 'Assinale a frase em que a regência verbal está de acordo com a norma-padrão.',
              alternativas: ['Assistimos o julgamento pela internet.', 'Prefiro trabalhar cedo do que sair tarde.', 'O servidor obedeceu o regulamento.', 'Chegamos no fórum às oito horas.', 'A mudança de sede implica novos gastos.'],
              certa: 'E',
              porque: '“Implicar” no sentido de acarretar pede complemento sem preposição. As demais deveriam ser “assistimos ao julgamento”, “prefiro trabalhar cedo a sair tarde”, “obedeceu ao regulamento” e “chegamos ao fórum”.',
            },
            {
              licoes: [12],
              enunciado: 'Assinale a frase em que o pronome relativo foi empregado de acordo com a norma-padrão.',
              alternativas: ['Este é o documento que eu preciso.', 'Conheço a pessoa a quem você se referiu.', 'O filme que assistimos foi longo.', 'A vaga que ela aspira é em João Pessoa.', 'O projeto que confiamos foi aprovado.'],
              certa: 'B',
              porque: 'Quem se refere, refere-se a alguém: “a pessoa a quem você se referiu”. Nas outras, falta a preposição que o verbo exige: “de que eu preciso”, “a que assistimos”, “a que ela aspira” e “em que confiamos”.',
            },
            {
              licoes: [12],
              enunciado: 'Em cada opção, o complemento do verbo foi trocado por um pronome. Assinale a opção em que a troca está correta.',
              alternativas: [
                'A diretora agradeceu aos servidores. / A diretora lhes agradeceu.',
                'O oficial encontrou a testemunha. / O oficial lhe encontrou.',
                'O juiz ouviu os peritos. / O juiz lhes ouviu.',
                'O técnico obedeceu ao gerente. / O técnico o obedeceu.',
                'A equipe concluiu a migração. / A equipe lhe concluiu.',
              ],
              certa: 'A',
              porque: 'Agradece-se a alguém, e “lhes” substitui a pessoa com preposição “a”. “Encontrar”, “ouvir” e “concluir” pedem complemento sem preposição, e o certo é “a encontrou”, “os ouviu” e “a concluiu”. “Obedecer” pede “a”, logo “lhe obedeceu”.',
            },
            {
              licoes: [11],
              enunciado: ['Analise as afirmativas a seguir sobre concordância verbal.', 'I. Em “A maioria dos candidatos chegou cedo”, o verbo também poderia estar no plural.', 'II. A frase “Aluga-se salas no centro” está de acordo com a norma-padrão.', 'III. Em “Mais de um servidor pediu férias”, o singular do verbo está correto.', 'Está correto o que se afirma em'],
              alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I e III, apenas.'],
              certa: 'E',
              porque: 'Com “a maioria de” seguida de plural, o verbo pode ficar no singular ou no plural. “Mais de um” leva o verbo ao singular. Já “alugar” pede objeto direto: com o “se” apassivador, “salas” é o sujeito, e o correto é “alugam-se salas”.',
            },
            {
              licoes: [12],
              enunciado: 'O analista Davi redige um aviso aos usuários sobre uma parada do sistema. De acordo com a regência tradicional do verbo “informar”, ele deve escrever',
              alternativas: ['Informamos aos usuários de que haverá parada do sistema.', 'Informamos os usuários de que haverá parada do sistema.', 'Informamos aos usuários sobre a parada do sistema.', 'Informamos-lhes da parada do sistema.', 'Informamos os usuários a parada do sistema.'],
              certa: 'B',
              porque: '“Informar” pede dois complementos, um sem e outro com preposição: informar alguém de algo ou informar algo a alguém. Nas outras opções, os dois complementos têm preposição (“aos… de que”, “aos… sobre”, “lhes… da”) ou nenhum deles tem (“os usuários a parada”).',
            },
          ],
        }),
        licao({
          titulo: 'Acento grave e posição do pronome átono', rotulo: 'Crase e colocação pronominal', incidencia: 'alta', edital: ['PT12', 'PT13'],
          dicas: ['Troque a palavra feminina por uma masculina e veja o que aparece.', 'Procure uma palavra que atraia o pronome para perto dela.'],
          resumo: `
## Crase
É a fusão da preposição **a** com o artigo **a**, com **aquele(s), aquela(s), aquilo** ou com o **a** de “a qual”.

**Teste**: troque por palavra masculina. Se der “ao”, há crase: “Fui **à** sala” (fui **ao** salão).

| Ocorre | Exemplo |
| Verbo ou nome que pede “a” + feminino com artigo | obedeça **à** lei |
| Horas | **às** nove horas, **à** uma hora |
| Locuções femininas | **à** noite, **às** vezes, **à** procura de, **à** medida que |
| Com “aquele” | refiro-me **àquele** caso |

| Não ocorre | Exemplo |
| Antes de masculino | a pé, a prazo |
| Antes de verbo | a partir de |
| Antes de pronome pessoal, “esta”, “cada”, “toda” | a ela, a toda hora |
| Antes de Vossa Senhoria, Vossa Excelência | a Vossa Senhoria |
| Entre palavras repetidas | cara a cara |
| “a” no singular + plural | a pessoas |
| Depois de outra preposição | para as dez, desde as oito |

**Opcional**: antes de possessivo feminino no singular (“a/à minha sala”), de nome de mulher (“a/à Lia”) e depois de “até”.

**Lugares**: “volto **da** Bahia”, vou **à** Bahia. “Volto **de** Brasília”, vou **a** Brasília. Com qualificação, há crase: “**à** Brasília dos anos 60”.

**Casa** (a própria) não leva crase: “voltei a casa”. Se vier determinada, leva: “fui **à** casa de Rui”.

**O acento pode mudar o sentido**: em “pintou **a** mão”, a mão recebeu tinta; em “pintou **à** mão”, a mão foi o meio usado.

## Colocação pronominal
- **Próclise** (antes do verbo): com palavra que atrai. São elas: negativas, advérbios sem vírgula, relativos, indefinidos, interrogativos e conjunções subordinativas. “**Não me** viu”; “**quando se** abriu”.
- **Ênclise** (depois): no início do período. “**Enviaram-me** a ata.”
- **Mesóclise** (no meio): futuro do presente ou do pretérito, sem palavra que atraia. “**Dir-se-á**.”

Nunca use ênclise com futuro (“enviarei-lhe”) nem com particípio (“tinha enviado-me”).

**Ajustes**: verbo em R, S ou Z perde a letra e recebe **-lo** (“ouvi-lo”, “fê-lo”); verbo em som nasal recebe **-no** (“viram-no”).

> Pegadinha FGV: “à partir de”. Antes de verbo não há artigo, então não há crase: “a partir de”.
`,
          lacunas: [
            ['O atendimento vai das oito [[às]] doze horas, de segunda [[a]] sexta-feira.', ['à', 'as', 'há']],
            ['O servidor foi [[à]] Bahia de férias e depois voltou [[a]] Brasília.', ['há', 'às', 'as']],
            ['Entreguei os autos [[àquele]] oficial e expliquei o caso [[a]] ela.', ['aquele', 'à', 'às']],
            ['Não [[me enviaram]] o link. [[Enviar-me-ão]] o arquivo amanhã.', ['enviaram-me', 'Me enviarão', 'Enviarão-me']],
            ['As palavras negativas atraem o pronome para antes do verbo, posição chamada [[próclise]]. Já em “Entregaram-me o crachá”, o pronome vem depois do verbo: é [[ênclise]].', ['mesóclise', 'elipse', 'anáfora']],
            ['Em “sair [[às pressas]]”, há acento por ser locução feminina; em “ficar [[cara a cara]]”, não há, porque as palavras se repetem.', ['as pressas', 'cara à cara', 'à pressas']],
          ],
        }),
        missao({
          titulo: 'Crase, colocação e norma-padrão', rotulo: 'Crase e colocação', nivel: 'Difícil',
          dicas: ['Faça o teste do masculino em cada caso.', 'Início de período, palavra que atrai ou futuro? Decida nessa ordem.'],
          questoes: [
            {
              licoes: [13],
              enunciado: 'Assinale a frase em que o acento indicativo de crase foi empregado corretamente.',
              alternativas: ['O novo prazo vale à partir de segunda-feira.', 'A audiência começou ao meio-dia e terminou à uma hora.', 'Entregue o ofício à Vossa Excelência.', 'O réu respondeu à todas as perguntas.', 'Os técnicos ficaram frente à frente.'],
              certa: 'B',
              porque: 'A indicação de horas leva crase: “à uma hora”, como “ao meio-dia”. Não há crase antes de verbo (“a partir”), antes de Vossa Excelência, antes de “todas”, que não vem precedida de artigo, nem entre palavras repetidas (“frente a frente”).',
            },
            {
              licoes: [13],
              enunciado: 'Assinale a frase em que o acento grave pode ser retirado sem erro e sem mudança de sentido.',
              alternativas: ['Os servidores assistiram à sessão em silêncio.', 'O fórum fecha às dezoito horas.', 'A nota se refere àquela decisão.', 'Encaminhei o texto à minha chefe.', 'Saíram à procura de um tabelião.'],
              certa: 'D',
              porque: 'Antes de possessivo feminino no singular, o artigo é opcional, e a crase também. Nas demais, o acento é exigido: pela regência de “assistir” com “a sessão”, pela indicação de horas, pela fusão com “aquela” e pela locução feminina “à procura de”.',
            },
            {
              licoes: [13],
              enunciado: ['Observe a frase a seguir.', '“O servidor foi ____ João Pessoa, entregou o laudo ____ desembargadora e voltou ____ trabalhar no dia seguinte.”', 'A sequência que preenche corretamente as lacunas é'],
              alternativas: ['à – à – a.', 'a – a – à.', 'a – à – a.', 'à – a – à.', 'a – à – à.'],
              certa: 'C',
              porque: 'Volta-se “de” João Pessoa, sem artigo, então se vai “a” João Pessoa. Entrega-se algo “ao desembargador”, o que mostra a crase em “à desembargadora”. Antes do verbo “trabalhar” só há preposição, sem artigo.',
            },
            {
              licoes: [13],
              enunciado: 'Assinale a frase em que a colocação do pronome átono está de acordo com a norma-padrão.',
              alternativas: ['Ninguém nos avisou da mudança de sala.', 'Não informaram-me o novo endereço.', 'Me pediram uma cópia do parecer.', 'Enviarei-lhe a minuta amanhã.', 'O documento que entregaram-me está incompleto.'],
              certa: 'A',
              porque: '“Ninguém” é pronome indefinido e atrai “nos” para antes do verbo. “Não” e o relativo “que” também exigem próclise: “não me informaram” e “que me entregaram”. Não se inicia período com pronome átono, e o futuro não aceita ênclise: “enviar-lhe-ei”.',
            },
            {
              licoes: [13, 12],
              enunciado: 'Em cada opção, o termo em maiúsculas foi trocado por um pronome. Assinale a opção em que a forma resultante está correta.',
              alternativas: ['Convém revisar OS TEXTOS. / Convém revisar-lhes.', 'Os técnicos testaram A REDE. / Os técnicos testaram-a.', 'A comissão fez O SORTEIO. / A comissão fê-no.', 'Nunca vimos ESSE ERRO. / Nunca vimo-lo.', 'É preciso ouvir AS TESTEMUNHAS. / É preciso ouvi-las.'],
              certa: 'E',
              porque: '“Ouvir” perde o R e recebe “las”. As outras deveriam ser “revisá-los”, porque o complemento não tem preposição, “testaram-na”, por causa do som nasal, “fê-lo”, porque o verbo termina em Z, e “nunca o vimos”, porque “nunca” atrai o pronome.',
            },
            {
              licoes: [13, 11, 12],
              enunciado: 'Assinale a única frase inteiramente de acordo com a norma-padrão.',
              alternativas: ['Haviam muitos pedidos, e a equipe se referiu a eles.', 'Assistiu-se a três palestras, mas não avisaram-nos da quarta.', 'Faz dois meses que nos pediram acesso àquela pasta.', 'Seguem anexo as atas a que o juiz se referiu.', 'É necessário a presença de quem assistiu à reunião.'],
              certa: 'C',
              porque: '“Faz” é impessoal, “que” atrai “nos”, e “acesso a” se funde com “aquela”. As outras têm um erro cada: “havia muitos pedidos”, “não nos avisaram”, “seguem anexas as atas” e “é necessária a presença”.',
            },
            {
              licoes: [13],
              enunciado: ['Compare as frases a seguir.', 'I. O oficial bateu à porta.', 'II. O oficial bateu a porta.', 'Sobre elas, é correto afirmar que'],
              alternativas: [
                'têm o mesmo sentido, porque o acento é opcional nesse caso.',
                'em I, “porta” é o objeto direto do verbo “bater”.',
                'em II, o oficial pede para entrar no imóvel.',
                'em I, ele chama por alguém; em II, ele fecha a porta com força.',
                'em II, falta o acento, já que “porta” é palavra feminina.',
              ],
              certa: 'D',
              porque: '“Bater à porta” é bater junto dela para ser atendido. “Bater a porta”, com objeto direto, é fechá-la com força. O acento, portanto, muda o sentido e não é opcional. Ser palavra feminina não basta para haver crase: é preciso também a preposição.',
            },
            {
              licoes: [13],
              enunciado: ['Assinale V para a afirmativa verdadeira e F para a falsa.', '( ) Em “Far-se-á nova perícia”, a mesóclise se explica pelo verbo no futuro em início de período.', '( ) Em “Quando se iniciou a sessão, todos se calaram”, a conjunção “quando” justifica o primeiro “se” antes do verbo.', '( ) Em “Voltaram à casa dos avós”, o acento está correto porque a palavra “casa” está determinada.', 'As afirmativas são, respectivamente,'],
              alternativas: ['V – V – V.', 'V – V – F.', 'V – F – V.', 'F – V – V.', 'F – F – V.'],
              certa: 'A',
              porque: 'No início do período, com verbo no futuro, não cabem próclise nem ênclise: resta a mesóclise. “Quando” é conjunção subordinativa e atrai o pronome. “Casa” no sentido de lar próprio dispensa o artigo, mas, determinada por “dos avós”, aceita artigo e crase.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Ortografia, formalidade e redação oficial', tituloCurto: 'Redação oficial',
      fases: [
        licao({
          titulo: 'Ortografia oficial e acentuação', rotulo: 'Ortografia', incidencia: 'média', edital: ['PT3'],
          dicas: ['Troque o termo por um equivalente e veja se a frase ainda funciona.', 'No hífen, compare a última letra do prefixo com a primeira da palavra.'],
          resumo: `
## Porquês
| Forma | Quando usar | Exemplo |
| por que | “por qual motivo” ou “pelo qual” | Não sei **por que** saiu. |
| por quê | o mesmo sentido, no fim da frase | Saiu **por quê**? |
| porque | “já que”, “pois” | Saiu **porque** quis. |
| porquê | substantivo, com artigo | Explique **o porquê**. |

## Pares que confundem
- **mal** (contrário de bem) e **mau** (contrário de bom).
- **mas** (porém) e **mais** (quantidade).
- **há** (tempo passado) e **a** (tempo futuro ou distância): “**há** dois dias”, “daqui **a** dois dias”.
- **a fim de** (para) e **afim** (semelhante).
- **acerca de** (sobre), **cerca de** (aproximadamente), **há cerca de** (faz mais ou menos).
- **ao encontro de** (a favor) e **de encontro a** (contra).
- **senão** (caso contrário) e **se não** (caso não).

## Acentuação
- **Oxítonas**: em a, e, o, em, ens (sofá, café, cipó, também, parabéns).
- **Paroxítonas**: em l, n, r, x, i(s), us, um, ão(s), ã(s), ps e ditongo (fácil, júri, órgão, história).
- **Proparoxítonas**: todas (lâmpada).

O Acordo Ortográfico vigente retirou o acento de:
- **ei** e **oi** abertos em paroxítonas: ideia, jiboia, heroico (mas herói e papéis mantêm);
- **oo** e **ee**: voo, leem;
- **i** e **u** tônicos depois de ditongo em paroxítonas: feiura.

O trema caiu, salvo em nomes estrangeiros. Ficam **pôde** (passado), **pôr** (verbo), **têm** e **vêm** (plural).

## Hífen com prefixo
| Situação | Regra | Exemplo |
| Vogais iguais | com hífen | micro-ondas, anti-inflamatório |
| Vogais diferentes | sem hífen | autoescola, infraestrutura |
| Vogal + r ou s | junta e dobra | antissocial, autorretrato |
| Antes de h | com hífen | anti-higiênico |
| ex-, vice-, pré-, pós- tônicos | com hífen | ex-diretor, pré-escola |
| co-, re- | sem hífen | coordenar, reeleição |

> Pegadinha FGV: “ao encontro de” elogia, “de encontro a” se opõe. Trocar um pelo outro inverte a frase.
`,
          lacunas: [
            ['Não sei [[por que]] ele faltou; dizem que faltou [[porque]] estava doente, mas ninguém confirmou o [[porquê]].', ['por quê', 'por quem', 'por isso']],
            ['A obra foi [[mal]] planejada, e o [[mau]] tempo atrasou o serviço, [[mas]] a equipe entregou tudo em dia.', ['mais', 'más', 'males']],
            ['[[Há]] dois anos o prédio fechou, e só daqui [[a]] um mês ele reabrirá.', ['À', 'à', 'as']],
            ['Pelo Acordo vigente, o ditongo aberto das paroxítonas perdeu o acento, como em [[ideia]]; já a oxítona [[herói]] continua acentuada.', ['idéia', 'heroi', 'jibóia']],
            ['A equipe fez uma [[autoavaliação]] e comprou um [[micro-ondas]] para a copa.', ['auto-avaliação', 'microondas', 'micro ondas']],
            ['A proposta veio [[ao encontro do]] que queríamos, por isso foi aceita; a outra ia [[de encontro ao]] regulamento e foi recusada.', ['ao encontro com o', 'de encontro com o', 'em encontro do']],
          ],
        }),
        licao({
          titulo: 'Variação linguística e níveis de formalidade', rotulo: 'Níveis de formalidade', incidencia: 'média', edital: ['PT15', 'PT17'],
          dicas: ['Boa linguagem é a que combina com a situação.', 'Ao subir o tom, não perca nem invente informação.'],
          resumo: `
A língua varia, e isso não é erro. O que muda é a **adequação**: cada situação pede um registro.

## Tipos de variação
| Tipo | Depende de | Exemplo |
| Regional | lugar | macaxeira, aipim, mandioca |
| Social | grupo, idade, profissão | gírias e termos técnicos |
| Histórica | época | vossemecê, você |
| Situacional | contexto da conversa | família ou tribunal |

A **norma-padrão** é a referência dos textos formais: leis, ofícios, provas. Ela não obriga a falar difícil.

## Marcas de informalidade
| Informal | Formal |
| a gente vai | nós vamos |
| pra, pro, tá, né | para, para o, está, (corta) |
| tem muita fila | há muita fila |
| me diga | diga-me |
| um monte de, um bocado de | muitos |
| botar, dar um jeito | colocar, resolver |
| problemão, rapidinho | problema grave, rapidamente |
| vou estar enviando | enviarei |

**Oralidade** é traço de fala: pausas, repetições, interrupções, “né” e “aí”. Um autor pode usá-la de propósito para dar vida a um personagem ou criar proximidade em um anúncio.

## O outro extremo
Rebuscar também é inadequado. “Venho, mui respeitosamente, rogar a fineza de” cabe em uma palavra: “Solicito”. O **jargão**, vocabulário próprio de uma profissão, deve ser traduzido quando o leitor é leigo.

## Como reescrever para outro nível
1. Liste as informações do original.
2. Ajuste o tratamento: “você” vira “Vossa Senhoria” ou “Senhora Diretora”, conforme o caso.
3. Troque gíria, redução e diminutivo de afeto.
4. Confira se tudo o que era informado continua lá, e só isso.

O gênero também manda: uma mensagem de celular aceita frases soltas; o ofício pede períodos completos.

> Pegadinha FGV: a alternativa mais enfeitada parece a mais formal. Formal não é rebuscado: é claro, correto e adequado.
`,
          lacunas: [
            ['Registro informal: “Tem um monte de erro no texto”. Registro formal: “[[Há]] [[muitos]] erros no texto”.', ['Têm', 'bastante', 'uma porção']],
            ['“A gente vai mandar o papel amanhã” fica, em registro formal, “Nós [[enviaremos]] o [[documento]] amanhã”.', ['enviará', 'enviarão', 'papelzinho', 'troço']],
            ['Dizer “aipim” ou “macaxeira” conforme o lugar é variação [[regional]]; falar de um jeito no júri e de outro em casa é variação [[situacional]].', ['histórica', 'ortográfica', 'poética']],
            ['Boa linguagem é a que se mostra [[adequada]] à situação, ao interlocutor e ao gênero do texto.', ['rebuscada', 'literária', 'popular', 'indiferente']],
            ['Palavras como “pra”, “tá” e “né” são marcas de [[oralidade]] e devem ser evitadas no ofício.', ['formalidade', 'arcaísmo', 'metalinguagem', 'erudição']],
            ['Vocabulário próprio de uma profissão é [[jargão]]; em texto para o público leigo, convém [[traduzi-lo]].', ['arcaísmo', 'pleonasmo', 'repeti-lo', 'ampliá-lo']],
          ],
        }),
        licao({
          titulo: 'Redação oficial: o padrão ofício', rotulo: 'Redação oficial', incidencia: 'média', edital: ['PT18', 'PT17'],
          dicas: ['Quem escreve é o serviço público, não a pessoa.', 'Para escolher o fecho, compare a hierarquia de quem envia e de quem recebe.'],
          fonte: { nome: 'Manual de Redação da Presidência da República, 3ª edição', url: 'https://www.gov.br/pt-br/servicos/consultar-o-manual-de-redacao-da-presidencia-da-republica' },
          resumo: `
A referência é o **Manual de Redação da Presidência da República**, 3ª edição (2018).

## Atributos
Clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade e padronização, norma-padrão. Não há um “português oficial”: o jargão burocrático deve ser evitado.

## Um só documento
Antes havia **aviso** (de Ministro de Estado para autoridade de mesma hierarquia), **ofício** (demais autoridades) e **memorando** (dentro do mesmo órgão). A 3ª edição acabou com a distinção: agora tudo é **ofício**.

## Partes do ofício
| Parte | Regra |
| Identificação | OFÍCIO Nº 10/2027/SIGLAS, à esquerda |
| Local e data | à direita, sem sigla do estado, com ponto-final; dia 1º em ordinal |
| Endereçamento | “A Sua Excelência o Senhor” ou “Ao Senhor” |
| Assunto | em negrito, sucinto, sem verbo, com ponto-final |
| Texto | introdução, desenvolvimento e conclusão |
| Signatário | nome em maiúsculas, sem negrito e sem linha acima; cargo abaixo |

Os parágrafos são numerados só quando há **três ou mais**. Vocativo e fecho não têm número. Use “Informo”, “Solicito”, e não “Tenho a honra de”.

## Vocativo
- **Chefes de Poder**: “Excelentíssimo Senhor Presidente da República,”. Vale para os Presidentes do Congresso e do STF.
- **Demais autoridades**: “Senhor” ou “Senhora” e o cargo: “Senhora Ministra,”.
- **Particular**: “Senhora [nome],” ou “Prezado Senhor,”.
- **Digníssimo** e **Ilustríssimo** foram abolidos. “Doutor” não deve ser usado de forma indiscriminada.

## Tratamento
A concordância é na **3ª pessoa**: “Vossa Excelência **enviará seu** voto”. O adjetivo segue o gênero da pessoa: “Vossa Excelência está **convidada**”. **Vossa** é para falar com a autoridade; **Sua**, para falar dela.

## Fechos: só dois
- **Respeitosamente,** para autoridade de hierarquia superior, inclusive o Presidente da República.
- **Atenciosamente,** para mesma hierarquia, inferior e demais casos.

A regra não vale para autoridades estrangeiras. No e-mail, evite “Att.” e “Abraços”.

> Pegadinha FGV: “memorando” e “Ilustríssimo” parecem corretos por tradição, mas o Manual atual não os adota mais.
`,
          lacunas: [
            ['Fecho para autoridade de hierarquia superior: [[Respeitosamente]]. Para autoridade de mesma hierarquia, inferior ou demais casos: [[Atenciosamente]].', ['Cordialmente', 'Saudações', 'Att.']],
            ['A 3ª edição do Manual extinguiu a distinção que separava o [[memorando]], trocado entre unidades do mesmo órgão, do [[aviso]], expedido por Ministros de Estado.', ['edital', 'despacho', 'parecer']],
            ['O vocativo [[Excelentíssimo Senhor]], seguido do cargo, cabe aos Chefes de Poder; as demais autoridades recebem o vocativo [[Senhor]], seguido do cargo.', ['Digníssimo', 'Ilustríssimo', 'Doutor']],
            ['Vossa Excelência [[enviará]] [[seu]] relatório até sexta-feira.', ['enviareis', 'enviarás', 'vosso', 'teu']],
            ['No ofício, o campo [[Assunto]] resume o tema em poucas palavras e não deve ter [[verbo]].', ['Vocativo', 'Fecho', 'Endereçamento', 'substantivo']],
            ['Os parágrafos do ofício são numerados quando há [[três]] ou mais; o vocativo e o [[fecho]] não recebem número.', ['dois', 'cinco', 'desenvolvimento']],
          ],
        }),
        missao({
          titulo: 'Ortografia, formalidade e redação oficial', rotulo: 'Escrever no serviço público', nivel: 'Médio',
          dicas: ['Confira palavra por palavra, sem pressa.', 'No texto oficial, prefira o simples, o correto e o completo.'],
          questoes: [
            {
              licoes: [14],
              enunciado: 'Assinale a frase em que a grafia da expressão com “por” e “que” está correta.',
              alternativas: ['Ninguém sabe porque o sistema caiu.', 'O prazo mudou por que houve feriado.', 'Você não assinou a ata por que?', 'O diretor explicou o porquê da mudança.', 'Eis a razão porquê pedimos prazo.'],
              certa: 'D',
              porque: 'Com artigo, “porquê” é substantivo e significa motivo. As demais deveriam ser “por que o sistema caiu” (por qual motivo), “porque houve feriado” (já que), “por quê?” (fim de frase) e “a razão por que pedimos” (pela qual).',
            },
            {
              licoes: [14],
              enunciado: 'Assinale a opção em que todas as palavras estão grafadas de acordo com a ortografia vigente.',
              alternativas: ['idéia – voo – antirrábico', 'herói – feiúra – micro-ondas', 'anti-social – têm – saúde', 'auto-estima – jiboia – enjoo', 'autoescola – heroico – reeleição'],
              certa: 'E',
              porque: '“Autoescola” junta vogais diferentes, “heroico” perdeu o acento por ser paroxítona com ditongo aberto, e “re-” não leva hífen. Os erros das outras são “idéia” (ideia), “feiúra” (feiura), “anti-social” (antissocial) e “auto-estima” (autoestima).',
            },
            {
              licoes: [16],
              enunciado: 'A diretora Lia redige um ofício dirigido ao Presidente do Supremo Tribunal Federal. De acordo com o Manual de Redação da Presidência da República, ela deve usar, respectivamente, como vocativo e como fecho,',
              alternativas: [
                '“Digníssimo Senhor Presidente do Supremo Tribunal Federal,” e “Respeitosamente,”.',
                '“Excelentíssimo Senhor Presidente do Supremo Tribunal Federal,” e “Respeitosamente,”.',
                '“Excelentíssimo Senhor Presidente do Supremo Tribunal Federal,” e “Cordialmente,”.',
                '“Ilustríssimo Senhor Presidente do Supremo Tribunal Federal,” e “Atenciosamente,”.',
                '“Senhor Presidente do Supremo Tribunal Federal,” e “Atenciosamente,”.',
              ],
              certa: 'B',
              porque: 'O Presidente do STF é Chefe de Poder e recebe o vocativo “Excelentíssimo Senhor” com o cargo. Como tem hierarquia superior à da remetente, o fecho é “Respeitosamente”. “Digníssimo” e “Ilustríssimo” foram abolidos, e “Cordialmente” não é fecho previsto.',
            },
            {
              licoes: [15, 16],
              enunciado: 'Assinale a frase com nível de linguagem adequado a um ofício.',
              alternativas: [
                'A gente precisa que o setor mande os dados pra ontem.',
                'Venho, com imensa honra e júbilo, rogar a fineza do envio dos dados.',
                'Solicito o envio dos dados até 10 de março.',
                'Manda os dados aí assim que der, por favor.',
                'Vossa Senhoria poderíeis enviar vossos dados até março.',
              ],
              certa: 'C',
              porque: 'O pedido direto é claro, conciso e formal. “A gente”, “pra ontem” e “manda aí” são informais. “Com imensa honra e júbilo” é rebuscado e carrega emoção. “Vossa Senhoria” leva verbo e possessivo à 3ª pessoa: “poderia enviar seus dados”.',
            },
            {
              licoes: [16],
              enunciado: 'De acordo com o Manual de Redação da Presidência da República, é correto afirmar que, no padrão ofício,',
              alternativas: [
                'a data termina com ponto-final, e a cidade aparece sem a sigla do estado.',
                'o campo “Assunto” deve começar por um verbo no infinitivo.',
                'o texto deve ser aberto com a fórmula “Tenho a honra de”.',
                'o nome do signatário é escrito em negrito, abaixo de uma linha.',
                'o vocativo e o fecho são numerados, assim como os parágrafos.',
              ],
              certa: 'A',
              porque: 'O modelo é “Brasília, 2 de fevereiro de 2018.”, com ponto-final e sem sigla. O assunto não deve ter verbo, a abertura deve ser direta (“Informo”, “Solicito”), o nome do signatário vai em maiúsculas sem negrito e sem linha, e vocativo e fecho não são numerados.',
            },
            {
              licoes: [15, 6],
              enunciado: ['O analista Davi recebeu de um colega esta mensagem:', '“Oi! A gente tá com um problemão na rede e não vai dar pra entregar o relatório hoje.”', 'Ele precisa repassar a informação à coordenadora, por e-mail, em registro formal e sem alterar o conteúdo. A redação adequada é'],
              alternativas: [
                'Oi, coordenadora! Estamos com um problemão na rede e não dá para entregar o relatório hoje.',
                'Senhora Coordenadora, informo que, por decisão da equipe, o relatório não será entregue.',
                'Senhora Coordenadora, a rede tá com falha grave, e o relatório não vai sair hoje.',
                'Senhora Coordenadora, informo que a falha na rede foi resolvida e que o relatório seguirá hoje.',
                'Senhora Coordenadora, informo que, por falha grave na rede, o relatório não será entregue hoje.',
              ],
              certa: 'E',
              porque: 'A versão correta mantém as três informações (falha grave, não entrega e “hoje”) em linguagem formal. Duas opções mudam o conteúdo, ao falar em decisão da equipe ou em falha resolvida. As outras conservam marcas informais, como “problemão”, “oi” e “tá”.',
            },
            {
              licoes: [16, 11],
              enunciado: ['Analise as afirmativas a seguir sobre os pronomes de tratamento.', 'I. A frase “Vossa Excelência deveis enviar vossa resposta” está de acordo com a norma-padrão.', 'II. Para falar da autoridade a uma terceira pessoa, usa-se “Vossa Excelência”.', 'III. Se a autoridade for mulher, escreve-se “Vossa Excelência está convidada”.', 'Está correto o que se afirma em'],
              alternativas: ['I, apenas.', 'III, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'B',
              porque: 'O adjetivo concorda com o gênero da pessoa, por isso “convidada”. A concordância é na 3ª pessoa: “Vossa Excelência deve enviar sua resposta”. “Vossa” serve para falar com a autoridade; para falar dela, usa-se “Sua Excelência”.',
            },
            {
              licoes: [14],
              enunciado: 'Assinale a frase em que a expressão em maiúsculas foi empregada corretamente.',
              alternativas: ['O grupo se reuniu AFIM DE votar a proposta.', 'O perito falou ACERCA DE dez minutos e saiu.', 'Gostamos da medida: veio DE ENCONTRO AO que pedíamos.', 'Revise o texto agora, SENÃO os erros continuarão.', 'Trabalho neste fórum A CERCA DE dez anos.'],
              certa: 'D',
              porque: '“Senão” significa “caso contrário”. As demais deveriam ser “a fim de votar” (finalidade), “cerca de dez minutos” (aproximação), “ao encontro do que pedíamos” (a favor) e “há cerca de dez anos” (tempo decorrido).',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha

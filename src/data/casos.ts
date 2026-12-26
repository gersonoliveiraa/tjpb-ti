export interface Criterio { id: string; texto: string; pontos: number }
export interface Pedido { texto: string; pontos: number; criterios: Criterio[] }
/** Estudo de caso escrito para o app, no formato do subitem 10.7 do edital. */
export interface Caso { id: string; titulo: string; tema: string; situacao: string[]; comando: string; pedidos: Pedido[]; modelo: string[] }

type Escrito = Omit<Caso, 'pedidos'> & { pedidos: [texto: string, criterios: [texto: string, pontos: number][]][] }
/** Os ids dos critérios saem da ordem e ficam no progresso salvo: não reordene depois de publicar. */
const caso = (c: Escrito): Caso => ({
  ...c, pedidos: c.pedidos.map(([texto, cs], i) => ({ texto, pontos: cs.reduce((n, x) => n + x[1], 0), criterios: cs.map(([t, pontos], j) => ({ id: `${c.id}-${i + 1}${'abcdefgh'[j]}`, texto: t, pontos })) })),
})

export const CASOS: Caso[] = ([
  {
    id: 'monolito', titulo: 'O sistema de custas que para toda segunda-feira', tema: 'Arquitetura, microsserviços e PDPJ-Br',
    situacao: [
      'Um tribunal de justiça mantém, há 14 anos, um sistema monolítico que calcula custas, emite guias e confirma pagamentos. Todos os módulos usam o mesmo banco de dados e são publicados juntos. Uma correção no cálculo exige parar também a emissão de guias.',
      'Nas segundas-feiras de manhã, a consulta de pagamentos ao banco conveniado fica lenta, prende as threads da aplicação e derruba o sistema inteiro. A direção quer modernizar a solução sem interromper o serviço e de modo que ela possa ser compartilhada com outros tribunais.',
    ],
    comando: 'Como analista responsável, elabore um texto técnico que:',
    pedidos: [
      ['Identifique dois problemas de arquitetura do sistema atual e as suas consequências.', [
        ['Aponta o alto acoplamento: módulos publicados juntos e parada total a cada mudança.', 5],
        ['Aponta a falta de isolamento de falhas: a chamada síncrona lenta ao banco esgota as threads e derruba tudo.', 5],
      ]],
      ['Proponha uma estratégia de migração gradual, com a divisão dos dados.', [
        ['Propõe substituição incremental (Strangler Fig): um gateway ou fachada desvia, aos poucos, as rotas para os serviços novos.', 6],
        ['Divide os serviços por capacidade de negócio (cálculo, guias, pagamentos), e não por camada técnica.', 4],
        ['Dá a cada serviço o próprio banco e trata a consistência entre eles com eventos ou saga.', 5],
      ]],
      ['Indique como tratar a integração com o banco conveniado.', [
        ['Usa timeout e circuit breaker para falhar rápido e isolar a dependência.', 4],
        ['Usa mensageria para confirmar pagamentos de forma assíncrona, com consumidor idempotente.', 4],
      ]],
      ['Relacione a proposta com a Resolução CNJ nº 335/2020.', [
        ['Cita a PDPJ-Br como plataforma de convergência ou repositório de soluções compartilhadas.', 4],
        ['Cita ao menos um conceito obrigatório: microsserviços, baixo acoplamento, computação em nuvem, interoperabilidade ou testes.', 3],
      ]],
    ],
    modelo: [
      'O sistema de custas tem alto acoplamento: cálculo, guias e pagamentos dividem o mesmo código, o mesmo banco e a mesma publicação. Por isso, qualquer correção interrompe todos os serviços. Falta também isolamento de falhas. A chamada síncrona ao banco conveniado prende as threads quando fica lenta, e um problema externo derruba funções que nem dependem dele.',
      'Recomenda-se a migração incremental, pelo padrão Strangler Fig. Um API gateway passa a receber as requisições e desvia para os serviços novos apenas as rotas já migradas, com possibilidade de retorno ao legado. A divisão segue as capacidades de negócio: cálculo de custas, emissão de guias e conciliação de pagamentos. Cada serviço terá o seu próprio banco de dados. Como não haverá transação única entre eles, a consistência será eventual, garantida por eventos de domínio e por uma saga com ações de compensação.',
      'Na integração com o banco conveniado, propõe-se timeout curto e circuit breaker, que interrompe as chamadas enquanto a dependência falha. A confirmação de pagamento passa a ser assíncrona, por fila de mensagens com novas tentativas. O consumidor deve ser idempotente, para que uma mensagem repetida não registre dois pagamentos.',
      'A proposta segue a Resolução CNJ nº 335/2020, que instituiu a PDPJ-Br como modelo de convergência, com um repositório de soluções para todos os sistemas de processo eletrônico. A norma exige, entre outros conceitos, microsserviços, baixo acoplamento, computação em nuvem, interoperabilidade e ampla cobertura de testes. Assim, os módulos novos poderão ser compartilhados com outros tribunais, sem dependência de fornecedor.',
    ],
  },
  {
    id: 'incidente', titulo: 'Vazamento na consulta de precatórios', tema: 'Segurança de aplicações e LGPD',
    situacao: [
      'O portal de precatórios de um tribunal permite buscar credores por nome. Um pesquisador avisou que, ao digitar um apóstrofo seguido de comandos no campo de busca, conseguiu listar CPF, conta bancária e dados de saúde de 8 mil credores idosos.',
      'A equipe verificou que a consulta SQL é montada por concatenação de textos, que a aplicação acessa o banco com um usuário administrador e que não há registro das consultas feitas. As contas bancárias estavam gravadas em texto claro.',
    ],
    comando: 'Na condição de analista de sistemas do tribunal, redija um texto que:',
    pedidos: [
      ['Identifique a vulnerabilidade e explique por que ela ocorreu.', [
        ['Identifica a injeção de SQL.', 4],
        ['Explica a causa: a entrada do usuário é concatenada e passa a ser interpretada como comando.', 4],
      ]],
      ['Apresente medidas técnicas de correção e de defesa em profundidade.', [
        ['Propõe consultas parametrizadas (prepared statements), com validação de entrada no servidor.', 5],
        ['Propõe menor privilégio no usuário de banco da aplicação.', 4],
        ['Propõe criptografia ou mascaramento dos dados sensíveis e trilha de auditoria.', 4],
        ['Propõe prevenção no ciclo de desenvolvimento: revisão de código, SAST ou DAST na esteira.', 3],
      ]],
      ['Aponte as providências exigidas pela Lei nº 13.709/2018 (LGPD).', [
        ['Comunicação do incidente à autoridade nacional (ANPD) e aos titulares, pelo controlador, quando houver risco ou dano relevante (art. 48).', 6],
        ['Cita o conteúdo mínimo da comunicação: natureza dos dados, titulares envolvidos, medidas de proteção, riscos ou medidas de mitigação.', 4],
        ['Reconhece o dado de saúde como dado pessoal sensível, ou o dever de segurança desde a concepção (art. 46).', 2],
      ]],
      ['Indique como o tribunal deve organizar a resposta a incidentes.', [
        ['Cita a ETIR e o tratamento do incidente: contenção, erradicação, recuperação e lições aprendidas, ou os protocolos da Resolução CNJ nº 396/2021.', 4],
      ]],
    ],
    modelo: [
      'O portal sofreu injeção de SQL. A falha ocorre porque o texto digitado é concatenado ao comando enviado ao banco. Sem separação entre código e dado, o apóstrofo encerra o literal e o restante passa a ser executado como instrução. O usuário administrador ampliou o dano, pois permitiu ler qualquer tabela, e a falta de registros dificulta saber o que foi acessado.',
      'A correção principal é usar consultas parametrizadas, nas quais o valor informado nunca é interpretado como comando, com validação da entrada no servidor. Em defesa em profundidade, a aplicação deve acessar o banco com usuário de menor privilégio, restrito às operações necessárias. Contas bancárias e dados de saúde devem ser criptografados em repouso e mascarados na tela. É preciso criar trilha de auditoria e alertas. Para evitar que a falha volte, a esteira de integração deve ter análise estática e dinâmica (SAST e DAST), além da revisão de código.',
      'Há dados pessoais e também dados sensíveis, como os de saúde. O art. 46 da LGPD impõe medidas de segurança desde a concepção do sistema. Como o caso pode causar dano relevante, o art. 48 obriga o controlador a comunicar a autoridade nacional e os titulares. A comunicação deve trazer, no mínimo, a natureza dos dados afetados, os titulares envolvidos, as medidas de proteção usadas, os riscos e o que será feito para reduzir o prejuízo.',
      'A resposta deve ser conduzida pela Equipe de Tratamento e Resposta a Incidentes de Segurança Cibernética (ETIR), prevista na estratégia da Resolução CNJ nº 396/2021. Ela contém o incidente, retirando a busca do ar, preserva as evidências, corrige a falha, restaura o serviço e registra as lições aprendidas.',
    ],
  },
  {
    id: 'consulta', titulo: 'A pauta de audiências que não abre', tema: 'Banco de dados e desempenho',
    situacao: [
      'A tela de pauta de audiências de um tribunal leva 40 segundos para abrir. Ela lista as audiências do dia de uma vara, com o nome das partes. A tabela audiencia tem 30 milhões de linhas e só possui índice na chave primária.',
      'O log mostra que a aplicação, feita com um framework ORM, executa uma consulta para buscar as audiências e, depois, uma consulta para cada audiência, a fim de obter as partes. O filtro de data usa CAST(data_hora AS DATE) = :dia. A equipe sugeriu trocar o servidor por outro com o dobro de memória.',
    ],
    comando: 'Elabore um texto técnico dirigido à chefia que:',
    pedidos: [
      ['Aponte as causas prováveis da lentidão.', [
        ['Identifica a varredura completa da tabela por falta de índice adequado ao filtro.', 5],
        ['Identifica o problema N+1 gerado pelo ORM.', 5],
        ['Explica que a função aplicada à coluna impede o uso eficiente de um índice comum.', 5],
      ]],
      ['Proponha correções e explique o efeito de cada uma.', [
        ['Propõe índice composto por vara e data_hora, com a coluna de igualdade antes da de intervalo.', 6],
        ['Reescreve o filtro como intervalo: data_hora >= início do dia e < início do dia seguinte.', 5],
        ['Propõe junção, carregamento antecipado (fetch join) ou busca em lote para eliminar o N+1.', 5],
      ]],
      ['Avalie a sugestão de trocar o servidor e diga como comprovar a melhora.', [
        ['Conclui que a escala vertical só adia o problema, pois não corrige a causa e custa mais.', 4],
        ['Propõe medir com plano de execução (EXPLAIN) e tempo de resposta, antes e depois, em ambiente com volume real.', 3],
        ['Pondera o custo do índice nas escritas ou no espaço.', 2],
      ]],
    ],
    modelo: [
      'A lentidão tem três causas prováveis. A primeira é a falta de índice para o filtro: sem ele, o banco percorre os 30 milhões de linhas da tabela audiencia. A segunda está na condição de data. A função CAST aplicada à coluna impede o uso eficiente de um índice comum, porque o índice guarda o valor original, e não o convertido. A terceira é o problema N+1: o ORM faz uma consulta para listar as audiências e mais uma para cada audiência, multiplicando as idas ao banco.',
      'Propõe-se criar um índice composto por vara e data_hora, nessa ordem. A coluna comparada por igualdade vem primeiro e a de intervalo vem depois, o que leva o banco direto ao trecho necessário. O filtro deve virar um intervalo: data_hora maior ou igual ao início do dia e menor que o início do dia seguinte. Quanto ao N+1, as partes devem vir na mesma consulta, por junção ou fetch join, ou em uma segunda consulta em lote. Assim, dezenas de acessos viram um ou dois.',
      'A troca do servidor não é recomendada agora. A escala vertical custa mais e só adia o problema, já que a quantidade de linhas lidas continuaria crescendo com a tabela. O índice também tem custo: ocupa espaço e torna as inclusões e alterações um pouco mais lentas. Como a pauta é muito mais lida do que alterada, a troca é vantajosa.',
      'A melhora deve ser comprovada com o plano de execução (EXPLAIN ANALYZE), antes e depois, verificando se a varredura completa deu lugar ao acesso por índice. O teste deve usar volume semelhante ao de produção. Depois da publicação, o tempo de resposta no percentil 95 deve ser acompanhado por monitoramento.',
    ],
  },
  {
    id: 'implantacao', titulo: 'Publicação de madrugada, por planilha', tema: 'DevOps, contêineres e observabilidade',
    situacao: [
      'Em um tribunal, cada nova versão do sistema de plantão judicial é publicada de madrugada por um servidor, que segue uma planilha com 47 passos. Na última publicação, um passo foi esquecido e o sistema ficou 5 horas fora do ar. A volta à versão anterior também foi manual.',
      'Desenvolvimento, homologação e produção têm versões diferentes do Java e do banco. Os testes são feitos à mão, e a equipe só soube da queda quando um juiz telefonou. A senha do banco está escrita no repositório de código.',
    ],
    comando: 'Como analista de desenvolvimento de sistemas, redija um texto que:',
    pedidos: [
      ['Analise os riscos do processo atual.', [
        ['Aponta o risco de erro humano e a falta de repetição do processo manual.', 4],
        ['Aponta a diferença entre ambientes e a ausência de testes automatizados.', 4],
        ['Aponta o segredo exposto no repositório.', 3],
      ]],
      ['Descreva uma esteira de integração e entrega contínuas para o caso.', [
        ['Descreve integração contínua: compilação e testes automáticos a cada commit, com bloqueio em caso de falha.', 5],
        ['Gera uma única imagem de contêiner, imutável, promovida entre os ambientes.', 5],
        ['Descreve a infraestrutura como código e o cofre de segredos, com troca da senha exposta.', 5],
      ]],
      ['Indique uma estratégia de publicação sem parada, com retorno rápido.', [
        ['Explica corretamente blue-green, canário ou atualização gradual (rolling update).', 5],
        ['Explica o retorno à versão anterior e o cuidado com mudanças de banco compatíveis entre versões.', 4],
      ]],
      ['Explique como a equipe saberá de uma falha antes do usuário.', [
        ['Propõe métricas, logs e rastreamento, com alertas ligados a objetivos de nível de serviço ou verificações de saúde.', 5],
      ]],
    ],
    modelo: [
      'O processo atual depende da atenção de uma pessoa ao longo de 47 passos, sem repetição garantida: o esquecimento de um deles derrubou um serviço essencial por cinco horas. As diferenças de versão entre os ambientes fazem com que um defeito só apareça em produção, e a falta de testes automatizados impede detectá-lo antes. A senha no repositório expõe o banco a qualquer pessoa com acesso ao código, inclusive ao histórico.',
      'Propõe-se uma esteira de CI/CD. A cada commit, o servidor de integração compila o código, executa testes unitários e de integração e faz a análise de segurança. Se algo falhar, a mudança não avança. O resultado é uma única imagem de contêiner, versionada e imutável, promovida da homologação à produção. O que muda entre ambientes fica em configuração externa. A infraestrutura passa a ser descrita como código, revisada e versionada. A senha exposta deve ser trocada de imediato e guardada em um cofre de segredos.',
      'Para publicar sem parada, recomenda-se a estratégia blue-green. A versão nova sobe em um ambiente idêntico ao atual, é verificada e só então recebe o tráfego. Se houver problema, o tráfego volta para o ambiente anterior em segundos. As mudanças no banco devem ser compatíveis com as duas versões: primeiro se acrescenta a coluna nova e, em outra publicação, remove-se a antiga.',
      'A equipe precisa saber da falha antes do usuário. Para isso, o sistema deve expor métricas, logs centralizados e rastreamento distribuído. Verificações de saúde retiram instâncias com defeito, e alertas são disparados quando a taxa de erros ou a latência ameaça o objetivo de nível de serviço definido para o plantão.',
    ],
  },
  {
    id: 'ia', titulo: 'Um assistente para rascunhar minutas', tema: 'Inteligência artificial e Resolução CNJ nº 615/2025',
    situacao: [
      'Um tribunal quer oferecer aos gabinetes um assistente de IA generativa que resuma processos e sugira rascunhos de despachos. Em um teste informal, servidores colaram peças de processos em segredo de justiça em uma ferramenta pública da internet, e o texto gerado citou um precedente que não existe.',
      'A direção quer uma solução própria, que responda com base nos precedentes reais do tribunal, sem treinar um modelo do zero, e que respeite as normas do Conselho Nacional de Justiça.',
    ],
    comando: 'Na função de analista responsável pelo projeto, elabore um texto que:',
    pedidos: [
      ['Explique os dois problemas do teste informal.', [
        ['Identifica a exposição de dados sigilosos a uma ferramenta externa.', 5],
        ['Identifica a alucinação: o modelo gera texto provável, não verificado.', 5],
      ]],
      ['Proponha a arquitetura da solução.', [
        ['Propõe RAG: recuperar trechos da base do tribunal e entregá-los ao modelo como contexto.', 6],
        ['Descreve a preparação da base: divisão em trechos, embeddings e busca vetorial.', 5],
        ['Inclui a citação das fontes, o controle de acesso por perfil ou o registro das interações.', 4],
      ]],
      ['Aponte exigências da Resolução CNJ nº 615/2025.', [
        ['Supervisão humana: o texto é apoio e o magistrado revisa e responde pela decisão.', 6],
        ['Vedação de usar IA externa com dados sigilosos, salvo as exceções da norma, como a anonimização na origem.', 4],
        ['Cita avaliação de risco, cadastro no Sinapses, capacitação dos usuários ou registro do uso.', 3],
      ]],
      ['Indique como medir a qualidade antes de liberar o uso.', [
        ['Propõe avaliação com casos reais conferidos por especialistas ou métricas de fidelidade às fontes.', 2],
      ]],
    ],
    modelo: [
      'O teste informal mostrou dois problemas. O primeiro é a exposição de dados: peças em segredo de justiça foram enviadas a um serviço externo, fora do controle do tribunal. O segundo é a alucinação. O modelo de linguagem escolhe as palavras mais prováveis e não consulta uma base de fatos, por isso pode criar um precedente com aparência de verdadeiro.',
      'Propõe-se uma solução com geração aumentada por recuperação (RAG), que dispensa treinar um modelo do zero. Os precedentes e modelos do tribunal são divididos em trechos, convertidos em embeddings e gravados em um banco vetorial. A cada pedido, o sistema busca os trechos mais próximos do assunto e os envia ao modelo, com a instrução de responder só com base neles. A resposta traz a citação e o link de cada fonte. O acesso segue o perfil do usuário, para que ninguém recupere processo sigiloso que não poderia ver, e toda interação é registrada para auditoria.',
      'A Resolução CNJ nº 615/2025 exige supervisão humana. O texto gerado é apoio: o magistrado revisa, corrige e continua responsável pela decisão. A norma também veda o uso de sistemas externos de IA generativa com documentos sigilosos, salvo exceções como a anonimização na origem. O tribunal deve avaliar o grau de risco da solução, cadastrá-la na plataforma Sinapses e capacitar os usuários. O emprego da ferramenta na redação de ato judicial deve ficar registrado no sistema interno.',
      'Antes da liberação, a solução deve ser testada com processos já julgados. Especialistas conferem se cada afirmação tem apoio na fonte citada e se a busca trouxe os precedentes corretos. O uso começa em poucos gabinetes, com acompanhamento dos erros relatados.',
    ],
  },
  {
    id: 'contratacao', titulo: 'O aplicativo que ninguém consegue usar', tema: 'Contratação de TI, requisitos e acessibilidade',
    situacao: [
      'Um tribunal contratou uma empresa para criar um aplicativo de acompanhamento processual. Após dez meses, a empresa entregou tudo de uma vez. Usuários cegos não conseguem usar o leitor de tela, os botões têm baixo contraste e advogados dizem que falta a função que mais pediram. O pagamento foi feito por hora trabalhada.',
      'O contrato não prevê a entrega do código-fonte. A direção decidiu recomeçar e pediu à área de TI um planejamento que evite a repetição desses erros.',
    ],
    comando: 'Redija um texto técnico, dirigido à direção, que:',
    pedidos: [
      ['Analise as falhas do projeto anterior.', [
        ['Aponta a entrega única, sem validação com usuários ao longo do projeto.', 4],
        ['Aponta o pagamento por hora, sem vínculo com resultado.', 4],
        ['Aponta a dependência do fornecedor pela falta do código-fonte.', 4],
      ]],
      ['Descreva o planejamento da nova contratação conforme a Resolução CNJ nº 468/2022.', [
        ['Cita as três fases: planejamento da contratação, seleção do fornecedor e gestão do contrato.', 4],
        ['Cita a equipe de planejamento ou os artefatos: estudo técnico preliminar, mapa de riscos e termo de referência.', 5],
        ['Vincula o pagamento a entregas, com prazo e qualidade definidos, já que a norma veda, como regra, a métrica homem-hora.', 4],
      ]],
      ['Proponha a forma de desenvolvimento e de validação do produto.', [
        ['Propõe entregas incrementais, com backlog priorizado e revisão com usuários a cada ciclo.', 5],
        ['Define critérios de aceitação e definição de pronto.', 3],
      ]],
      ['Indique requisitos de acessibilidade e como verificá-los.', [
        ['Cita WCAG ou eMAG e exemplos: contraste, rótulos para leitor de tela, alternativa textual ou navegação por teclado.', 5],
        ['Propõe teste automático somado a teste com pessoas com deficiência.', 2],
      ]],
    ],
    modelo: [
      'O projeto anterior falhou em três pontos. A entrega única, após dez meses, impediu descobrir cedo que faltava a função mais pedida e que o aplicativo não era acessível. O pagamento por hora remunerou o esforço, e não o resultado. A falta do código-fonte no contrato criou dependência do fornecedor, a mesma situação que a Resolução CNJ nº 335/2020 proíbe para sistemas de processo eletrônico.',
      'A nova contratação deve seguir as fases da Resolução CNJ nº 468/2022: planejamento da contratação, seleção do fornecedor e gestão do contrato. Uma equipe com representantes demandante, técnico e administrativo elabora o estudo técnico preliminar, o mapa de gerenciamento de riscos e o termo de referência. O pagamento deve ser ligado a entregas aceitas, com prazo e qualidade definidos, pois a norma veda, como regra, a métrica homem-hora. O contrato precisa garantir ao tribunal o código-fonte, a documentação e os direitos sobre o produto.',
      'O desenvolvimento deve ser incremental. O dono do produto mantém um backlog priorizado com advogados, partes e servidores. A cada ciclo de poucas semanas, uma versão funcional é demonstrada e avaliada, e o retorno muda as prioridades seguintes. Cada item tem critérios de aceitação, e a definição de pronto inclui testes automatizados, revisão de código e acessibilidade.',
      'Os requisitos de acessibilidade seguem as diretrizes WCAG e o eMAG: contraste adequado, rótulos lidos pelo leitor de tela, alternativa textual para imagens e uso completo por teclado ou tecnologia assistiva. Ferramentas automáticas entram na esteira para achar falhas comuns, mas não bastam. Por isso, cada versão deve ser testada também com pessoas com deficiência antes do aceite.',
    ],
  },
] satisfies Escrito[]).map(caso)

export const casoPorId = (id: string | undefined): Caso | undefined => CASOS.find((c) => c.id === id)

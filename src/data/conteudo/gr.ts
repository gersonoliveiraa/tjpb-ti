import { licao, missao, type TrilhaEscrita } from '../construtor'

const LGPD = { nome: 'Lei nº 13.709/2018 (LGPD), Planalto', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm' }
const MCI = { nome: 'Lei nº 12.965/2014 (Marco Civil), Planalto', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm' }
const ato = (nome: string, id: number) => ({ nome, url: `https://atos.cnj.jus.br/atos/detalhar/${id}` })

const trilha: TrilhaEscrita = {
  id: 'gr',
  modulos: [
    {
      titulo: 'LGPD: fundamentos, conceitos e princípios', tituloCurto: 'LGPD: a base',
      fases: [
        licao({
          titulo: 'Para que serve e onde vale a LGPD', rotulo: 'Alcance da LGPD', incidencia: 'alta', edital: ['GR5', 'FT15'],
          dicas: ['Procure a ligação do tratamento com o Brasil.', 'Leia com calma a palavra “exclusivamente”.'],
          fonte: LGPD,
          resumo: `
A LGPD regula o tratamento de dados pessoais, **inclusive nos meios digitais**. Ficha de papel também entra. Ela obriga pessoa natural e pessoa jurídica, de direito público ou privado. Quem ela protege é sempre a **pessoa natural**. Dado só de empresa, como a razão social, não é dado pessoal.

## Objetivo (art. 1º)
Proteger os direitos fundamentais de liberdade e de privacidade e o livre desenvolvimento da personalidade. União, Estados, Distrito Federal e Municípios devem observar a lei.

## Fundamentos (art. 2º)
- respeito à privacidade;
- autodeterminação informativa;
- liberdade de expressão, de informação, de comunicação e de opinião;
- inviolabilidade da intimidade, da honra e da imagem;
- desenvolvimento econômico e tecnológico e inovação;
- livre iniciativa, livre concorrência e defesa do consumidor;
- direitos humanos, livre desenvolvimento da personalidade, dignidade e exercício da cidadania.

## Quando se aplica (art. 3º)
Não importam o meio, o país da sede nem o país onde os dados estão guardados. Basta **uma** destas ligações com o Brasil:
1. a operação de tratamento é feita no território nacional;
2. o objetivo é oferecer bens ou serviços, ou tratar dados de indivíduos localizados no território nacional;
3. os dados foram coletados no território nacional, isto é, o titular estava aqui no momento da coleta.

## Quando não se aplica (art. 4º)
| Situação | Observação |
| Pessoa natural, fins exclusivamente particulares e não econômicos | agenda pessoal, por exemplo |
| Fins exclusivamente jornalísticos e artísticos | fora da lei |
| Fins exclusivamente acadêmicos | aplicam-se os arts. 7º e 11 |
| Segurança pública, defesa nacional, segurança do Estado, investigação e repressão de infrações penais | legislação específica |
| Dados que vêm de fora e não são compartilhados com agentes brasileiros | o país de origem precisa ter proteção adequada |

> Pegadinha FGV: vigilância privada na portaria do tribunal não é “segurança pública”. A empresa segue a LGPD por inteiro.

A pessoa de direito privado só trata dados de segurança pública sob tutela de pessoa jurídica de direito público. E nunca a totalidade do banco, salvo se tiver capital integralmente constituído pelo poder público.
`,
          literais: [
            ['lgpd', 'LGPD, art. 1º', 'Esta Lei dispõe sobre o tratamento de dados pessoais, inclusive nos meios [[digitais]], por pessoa natural ou por pessoa jurídica de direito público ou privado, com o objetivo de proteger os direitos fundamentais de liberdade e de [[privacidade]] e o livre desenvolvimento da [[personalidade]] da pessoa natural.', ['impressos', 'propriedade', 'economia', 'segurança']],
            ['lgpd', 'LGPD, art. 2º, II, V e VII', 'II - a [[autodeterminação informativa]];\nV - o desenvolvimento econômico e tecnológico e a [[inovação]];\nVII - os direitos humanos, o livre desenvolvimento da personalidade, a [[dignidade]] e o exercício da cidadania pelas pessoas naturais.', ['neutralidade de rede', 'arrecadação', 'propriedade', 'soberania nacional']],
            ['lgpd', 'LGPD, art. 3º, III', 'III - os dados pessoais objeto do tratamento tenham sido [[coletados]] no [[território nacional]].', ['anonimizados', 'publicados', 'exterior', 'idioma português']],
            ['lgpd', 'LGPD, art. 4º, I', 'I - realizado por pessoa natural para fins exclusivamente [[particulares]] e não [[econômicos]];', ['coletivos', 'sigilosos', 'estatísticos']],
          ],
          lacunas: [
            ['O titular protegido pela LGPD é sempre a pessoa [[natural]]. A razão social de uma pessoa [[jurídica]] não é, por si só, dado pessoal.', ['fictícia', 'controladora', 'administrativa']],
            ['No tratamento para fins exclusivamente [[acadêmicos]], a LGPD manda aplicar os arts. 7º e 11. No tratamento para fins exclusivos de [[segurança pública]], vale uma legislação específica.', ['jornalísticos', 'artísticos', 'segurança privada', 'propaganda']],
          ],
        }),
        licao({
          titulo: 'O vocabulário da LGPD', rotulo: 'Conceitos do art. 5º', incidencia: 'alta', edital: ['GR5', 'FT15'],
          dicas: ['Pergunte quem decide e quem apenas executa.', 'O dado pode ser religado à pessoa?'],
          fonte: LGPD,
          resumo: `
O art. 5º define os termos da lei. A FGV troca uma definição pela outra, então vale decorar as palavras que decidem.

## Tipos de dado
| Termo | O que decide |
| Dado pessoal | pessoa natural identificada **ou identificável** |
| Dado sensível | origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização religiosa, filosófica ou política, saúde, vida sexual, genética e biometria |
| Dado anonimizado | o titular não pode ser identificado por meios técnicos razoáveis e disponíveis na época |

> Pegadinha FGV: CPF, renda, endereço e dado bancário são dados pessoais, mas **não** estão na lista de sensíveis.

## Pessoas
- **Titular**: a pessoa natural a quem os dados se referem.
- **Controlador**: a quem competem as **decisões** sobre o tratamento.
- **Operador**: trata os dados **em nome do** controlador.
- **Encarregado**: canal de comunicação entre o controlador, os titulares e a Agência Nacional de Proteção de Dados (ANPD).
- **Agentes de tratamento**: só o controlador e o operador. O encarregado não é agente.

## Operações
- **Tratamento**: toda operação com dados, da coleta à eliminação. Só consultar ou armazenar já é tratar.
- **Anonimização**: o dado perde a possibilidade de associação, direta ou indireta, a um indivíduo.
- **Pseudonimização** (art. 13, § 4º): a associação só é possível com informação adicional, mantida separadamente em ambiente controlado e seguro.
- **Bloqueio**: suspensão temporária do tratamento, com guarda do dado.
- **Eliminação**: exclusão do dado ou do conjunto de dados.
- **Consentimento**: manifestação livre, informada e inequívoca, para uma finalidade determinada.
- **Relatório de impacto**: documentação do controlador que descreve tratamentos capazes de gerar riscos e as medidas para reduzi-los.

## Texto atual
A Lei nº 15.352/2026 trocou o nome Autoridade por **Agência** Nacional de Proteção de Dados. A lei ainda usa “autoridade nacional” como termo definido: é a **entidade** da administração pública que zela pela LGPD, implementa e fiscaliza o seu cumprimento.
`,
          literais: [
            ['lgpd', 'LGPD, art. 5º, I e III', 'I - dado pessoal: informação relacionada a pessoa natural identificada ou [[identificável]];\nIII - dado anonimizado: dado relativo a titular que não possa ser identificado, considerando a utilização de meios técnicos [[razoáveis]] e disponíveis na ocasião de seu [[tratamento]];', ['representada', 'infalíveis', 'descarte', 'sigilosos']],
            ['lgpd', 'LGPD, art. 5º, II', 'II - dado pessoal sensível: dado pessoal sobre origem racial ou étnica, convicção religiosa, opinião política, filiação a [[sindicato]] ou a organização de caráter religioso, filosófico ou político, dado referente à [[saúde]] ou à vida sexual, dado genético ou [[biométrico]], quando vinculado a uma pessoa natural;', ['clube esportivo', 'renda', 'bancário', 'moradia']],
            ['lgpd', 'LGPD, art. 5º, VI e VII', 'VI - controlador: pessoa natural ou jurídica, de direito público ou privado, a quem competem as [[decisões]] referentes ao tratamento de dados pessoais;\nVII - operador: pessoa natural ou jurídica, de direito público ou privado, que realiza o tratamento de dados pessoais [[em nome]] do controlador;', ['reclamações', 'auditorias', 'à revelia', 'sem ciência']],
            ['lgpd', 'LGPD, art. 5º, VIII', 'VIII - encarregado: pessoa indicada pelo controlador e operador para atuar como canal de [[comunicação]] entre o controlador, os titulares dos dados e a [[Agência]] Nacional de Proteção de Dados (ANPD);', ['Autoridade', 'Secretaria', 'cobrança', 'auditoria']],
          ],
          lacunas: [
            ['A [[pseudonimização]] ainda permite religar o dado à pessoa, com informação adicional mantida em separado. A [[anonimização]] retira essa possibilidade, considerados os meios técnicos razoáveis.', ['portabilidade', 'difusão', 'classificação']],
            ['Suspender temporariamente o tratamento, com guarda dos dados, é [[bloqueio]]. Excluir os dados do banco é [[eliminação]].', ['difusão', 'extração', 'retificação']],
            ['O [[encarregado]] faz a ponte com os titulares e com a ANPD, mas não é agente de tratamento. O [[operador]] é agente e segue as instruções lícitas de quem decide.', ['titular', 'controlador', 'auditor']],
          ],
        }),
        licao({
          titulo: 'Os dez princípios da LGPD', rotulo: 'Princípios do art. 6º', incidencia: 'alta', edital: ['GR5', 'FT15'],
          dicas: ['Ache a palavra-chave da definição.', 'O problema está no motivo, na quantidade ou na proteção dos dados?'],
          fonte: LGPD,
          resumo: `
O art. 6º manda observar a **boa-fé** e dez princípios. A questão costuma narrar um caso e pedir o princípio.

| Princípio | Palavras que o identificam |
| Finalidade | propósitos legítimos, específicos, explícitos e informados |
| Adequação | compatibilidade com as finalidades informadas, conforme o contexto |
| Necessidade | mínimo necessário, dados não excessivos |
| Livre acesso | consulta facilitada e gratuita sobre forma, duração e integralidade |
| Qualidade dos dados | exatidão, clareza, relevância e atualização |
| Transparência | informações claras, precisas e facilmente acessíveis |
| Segurança | medidas técnicas e administrativas contra acessos não autorizados e perdas |
| Prevenção | medidas para evitar a ocorrência de danos |
| Não discriminação | nada de fins discriminatórios ilícitos ou abusivos |
| Responsabilização e prestação de contas | demonstrar medidas eficazes e que elas funcionam |

## Pares que confundem
- **Finalidade e adequação**: a primeira olha o propósito declarado. A segunda verifica se o tratamento combina com esse propósito.
- **Adequação e necessidade**: dado compatível, mas em excesso, fere a necessidade.
- **Livre acesso e transparência**: no livre acesso, o titular consulta os próprios dados. Na transparência, o agente informa com clareza como trata e quem trata.
- **Segurança e prevenção**: a segurança protege o dado contra acesso indevido, perda ou alteração. A prevenção busca evitar danos causados pelo tratamento.

> Pegadinha FGV: transparência não derruba segredo. A própria definição ressalva os segredos comercial e industrial.

## Exemplo
Um formulário para agendar visita ao fórum pede nome, documento, religião e renda. Nome e documento servem ao agendamento. Religião e renda são excessivos: o princípio ferido é a **necessidade**. Se o tribunal depois usar a lista para divulgar um curso pago, fere a **finalidade**, porque trata os dados de forma incompatível com o que informou.

## Prestação de contas
Não basta ter política escrita. O agente precisa **comprovar** que cumpre as normas e que as medidas são eficazes. Registros, relatórios e testes servem para isso.
`,
          literais: [
            ['lgpd', 'LGPD, art. 6º, I', 'I - finalidade: realização do tratamento para propósitos legítimos, [[específicos]], explícitos e [[informados]] ao titular, sem possibilidade de tratamento [[posterior]] de forma incompatível com essas finalidades;', ['genéricos', 'alheios', 'anterior', 'gratuito']],
            ['lgpd', 'LGPD, art. 6º, II e III', 'II - [[adequação]]: compatibilidade do tratamento com as finalidades informadas ao titular, de acordo com o contexto do tratamento;\nIII - [[necessidade]]: limitação do tratamento ao mínimo necessário para a realização de suas finalidades, com abrangência dos dados pertinentes, proporcionais e não excessivos em relação às finalidades do tratamento de dados;', ['prevenção', 'segurança', 'transparência', 'qualidade dos dados']],
            ['lgpd', 'LGPD, art. 6º, IV e VI', 'IV - [[livre acesso]]: garantia, aos titulares, de consulta facilitada e gratuita sobre a forma e a duração do tratamento, bem como sobre a integralidade de seus dados pessoais;\nVI - [[transparência]]: garantia, aos titulares, de informações claras, precisas e facilmente acessíveis sobre a realização do tratamento e os respectivos agentes de tratamento, observados os segredos comercial e industrial;', ['não discriminação', 'prevenção', 'necessidade', 'portabilidade']],
            ['lgpd', 'LGPD, art. 6º, X', 'X - responsabilização e prestação de contas: [[demonstração]], pelo agente, da adoção de medidas [[eficazes]] e capazes de comprovar a observância e o cumprimento das normas de proteção de dados pessoais e, inclusive, da eficácia dessas medidas.', ['promessa', 'sigilosas', 'dispensa', 'onerosas']],
          ],
          lacunas: [
            ['Pedir só os dados indispensáveis ao serviço atende ao princípio da [[necessidade]]. Manter o cadastro exato e atualizado atende ao princípio da [[qualidade dos dados]].', ['não discriminação', 'transparência', 'prevenção']],
            ['Usar medidas técnicas e administrativas contra acessos não autorizados é o princípio da [[segurança]]. Adotar medidas para que o tratamento não cause danos é o da [[prevenção]].', ['transparência', 'adequação', 'finalidade']],
          ],
        }),
        missao({
          titulo: 'LGPD: a base', rotulo: 'Alcance, termos e princípios', nivel: 'Fácil',
          dicas: ['Volte à definição e procure a palavra que decide.'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'Uma empresa com sede e servidores em Portugal oferece, pela internet, um serviço de acompanhamento de processos a pessoas que moram em João Pessoa. Ela não tem filial no Brasil.',
              comando: 'Sobre a aplicação da LGPD a esse tratamento de dados, é correto afirmar que a lei',
              alternativas: [
                'não se aplica, porque a sede da empresa fica fora do país.',
                'não se aplica, porque os dados ficam guardados em outro país.',
                'aplica-se, porque o serviço é oferecido a pessoas localizadas no Brasil.',
                'aplica-se apenas aos titulares que tenham nacionalidade brasileira.',
                'aplica-se apenas depois que a empresa abrir filial no Brasil.',
              ],
              certa: 'C',
              porque: 'O art. 3º aplica a lei quando o objetivo é oferecer bens ou serviços, ou tratar dados de indivíduos localizados no território nacional. A sede da empresa e o local de armazenamento não importam. A lei também não exige filial no país nem nacionalidade brasileira do titular.',
            },
            {
              licoes: [2],
              enunciado: 'O Tribunal de Justiça definiu quais dados dos estagiários seriam coletados e para quê. Contratou a empresa Delta para processar esses dados conforme suas instruções e indicou a servidora Rita como canal de comunicação com os titulares e com a ANPD.',
              comando: 'O Tribunal, a empresa Delta e Rita são, respectivamente,',
              alternativas: [
                'controlador, operadora e encarregada.',
                'operador, controladora e encarregada.',
                'controlador, encarregada e operadora.',
                'encarregado, operadora e titular.',
                'operador, encarregada e controladora.',
              ],
              certa: 'A',
              porque: 'O Tribunal decide sobre o tratamento, logo é o controlador. A Delta trata os dados em nome dele e segue instruções: é a operadora. Rita faz a comunicação entre o controlador, os titulares e a ANPD, papel do encarregado. Titular é a pessoa a quem os dados se referem, aqui os estagiários.',
            },
            {
              licoes: [2],
              enunciado: 'Ao revisar o cadastro de servidores, a analista Lúcia separou os campos que guardam dados pessoais sensíveis, para lhes dar proteção reforçada.',
              comando: 'Os campos a seguir contêm dado pessoal sensível, conforme a definição da LGPD, à exceção de um. Assinale-o.',
              alternativas: [
                'Filiação a sindicato.',
                'Impressão digital usada no ponto.',
                'Convicção religiosa.',
                'Laudo de saúde ocupacional.',
                'Renda mensal da família.',
              ],
              certa: 'E',
              porque: 'A renda é dado pessoal, mas não está na lista do art. 5º, II. Filiação a sindicato, biometria, convicção religiosa e saúde aparecem expressamente nessa lista. Informação financeira parece delicada e por isso é a troca mais comum nas provas.',
            },
            {
              licoes: [3],
              enunciado: 'Para agendar o atendimento no balcão virtual, o formulário de um tribunal exige nome, e-mail, religião e nome dos pais. Os dois últimos campos não têm uso algum no agendamento.',
              comando: 'A exigência desses dois campos contraria, de forma direta, o princípio da LGPD denominado',
              alternativas: [
                'livre acesso.',
                'necessidade.',
                'qualidade dos dados.',
                'segurança.',
                'transparência.',
              ],
              certa: 'B',
              porque: 'A necessidade limita o tratamento ao mínimo para cumprir a finalidade, com dados pertinentes e não excessivos. Religião e nome dos pais são excessivos para agendar. Qualidade dos dados trata de exatidão e atualização, e transparência trata de informar bem o titular, o que o caso não discute.',
            },
            {
              licoes: [1],
              enunciado: [
                'Avalie as afirmativas sobre a LGPD e assinale (V) para a verdadeira e (F) para a falsa.',
                '( ) A autodeterminação informativa é um dos fundamentos da proteção de dados pessoais.',
                '( ) A lei alcança somente os tratamentos realizados em meio digital.',
                '( ) O tratamento feito por pessoa natural para fins exclusivamente particulares e não econômicos fica fora da lei.',
              ],
              comando: 'As afirmativas são, respectivamente,',
              alternativas: ['V – V – V.', 'V – F – F.', 'F – V – V.', 'V – F – V.', 'F – F – V.'],
              certa: 'D',
              porque: 'A autodeterminação informativa está no art. 2º, II. A segunda é falsa: o art. 1º diz “inclusive nos meios digitais”, o que abrange também o papel. A terceira repete a exclusão do art. 4º, I.',
            },
            {
              licoes: [2],
              enunciado: 'Antes de enviar uma base para análise interna, a equipe do analista Davi trocou o CPF de cada pessoa por um código. A tabela que liga código e CPF ficou guardada à parte, em ambiente controlado e seguro do próprio tribunal.',
              comando: 'Segundo a LGPD, a técnica usada pela equipe é a',
              alternativas: ['eliminação.', 'anonimização.', 'pseudonimização.', 'portabilidade.', 'difusão.'],
              certa: 'C',
              porque: 'Na pseudonimização, o dado só volta a ser associado à pessoa com informação adicional mantida separadamente pelo controlador, em ambiente controlado e seguro. Foi o que ocorreu com a tabela de códigos. Na anonimização, essa associação deixaria de ser possível com meios técnicos razoáveis.',
            },
            {
              licoes: [3],
              enunciado: 'Uma empresa tem política de proteção de dados bem escrita. Em uma fiscalização, porém, não conseguiu apresentar evidência alguma de que as medidas previstas foram adotadas nem de que funcionam.',
              comando: 'A situação revela descumprimento direto do princípio da',
              alternativas: [
                'responsabilização e prestação de contas.',
                'adequação.',
                'não discriminação.',
                'qualidade dos dados.',
                'finalidade.',
              ],
              certa: 'A',
              porque: 'O art. 6º, X, exige que o agente demonstre a adoção de medidas eficazes e capazes de comprovar o cumprimento das normas, inclusive a eficácia dessas medidas. Documento sem evidência não basta. Adequação e finalidade tratam do propósito do uso, que não está em discussão.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'LGPD na prática: bases, direitos, segurança e sanções', tituloCurto: 'LGPD na prática',
      fases: [
        licao({
          titulo: 'Bases legais e tratamento pelo poder público', rotulo: 'Bases legais', incidencia: 'alta', edital: ['GR6', 'FT15'],
          dicas: ['O dado é comum ou sensível?', 'Consentimento é uma opção entre várias.'],
          fonte: LGPD,
          resumo: `
Todo tratamento precisa de uma **base legal**. O consentimento é só uma delas e não vale mais que as outras.

## Comparação entre os arts. 7º e 11
| Hipótese | Dado comum | Dado sensível |
| Consentimento | sim | sim, específico e destacado |
| Obrigação legal ou regulatória | sim | sim |
| Políticas públicas pela administração | sim | sim |
| Estudos por órgão de pesquisa | sim | sim |
| Exercício regular de direitos | sim | sim, inclusive em contrato |
| Proteção da vida ou da incolumidade física | sim | sim |
| Tutela da saúde, por profissionais e serviços de saúde ou autoridade sanitária | sim | sim |
| Execução de contrato, a pedido do titular | sim | não consta |
| Legítimo interesse | sim | **não** |
| Proteção do crédito | sim | **não** |
| Prevenção à fraude na identificação e autenticação em cadastros | não consta | sim |

> Pegadinha FGV: dado sensível **pode** ser tratado sem consentimento, nas hipóteses do art. 11, II. O que não pode é usar legítimo interesse.

## Consentimento (art. 8º)
- Por escrito ou por outro meio que demonstre a vontade. Se escrito, em cláusula destacada.
- O ônus da prova é do **controlador**.
- Autorização genérica é **nula**.
- Pode ser revogado a qualquer momento, de forma gratuita e facilitada. O que foi tratado antes da revogação fica ratificado.

## Poder público (arts. 23 a 27)
O tratamento atende à finalidade pública e busca o interesse público, para executar competências legais. O órgão deve informar as hipóteses em que trata dados, de preferência no seu sítio eletrônico, e **indicar encarregado**. Se usar a dispensa de consentimento para dado sensível por obrigação legal ou política pública, deve dar publicidade a ela.

É vedado transferir a entidades privadas dados das bases públicas, exceto:
- execução descentralizada de atividade pública que exija a transferência;
- dados acessíveis publicamente;
- previsão legal, contrato, convênio ou instrumento congênere;
- prevenção de fraudes e segurança do titular, sem outro uso.

## Estatais (art. 24)
Em regime de concorrência, seguem as regras das pessoas jurídicas de direito privado. Quando executam políticas públicas, seguem as do poder público.
`,
          literais: [
            ['lgpd', 'LGPD, art. 7º, IX', 'IX - quando necessário para atender aos interesses [[legítimos]] do controlador ou de terceiro, exceto no caso de prevalecerem direitos e liberdades [[fundamentais]] do titular que exijam a proteção dos dados pessoais; ou', ['econômicos', 'contratuais', 'sigilosos']],
            ['lgpd', 'LGPD, art. 8º, §§ 2º e 4º', '§ 2º Cabe ao [[controlador]] o ônus da prova de que o consentimento foi obtido em conformidade com o disposto nesta Lei.\n§ 4º O consentimento deverá referir-se a finalidades determinadas, e as autorizações [[genéricas]] para o tratamento de dados pessoais serão [[nulas]].', ['titular', 'encarregado', 'específicas', 'presumidas']],
            ['lgpd', 'LGPD, art. 11, I', 'I - quando o titular ou seu responsável legal consentir, de forma específica e [[destacada]], para [[finalidades específicas]];', ['tácita', 'verbal', 'interesses legítimos', 'qualquer finalidade']],
            ['lgpd', 'LGPD, art. 23 (trecho)', 'deverá ser realizado para o atendimento de sua [[finalidade pública]], na persecução do [[interesse público]], com o objetivo de executar as competências legais ou cumprir as atribuições legais do serviço público, desde que:', ['receita própria', 'lucro institucional', 'consentimento prévio']],
          ],
          lacunas: [
            ['A proteção do [[crédito]] e o legítimo interesse servem de base para dado pessoal comum, mas não para dado [[sensível]].', ['cadastral', 'emprego', 'profissional']],
            ['O consentimento pode ser [[revogado]] a qualquer momento, por procedimento [[gratuito]] e facilitado.', ['vendido', 'judicial', 'oneroso']],
            ['Em regra, é [[vedado]] ao Poder Público transferir dados pessoais de suas bases a entidades privadas. Uma das exceções é a transferência com [[previsão legal]] ou respaldada em contrato ou convênio.', ['obrigatório', 'facultado', 'fim lucrativo', 'preço simbólico']],
          ],
        }),
        licao({
          titulo: 'Direitos do titular', rotulo: 'Direitos do titular', incidencia: 'alta', edital: ['GR7', 'FT15'],
          dicas: ['Separe a resposta imediata da resposta com prazo.', 'O texto atual do art. 20 mudou em 2019.'],
          fonte: LGPD,
          resumo: `
O titular exerce os direitos **perante o controlador**, a qualquer momento e mediante requisição. O atendimento é **sem custos**.

## O que ele pode pedir (art. 18)
- confirmação da existência de tratamento;
- acesso aos dados;
- correção de dados incompletos, inexatos ou desatualizados;
- anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a lei;
- portabilidade a outro fornecedor, conforme regulamentação da ANPD;
- eliminação dos dados tratados com consentimento, salvo as hipóteses do art. 16;
- informação sobre com quem o controlador compartilhou os dados;
- informação sobre a possibilidade de não consentir e as consequências disso;
- revogação do consentimento.

Ele também pode **peticionar** contra o controlador perante a ANPD e perante os organismos de defesa do consumidor. E pode se opor a tratamento feito sem consentimento, se houver descumprimento da lei.

## Prazos (art. 19)
| Forma | Quando |
| Confirmação ou acesso em formato simplificado | imediatamente |
| Declaração clara e completa, com origem, critérios e finalidade | em até **15 dias** do requerimento |

> Pegadinha FGV: perante o **poder público**, prazos e procedimentos seguem legislação específica, em especial a Lei do Habeas Data, a Lei do Processo Administrativo e a Lei de Acesso à Informação (art. 23, § 3º).

## Decisão automatizada (art. 20)
O titular pode solicitar a **revisão** de decisões tomadas **unicamente** com base em tratamento automatizado que afetem seus interesses, como perfil profissional, de consumo e de crédito. A redação original dizia “por pessoa natural”. A Lei nº 13.853/2019 retirou essa expressão. Se o controlador negar informações por segredo comercial e industrial, a ANPD **poderá** fazer auditoria para verificar aspectos discriminatórios.

## Limites
- A portabilidade não inclui dado já anonimizado pelo controlador.
- Pode-se conservar o dado após o término do tratamento para cumprir obrigação legal, para estudo por órgão de pesquisa, para transferência a terceiro nos termos da lei ou para uso exclusivo do controlador, com o dado anonimizado (art. 16).
- Dados sobre o exercício regular de direitos não podem ser usados contra o titular (art. 21).
`,
          literais: [
            ['lgpd', 'LGPD, art. 18, caput', 'O titular dos dados pessoais tem direito a obter do [[controlador]], em relação aos dados do titular por ele tratados, a qualquer momento e mediante [[requisição]]:', ['encarregado', 'Judiciário', 'pagamento', 'ordem judicial']],
            ['lgpd', 'LGPD, art. 19, II', 'II - por meio de declaração clara e completa, que indique a origem dos dados, a inexistência de registro, os critérios utilizados e a finalidade do tratamento, observados os segredos comercial e industrial, fornecida no prazo de até [[15 (quinze) dias]], contado da data do [[requerimento]] do titular.', ['5 (cinco) dias', '30 (trinta) dias', 'cadastro', 'consentimento']],
            ['lgpd', 'LGPD, art. 20, caput', 'Art. 20. O titular dos dados tem direito a solicitar a [[revisão]] de decisões tomadas [[unicamente]] com base em tratamento [[automatizado]] de dados pessoais que afetem seus interesses, incluídas as decisões destinadas a definir o seu perfil pessoal, profissional, de consumo e de crédito ou os aspectos de sua personalidade.', ['publicação', 'parcialmente', 'manual', 'anulação']],
            ['lgpd', 'LGPD, art. 18, § 7º', '§ 7º A portabilidade dos dados pessoais a que se refere o inciso V do caput deste artigo não inclui dados que já tenham sido [[anonimizados]] pelo controlador.', ['corrigidos', 'consultados', 'compartilhados']],
          ],
          lacunas: [
            ['A confirmação em formato [[simplificado]] é imediata. A declaração clara e [[completa]] tem prazo de até 15 dias.', ['sigiloso', 'impresso', 'resumida']],
            ['O texto em vigor do art. 20 garante a revisão, mas [[não exige]] que ela seja feita por pessoa natural. Se o controlador alegar segredo [[comercial e industrial]], a ANPD poderá realizar auditoria.', ['ainda exige', 'proíbe', 'de Estado', 'profissional']],
          ],
        }),
        missao({
          titulo: 'Bases legais e direitos', rotulo: 'Bases legais e direitos', nivel: 'Médio',
          dicas: ['Dado comum e dado sensível têm listas diferentes.', 'Desconfie de “sempre” e “somente”.'],
          questoes: [
            {
              licoes: [4, 2],
              enunciado: 'Um banco coleta a biometria facial dos clientes no caixa eletrônico. O setor de marketing quer usar essas imagens para estudar hábitos de consumo e justifica o novo uso com base no legítimo interesse do controlador.',
              comando: 'Diante da LGPD, essa justificativa é',
              alternativas: [
                'adequada, desde que o novo uso conste da política de privacidade do banco.',
                'inadequada, pois o legítimo interesse não é base para tratar dado sensível.',
                'adequada, pois a biometria é dado pessoal comum quando coletada por banco.',
                'inadequada, pois o dado sensível depende sempre do consentimento do titular.',
                'adequada, desde que o estudo seja feito por uma empresa operadora.',
              ],
              certa: 'B',
              porque: 'A biometria vinculada a uma pessoa é dado sensível, e o art. 11 não traz o legítimo interesse entre as suas hipóteses. Mas também é errado dizer que o consentimento é sempre exigido: o art. 11, II, lista casos em que ele é dispensado. Contratar operadora ou avisar na política não cria base legal.',
            },
            {
              licoes: [4],
              enunciado: 'No cadastro de uma loja virtual, o cliente assina termo com a frase “autorizo o uso dos meus dados para quaisquer finalidades de interesse da empresa”. Depois, ele contesta o uso dos dados.',
              comando: 'Conforme a LGPD, essa autorização é',
              alternativas: [
                'válida, por ter sido fornecida por escrito.',
                'válida, porque cabe ao cliente provar o vício do consentimento.',
                'válida, até que o cliente obtenha ordem judicial para revogá-la.',
                'nula, por não se referir a finalidades determinadas.',
                'nula, por não ter sido registrada na ANPD.',
              ],
              certa: 'D',
              porque: 'O art. 8º, § 4º, declara nulas as autorizações genéricas: o consentimento deve se referir a finalidades determinadas. A forma escrita não corrige o defeito. O ônus da prova é do controlador, não do cliente, e a revogação não depende de juiz. A lei não prevê registro do termo na ANPD.',
            },
            {
              licoes: [4],
              enunciado: 'Por força de lei, o TJPB informa periodicamente à administração tributária os rendimentos pagos aos seus servidores.',
              comando: 'A base legal da LGPD que sustenta diretamente esse tratamento é',
              alternativas: [
                'o cumprimento de obrigação legal ou regulatória.',
                'a proteção do crédito.',
                'a tutela da saúde.',
                'o consentimento do servidor.',
                'a realização de estudos por órgão de pesquisa.',
              ],
              certa: 'A',
              porque: 'O envio decorre de lei, o que se encaixa no art. 7º, II. Pedir consentimento seria um erro, porque o servidor não poderia impedir o cumprimento da obrigação ao revogá-lo. As demais bases tratam de situações que o caso não descreve.',
            },
            {
              licoes: [4],
              enunciado: 'A LGPD proíbe o Poder Público de transferir a entidades privadas dados pessoais constantes de bases a que tenha acesso, mas prevê exceções.',
              comando: 'As situações a seguir são exceções previstas na lei, à exceção de uma. Assinale-a.',
              alternativas: [
                'Execução descentralizada de atividade pública que exija a transferência, para esse fim específico.',
                'Dados acessíveis publicamente, observadas as disposições da lei.',
                'Transferência respaldada em contrato, convênio ou instrumento congênere.',
                'Prevenção de fraudes e irregularidades, vedado o tratamento para outras finalidades.',
                'Interesse comercial da entidade privada, com desconto oferecido ao cidadão.',
              ],
              certa: 'E',
              porque: 'O art. 26, § 1º, não autoriza a transferência por interesse comercial, mesmo que haja vantagem para o cidadão. A execução descentralizada, os dados acessíveis publicamente, a previsão legal ou contratual e a prevenção de fraudes estão nos incisos I, III, IV e V.',
            },
            {
              licoes: [5],
              enunciado: 'Marina, cliente de uma empresa privada de telefonia, pediu a confirmação de que seus dados são tratados. Pediu também uma declaração completa, com origem dos dados, critérios e finalidade.',
              comando: 'Sem regra setorial diversa da ANPD, a empresa deve fornecer',
              alternativas: [
                'a confirmação simplificada em até 15 dias e a declaração completa em até 30 dias.',
                'as duas respostas em até 72 horas, mediante o pagamento de uma taxa de busca.',
                'a confirmação simplificada de imediato e a declaração completa em até 15 dias.',
                'a declaração completa de imediato e a confirmação simplificada em até 15 dias.',
                'as duas respostas em até 15 dias, contados da autorização dada pela ANPD.',
              ],
              certa: 'C',
              porque: 'O art. 19 prevê o formato simplificado imediatamente e a declaração clara e completa em até 15 dias, contados do requerimento. O atendimento é gratuito e não depende de autorização da ANPD. Se a controladora fosse órgão público, os prazos seguiriam legislação específica, como a Lei de Acesso à Informação.',
            },
            {
              licoes: [5],
              enunciado: 'Um aplicativo de crédito negou o empréstimo de Otávio com base apenas na nota calculada por um algoritmo, sem qualquer participação humana.',
              comando: 'De acordo com a redação em vigor da LGPD, Otávio',
              alternativas: [
                'não pode pedir revisão, porque a análise de crédito é exceção à regra.',
                'pode exigir, por texto expresso da lei, que uma pessoa natural refaça a análise.',
                'só pode pedir revisão se a decisão tiver usado dado pessoal sensível.',
                'pode solicitar a revisão, embora a lei não imponha revisor humano.',
                'só pode pedir revisão depois de obter decisão judicial favorável.',
              ],
              certa: 'D',
              porque: 'O art. 20 garante a revisão de decisões tomadas unicamente com base em tratamento automatizado, e cita o perfil de crédito. A expressão “por pessoa natural” saiu do texto com a Lei nº 13.853/2019, por isso a lei não obriga a revisão humana. O pedido independe de dado sensível e de ação judicial.',
            },
            {
              licoes: [5, 4],
              enunciado: [
                'Sobre os direitos do titular previstos na LGPD, analise as afirmativas a seguir.',
                'I. A portabilidade abrange também os dados já anonimizados pelo controlador.',
                'II. O requerimento do titular deve ser atendido sem custos para ele.',
                'III. A revogação do consentimento torna irregulares os tratamentos feitos antes dela.',
              ],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'III, apenas.', 'I e II, apenas.', 'II e III, apenas.'],
              certa: 'B',
              porque: 'A afirmativa II repete o art. 18, § 5º. A I contraria o § 7º do mesmo artigo, que exclui os dados anonimizados. A III contraria o art. 8º, § 5º, que ratifica os tratamentos feitos sob o consentimento antes manifestado, enquanto não houver pedido de eliminação.',
            },
            {
              licoes: [4],
              enunciado: 'Um tribunal trata laudos médicos dos servidores para conceder a licença de saúde prevista em lei. Um servidor alega que o tratamento é irregular porque não assinou termo de consentimento.',
              comando: 'Diante da LGPD, o tratamento é',
              alternativas: [
                'irregular, pois o dado de saúde exige consentimento específico em todos os casos.',
                'irregular, até que a ANPD autorize previamente o uso dos laudos pelo tribunal.',
                'regular, com base no legítimo interesse do tribunal em organizar seu pessoal.',
                'regular, desde que os laudos sejam anonimizados antes da análise do pedido.',
                'regular sem consentimento, dada publicidade a essa dispensa pelo órgão.',
              ],
              certa: 'E',
              porque: 'O art. 11, II, “a”, dispensa o consentimento quando o dado sensível é indispensável ao cumprimento de obrigação legal. O § 2º manda o órgão público dar publicidade à dispensa. Legítimo interesse não serve para dado sensível, e um laudo anonimizado não permitiria conceder a licença à pessoa certa.',
            },
          ],
        }),
        licao({
          titulo: 'Agentes, incidentes e privacidade desde a concepção', rotulo: 'Agentes e segurança', incidencia: 'média', edital: ['GR8', 'FT15'],
          dicas: ['Quem decide responde, mas quem executa também pode responder.', 'A proteção começa no projeto, não na entrega.'],
          fonte: LGPD,
          resumo: `
## Deveres dos agentes
- **Controlador e operador** mantêm registro das operações, sobretudo quando a base é o legítimo interesse (art. 37).
- O **operador** segue as instruções do controlador (art. 39).
- O **controlador** indica o encarregado e divulga a identidade e o contato dele (art. 41).
- A ANPD pode determinar que o controlador elabore **relatório de impacto** (art. 38).

O encarregado recebe reclamações dos titulares e comunicações da ANPD e orienta funcionários e contratados.

## Responsabilidade (arts. 42 e 43)
Quem causa dano em violação à lei deve repará-lo. O operador responde **solidariamente** quando descumpre a legislação ou não segue as instruções lícitas do controlador. O agente só se livra se provar que não fez o tratamento, que não houve violação à lei ou que a culpa é exclusiva do titular ou de terceiro. O juiz **pode** inverter o ônus da prova a favor do titular.

## Segurança (art. 46)
As medidas são **técnicas e administrativas** e devem ser observadas **desde a fase de concepção** do produto ou serviço até a sua execução.

| Ideia | Na prática |
| Privacidade desde a concepção | avaliar riscos e coletar o mínimo já no projeto |
| Privacidade por padrão | a configuração inicial é a mais protetiva, sem o usuário precisar agir |

Controles técnicos comuns: criptografia, controle de acesso pelo menor privilégio, registro de acessos, pseudonimização, mascaramento, prazo de retenção com descarte e dados fictícios ou anonimizados no ambiente de testes.

## Incidentes (art. 48)
O **controlador** comunica à ANPD **e** ao titular o incidente que possa causar risco ou dano relevante. A lei fala em prazo razoável, definido pela ANPD. A Resolução CD/ANPD nº 15/2024 fixou **três dias úteis**, contados de quando o controlador sabe que o incidente afetou dados pessoais.

A comunicação informa a natureza dos dados, os titulares envolvidos, as medidas de segurança usadas, os riscos, os motivos de eventual demora e as medidas adotadas. Na análise da gravidade, conta a favor ter tornado os dados **ininteligíveis** para terceiros, por exemplo com criptografia.

> Pegadinha FGV: nem todo incidente é comunicado. O critério é o risco ou dano **relevante** aos titulares.

## Boas práticas (art. 50)
O programa de governança em privacidade traz políticas, avaliação de riscos, plano de resposta a incidentes e monitoramento contínuo.
`,
          literais: [
            ['lgpd', 'LGPD, art. 46, caput', 'Os agentes de tratamento devem adotar medidas de segurança, técnicas e [[administrativas]] aptas a proteger os dados pessoais de acessos não [[autorizados]] e de situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou qualquer forma de tratamento inadequado ou ilícito.', ['financeiras', 'registrados', 'judiciais', 'gratuitos']],
            ['lgpd', 'LGPD, art. 46, § 2º', '§ 2º As medidas de que trata o caput deste artigo deverão ser observadas desde a fase de [[concepção]] do produto ou do serviço até a sua [[execução]].', ['homologação', 'venda', 'divulgação']],
            ['lgpd', 'LGPD, art. 48, caput', 'O controlador deverá comunicar à autoridade nacional e ao [[titular]] a ocorrência de incidente de segurança que possa acarretar risco ou dano [[relevante]] aos titulares.', ['operador', 'encarregado', 'irreversível', 'hipotético']],
            ['lgpd', 'LGPD, art. 37', 'O controlador e o operador devem manter [[registro]] das operações de tratamento de dados pessoais que realizarem, especialmente quando baseado no [[legítimo interesse]].', ['sigilo', 'seguro', 'consentimento', 'interesse público']],
            ['lgpd', 'LGPD, art. 42, § 1º, I (trecho)', 'I - o operador responde [[solidariamente]] pelos danos causados pelo tratamento quando descumprir as obrigações da legislação de proteção de dados ou quando não tiver seguido as instruções [[lícitas]] do controlador,', ['subsidiariamente', 'verbais', 'regressivamente', 'sigilosas']],
          ],
          lacunas: [
            ['Pelo regulamento da ANPD, o [[controlador]] comunica o incidente relevante em até [[três dias úteis]], contados de quando soube que ele afetou dados pessoais.', ['operador', 'titular', '24 horas', 'quinze dias úteis']],
            ['Vir com a opção mais protetiva já marcada é privacidade por [[padrão]]. Avaliar riscos e reduzir a coleta ainda no projeto é privacidade desde a [[concepção]].', ['exceção', 'homologação', 'contrato'], { titulo: 'Proteção de dados no projeto de sistemas' }],
          ],
        }),
        licao({
          titulo: 'Sanções e a ANPD de hoje', rotulo: 'Sanções e ANPD', incidencia: 'média', edital: ['GR8', 'FT15'],
          dicas: ['O infrator é órgão público ou empresa?', 'Compare o percentual com o teto em reais.'],
          fonte: LGPD,
          resumo: `
## Sanções administrativas (art. 52)
| Sanção | Detalhe |
| Advertência | indica prazo para medidas corretivas |
| Multa simples | até 2% do faturamento no Brasil no último exercício, sem tributos, limitada a R$ 50 milhões **por infração** |
| Multa diária | respeita o mesmo teto |
| Publicização da infração | depois de apurada e confirmada |
| Bloqueio dos dados | até a regularização |
| Eliminação dos dados | dos dados a que se refere a infração |
| Suspensão parcial do banco de dados | até 6 meses, prorrogável por igual período |
| Suspensão da atividade de tratamento | até 6 meses, prorrogável por igual período |
| Proibição parcial ou total da atividade | ligada a tratamento de dados |

## Regras de aplicação
- Sempre após procedimento administrativo com **ampla defesa**. As sanções são graduais, isoladas ou cumulativas.
- As três últimas só cabem depois de já ter sido imposta ao menos uma das sanções de multa, publicização, bloqueio ou eliminação, para o **mesmo caso concreto**. Advertência não basta.
- Pesam a gravidade, a boa-fé, a vantagem obtida, a condição econômica, a reincidência, a cooperação e as boas práticas.
- O dinheiro das multas vai para o Fundo de Defesa de Direitos Difusos.
- As sanções da LGPD não substituem as de outras leis.

> Pegadinha FGV: órgão público **não** recebe multa da LGPD. O § 3º permite advertência, publicização, bloqueio, eliminação, suspensões e proibição.

## Quem aplica
A aplicação das sanções da LGPD compete **exclusivamente à ANPD** (art. 55-K).

## A ANPD hoje (art. 55-A)
A Lei nº 15.352/2026 mudou o nome e reforçou a autonomia. Agora é a **Agência** Nacional de Proteção de Dados, autarquia de natureza especial vinculada ao Ministério da Justiça e Segurança Pública. Tem autonomia funcional, técnica, decisória, administrativa e financeira, patrimônio próprio e sede no Distrito Federal.

Material antigo diz “órgão integrante da Presidência da República”. Isso não vale mais.

O **Conselho Diretor** tem 5 diretores, com mandato de 4 anos, nomeados pelo Presidente da República após aprovação do Senado. Já o Conselho Nacional de Proteção de Dados Pessoais e da Privacidade tem papel consultivo: propõe diretrizes, sugere ações e não aplica sanção.
`,
          literais: [
            ['lgpd', 'LGPD, art. 52, II', 'II - multa simples, de até [[2% (dois por cento)]] do [[faturamento]] da pessoa jurídica de direito privado, grupo ou conglomerado no Brasil no seu último exercício, excluídos os tributos, limitada, no total, a [[R$ 50.000.000,00 (cinquenta milhões de reais)]] por infração;', ['10% (dez por cento)', 'patrimônio', 'R$ 10.000.000,00 (dez milhões de reais)', 'lucro']],
            ['lgpd', 'LGPD, art. 52, X', 'X - suspensão parcial do funcionamento do [[banco de dados]] a que se refere a infração pelo período máximo de [[6 (seis) meses]], prorrogável por igual período, até a regularização da atividade de tratamento pelo controlador;', ['sítio eletrônico', '30 (trinta) dias', '2 (dois) anos']],
            ['lgpd', 'LGPD, art. 52, § 3º (trecho)', '§ 3º O disposto nos incisos I, IV, V, VI, X, XI e XII do caput deste artigo [[poderá]] ser aplicado às entidades e aos órgãos [[públicos]],', ['não poderá', 'privados', 'estrangeiros']],
            ['lgpd', 'LGPD, art. 55-A (trecho)', 'Art. 55-A. Fica criada a [[Agência]] Nacional de Proteção de Dados (ANPD), [[autarquia]] de natureza especial vinculada ao Ministério da [[Justiça e Segurança Pública]], dotada de autonomia funcional, técnica, decisória, administrativa e financeira,', ['Autoridade', 'empresa pública', 'Ciência e Tecnologia', 'fundação']],
          ],
          lacunas: [
            ['A suspensão do tratamento só cabe depois de imposta, no [[mesmo]] caso concreto, ao menos uma das sanções de multa, publicização, bloqueio ou eliminação. A simples [[advertência]] não abre esse caminho.', ['primeiro', 'outro', 'denúncia', 'publicidade']],
            ['Um tribunal pode sofrer advertência, mas não [[multa]]. O dinheiro arrecadado das empresas vai para o Fundo de Defesa de Direitos [[Difusos]].', ['publicização', 'bloqueio', 'Individuais', 'Autorais']],
          ],
        }),
        missao({
          titulo: 'Segurança, responsabilidade e sanções', rotulo: 'Incidentes e sanções', nivel: 'Médio',
          dicas: ['Veja quem é o infrator antes de escolher a sanção.', 'Compare o resultado da conta com o limite legal.'],
          questoes: [
            {
              licoes: [6],
              enunciado: 'Um arquivo com laudos médicos e dados bancários de servidores, sem criptografia, foi copiado por invasores. O tribunal é o controlador, e a empresa Gama hospeda o sistema como operadora.',
              comando: 'Quanto à comunicação do incidente, o tribunal deve',
              alternativas: [
                'comunicá-lo à ANPD e aos titulares, dado o risco relevante do vazamento.',
                'comunicá-lo apenas à ANPD, a quem cabe avisar os titulares afetados.',
                'aguardar o fim da perícia, para então comunicar com informações completas.',
                'comunicá-lo apenas aos titulares, pois a ANPD não fiscaliza órgãos públicos.',
                'repassar o dever à empresa Gama, que passa a ser a única responsável.',
              ],
              certa: 'A',
              porque: 'O art. 48 atribui ao controlador a comunicação à autoridade nacional e ao titular quando o incidente possa causar risco ou dano relevante. Laudos e dados bancários sem criptografia criam esse risco. A comunicação não espera o fim da perícia, pois as informações podem ser completadas depois. O dever é do controlador, não da operadora.',
            },
            {
              licoes: [6],
              enunciado: 'No novo aplicativo de um tribunal, a opção “compartilhar minha localização” já vem desligada. O usuário precisa ligá-la, se quiser. Quem não mexe em nada fica com a configuração mais protetiva.',
              comando: 'Esse comportamento do aplicativo é um exemplo de',
              alternativas: ['anonimização.', 'portabilidade.', 'privacidade por padrão.', 'publicização.', 'bloqueio de dados.'],
              certa: 'C',
              porque: 'Privacidade por padrão significa que a configuração inicial já é a mais protetiva, sem exigir ação do usuário. Bloqueio é a suspensão temporária de um tratamento, e anonimização retira a ligação entre o dado e a pessoa. Nada disso ocorre no caso.',
            },
            {
              licoes: [6],
              enunciado: 'A empresa operadora de um sistema ignorou as instruções lícitas do controlador e usou os dados dos usuários para outro fim. Alguns titulares sofreram dano.',
              comando: 'Perante esses titulares, a operadora',
              alternativas: [
                'não responde, porque só o controlador toma decisões sobre os dados.',
                'responde apenas se ficar provada a intenção de prejudicar.',
                'responde de forma subsidiária, depois de esgotados os bens do controlador.',
                'responde apenas perante o controlador, em ação de regresso.',
                'responde de forma solidária e equipara-se ao controlador.',
              ],
              certa: 'E',
              porque: 'O art. 42, § 1º, I, prevê responsabilidade solidária do operador que descumpre a legislação ou não segue as instruções lícitas, hipótese em que ele se equipara ao controlador. A lei não fala em subsidiariedade nem exige prova de intenção. O direito de regresso existe entre os responsáveis, mas não afasta o dever perante o titular.',
            },
            {
              licoes: [7],
              enunciado: 'Após processo administrativo com ampla defesa, a ANPD confirmou infração à LGPD cometida por um órgão do Poder Judiciário estadual.',
              comando: 'A ANPD pode aplicar ao órgão as sanções a seguir, à exceção de uma. Assinale-a.',
              alternativas: [
                'Advertência.',
                'Multa simples.',
                'Publicização da infração.',
                'Bloqueio dos dados pessoais.',
                'Eliminação dos dados pessoais.',
              ],
              certa: 'B',
              porque: 'O art. 52, § 3º, lista as sanções aplicáveis a entidades e órgãos públicos e deixa de fora os incisos II e III, que tratam da multa simples e da multa diária. Advertência, publicização, bloqueio e eliminação estão nos incisos I, IV, V e VI, todos citados no § 3º.',
            },
            {
              licoes: [7],
              enunciado: 'A empresa Ômega faturou no Brasil, no último exercício e já excluídos os tributos, R$ 3 bilhões. A ANPD decidiu aplicar multa simples por uma única infração.',
              comando: 'O valor máximo dessa multa é de',
              alternativas: ['R$ 3 milhões.', 'R$ 30 milhões.', 'R$ 45 milhões.', 'R$ 50 milhões.', 'R$ 60 milhões.'],
              certa: 'D',
              porque: 'O percentual máximo é de 2%, o que daria R$ 60 milhões. Só que o art. 52, II, limita a multa, no total, a R$ 50 milhões por infração, e o teto prevalece. A armadilha é parar no cálculo do percentual.',
            },
            {
              licoes: [7],
              enunciado: 'Um candidato encontrou, em apostila de 2020, que a ANPD seria “órgão integrante da Presidência da República”.',
              comando: 'Na redação dada à LGPD pela Lei nº 15.352/2026, a ANPD é',
              alternativas: [
                'agência com natureza de autarquia especial, vinculada ao Ministério da Justiça e Segurança Pública.',
                'agência com natureza de empresa pública, vinculada ao Ministério da Ciência, Tecnologia e Inovação.',
                'autoridade sem personalidade jurídica própria, integrante da estrutura da Casa Civil.',
                'órgão colegiado do Conselho Nacional de Justiça, com competência sobre todos os Poderes.',
                'fundação pública federal, vinculada à Controladoria-Geral da União e sem poder sancionador.',
              ],
              certa: 'A',
              porque: 'O art. 55-A atual define a Agência Nacional de Proteção de Dados como autarquia de natureza especial vinculada ao Ministério da Justiça e Segurança Pública, com autonomia funcional, técnica, decisória, administrativa e financeira. A ligação com a Presidência é da redação antiga. E cabe a ela, com exclusividade, aplicar as sanções da LGPD.',
            },
            {
              licoes: [6, 7],
              enunciado: [
                'Sobre segurança e fiscalização na LGPD, analise as afirmativas a seguir.',
                'I. As medidas de segurança devem ser observadas desde a fase de concepção do produto ou do serviço.',
                'II. A suspensão da atividade de tratamento pode ser a primeira sanção imposta em um caso concreto.',
                'III. O dever de manter registro das operações alcança o controlador e o operador.',
              ],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'C',
              porque: 'A I está no art. 46, § 2º, e a III no art. 37. A II é falsa: o art. 52, § 6º, só admite suspensão ou proibição depois de imposta ao menos uma das sanções de multa, publicização, bloqueio ou eliminação para o mesmo caso concreto.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Marco Civil da Internet', tituloCurto: 'Marco Civil',
      fases: [
        licao({
          titulo: 'Marco Civil: base, conceitos e tráfego de dados', rotulo: 'Princípios e neutralidade', incidencia: 'média', edital: ['GR9'],
          dicas: ['Separe o que a lei chama de fundamento, princípio e objetivo.', 'Quem transporta o pacote não escolhe o conteúdo.'],
          fonte: MCI,
          resumo: `
A Lei nº 12.965/2014 estabelece princípios, garantias, direitos e deveres para o uso da internet no Brasil.

## Três listas parecidas
| Lista | Itens |
| Fundamentos (art. 2º) | respeito à liberdade de expressão, escala mundial da rede, direitos humanos e cidadania, pluralidade e diversidade, abertura e colaboração, livre iniciativa e defesa do consumidor, finalidade social da rede |
| Princípios (art. 3º) | liberdade de expressão, privacidade, proteção de dados, **neutralidade**, estabilidade e segurança da rede, responsabilização dos agentes conforme suas atividades, natureza participativa, liberdade dos modelos de negócios |
| Objetivos (art. 4º) | acesso à internet a todos, acesso à informação e à cultura, inovação, padrões tecnológicos abertos |

> Pegadinha FGV: a liberdade de expressão aparece nas duas primeiras listas. Já a neutralidade e a privacidade são princípios, e o acesso de todos à internet é objetivo.

## Conceitos (art. 5º)
- **Terminal**: computador ou qualquer dispositivo que se conecte à internet.
- **Conexão à internet**: habilitação de um terminal para enviar e receber pacotes, com atribuição ou autenticação de um endereço IP.
- **Registro de conexão**: data e hora de início e término, duração e endereço IP.
- **Aplicações de internet**: funcionalidades acessadas por um terminal conectado.
- **Registro de acesso a aplicações**: data e hora de uso de uma aplicação a partir de um endereço IP.

## Direitos do usuário (arts. 7º e 8º)
O acesso à internet é essencial ao exercício da cidadania. Entre os direitos estão o sigilo das comunicações, salvo ordem judicial; a manutenção da qualidade contratada; e a não suspensão da conexão, salvo por débito decorrente do próprio uso. O usuário também pode pedir a exclusão definitiva dos dados que forneceu a uma aplicação ao fim da relação, ressalvada a guarda obrigatória de registros.

## Neutralidade de rede (art. 9º)
Quem transmite, comuta ou roteia deve tratar os pacotes de forma **isonômica**, sem distinção por conteúdo, origem e destino, serviço, terminal ou aplicação. A discriminação ou degradação do tráfego só pode decorrer de:
1. requisitos técnicos indispensáveis à prestação adequada dos serviços;
2. priorização de serviços de **emergência**.

Mesmo nesses casos, é preciso agir com proporcionalidade e transparência e avisar os usuários antes. Na conexão, paga ou gratuita, é vedado bloquear, monitorar, filtrar ou analisar o **conteúdo** dos pacotes, respeitado o art. 9º.
`,
          literais: [
            ['mci', 'Marco Civil, art. 2º, caput e VI', 'A disciplina do uso da internet no Brasil tem como fundamento o respeito à [[liberdade de expressão]], bem como:\nVI - a finalidade [[social]] da rede.', ['propriedade privada', 'soberania digital', 'comercial', 'militar']],
            ['mci', 'Marco Civil, art. 7º, caput e IV', 'O acesso à internet é essencial ao exercício da [[cidadania]], e ao usuário são assegurados os seguintes direitos:\nIV - não suspensão da conexão à internet, salvo por [[débito]] diretamente decorrente de sua utilização;', ['profissão', 'dano', 'livre iniciativa', 'congestionamento']],
            ['mci', 'Marco Civil, art. 9º, caput', 'O responsável pela transmissão, comutação ou roteamento tem o dever de tratar de forma [[isonômica]] quaisquer pacotes de dados, sem distinção por [[conteúdo]], origem e destino, serviço, terminal ou aplicação.', ['prioritária', 'sigilosa', 'criptografia', 'horário']],
            ['mci', 'Marco Civil, art. 9º, § 1º, I e II', 'I - requisitos [[técnicos]] indispensáveis à prestação adequada dos serviços e aplicações; e\nII - priorização de serviços de [[emergência]].', ['comerciais', 'contratuais', 'entretenimento', 'governo']],
          ],
          lacunas: [
            ['No Marco Civil, a privacidade e a neutralidade de rede estão na lista de [[princípios]]. O acesso de todos à internet é um [[objetivo]] da lei.', ['fundamentos', 'conceitos', 'dever do usuário']],
            ['Habilitar um terminal para enviar e receber pacotes, com atribuição de endereço IP, é [[conexão à internet]]. As funcionalidades acessadas por um terminal conectado são as [[aplicações de internet]].', ['registro de conexão', 'neutralidade de rede', 'sistemas autônomos']],
          ],
        }),
        licao({
          titulo: 'Guarda de registros e sigilo', rotulo: 'Guarda de registros', incidencia: 'média', edital: ['GR10'],
          dicas: ['O provedor dá a conexão ou oferece a aplicação?', 'Guardar é uma coisa, entregar é outra.'],
          fonte: MCI,
          resumo: `
Registro (ou log) não é o conteúdo da comunicação. É quando e de qual IP houve conexão ou uso de uma aplicação.

## Quem guarda e por quanto tempo
| Situação | Quem | Prazo |
| Registros de conexão (art. 13) | administrador de sistema autônomo, na provisão de conexão | **1 ano** |
| Registros de acesso a aplicações (art. 15) | provedor de aplicações pessoa jurídica, organizado, profissional e com fins econômicos | **6 meses** |

Nos dois casos, a guarda é sob sigilo, em ambiente controlado e de segurança. A manutenção dos registros de conexão **não** pode ser transferida a terceiros.

> Pegadinha FGV: na provisão de conexão é **vedado** guardar os registros de acesso a aplicações (art. 14). A operadora não pode anotar quais sites o cliente visitou.

O provedor de aplicações, por sua vez, não pode guardar registros de acesso a **outras** aplicações sem consentimento prévio, nem dados pessoais excessivos em relação à finalidade consentida (art. 16).

## Pedido cautelar de guarda
A autoridade policial ou administrativa ou o Ministério Público pode pedir que os registros sejam guardados por mais tempo. Isso só **congela** a guarda, não dá acesso. A autoridade tem **60 dias**, contados do requerimento, para pedir a autorização judicial. Se não pedir ou se o juiz negar, o requerimento perde a eficácia. O provedor mantém sigilo sobre ele.

## Quem pode ver
| Dado | Como se obtém |
| Registros de conexão e de acesso | ordem judicial |
| Conteúdo de comunicações privadas | ordem judicial |
| Dados cadastrais: qualificação pessoal, filiação e endereço | autoridade administrativa com competência legal pode requisitar |

O pedido ao juiz precisa trazer indícios fundados do ilícito, justificativa da utilidade e o período dos registros (art. 22).

## Alcance e sanções
A lei brasileira vale se pelo menos um ato de coleta, guarda ou tratamento ocorrer aqui (art. 11). Vale também para empresa do exterior que oferte serviço ao público brasileiro. As sanções do art. 12 são advertência, multa de até **10%** do faturamento do grupo econômico no Brasil no último exercício, suspensão temporária e proibição das atividades.
`,
          literais: [
            ['mci', 'Marco Civil, art. 13, caput e § 1º', 'Na provisão de conexão à internet, cabe ao administrador de sistema [[autônomo]] respectivo o dever de manter os registros de conexão, sob sigilo, em ambiente controlado e de segurança, pelo prazo de [[1 (um) ano]], nos termos do regulamento.\n§ 1º A responsabilidade pela manutenção dos registros de conexão não poderá ser transferida a [[terceiros]].', ['6 (seis) meses', 'operacional', '5 (cinco) anos', 'filiais']],
            ['mci', 'Marco Civil, art. 15, caput', 'O provedor de aplicações de internet constituído na forma de pessoa [[jurídica]] e que exerça essa atividade de forma organizada, profissionalmente e com fins [[econômicos]] deverá manter os respectivos registros de acesso a aplicações de internet, sob sigilo, em ambiente controlado e de segurança, pelo prazo de [[6 (seis) meses]], nos termos do regulamento.', ['1 (um) ano', 'natural', 'educacionais', '3 (três) anos']],
            ['mci', 'Marco Civil, art. 13, § 3º (trecho)', 'a autoridade requerente terá o prazo de [[60 (sessenta) dias]], contados a partir do [[requerimento]], para ingressar com o pedido de autorização judicial de acesso aos registros previstos no', ['15 (quinze) dias', '1 (um) ano', 'ilícito', 'inquérito']],
            ['mci', 'Marco Civil, art. 14', 'Na provisão de conexão, onerosa ou gratuita, é [[vedado]] guardar os registros de acesso a [[aplicações]] de internet.', ['obrigatório', 'facultado', 'provedores']],
          ],
          lacunas: [
            ['O provedor só entrega registros de conexão mediante [[ordem judicial]]. Já os [[dados cadastrais]], como filiação e endereço, podem ser requisitados por autoridade administrativa com competência legal.', ['ofício da polícia', 'registros de acesso', 'aviso ao usuário', 'conteúdos privados']],
            ['No Marco Civil, a multa pode chegar a [[10%]] do faturamento do grupo econômico no Brasil. Na LGPD, a multa simples vai até [[2%]] do faturamento.', ['5%', '20%', '50%']],
          ],
        }),
        licao({
          titulo: 'Responsabilidade por conteúdo de terceiros', rotulo: 'Responsabilidade e STF', incidencia: 'média', edital: ['GR11'],
          dicas: ['A questão pede o texto da lei ou a posição do STF?', 'Provedor de conexão e provedor de aplicações têm regras diferentes.'],
          fonte: MCI,
          resumo: `
## O que está escrito na lei
- **Provedor de conexão** (art. 18): não responde civilmente por danos de conteúdo de terceiros.
- **Provedor de aplicações** (art. 19): só responderia se descumprisse **ordem judicial específica** de retirada, com identificação clara do material.
- **Nudez ou atos sexuais de caráter privado** (art. 21): basta a **notificação** da vítima ou de seu representante legal. Se o provedor não agir, responde subsidiariamente.

## O que o STF decidiu
Em junho de 2025, nos Temas 987 e 533, o STF declarou o art. 19 **parcialmente inconstitucional**: a exigência geral de ordem judicial protege pouco os direitos fundamentais e a democracia. Em junho de 2026, ajustou a tese ao julgar embargos e encerrou o caso. O texto da lei não mudou; mudou a interpretação, até que o Congresso legisle.

| Situação | Regra atual |
| Crime ou ato ilícito em geral; conta denunciada como inautêntica | responde de forma solidária se, notificado, não remover. Exime-se se demonstrar dúvida razoável sobre a ilicitude, após análise diligente |
| Crime ou ilícito civil contra a **honra** | segue o art. 19, mas o conteúdo pode ser removido por notificação extrajudicial |
| Cópias idênticas de ofensa já reconhecida pela Justiça | remover após notificação, sem nova decisão |
| Anúncios e impulsionamentos pagos; disseminação artificial | **presunção relativa de culpa**, mesmo sem notificação. Exime-se se provar atuação diligente e em tempo razoável |
| Circulação massiva de ilícitos graves, em rol taxativo (terrorismo, atos antidemocráticos, crimes contra crianças e outros) | dever de cuidado. Responde por **falha sistêmica**, não por um conteúdo isolado |
| E-mail, reuniões fechadas e mensagens privadas | segue o art. 19 |
| Marketplaces | Código de Defesa do Consumidor |

As plataformas também precisam ter sede e representante no país, canais de atendimento, regras de autorregulação e relatórios de transparência.

> Pegadinha FGV: a tese **não** criou responsabilidade objetiva. É preciso analisar a culpa. E leia o comando: “conforme o texto do art. 19” pede a ordem judicial; “conforme o STF” pede a tabela acima.

A tese vale para fatos posteriores à publicação da ata do julgamento de mérito, em 5 de agosto de 2025, e alcança atos continuados.

## Aviso ao autor (art. 20)
Se tiver o contato do autor, o provedor informa os motivos da retirada, para permitir a defesa.
`,
          literais: [
            ['mci', 'Marco Civil, art. 18', 'O provedor de [[conexão]] à internet não será responsabilizado [[civilmente]] por danos decorrentes de conteúdo gerado por [[terceiros]].', ['aplicações', 'criminalmente', 'seus empregados', 'solidariamente']],
            ['mci', 'Marco Civil, art. 19, caput (texto da lei)', 'Com o intuito de assegurar a liberdade de expressão e impedir a [[censura]], o provedor de aplicações de internet somente poderá ser responsabilizado civilmente por danos decorrentes de conteúdo gerado por terceiros se, após [[ordem judicial específica]], não tomar as providências para, no âmbito e nos limites técnicos do seu serviço e dentro do prazo assinalado, tornar indisponível o conteúdo apontado como infringente, ressalvadas as disposições legais em contrário.', ['notificação do ofendido', 'pirataria', 'recomendação da ANPD', 'concorrência']],
            ['mci', 'Marco Civil, art. 21, caput', 'O provedor de aplicações de internet que disponibilize conteúdo gerado por terceiros será responsabilizado [[subsidiariamente]] pela violação da [[intimidade]] decorrente da divulgação, sem autorização de seus participantes, de imagens, de vídeos ou de outros materiais contendo cenas de nudez ou de atos sexuais de caráter privado quando, após o recebimento de [[notificação]] pelo participante ou seu representante legal, deixar de promover, de forma diligente, no âmbito e nos limites técnicos do seu serviço, a indisponibilização desse conteúdo.', ['solidariamente', 'neutralidade', 'ordem judicial', 'propriedade']],
          ],
          lacunas: [
            ['Pela tese do STF, anúncios e impulsionamentos pagos geram presunção [[relativa]] de culpa. O provedor se exime se provar atuação [[diligente]] e em tempo razoável.', ['absoluta', 'sigilosa', 'onerosa']],
            ['Depois da tese do STF, a exigência de ordem judicial específica continua para serviços de [[e-mail]] e mensagens privadas. Os [[marketplaces]] respondem conforme o Código de Defesa do Consumidor.', ['redes sociais', 'anúncios pagos', 'provedores de conexão']],
            ['Nos ilícitos graves do rol taxativo, a responsabilidade depende de falha [[sistêmica]], e não da existência de um conteúdo [[isolado]].', ['contratual', 'tributária', 'patrocinado']],
          ],
        }),
        missao({
          titulo: 'Marco Civil da Internet', rotulo: 'Rede, registros e provedores', nivel: 'Médio',
          dicas: ['Identifique primeiro o tipo de provedor.', 'Veja se o comando pede a letra da lei ou a tese do STF.'],
          questoes: [
            {
              licoes: [8],
              enunciado: 'Uma operadora de internet reduz a velocidade dos vídeos de um serviço concorrente e mantém rápidos os do seu próprio serviço. Ela informa a prática no contrato.',
              comando: 'À luz do Marco Civil da Internet, essa prática é',
              alternativas: [
                'permitida, pois a lei garante a liberdade dos modelos de negócios.',
                'permitida, pois o usuário foi informado previamente no contrato.',
                'permitida, desde que a conexão seja gratuita para o usuário.',
                'vedada, exceto se houver autorização judicial prévia e específica.',
                'vedada, pois não decorre de requisito técnico nem de emergência.',
              ],
              certa: 'E',
              porque: 'O art. 9º exige tratamento isonômico dos pacotes e só admite discriminação por requisitos técnicos indispensáveis ou para priorizar serviços de emergência. Avisar o usuário é um dever adicional nesses casos, não uma autorização. A liberdade dos modelos de negócios vale desde que não conflite com os demais princípios.',
            },
            {
              licoes: [9],
              enunciado: 'A empresa Alfa é administradora de sistema autônomo e fornece conexão à internet. A empresa Beta mantém, profissionalmente e com fins econômicos, uma loja virtual.',
              comando: 'Os prazos legais de guarda dos registros de conexão, por Alfa, e dos registros de acesso à aplicação, por Beta, são, respectivamente, de',
              alternativas: ['6 meses e 1 ano.', '1 ano e 6 meses.', '1 ano e 1 ano.', '6 meses e 6 meses.', '5 anos e 1 ano.'],
              certa: 'B',
              porque: 'O art. 13 fixa 1 ano para os registros de conexão, a cargo do administrador de sistema autônomo. O art. 15 fixa 6 meses para o provedor de aplicações que atua como pessoa jurídica, de forma organizada, profissional e com fins econômicos. A inversão dos prazos é a troca mais comum.',
            },
            {
              licoes: [9],
              enunciado: 'Um provedor que oferece apenas conexão à internet pretende guardar a lista de sites e aplicativos acessados por cada assinante, para uso em estatísticas.',
              comando: 'Segundo o Marco Civil, essa guarda é',
              alternativas: [
                'obrigatória, pelo prazo de 1 ano.',
                'obrigatória, pelo prazo de 6 meses.',
                'facultativa, pelo prazo máximo de 60 dias.',
                'vedada, seja a conexão paga ou gratuita.',
                'vedada apenas quando a conexão é gratuita.',
              ],
              certa: 'D',
              porque: 'O art. 14 proíbe, na provisão de conexão, onerosa ou gratuita, guardar os registros de acesso a aplicações. O prazo de 1 ano vale para os registros de conexão, e o de 6 meses para o provedor de aplicações. Os 60 dias são o prazo para a autoridade pedir a autorização judicial.',
            },
            {
              licoes: [9],
              enunciado: 'Uma delegada requereu cautelarmente a um provedor de conexão que guardasse os registros de um cliente por prazo superior a 1 ano.',
              comando: 'Depois desse requerimento, a delegada',
              alternativas: [
                'terá 60 dias, contados do requerimento, para pedir autorização judicial de acesso.',
                'terá 60 dias, contados da resposta do provedor, para notificar o cliente investigado.',
                'terá acesso imediato aos registros, sem necessidade de autorização judicial.',
                'terá 1 ano, contado do requerimento, para pedir autorização judicial de acesso.',
                'deverá obter o consentimento do cliente antes de pedir autorização judicial.',
              ],
              certa: 'A',
              porque: 'O art. 13, §§ 2º e 3º, permite o pedido cautelar e dá 60 dias, contados do requerimento, para ingressar com o pedido de autorização judicial. A guarda prolongada não dá acesso: a entrega sempre depende do juiz. O provedor mantém sigilo sobre o requerimento, por isso não há aviso ao cliente.',
            },
            {
              licoes: [9, 8],
              enunciado: [
                'Sobre o acesso a dados e registros no Marco Civil da Internet, analise as afirmativas a seguir.',
                'I. O conteúdo das comunicações privadas somente pode ser disponibilizado mediante ordem judicial.',
                'II. Autoridade administrativa com competência legal pode requisitar dados cadastrais, como filiação e endereço.',
                'III. O Ministério Público pode obter os registros de conexão por simples ofício dirigido ao provedor.',
              ],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'III, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'C',
              porque: 'A I repete o art. 10, § 2º, e a II repete o § 3º do mesmo artigo. A III é falsa: o Ministério Público pode pedir a guarda por prazo maior, mas a disponibilização dos registros depende de autorização judicial, conforme o art. 13, § 5º.',
            },
            {
              licoes: [10],
              enunciado: 'Um golpista pagou a uma rede social para impulsionar um anúncio falso com a imagem de um juiz. Várias pessoas perderam dinheiro. A plataforma não recebeu notificação alguma antes dos danos.',
              comando: 'Segundo a tese fixada pelo STF nos Temas 987 e 533, a plataforma',
              alternativas: [
                'só responde se antes tiver descumprido ordem judicial específica.',
                'só responde se antes tiver ignorado notificação extrajudicial.',
                'responde de forma objetiva, sem possibilidade de se eximir.',
                'não responde, pois o conteúdo foi criado por terceiro.',
                'tem culpa presumida, mas se exime se provar atuação diligente.',
              ],
              certa: 'E',
              porque: 'Para anúncios e impulsionamentos pagos, a tese prevê presunção relativa de culpa, que independe de notificação. A plataforma se exime se provar que agiu com diligência e em tempo razoável para tirar o conteúdo do ar. O STF afastou a responsabilidade objetiva. A ordem judicial prévia deixou de ser a regra geral.',
            },
            {
              licoes: [10],
              enunciado: 'Bianca descobriu em um site um vídeo íntimo seu, divulgado sem autorização. Ela notificou o provedor de aplicações, identificou o material com precisão e comprovou ser a pessoa filmada. O provedor nada fez.',
              comando: 'De acordo com o texto do art. 21 do Marco Civil, o provedor',
              alternativas: [
                'não responde, porque faltou ordem judicial específica de retirada.',
                'responde de forma subsidiária, pois a notificação da vítima é suficiente.',
                'responde de forma objetiva, desde o momento em que o vídeo foi publicado.',
                'só responderia se a notificação tivesse partido do Ministério Público.',
                'não responde, porque o dever de agir é do provedor de conexão.',
              ],
              certa: 'B',
              porque: 'O art. 21 dispensa a ordem judicial em caso de cenas de nudez ou atos sexuais de caráter privado: basta a notificação do participante ou de seu representante legal. Se o provedor não agir de forma diligente, responde subsidiariamente. O provedor de conexão não responde por conteúdo de terceiros, segundo o art. 18. Repare no comando: a tese do STF fala em responsabilidade solidária do provedor que ignora a notificação em crimes e ilícitos em geral.',
            },
            {
              licoes: [10],
              enunciado: [
                'Considere o Marco Civil da Internet e a tese do STF nos Temas 987 e 533. Assinale (V) para a afirmativa verdadeira e (F) para a falsa.',
                '( ) O provedor de conexão à internet não responde civilmente por danos de conteúdo gerado por terceiros.',
                '( ) Os aplicativos de mensagens privadas passaram a responder por simples notificação do ofendido.',
                '( ) A tese criou responsabilidade objetiva para as redes sociais.',
                '( ) Nos crimes contra a honra, aplica-se o art. 19, sem prejuízo da remoção por notificação extrajudicial.',
              ],
              comando: 'A sequência correta é',
              alternativas: ['V – V – F – F.', 'F – V – F – V.', 'V – F – V – F.', 'V – F – F – V.', 'F – F – V – V.'],
              certa: 'D',
              porque: 'A primeira repete o art. 18, que o julgamento não alterou. Nas mensagens privadas, continua a exigência de ordem judicial do art. 19, por causa do sigilo das comunicações. A tese afirma que não há responsabilidade objetiva. Para a honra, o art. 19 foi mantido, mas o conteúdo pode sair do ar após notificação.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'PDPJ-Br e interoperabilidade', tituloCurto: 'PDPJ-Br',
      fases: [
        licao({
          titulo: 'PDPJ-Br: a plataforma e suas regras', rotulo: 'PDPJ-Br e Res. 335', incidencia: 'alta', edital: ['GR1', 'FT31'],
          dicas: ['O modelo é de colaboração entre tribunais.', 'Cuidado com os pares de sentido oposto na lista de conceitos.'],
          fonte: ato('Resolução CNJ nº 335/2020', 3496),
          resumo: `
A Resolução CNJ nº 335/2020 criou a política pública de governança e gestão do processo judicial eletrônico e a **Plataforma Digital do Poder Judiciário Brasileiro** (PDPJ-Br). O PJe continua como o sistema prioritário do CNJ. A resolução não trata de soluções alheias ao processo judicial eletrônico (art. 23).

## Objetivos (art. 2º)
- integrar e consolidar os sistemas do Judiciário em um ambiente unificado;
- implantar o desenvolvimento comunitário, em que todos os tribunais contribuem;
- estabelecer padrões de desenvolvimento, arquitetura, experiência do usuário e operação;
- ter plataforma única para publicar aplicações, microsserviços e modelos de IA, em nuvem.

A PDPJ-Br funciona como **modelo de convergência**, provida por um repositório de soluções, o marketplace (art. 3º).

## Conceitos obrigatórios (art. 4º)
Plataforma pública, desenvolvimento comunitário, microsserviços, computação em nuvem, autenticação uniformizada, interoperabilidade, portabilidade, mobilidade, acessibilidade, usabilidade, segurança da informação, adequação à LGPD, adaptação a aprendizado de máquina e IA, automação e fluxos padronizados. Mais dois itens que a banca inverte:
- **ampla cobertura de testes, baixo acoplamento, alta coesão**, modularização;
- uso **preferencial** de código **aberto**.

## Proibição de dependência (art. 5º)
É proibido contratar sistema, módulo ou funcionalidade privados, **mesmo sem custo**, que cause dependência tecnológica do fornecedor e não permita compartilhar a solução sem ônus na PDPJ-Br. Há dependência quando o tribunal não tem direito à propriedade do que foi desenvolvido, aos códigos-fonte e à documentação. O descumprimento pode gerar improbidade e apuração disciplinar.

> Pegadinha FGV: “gratuito” não salva o contrato. O problema é a dependência, não o preço.

## Nuvem (art. 14)
A hospedagem pode usar provedor privado, inclusive por integrador (broker), desde que haja:
- armazenamento em datacenter no **território nacional**;
- cumprimento da LGPD;
- disponibilidade, escalabilidade, redundância e criptografia;
- medição individualizada do uso.

Os custos são rateados proporcionalmente, considerando no mínimo a volumetria (art. 15).

## Sistemas dos tribunais
Outros sistemas públicos podem continuar, se aderirem à interoperabilidade e disponibilizarem novos módulos na plataforma (art. 16). Tribunal sem projeto próprio **poderá** aderir (art. 17). O CNJ não impede soluções sobrepostas, se justificadas por peculiaridades regionais ou pela metodologia de trabalho (art. 18).
`,
          literais: [
            ['335', 'Res. CNJ 335/2020, art. 1º', 'Art. 1º Fica instituída a política pública para a governança e gestão de processo judicial eletrônico, integrando todos os tribunais do país com a criação da Plataforma Digital do Poder Judiciário Brasileiro – PDPJ-Br, mantendo-se o sistema [[PJe]] como sistema de Processo Eletrônico [[prioritário]] do Conselho Nacional de Justiça.', ['e-Proc', 'Projudi', 'exclusivo', 'provisório']],
            ['335', 'Res. CNJ 335/2020, art. 2º, II e IV', 'II – implantar o conceito de desenvolvimento [[comunitário]], no qual todos os tribunais contribuem com as melhores soluções tecnológicas para aproveitamento comum;\nIV – instituir plataforma única para publicação e disponibilização de aplicações, [[microsserviços]] e modelos de inteligência artificial (I.A.), por meio de computação em [[nuvem]].', ['terceirizado', 'monolitos', 'grade', 'isolado']],
            ['335', 'Res. CNJ 335/2020, art. 4º, III e XIX', 'III – ampla cobertura de testes, [[baixo]] acoplamento, [[alta]] coesão, modularização;\nXIX – utilização preferencial de tecnologias com código [[aberto]] (open source).', ['alto', 'baixa', 'fechado', 'proprietário']],
            ['335', 'Res. CNJ 335/2020, art. 5º, caput', 'Art. 5º Fica [[proibida]] a contratação de qualquer novo sistema, módulo ou funcionalidade privados, mesmo de forma não onerosa, que cause [[dependência tecnológica]] do respectivo fornecedor e que não permita o compartilhamento não oneroso da solução na PDPJ-Br.', ['autorizada', 'redução de custos', 'dispensada', 'melhoria do serviço']],
          ],
          lacunas: [
            ['A PDPJ-Br funciona como modelo de [[convergência]] e é provida por um repositório de soluções chamado [[marketplace]].', ['concorrência', 'data lake', 'substituição', 'broker']],
            ['A PDPJ-Br pode usar nuvem de empresa [[privada]], desde que os dados fiquem em datacenter no território [[nacional]].', ['estrangeira', 'internacional', 'estadual']],
          ],
        }),
        licao({
          titulo: 'Depósito de serviços e proteção de dados judiciais', rotulo: 'Depósito e proteção', incidencia: 'média', edital: ['GR2', 'GR1'],
          dicas: ['Módulo privado entra, mas com condições.', 'Dado público não quer dizer acesso sem limite.'],
          fonte: ato('Resolução CNJ nº 574/2024', 5708),
          resumo: `
O marketplace é o repositório onde as soluções ficam disponíveis para todos os sistemas de processo eletrônico do Judiciário. A Resolução CNJ nº 574/2024 abriu espaço para serviços privados e criou proteções para os dados judiciais.

## Quem pode depositar
| Origem | Condições |
| Solução pública (art. 8º da Res. 335) | atender aos requisitos da política e ser aprovada pela **equipe técnica do CNJ** |
| Módulo privado (art. 5º, § 4º, incluído em 2024) | todas as condições abaixo |

Condições do módulo privado:
- interesse institucional;
- credenciamento, contratação ou acordo de cooperação técnica;
- disponibilização **não onerosa** ao Judiciário;
- padrões tecnológicos estabelecidos e depósito na PDPJ-Br;
- objeto que **não** seja funcionalidade básica e essencial do processo eletrônico;
- parecer prévio do Departamento de Tecnologia da Informação e Comunicação do CNJ.

> Pegadinha FGV: a permissão de 2024 não revogou a proibição de dependência tecnológica. As duas regras convivem no art. 5º.

## Tipos de serviço
O Guia de Implantação (Portaria CNJ nº 36/2023) separa os produtos em três grupos:
- **estruturantes**: essenciais à plataforma, como autenticação, marketplace, notificações e tabelas processuais unificadas;
- **negociais**: atendem à tramitação do processo, como módulo de gabinete e sessão de julgamento;
- **de integração**: ligam a plataforma a sistemas externos, como o Sisbajud.

## Proteção dos dados e das interfaces (Res. 574/2024)
- O CNJ poderá oferecer acesso aos dados judiciais públicos. O fornecimento a partir do repositório centralizado (data lake), por APIs ou outra interface, segue condições para proteger dados pessoais, confidencialidade, integridade, autenticidade e auditoria.
- CNJ, CJF, CSJT e tribunais vinculados podem **limitar ou bloquear** o acesso, por API ou não, se houver comportamento inautêntico ou consumo abusivo.
- O CNJ deverá cobrar pelo uso, no limite do **custo efetivo** do serviço. Instituições de ensino e pesquisa **podem** ser dispensadas.
- O acesso à API pode ser condicionado a oferecer aos magistrados e servidores, sem custo e pela PDPJ-Br, os produtos criados com esses dados.
- Cabe aos conselhos e tribunais atribuir corretamente os níveis de segredo e sigilo aos processos enviados ao Codex.

## Portal único
O art. 11 da Resolução 335 agora prevê portal com interface nacional única para usuários **externos e internos**. A versão anterior citava só os externos.
`,
          literais: [
            ['335', 'Res. CNJ 335/2020, art. 5º, § 4º (trecho)', '§ 4º São permitidos, quando houver interesse institucional, o credenciamento, a contratação ou a realização de acordos de cooperação técnica para a disponibilização não [[onerosa]] ao Poder Judiciário de módulos ou funcionalidades [[privadas]], desde que desenvolvidos segundo os padrões tecnológicos estabelecidos e [[depositados]] na PDPJ-Br, e seu objeto não esteja relacionado a funcionalidades básicas e essenciais dos sistemas de processo judicial eletrônico,', ['sigilosa', 'públicas', 'patenteados', 'leiloados']],
            ['574', 'Res. CNJ 574/2024, art. 3º', 'Art. 3º O Conselho Nacional de Justiça, o Conselho da Justiça Federal, o Conselho Superior da Justiça do Trabalho e os tribunais a eles vinculados poderão [[limitar ou bloquear]] o acesso aos sistemas sob sua coordenação, seja por meio de API ou não, em caso de comportamento inautêntico ou consumo [[abusivo]] de dados, conforme parâmetros a serem definidos em Portaria da Presidência.', ['ampliar ou liberar', 'gratuito', 'vender ou ceder', 'acadêmico']],
            ['574', 'Res. CNJ 574/2024, art. 4º, caput', 'Art. 4º O CNJ deverá instituir a cobrança, limitada ao [[custo efetivo]] do serviço, para manutenção da infraestrutura tecnológica dedicada à disponibilização de Application Programming Interfaces (APIs) ou outras interfaces de acesso centralizado a dados judiciais [[públicos]], exigível de usuários que efetivamente consumam o serviço disponibilizado.', ['preço de mercado', 'sigilosos', 'orçamento anual', 'pessoais']],
            ['335', 'Res. CNJ 335/2020, art. 8º, caput', 'Art. 8º Qualquer solução [[pública]] existente que atenda a todos os requisitos estabelecidos na política de governança e gestão, poderá ser aceita na PDPJ-Br, após aprovação da [[equipe técnica]] do CNJ.', ['privada', 'Presidência', 'Corregedoria', 'onerosa']],
          ],
          lacunas: [
            ['Autenticação, marketplace e notificações são serviços [[estruturantes]] da PDPJ-Br. Módulo de gabinete e sessão de julgamento são serviços [[negociais]].', ['de integração', 'legados', 'externos']],
            ['O módulo privado passa por [[parecer prévio]] da área de tecnologia do CNJ e não pode tratar de funcionalidade básica e [[essencial]] do processo eletrônico.', ['leilão público', 'acessória', 'referendo do STF', 'experimental']],
            ['O portal com interface nacional única atende hoje usuários externos e também os [[internos]]. A definição e a coordenação do seu desenvolvimento cabem ao [[CNJ]].', ['estrangeiros', 'STF', 'anônimos', 'TCU']],
          ],
        }),
        licao({
          titulo: 'Interoperabilidade entre sistemas da Justiça', rotulo: 'Interoperabilidade', incidencia: 'baixa', edital: ['GR3', 'GR4'],
          dicas: ['Confira o número da norma antes do nome do modelo.', 'O prazo de convivência das versões é mínimo.'],
          fonte: ato('Resolução Conjunta CNJ/CNMP nº 3/2013', 1721),
          resumo: `
Interoperar é fazer sistemas diferentes trocarem dados e **entenderem** o que receberam.

## Modelo Nacional de Interoperabilidade (MNI)
Foi instituído pela **Resolução Conjunta CNJ/CNMP nº 3/2013**. Busca a plena interoperabilidade entre os sistemas do Judiciário, do Ministério Público e das demais instituições do Sistema de Justiça. Nasceu do Termo de Cooperação Técnica nº 58/2009. Órgãos públicos e privados podem usá-lo mesmo sem aderir a esse termo, caso acordem com o CNJ.

Na parte técnica, o CNJ publica os arquivos do modelo em **XSD**, que define a estrutura dos dados em XML, e em **WSDL**, que descreve o web service. Assim, o sistema de uma procuradoria pode consultar um processo ou entregar uma petição sem conhecer o banco do tribunal.

| Regra (redação de 2022) | Prazo |
| Instalar a versão mais atual | até 180 dias da comunicação de sua disponibilização |
| Manter a versão anterior em paralelo | **no mínimo** 180 dias da disponibilização da nova |
| Informar a versão empregada | 30 dias |
| Enviar cronograma, se estiver desatualizado | 90 dias |
| Informar a implantação ou justificar o atraso | 180 dias |

A **indisponibilidade do MNI prorroga os prazos processuais**, mesmo que o sistema do tribunal esteja no ar.

O Comitê Técnico Gestor tem dez representantes do Judiciário, dez do Ministério Público e um de cada: OAB, Defensoria Pública da União e Advocacia-Geral da União.

> Divergência no edital: ele liga o MNI à Resolução nº 91/2009, mas essa norma instituiu o MoReq-Jus, modelo de requisitos para sistemas de gestão de processos e documentos. Ela foi revogada pela Resolução nº 522/2023, que traz o MoReq-Jus atual.

Na prova, leia o enunciado. Se ele pedir a norma que instituiu o MNI, a resposta pelo texto oficial é a Resolução Conjunta nº 3/2013.

## MNI e PDPJ-Br
Pelo Guia de Implantação da PDPJ-Br, os sistemas legados devem assegurar interoperabilidade por meio do MNI enquanto não migram para microsserviços. Dentro da plataforma, os serviços conversam por APIs e eventos no estilo **RESTful**.

## E o “MInG”?
O edital cita um “Modelo de Interoperabilidade do Poder Judiciário (MInG)”. Até dezembro de 2026, não achamos norma oficial do CNJ com essa sigla. Não decore definição de apostila sem fonte. Para esse item, estude o que é confirmável: o MNI, os padrões de interoperabilidade da Resolução nº 335/2020 e as APIs da PDPJ-Br.
`,
          literais: [
            ['rc3', 'Res. Conjunta CNJ/CNMP 3/2013, art. 1º (trecho)', 'Art. 1º Fica instituído o Modelo Nacional de Interoperabilidade do Poder Judiciário e do [[Ministério Público]] (MNI), visando propiciar [[plena]] interoperabilidade entre os sistemas do Poder Judiciário,', ['Poder Executivo', 'parcial', 'Tribunal de Contas', 'eventual']],
            ['rc3', 'Res. Conjunta CNJ/CNMP 3/2013, art. 2º, § 3º', '§ 3º Os tribunais deverão instalar a versão mais [[atual]] do MNI em até [[180 (cento e oitenta) dias]] da comunicação de sua disponibilização no sítio eletrônico próprio.', ['90 (noventa) dias', 'estável', '30 (trinta) dias', 'antiga']],
            ['rc3', 'Res. Conjunta CNJ/CNMP 3/2013, art. 2º, § 4º (trecho)', '§ 4º Os tribunais deverão manter em operação a versão [[anterior]] do MNI, de forma [[simultânea]], pelo prazo [[mínimo]] de 180 (cento e oitenta) dias,', ['futura', 'máximo', 'alternada', 'isolada']],
            ['rc3', 'Res. Conjunta CNJ/CNMP 3/2013, art. 2º, § 5º (trecho)', '§ 5º A [[indisponibilidade]] do MNI, independentemente do regular funcionamento dos sistemas de tramitação e controle processual judicial do tribunal, dará ensejo à [[prorrogação]] dos prazos processuais', ['atualização', 'redução', 'substituição', 'contagem']],
          ],
          lacunas: [
            ['A Resolução CNJ nº 91/2009 instituiu o [[MoReq-Jus]], hoje regido pela Resolução nº 522/2023. A Resolução Conjunta CNJ/CNMP nº 3/2013 instituiu o [[MNI]].', ['Sinapses', 'Codex', 'PDPJ-Br']],
            ['Nos arquivos do modelo nacional, a estrutura dos dados é definida em [[XSD]] e o web service é descrito em [[WSDL]].', ['CSV', 'CSS', 'HTML']],
          ],
        }),
        missao({
          titulo: 'PDPJ-Br e interoperabilidade', rotulo: 'Plataforma e integração', nivel: 'Médio',
          dicas: ['Preço zero não resolve tudo.', 'Ligue cada norma ao modelo que ela criou.'],
          questoes: [
            {
              licoes: [11],
              enunciado: 'Uma empresa ofereceu a um tribunal, sem custo, um sistema de tramitação processual. O contrato nega ao tribunal a propriedade do que for desenvolvido, o acesso ao código-fonte e o compartilhamento da solução na PDPJ-Br.',
              comando: 'Conforme a Resolução CNJ nº 335/2020, essa contratação é',
              alternativas: [
                'proibida, mesmo sem custo, porque gera dependência tecnológica.',
                'permitida, porque a vedação alcança apenas contratos onerosos.',
                'permitida, desde que o Tribunal de Contas seja comunicado antes.',
                'proibida, porque todo software privado é vedado no Judiciário.',
                'permitida, desde que o sistema seja hospedado na nuvem nacional.',
              ],
              certa: 'A',
              porque: 'O art. 5º proíbe contratar solução privada, mesmo de forma não onerosa, que cause dependência tecnológica e não permita o compartilhamento na PDPJ-Br. A falta de propriedade e de código-fonte caracteriza essa dependência. Mas nem todo software privado é vedado: o § 4º admite módulos privados sob condições.',
            },
            {
              licoes: [11],
              enunciado: 'Uma equipe do TJPB montou uma lista de verificação com os conceitos que a PDPJ-Br adota obrigatoriamente, segundo o art. 4º da Resolução CNJ nº 335/2020.',
              comando: 'Os itens a seguir devem constar da lista, à exceção de um. Assinale-o.',
              alternativas: [
                'Microsserviços.',
                'Autenticação uniformizada.',
                'Preferência por código proprietário.',
                'Portabilidade.',
                'Ampla cobertura de testes.',
              ],
              certa: 'C',
              porque: 'O inciso XIX prevê o uso preferencial de tecnologias com código aberto, o contrário do que diz a alternativa. Microsserviços, autenticação uniformizada, portabilidade e ampla cobertura de testes estão nos incisos IV, VI, VIII e III.',
            },
            {
              licoes: [12],
              enunciado: 'Uma startup criou um módulo de agenda para salas de audiência e quer oferecê-lo sem custo aos tribunais. Há interesse institucional e parecer prévio favorável da área de tecnologia do CNJ.',
              comando: 'À luz do § 4º do art. 5º da Resolução CNJ nº 335/2020, o módulo',
              alternativas: [
                'pode ser aceito, ainda que passe a controlar a tramitação dos processos.',
                'pode ser aceito, se seguir os padrões e for depositado na PDPJ-Br.',
                'não pode ser aceito, pois a plataforma só recebe software feito por tribunais.',
                'pode ser aceito, com mensalidade limitada ao custo efetivo do serviço.',
                'não pode ser aceito, a menos que a startup seja incorporada ao CNJ.',
              ],
              certa: 'B',
              porque: 'A Resolução nº 574/2024 incluiu o § 4º, que admite módulos privados sem custo para o Judiciário, com padrões da plataforma, depósito na PDPJ-Br e parecer prévio. O objeto não pode ser funcionalidade básica e essencial, como a tramitação. O limite do custo efetivo vale para a cobrança pelo uso das APIs de dados, não para o módulo.',
            },
            {
              licoes: [12],
              enunciado: 'O painel de monitoramento mostrou que um robô de uma empresa faz milhões de consultas por hora a um sistema de tribunal, com contas que simulam pessoas diferentes.',
              comando: 'Conforme a Resolução CNJ nº 574/2024, o tribunal',
              alternativas: [
                'deve manter o acesso, pois se trata de dados judiciais públicos.',
                'só pode agir depois de obter ordem judicial contra a empresa.',
                'só pode agir se as consultas forem feitas por meio de API.',
                'deve encaminhar o caso à ANPD, única competente para bloquear.',
                'pode limitar ou bloquear o acesso, conforme parâmetros do CNJ.',
              ],
              certa: 'E',
              porque: 'O art. 3º autoriza limitar ou bloquear o acesso, “seja por meio de API ou não”, em caso de comportamento inautêntico ou consumo abusivo, segundo parâmetros de portaria da Presidência do CNJ. O caso tem os dois problemas. O fato de o dado ser público não garante consumo sem limite, e a norma não exige ordem judicial.',
            },
            {
              licoes: [11],
              enunciado: 'Um integrador privado de nuvem propôs hospedar serviços da PDPJ-Br, com criptografia e redundância, em um datacenter localizado na Europa.',
              comando: 'Diante do art. 14 da Resolução CNJ nº 335/2020, a proposta é',
              alternativas: [
                'aceitável, pois a criptografia supre a exigência de localização.',
                'aceitável, pois a escolha do país cabe a cada provedor.',
                'inaceitável, pois a nuvem deve ser provida por empresa pública.',
                'inaceitável, pois os dados devem ficar em território nacional.',
                'inaceitável, pois a figura do integrador de nuvem é proibida.',
              ],
              certa: 'D',
              porque: 'O art. 14, I, exige armazenamento em datacenter abrigado em território nacional. Criptografia e redundância também são exigidas, mas não substituem esse requisito. A resolução aceita provedor de direito privado e cita expressamente a modalidade de integrador, ou broker.',
            },
            {
              licoes: [13],
              enunciado: 'O CNJ disponibilizou uma nova versão do MNI. Um tribunal a instalou em dez dias e, no mesmo momento, desligou a versão anterior. Procuradorias que ainda usavam a versão antiga ficaram sem acesso.',
              comando: 'Segundo a Resolução Conjunta CNJ/CNMP nº 3/2013, o tribunal agiu de forma',
              alternativas: [
                'correta, pois só uma versão do modelo pode operar por vez.',
                'incorreta, pois a anterior deveria operar em paralelo por ao menos 180 dias.',
                'incorreta, pois a anterior deveria operar em paralelo por no máximo 30 dias.',
                'correta, pois o prazo de 180 dias vale apenas para o Ministério Público.',
                'incorreta, pois a nova versão só poderia ser instalada após 180 dias.',
              ],
              certa: 'B',
              porque: 'O art. 2º, § 4º, manda manter a versão anterior, de forma simultânea, pelo prazo mínimo de 180 dias da disponibilização da nova, para permitir migração gradual. O § 3º dá até 180 dias para instalar a versão atual, o que o tribunal cumpriu ao instalar em dez. O erro foi desligar a antiga.',
            },
            {
              licoes: [13, 11],
              enunciado: [
                'Relacione cada modelo ou plataforma do Poder Judiciário à norma do CNJ que o rege.',
                '1. MNI',
                '2. MoReq-Jus',
                '3. PDPJ-Br',
                '( ) Resolução nº 335/2020',
                '( ) Resolução Conjunta CNJ/CNMP nº 3/2013',
                '( ) Resolução nº 522/2023',
              ],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['3 – 1 – 2.', '3 – 2 – 1.', '1 – 3 – 2.', '2 – 1 – 3.', '1 – 2 – 3.'],
              certa: 'A',
              porque: 'A Resolução nº 335/2020 criou a PDPJ-Br, e a Resolução Conjunta nº 3/2013 instituiu o MNI. O MoReq-Jus vigente está na Resolução nº 522/2023, que revogou a nº 91/2009, primeira norma do modelo de requisitos.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Inteligência artificial no Judiciário', tituloCurto: 'IA no Judiciário',
      fases: [
        licao({
          titulo: 'IA no Judiciário: princípios, riscos e vedações', rotulo: 'Riscos e vedações', incidencia: 'alta', edital: ['GR13', 'GR12', 'FT36'],
          dicas: ['O que é proibido não vira permitido com supervisão.', 'O sistema apoia ou julga?'],
          fonte: ato('Resolução CNJ nº 615/2025', 6001),
          resumo: `
A Resolução CNJ nº 615/2025 rege o desenvolvimento, a governança, a auditoria, o monitoramento e o uso responsável de IA no Judiciário. Ela revogou a Resolução nº 332/2020 e já teve o art. 15 alterado pela Resolução nº 674/2026.

## Fundamentos e princípios
Entre os fundamentos estão os direitos fundamentais, a **centralidade da pessoa humana**, a participação e a supervisão humana, a proteção de dados e a curadoria dos dados usados. Entre os princípios (art. 3º): justiça e não discriminação, transparência, segurança jurídica, devido processo, prevenção e **supervisão humana** ajustada ao grau de risco.

## Três termos que a banca troca (art. 4º)
| Termo | Ideia |
| Auditabilidade | o sistema pode ter algoritmos, dados, processos ou resultados avaliados |
| Explicabilidade | dá para compreender como a IA chegou ao resultado |
| Contestabilidade | dá para questionar e rever o resultado |

## Risco excessivo: vedado (art. 10)
- solução que não permita **revisão humana** ou que gere dependência absoluta do usuário;
- valorar traços da personalidade ou comportamentos para prever crimes ou reiteração, ou fundamentar decisão trabalhista por perfil pessoal;
- classificar ou **ranquear pessoas** para avaliar a plausibilidade de direitos, méritos ou testemunhos;
- identificar padrões biométricos para **reconhecer emoções**.

Se uma solução em uso cair em uma dessas hipóteses, deve ser descontinuada, com registro no Sinapses.

## Alto e baixo risco (art. 11 e Anexo)
| Alto risco | Baixo risco |
| identificar perfis e padrões de comportamento de pessoas | classificar processos e extrair informações, com supervisão |
| aferir e valorar provas em processo contencioso | detectar precedentes e padrões decisórios |
| interpretar fatos como crimes | relatórios gerenciais para apoiar o magistrado |
| juízo conclusivo de aplicação da norma a fatos concretos | texto de apoio, com versão final do magistrado |
| biometria para **monitorar comportamento** | transcrever áudio e vídeo com revisão; anonimizar documentos |

> Pegadinha FGV: usar biometria só para confirmar a identidade de uma pessoa específica não é alto risco. Monitorar comportamento é. Reconhecer emoções é vedado.

Quem avalia o risco é o **tribunal** desenvolvedor ou contratante. O Comitê Nacional fixa os critérios e pode determinar a reclassificação. O alto risco exige auditoria regular e monitoramento contínuo. O baixo risco exige monitoramento e revisão periódica.

## Viés (art. 8º)
Verificado viés discriminatório, cabem correção, suspensão ou eliminação. Se não der para eliminar o viés, a solução é **descontinuada**.
`,
          literais: [
            ['615', 'Res. CNJ 615/2025, art. 10, I', 'I – que não possibilitem a [[revisão humana]] dos resultados propostos ao longo de seu ciclo de treinamento, desenvolvimento e uso, ou que gerem dependência [[absoluta]] do usuário em relação ao resultado proposto, sem possibilidade de alteração ou revisão;', ['publicação oficial', 'parcial', 'venda externa', 'temporária']],
            ['615', 'Res. CNJ 615/2025, art. 10, III e IV', 'III – que classifiquem ou [[ranqueiem]] pessoas naturais, com base no seu comportamento ou situação social ou ainda em atributos da sua personalidade, para a avaliação da plausibilidade de seus direitos, méritos judiciais ou testemunhos; e\nIV – a identificação e a autenticação de padrões biométricos para o reconhecimento de [[emoções]].', ['intimem', 'rostos', 'cadastrem', 'documentos']],
            ['615', 'Res. CNJ 615/2025, art. 3º, VII (trecho)', 'VII – a [[supervisão humana]] efetiva, periódica e adequada no ciclo de vida da inteligência artificial, considerando o grau de [[risco]] envolvido,', ['automação', 'sigilo', 'terceirização', 'investimento']],
            ['615', 'Res. CNJ 615/2025, art. 4º, XVII a XIX', 'XVII – [[auditabilidade]]: capacidade de um sistema de IA se sujeitar à avaliação dos seus algoritmos, dados, processos de concepção ou resultados, sempre que tecnicamente possível;\nXVIII – [[explicabilidade]]: compreensão clara, sempre que tecnicamente possível, de como as “decisões” são tomadas pela IA; e\nXIX – [[contestabilidade]]: possibilidade de questionamento e revisão dos resultados gerados pela IA.', ['interoperabilidade', 'confiabilidade', 'portabilidade']],
          ],
          lacunas: [
            ['Reconhecer emoções por biometria é uso [[vedado]]. Usar biometria facial para monitorar o comportamento de pessoas é uso de [[alto risco]].', ['livre', 'baixo risco', 'facultativo']],
            ['Transcrever audiência com revisão humana final é uso de [[baixo risco]]. Valorar provas em processo contencioso é uso de [[alto risco]].', ['risco nulo', 'risco vedado', 'risco sistêmico']],
            ['Se o viés discriminatório não puder ser eliminado, a solução deve ser [[descontinuada]]. Quem avalia o grau de risco é o [[tribunal]] desenvolvedor ou contratante.', ['terceirizada', 'fornecedor', 'reclassificada', 'Ministério Público']],
          ],
        }),
        licao({
          titulo: 'Governança algorítmica e uso de LLMs', rotulo: 'Governança e LLMs', incidencia: 'alta', edital: ['GR12', 'GR13', 'FT36'],
          dicas: ['A ferramenta sugere, a pessoa decide.', 'Separe o que é dever do que é faculdade.'],
          fonte: ato('Resolução CNJ nº 615/2025', 6001),
          resumo: `
Governança algorítmica é o conjunto de regras, papéis e controles que mantém o uso de IA transparente, seguro e sob comando humano.

## Avaliação de impacto algorítmico (art. 14)
É obrigatória para solução de **alto risco**. É processo **contínuo**, com auditorias, monitoramento e correções. Sempre que possível, tem participação pública e acompanhamento de OAB, Ministério Público e Defensoria. As conclusões são **públicas**, no Sinapses.

## Sinapses (art. 24)
Toda solução de IA é cadastrada nessa plataforma.
| Risco | Momento do cadastro |
| Baixo | antes da entrada em produção |
| Alto | após os estudos preliminares e necessariamente antes do início do desenvolvimento |

## Uso de LLMs e IA generativa (arts. 19 e 20)
- O uso é **auxiliar e complementar**. O magistrado segue integralmente responsável pela decisão.
- O acesso é, de preferência, o oferecido e monitorado pelo tribunal. Se não houver solução corporativa, é possível contratar por conta própria, com capacitação e informação ao tribunal.
- Dados **sigilosos ou sob segredo de justiça** não vão para IA privada ou externa, salvo se anonimizados na origem ou com mecanismos que garantam proteção efetiva.
- É vedado usar LLM privado para finalidade de risco excessivo ou de **alto risco**.
- Dado sigiloso não treina modelo, salvo prévia anonimização na origem.
- Sistema contratado pelo tribunal adota privacidade desde a concepção e por padrão, inclusive com a possibilidade de não guardar os prompts.

> Pegadinha FGV: **mencionar** na decisão que houve IA é faculdade do magistrado. O **registro automático** no sistema interno do tribunal é devido.

## Transparência
O sistema de processo eletrônico que usa IA mostra, na interface principal, os modelos, as versões, o código de registro no Sinapses e a data de atualização (art. 21). O usuário externo é informado em linguagem simples de que a proposta da IA é consultiva e passa por decisão humana (art. 33).

## Comitê Nacional de IA do Judiciário (arts. 15 e 16)
Auxilia o CNJ, define critérios de risco, pode reclassificar soluções e estabelece protocolos de auditoria. A Resolução nº 674/2026 elevou de dois para **três** os Conselheiros do CNJ, todos titulares: pelo menos um da Comissão Permanente de Tecnologia da Informação e Inovação, além do encarregado pelo tratamento de dados pessoais do CNJ. Magistrados e servidores têm voz e voto. OAB, Ministério Público, Defensoria e sociedade civil têm só voz.

## Prazos úteis
- Evento adverso: comunicar ao Comitê em até **72 horas** da identificação (art. 42).
- Dataset usado antes: guardar por no mínimo um ano após ficar obsoleto ou ser modificado (art. 27).
`,
          literais: [
            ['615', 'Res. CNJ 615/2025, art. 14, caput', 'Art. 14. O tribunal desenvolvedor ou contratante deverá promover avaliação de [[impacto algorítmico]] da solução classificada na avaliação como de [[alto risco]], nos termos do art. 11 desta Resolução.', ['desempenho financeiro', 'baixo risco', 'satisfação do usuário', 'risco nulo']],
            ['615', 'Res. CNJ 615/2025, art. 19, § 3º, II', 'II – o uso dessas ferramentas será de caráter [[auxiliar]] e complementar, consistindo em mecanismos de apoio à decisão, vedada a utilização como instrumento [[autônomo]] de tomada de decisões judiciais sem a devida orientação, interpretação, verificação e revisão por parte do [[magistrado]], que permanecerá integralmente responsável pelas decisões tomadas e pelas informações nelas contidas;', ['vinculante', 'fornecedor', 'gratuito', 'servidor']],
            ['615', 'Res. CNJ 615/2025, art. 19, § 6º (trecho)', '§ 6º Quando houver emprego de IA generativa para auxílio à redação de ato judicial, tal situação [[poderá]] ser mencionada no corpo da decisão, a critério do magistrado, sendo, porém, devido o [[registro automático]] no sistema interno do tribunal,', ['deverá', 'aviso verbal', 'não poderá', 'arquivo impresso']],
            ['615', 'Res. CNJ 615/2025, art. 42, § 2º (trecho)', '§ 2º A comunicação dos eventos adversos deverá ser realizada no prazo de até [[72 (setenta e duas) horas]] após a sua [[identificação]],', ['24 (vinte e quatro) horas', '15 (quinze) dias', 'publicação', 'correção']],
            ['615', 'Res. CNJ 615/2025, art. 15, § 1º, I (redação da Res. 674/2026)', 'I – [[três]] Conselheiros do CNJ, todos [[titulares]], sendo:', ['dois', 'suplentes', 'cinco']],
          ],
          lacunas: [
            ['Documento sob [[segredo de justiça]] não vai para LLM privado, salvo se [[anonimizado]] na origem ou com proteção técnica efetiva.', ['domínio público', 'traduzido', 'resumido', 'licença aberta']],
            ['As soluções de IA são cadastradas no [[Sinapses]]. As de alto risco entram no cadastro antes do início do [[desenvolvimento]].', ['Codex', 'Sisbajud', 'monitoramento', 'descarte']],
          ],
        }),
        missao({
          titulo: 'IA no Judiciário', rotulo: 'Riscos, LLMs e supervisão', nivel: 'Médio',
          dicas: ['Classifique o uso antes de responder.', 'Pergunte o que o magistrado precisa fazer e o que ele pode fazer.'],
          questoes: [
            {
              licoes: [14],
              enunciado: 'Um fornecedor oferece ao tribunal uma IA que analisa o comportamento de testemunhas em redes sociais e as ordena por credibilidade. A lista ajudaria o juiz a avaliar os depoimentos.',
              comando: 'Conforme a Resolução CNJ nº 615/2025, essa solução é',
              alternativas: [
                'de baixo risco, pois apenas organiza informações já públicas.',
                'de alto risco, admitida com avaliação de impacto algorítmico.',
                'vedada, pois ranqueia pessoas para avaliar seus testemunhos.',
                'admitida, desde que o juiz revise a lista antes de decidir.',
                'admitida, desde que haja autorização prévia do Comitê Nacional.',
              ],
              certa: 'C',
              porque: 'O art. 10, III, veda classificar ou ranquear pessoas naturais, com base em comportamento, para avaliar a plausibilidade de seus direitos ou testemunhos. Como é risco excessivo, nem revisão humana nem autorização tornam o uso possível. A avaliação de impacto serve para soluções de alto risco, que são permitidas.',
            },
            {
              licoes: [14, 15],
              enunciado: 'O tribunal quer usar uma IA que transcreve o áudio das audiências para auxiliar o magistrado. Um servidor responsável fará a revisão final de cada transcrição.',
              comando: 'Segundo a Resolução CNJ nº 615/2025, essa solução é considerada',
              alternativas: [
                'de risco excessivo, pois processa dado biométrico de voz.',
                'de alto risco, pois a transcrição será usada como prova.',
                'de alto risco, com cadastro no Sinapses após a implantação.',
                'de baixo risco e, por isso, dispensada de cadastro no Sinapses.',
                'de baixo risco, com cadastro no Sinapses antes da produção.',
              ],
              certa: 'E',
              porque: 'O Anexo inclui entre os usos de baixo risco a transcrição de áudio e vídeo para auxiliar o magistrado, com revisão final por pessoa responsável. O art. 24 exige o cadastro no Sinapses também nesse caso, antes da entrada em produção. Transcrever não é valorar prova nem reconhecer emoção.',
            },
            {
              licoes: [15],
              enunciado: 'A juíza Teresa assinou, com recursos próprios, um serviço privado de IA generativa. Ela pretende enviar ao serviço as peças de um processo sob segredo de justiça, sem qualquer tratamento prévio, para obter uma minuta.',
              comando: 'De acordo com a Resolução CNJ nº 615/2025, essa conduta é',
              alternativas: [
                'permitida, pois a magistrada continua responsável pela decisão.',
                'vedada, salvo anonimização na origem ou proteção técnica efetiva.',
                'permitida, desde que a decisão mencione o uso da ferramenta.',
                'vedada, ainda que as peças sejam anonimizadas na origem.',
                'permitida, desde que o tribunal seja informado da contratação.',
              ],
              certa: 'B',
              porque: 'O art. 19, § 3º, IV, proíbe usar IA privada ou externa com dados sob segredo de justiça, salvo quando anonimizados na origem ou protegidos por mecanismos técnicos e procedimentais efetivos. Informar o tribunal e responder pela decisão são deveres que continuam, mas não liberam o envio dos dados.',
            },
            {
              licoes: [15],
              enunciado: [
                'Sobre o uso de IA generativa por magistrados, conforme a Resolução CNJ nº 615/2025, assinale (V) para a afirmativa verdadeira e (F) para a falsa.',
                '( ) A menção ao uso de IA no corpo da decisão fica a critério do magistrado.',
                '( ) O registro automático do uso no sistema interno do tribunal é devido.',
                '( ) Um LLM privado pode apoiar finalidades de alto risco, se houver supervisão humana.',
              ],
              comando: 'As afirmativas são, respectivamente,',
              alternativas: ['V – V – V.', 'F – V – V.', 'V – F – F.', 'V – V – F.', 'F – F – V.'],
              certa: 'D',
              porque: 'O art. 19, § 6º, torna a menção facultativa e o registro automático devido, para estatística, monitoramento e auditoria. A terceira é falsa: o art. 19, § 3º, V, veda o uso de LLM privado ou externo para finalidades de risco excessivo ou de alto risco, sem ressalva para a supervisão.',
            },
            {
              licoes: [15, 14],
              enunciado: 'Uma solução criada pelo próprio tribunal foi classificada como de alto risco e está pronta para entrar em uso.',
              comando: 'Nesse caso, a Resolução CNJ nº 615/2025 exige que o tribunal',
              alternativas: [
                'promova avaliação de impacto algorítmico, contínua e com conclusões públicas.',
                'promova avaliação de impacto algorítmico única, feita depois de um ano de uso.',
                'submeta a solução à votação da OAB, do Ministério Público e da Defensoria.',
                'envie à ANPD relatório sigiloso, do qual depende a autorização de uso.',
                'substitua a solução por outra, pois o alto risco é vedado no Judiciário.',
              ],
              certa: 'A',
              porque: 'O art. 14 obriga a avaliação de impacto algorítmico nas soluções de alto risco. Ela é um processo contínuo, e suas conclusões são públicas, no Sinapses. OAB, Ministério Público e Defensoria acompanham, mas não votam. O que é vedado é o risco excessivo do art. 10, não o alto risco.',
            },
            {
              licoes: [14],
              enunciado: 'A equipe de um tribunal criou um painel que mostra, em linguagem clara, quais fatores levaram o modelo de IA a cada sugestão de precedente.',
              comando: 'O painel atende, de forma mais direta, ao conceito de',
              alternativas: ['contestabilidade.', 'auditabilidade.', 'explicabilidade.', 'interoperabilidade.', 'portabilidade.'],
              certa: 'C',
              porque: 'Explicabilidade é a compreensão clara de como as decisões são tomadas pela IA, sempre que tecnicamente possível. Contestabilidade é poder questionar e rever o resultado. Auditabilidade é a capacidade de o sistema ter algoritmos, dados, processos ou resultados avaliados. O painel explica o caminho até a sugestão.',
            },
            {
              licoes: [15],
              enunciado: 'Uma falha fez a IA de triagem de um tribunal distribuir centenas de processos para as filas erradas, o que prejudicou a prestação do serviço. A equipe identificou o problema na manhã de segunda-feira. Nenhum dado pessoal vazou.',
              comando: 'Conforme a Resolução CNJ nº 615/2025, o fato deve ser comunicado',
              alternativas: [
                'à ANPD, em até 24 horas.',
                'à Corregedoria Nacional, em até 15 dias.',
                'ao Supremo Tribunal Federal, em até 72 horas.',
                'ao Comitê Nacional de IA do Judiciário, em até 30 dias.',
                'ao Comitê Nacional de IA do Judiciário, em até 72 horas.',
              ],
              certa: 'E',
              porque: 'O art. 42 trata como evento adverso o incidente com impacto negativo sobre a operação do sistema, a segurança dos dados ou a prestação de serviços. A comunicação vai ao Comitê Nacional em até 72 horas após a identificação, com descrição, causas e medidas. A ANPD entraria em cena se houvesse incidente relevante com dados pessoais.',
            },
          ],
        }),
        missao({
          titulo: 'Desafio de legislação', rotulo: 'Casos com mais de uma norma', nivel: 'Difícil',
          dicas: ['Descubra qual norma resolve o caso.', 'Uma exceção muda a resposta: procure-a.'],
          questoes: [
            {
              licoes: [15],
              enunciado: 'Um tribunal quer treinar um modelo de IA com milhares de processos, parte deles sob segredo de justiça.',
              comando: 'Quanto aos processos sob segredo, a Resolução CNJ nº 615/2025 estabelece que o uso para treinamento é',
              alternativas: [
                'livre, se o modelo for de código aberto e treinado em servidor próprio.',
                'permitido, se o fornecedor apagar os dados depois do treinamento.',
                'permitido, se houver aviso geral aos usuários no portal do tribunal.',
                'vedado, salvo prévia anonimização dos dados na origem.',
                'vedado, mesmo que os dados sejam antes anonimizados.',
              ],
              certa: 'D',
              porque: 'O art. 20, parágrafo único, proíbe usar dados sigilosos ou sob segredo de justiça para treinar modelos, salvo prévia anonimização na origem. A anonimização precisa ocorrer antes que os dados cheguem à solução, então apagar depois não resolve. Código aberto e avisos gerais não aparecem como exceção.',
            },
            {
              licoes: [9, 8],
              enunciado: 'Sandro encerrou a conta em uma loja virtual que atua como pessoa jurídica, de forma profissional e com fins econômicos. Pediu a exclusão definitiva de tudo o que a loja tem sobre ele, inclusive os registros de acesso da semana anterior.',
              comando: 'À luz do Marco Civil da Internet, a loja deve',
              alternativas: [
                'excluir de imediato todos os dados, inclusive os registros de acesso.',
                'excluir os dados que ele forneceu e manter os registros pelo prazo legal.',
                'manter todos os dados por 1 ano, prazo dos provedores de conexão.',
                'negar o pedido, pois a exclusão depende de ordem judicial.',
                'entregar os registros a Sandro e apagar as cópias que guardava.',
              ],
              certa: 'B',
              porque: 'O art. 7º, X, garante a exclusão definitiva dos dados fornecidos à aplicação ao término da relação, mas ressalva a guarda obrigatória de registros. O art. 15 obriga a loja a manter os registros de acesso por 6 meses, e os de Sandro têm uma semana. O prazo de 1 ano vale para registros de conexão.',
            },
            {
              licoes: [4, 7],
              enunciado: 'Uma sociedade de economia mista atua no mercado bancário em concorrência com empresas privadas. Um cliente reclama do tratamento de seus dados em uma operação comercial comum, sem relação com política pública.',
              comando: 'Quanto à LGPD, essa sociedade, nessa atividade,',
              alternativas: [
                'segue o regime das pessoas jurídicas de direito privado particulares.',
                'segue o regime dos órgãos públicos, por integrar a administração indireta.',
                'segue o regime dos órgãos públicos, salvo quanto a dados sensíveis.',
                'fica fora da lei, pois é regulada apenas por normas bancárias.',
                'segue o regime dos órgãos públicos, sem possibilidade de receber multa.',
              ],
              certa: 'A',
              porque: 'O art. 24 dá às estatais que atuam em regime de concorrência o mesmo tratamento das pessoas jurídicas de direito privado particulares. O regime do poder público só vale quando elas operacionalizam políticas públicas e no âmbito dessa execução. Por isso, aqui, a multa também é possível.',
            },
            {
              licoes: [10],
              enunciado: 'Decisão judicial reconheceu que uma publicação ofendeu a honra de Clara e mandou removê-la. Dias depois, cópias idênticas surgiram em outra rede social. Clara enviou notificação extrajudicial a essa segunda rede.',
              comando: 'Segundo a tese do STF nos Temas 987 e 533, a segunda rede',
              alternativas: [
                'pode exigir uma nova ordem judicial específica para cada cópia.',
                'só precisa agir se as cópias forem impulsionadas mediante pagamento.',
                'deve remover as cópias idênticas, sem necessidade de nova decisão judicial.',
                'só precisa agir se tiver sido parte no processo movido por Clara.',
                'está dispensada de agir, pois a honra ficou fora do alcance do Marco Civil.',
              ],
              certa: 'C',
              porque: 'Nos casos de honra, a regra é o art. 19, com possibilidade de remoção por notificação extrajudicial. Quando a ofensa já foi reconhecida por decisão judicial e o conteúdo é replicado, a tese manda todas as redes sociais removerem as publicações idênticas após notificação judicial ou extrajudicial, sem nova decisão. O dever não se limita à rede que foi parte.',
            },
            {
              licoes: [15],
              enunciado: [
                'Um tribunal vai contratar um LLM e integrá-lo ao sistema de processo eletrônico. Com base na Resolução CNJ nº 615/2025, analise as afirmativas a seguir.',
                'I. O sistema contratado deve incluir a possibilidade de não armazenar ou de eliminar o histórico de prompts.',
                'II. A interface principal do sistema de processo eletrônico deve indicar os modelos em uso e o código de registro no Sinapses.',
                'III. O magistrado permanece integralmente responsável pelas decisões tomadas com apoio da ferramenta.',
              ],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
              certa: 'E',
              porque: 'A I decorre do art. 20, IX, que exige privacidade desde a concepção e por padrão, incluindo essa possibilidade. A II está no art. 21, que pede também a versão e a data da última atualização. A III está no art. 20, IV: o uso é auxiliar, e a responsabilidade não passa para o fornecedor nem para o sistema.',
            },
            {
              licoes: [11, 12],
              enunciado: 'O TJPB quer desenvolver um microsserviço público com o mesmo escopo de outro que já está na PDPJ-Br. A justificativa é uma peculiaridade regional que o serviço existente não atende.',
              comando: 'Conforme a Resolução CNJ nº 335/2020, a iniciativa é',
              alternativas: [
                'proibida, pois a plataforma admite uma única solução por finalidade.',
                'possível, desde que siga a resolução e a sobreposição seja justificada.',
                'possível, desde que o serviço anterior seja antes retirado da plataforma.',
                'livre, pois a autonomia do tribunal dispensa qualquer justificativa.',
                'proibida, pois só o CNJ pode desenvolver microsserviços.',
              ],
              certa: 'B',
              porque: 'O art. 18, parágrafo único, diz que o CNJ não interferirá em soluções sobrepostas, desde que desenvolvidas na forma da resolução e justificadas por peculiaridades regionais ou pela metodologia de trabalho do órgão. O art. 8º, § 1º, também trata a sobreposição como caso excepcional. Portanto, ela não é proibida nem livre.',
            },
            {
              licoes: [6, 3],
              enunciado: 'A equipe do analista Caio copia toda a base de produção, com dados reais de partes e advogados, para o ambiente de homologação. Vários prestadores de serviço acessam esse ambiente para testar telas.',
              comando: 'A medida técnica que melhor atende, ao mesmo tempo, aos princípios da necessidade e da segurança é',
              alternativas: [
                'restringir o acesso à homologação ao horário de expediente.',
                'exigir termo de sigilo dos prestadores e manter a cópia integral.',
                'renomear as tabelas da homologação e manter o conteúdo original.',
                'usar dados fictícios ou anonimizados no ambiente de homologação.',
                'aumentar a frequência das cópias de segurança da homologação.',
              ],
              certa: 'D',
              porque: 'Testar telas não exige dados reais. Trocá-los por dados fictícios ou anonimizados elimina o excesso, o que atende à necessidade, e reduz o dano de um acesso indevido, o que atende à segurança. Termo de sigilo e horário restrito ajudam pouco, porque os dados reais continuam expostos sem motivo.',
            },
            {
              licoes: [15],
              enunciado: 'A Resolução CNJ nº 674/2026 alterou a composição do Comitê Nacional de Inteligência Artificial do Judiciário, prevista na Resolução nº 615/2025.',
              comando: 'Na redação em vigor, as vagas de Conselheiro do CNJ no Comitê são',
              alternativas: [
                'três, todas de titulares, uma delas para o encarregado de dados do CNJ.',
                'três, sendo dois titulares e um suplente indicado pelos tribunais.',
                'duas, sendo ao menos uma para a comissão de tecnologia da informação.',
                'duas, uma delas para o encarregado de dados pessoais do CNJ.',
                'cinco, todas de titulares, uma para cada ramo do Judiciário.',
              ],
              certa: 'A',
              porque: 'A nova redação do art. 15, § 1º, I, prevê três Conselheiros do CNJ, todos titulares: pelo menos um da Comissão Permanente de Tecnologia da Informação e Inovação e o encarregado pelo tratamento de dados pessoais do CNJ. Duas vagas era o número da redação original, já revogada.',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha

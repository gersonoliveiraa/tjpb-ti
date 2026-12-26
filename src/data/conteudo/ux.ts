import { licao, missao, type TrilhaEscrita } from '../construtor'

const trilha: TrilhaEscrita = {
  id: 'ux',
  modulos: [
    {
      titulo: 'Princípios de interface e protótipos', tituloCurto: 'Princípios e protótipos',
      fases: [
        licao({
          titulo: 'Princípios de interface e heurísticas de Nielsen', rotulo: 'Princípios e heurísticas', incidencia: 'alta', edital: ['UX1'],
          dicas: ['Descreva o problema do usuário antes de dar nome a ele.', 'Evitar o erro é diferente de ajudar depois dele.'],
          fonte: { nome: 'Nielsen Norman Group: 10 heurísticas', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
          resumo: `
Uma boa interface ajuda a pessoa a cumprir a tarefa sem precisar adivinhar. O edital cita cinco princípios.

| Princípio | O que significa | Exemplo |
| Clareza | entender o que a tela mostra e o que cada controle faz | botão “Enviar petição” em vez de “OK” |
| Flexibilidade | servir a pessoas e modos de uso diferentes | mouse, teclado e atalhos |
| Eficiência | concluir a tarefa com pouco esforço | preencher o endereço pelo CEP |
| Consistência | o mesmo elemento tem a mesma cara e o mesmo efeito | “Salvar” sempre no mesmo lugar |
| Feedback | o sistema responde a cada ação | “Arquivo recebido às 14h02” |

## As dez heurísticas de Nielsen
São regras gerais para avaliar interfaces.
1. **Visibilidade do status**: mostrar o que está acontecendo.
2. **Correspondência com o mundo real**: usar as palavras do usuário.
3. **Controle e liberdade**: oferecer cancelar, desfazer e sair.
4. **Consistência e padrões**: seguir as convenções.
5. **Prevenção de erros**: impedir que o erro aconteça.
6. **Reconhecimento em vez de memorização**: deixar as opções visíveis.
7. **Flexibilidade e eficiência de uso**: atalhos para quem tem experiência.
8. **Estética e design minimalista**: tirar o que é irrelevante.
9. **Ajudar a reconhecer, diagnosticar e corrigir erros**: mensagem clara, com solução.
10. **Ajuda e documentação**: fácil de achar e voltada à tarefa.

## Pares que confundem
- **Prevenção (5) e recuperação (9)**: desabilitar datas inválidas no calendário previne. A mensagem “CPF com 10 dígitos; digite 11” ajuda a corrigir.
- **Status (1) e ajuda (10)**: barra de progresso é status. Tutorial é ajuda.
- **Consistência (4) e mundo real (2)**: trocar o nome do mesmo botão fere a consistência. Escrever “erro 0x80” fere a linguagem do usuário.

> Pegadinha FGV: minimalista não quer dizer esconder tudo. Se a pessoa precisa decorar onde está a opção, a tela fere o reconhecimento.

## Avaliação heurística
Especialistas percorrem a interface e anotam onde ela contraria as heurísticas, em geral com um grau de gravidade. **Não** precisa de usuários. Já o **teste de usabilidade** observa usuários em tarefas reais. Os dois se completam.
`,
          lacunas: [
            ['Uma barra que mostra o progresso do envio atende à visibilidade do [[status]]. Um botão para desfazer a última ação atende ao [[controle]] do usuário.', ['conteúdo', 'erro', 'padrão', 'minimalismo']],
            ['Desabilitar datas inválidas no calendário é [[prevenção]] de erros. Explicar o que deu errado e como corrigir ajuda na [[recuperação]] após o erro.', ['memorização', 'documentação', 'padronização']],
            ['Manter as opções visíveis favorece o [[reconhecimento]] e poupa a [[memorização]] do usuário.', ['minimalismo', 'feedback', 'consentimento']],
            ['O mesmo ícone com o mesmo efeito em todas as telas é [[consistência]]. Atalhos de teclado para quem usa muito o sistema trazem [[eficiência]].', ['redundância', 'latência', 'clareza']],
            ['Na avaliação [[heurística]], especialistas inspecionam a interface. No teste de [[usabilidade]], observam-se usuários em tarefas reais.', ['estatística', 'regressão', 'carga']],
          ],
        }),
        licao({
          titulo: 'User flows, wireframes e protótipos', rotulo: 'Fluxos e protótipos', incidencia: 'média', edital: ['UX2'],
          dicas: ['Pergunte se o artefato mostra o caminho, a estrutura ou a interação.', 'Mais detalhe custa mais para mudar.'],
          resumo: `
Antes de programar, a equipe desenha a solução em etapas. Cada artefato responde a uma pergunta.

| Artefato | Pergunta que responde | Como é |
| User flow | por quais passos a pessoa chega ao objetivo? | diagrama com telas, ações e decisões |
| Wireframe | o que fica em cada lugar da tela? | caixas e textos simples, quase sem cor |
| Mockup | como a tela vai parecer? | cores, fontes e imagens, sem interação |
| Protótipo | como é usar? | telas clicáveis, com navegação simulada |

## User flow
Mostra o caminho de uma tarefa, como “consultar processo”. Tem ponto de entrada, ações, **decisões** (tem login?) e fim. Ajuda a achar passos a mais, becos sem saída e caminhos de erro esquecidos.

Não confunda com:
- **mapa do site**: mostra a hierarquia das páginas, não o caminho de uma tarefa;
- **jornada do usuário**: inclui etapas, sentimentos e contatos fora do sistema, antes e depois do uso.

## Fidelidade
| | Baixa | Alta |
| Aparência | esboço em papel ou tons de cinza | próxima do produto final |
| Custo de mudar | baixo | maior |
| Bom para | explorar ideias e discutir estrutura | testar detalhes, textos e interação |
| Risco | a pessoa precisa imaginar o resto | parecer pronto e travar mudanças |

> Pegadinha FGV: um protótipo pode ser de **baixa** fidelidade. Folhas de papel trocadas à mão durante o teste já simulam a interação.

## Protótipo e produto
O protótipo serve para aprender cedo e gastar pouco. No **descartável**, o que se aproveita é o aprendizado. No **evolutivo**, ele é refinado até virar o produto. Um protótipo clicável em ferramenta de design não tem regra de negócio nem banco de dados reais.

## Ordem comum
1. entender o usuário e a tarefa;
2. desenhar o user flow;
3. fazer wireframes;
4. montar o protótipo;
5. testar com usuários e corrigir;
6. detalhar o visual e entregar ao desenvolvimento.

A ordem não é rígida. O teste pode mandar a equipe de volta ao fluxo. Testar cedo sai mais barato do que corrigir código pronto.
`,
          lacunas: [
            ['O diagrama com passos e decisões até concluir uma tarefa é o [[user flow]]. O esboço que define a posição dos blocos em uma tela é o [[wireframe]].', ['mapa do site', 'style guide', 'mockup']],
            ['O [[mockup]] mostra cores e fontes, mas é estático. O [[protótipo]] permite simular a navegação.', ['wireframe', 'user flow', 'mapa do site']],
            ['Para explorar muitas ideias com pouco gasto, convém a [[baixa]] fidelidade. Para testar textos finais e detalhes de interação, convém a [[alta]] fidelidade.', ['nula', 'dupla', 'falsa']],
            ['No protótipo [[descartável]], aproveita-se o aprendizado, e o artefato é jogado fora. No protótipo [[evolutivo]], ele é refinado até virar o produto.', ['estático', 'responsivo', 'semântico']],
            ['A hierarquia das páginas aparece no [[mapa do site]]. Os sentimentos e contatos fora do sistema aparecem na [[jornada do usuário]].', ['wireframe', 'mockup', 'style guide']],
          ],
        }),
        missao({
          titulo: 'Interface e protótipos', rotulo: 'Heurísticas e artefatos', nivel: 'Fácil',
          dicas: ['Localize o que faltou para o usuário.', 'Veja o que o artefato consegue mostrar.'],
          questoes: [
            {
              licoes: [1],
              enunciado: 'No sistema de peticionamento, ao clicar em “Enviar”, a tela fica parada por vinte segundos, sem aviso. Muitas pessoas clicam de novo e protocolam a mesma petição duas vezes.',
              comando: 'A heurística de Nielsen violada de forma mais direta é a',
              alternativas: [
                'visibilidade do status do sistema.',
                'estética e design minimalista.',
                'ajuda e documentação.',
                'correspondência com o mundo real.',
                'consistência e padrões.',
              ],
              certa: 'A',
              porque: 'O sistema não informa que está processando o envio, então o usuário conclui que nada aconteceu. Um indicador de progresso resolveria. Não há excesso de elementos, termo estranho nem padrão quebrado na descrição, e um manual não substitui o retorno imediato.',
            },
            {
              licoes: [1],
              enunciado: 'A desenvolvedora Nair alterou um campo de data. Agora, dias sem expediente aparecem desabilitados no calendário e não podem ser escolhidos.',
              comando: 'Essa mudança aplica, sobretudo, a heurística de',
              alternativas: [
                'ajuda e documentação.',
                'reconhecimento e recuperação de erros.',
                'visibilidade do status do sistema.',
                'prevenção de erros.',
                'estética e design minimalista.',
              ],
              certa: 'D',
              porque: 'O erro deixa de ser possível, porque a pessoa não consegue marcar um dia inválido. Isso é prevenção. A recuperação de erros atua depois: seria uma mensagem que explica o problema e indica a correção. A mudança não informa andamento nem reduz elementos da tela.',
            },
            {
              licoes: [2],
              enunciado: 'A equipe do TJPB quer representar todos os passos e decisões da pessoa que emite uma certidão, desde a entrada no portal até o download do arquivo. O objetivo é achar etapas desnecessárias.',
              comando: 'O artefato mais adequado é o',
              alternativas: ['mockup.', 'guia de estilo.', 'user flow.', 'wireframe.', 'mapa do site.'],
              certa: 'C',
              porque: 'O user flow mostra o caminho de uma tarefa, com ações, telas e decisões. O mapa do site mostra a hierarquia das páginas, sem o percurso. Wireframe e mockup representam uma tela, e o guia de estilo reúne regras visuais.',
            },
            {
              licoes: [2],
              enunciado: 'No início do projeto, a equipe ainda discute quais blocos cada tela terá e onde ficarão. As ideias mudam a cada reunião, e o prazo é curto.',
              comando: 'Nesse momento, a escolha mais adequada é',
              alternativas: [
                'mockup detalhado, com a paleta e as fontes finais.',
                'wireframe de baixa fidelidade, rápido de refazer.',
                'protótipo de alta fidelidade, com todas as animações.',
                'versão em código, ligada ao banco de dados.',
                'manual do usuário, com imagens de cada tela.',
              ],
              certa: 'B',
              porque: 'O wireframe de baixa fidelidade trata da estrutura e custa pouco para mudar, o que combina com um momento de muita dúvida. Mockup, protótipo detalhado e código exigem mais trabalho e desviam a conversa para a aparência. O manual depende de telas já definidas.',
            },
            {
              licoes: [1],
              enunciado: 'Em um sistema, a ação de gravar aparece como “Salvar”, “Gravar” e “Confirmar”, em posições diferentes, conforme a tela. O efeito é sempre o mesmo.',
              comando: 'O princípio de interface prejudicado de forma mais direta é a',
              alternativas: ['flexibilidade.', 'acessibilidade.', 'responsividade.', 'escalabilidade.', 'consistência.'],
              certa: 'E',
              porque: 'Consistência é usar o mesmo nome, a mesma aparência e o mesmo lugar para a mesma ação. Quando isso varia, a pessoa precisa parar e conferir se o efeito também mudou. Flexibilidade trata de aceitar modos de uso diferentes, e os outros termos não descrevem esse problema.',
            },
            {
              licoes: [2],
              enunciado: [
                'Sobre artefatos de design de interfaces, analise as afirmativas a seguir.',
                'I. Um protótipo de papel pode simular a interação, com a troca de folhas durante o teste.',
                'II. O mockup estático mostra a aparência da tela, mas não a navegação.',
                'III. Um protótipo só é útil depois que o código do sistema está pronto.',
              ],
              comando: 'Está correto o que se afirma em',
              alternativas: ['I, apenas.', 'III, apenas.', 'II e III, apenas.', 'I e II, apenas.', 'I, II e III.'],
              certa: 'D',
              porque: 'O papel é um protótipo de baixa fidelidade, e uma pessoa pode trocar as folhas para simular a resposta do sistema. O mockup estático fixa cores e fontes, sem interação. A III é falsa: o valor do protótipo está em testar cedo, antes de gastar com o código.',
            },
            {
              licoes: [1],
              enunciado: 'Três especialistas percorreram o novo portal de um tribunal, sem usuários, e anotaram os pontos em que a interface contrariava regras gerais de usabilidade, com um grau de gravidade para cada um.',
              comando: 'O método empregado foi',
              alternativas: [
                'teste de usabilidade.',
                'avaliação heurística.',
                'teste A/B.',
                'entrevista em profundidade.',
                'card sorting.',
              ],
              certa: 'B',
              porque: 'Na avaliação heurística, especialistas inspecionam a interface com base em regras gerais, como as de Nielsen, e classificam os problemas. Teste de usabilidade, entrevista e card sorting dependem de participantes, e o teste A/B compara versões em uso por pessoas reais.',
            },
            {
              licoes: [1],
              enunciado: 'Ao digitar o número de um processo com um dígito a menos, a pessoa recebe a mensagem: “Falha 0x3F. Operação não concluída.”',
              comando: 'A melhor correção para essa mensagem é',
              alternativas: [
                'remover o aviso, para deixar a tela mais limpa.',
                'manter o código e aumentar o tamanho da letra.',
                'trocar o texto por “Erro inesperado. Contate o suporte.”.',
                'abrir o manual completo do sistema em outra janela.',
                'dizer que falta um dígito no número e pedir a correção.',
              ],
              certa: 'E',
              porque: 'A mensagem deve usar linguagem comum, apontar o problema e sugerir a solução. Dizer que falta um dígito faz as três coisas. Tirar o aviso deixa a pessoa sem retorno, e o texto genérico não ajuda a corrigir. O manual completo obriga a procurar a resposta.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Design systems e telas de todo tamanho', tituloCurto: 'Sistemas e telas',
      fases: [
        licao({
          titulo: 'Design systems, componentes e style guides', rotulo: 'Design systems', incidencia: 'média', edital: ['UX3', 'FT32'],
          dicas: ['Um é parte do outro.', 'O mesmo valor aparece em muitos lugares? Dê um nome a ele.'],
          fonte: { nome: 'Padrão Digital de Governo (GOVBR-DS)', url: 'https://www.gov.br/ds' },
          resumo: `
Um **design system** é o conjunto de princípios, padrões, componentes, código e documentação que várias equipes usam para criar interfaces coerentes. Ele é mantido como um produto: tem responsáveis, versões e evolução.

## Três termos parecidos
| Termo | O que contém |
| Style guide (guia de estilo) | regras visuais e de linguagem: cores, tipografia, logotipo, tom do texto |
| Biblioteca de componentes | peças de interface prontas para reutilizar: botão, campo, modal |
| Design system | os dois anteriores, mais princípios, padrões de uso, documentação e governança |

> Pegadinha FGV: o style guide é **parte** do design system, não sinônimo. Um arquivo só com cores e fontes ainda não é um design system.

## Componente
É uma peça reutilizável com aparência, comportamento e estados definidos: padrão, foco, desabilitado, erro. A documentação diz **quando usar** e quando não usar. Se o componente já nasce acessível, todas as telas que o usam ganham com isso. Mesmo assim, a tela montada precisa ser testada.

## Design tokens
São nomes para decisões visuais. O código usa o nome, e o valor fica em um só lugar.
\`\`\`css
:root { --cor-primaria: #1351b4; --espaco-2: 16px; }
.botao { background: var(--cor-primaria); padding: var(--espaco-2); }
\`\`\`
Mudou a cor da marca? Troca-se o valor do token, e todos os componentes que o usam acompanham.

## Atomic design
Modelo de Brad Frost que organiza a interface em cinco níveis:
1. **átomos**: rótulo, campo, botão;
2. **moléculas**: campo de busca, que junta rótulo, campo e botão;
3. **organismos**: cabeçalho completo;
4. **templates**: estrutura da página, sem o conteúdo final;
5. **páginas**: o template com conteúdo real.

## Padrão Digital de Governo
O GOVBR-DS é o design system do governo federal. Oferece diretrizes, componentes e código para que os serviços públicos digitais tenham experiência parecida. Um órgão estadual pode usá-lo como referência.

## Ganhos e custos
- Ganha-se consistência, velocidade e menos retrabalho.
- Paga-se com manutenção, versionamento e acordo entre equipes.
- Sem responsáveis, as equipes criam cópias e o padrão se perde.
`,
          lacunas: [
            ['O [[style guide]] reúne regras de cor, tipografia e linguagem. O [[design system]] reúne isso e também componentes, padrões de uso, documentação e governança.', ['wireframe', 'user flow', 'framework de testes']],
            ['Uma peça de interface reutilizável, com estados e comportamento definidos, é um [[componente]]. Um nome que guarda uma decisão visual, como a cor primária, é um [[token]].', ['template', 'breakpoint', 'protótipo']],
            ['No atomic design, um botão isolado é um [[átomo]]. O campo de busca, que junta rótulo, entrada e botão, é uma [[molécula]].', ['organismo', 'template', 'página']],
            [':root { --cor-primaria: #1351b4; }\n.botao { [[background]]: [[var]](--cor-primaria); }', ['calc', 'url', 'font-size', 'margin'], { codigo: true, titulo: 'Fundo do botão com a cor do token' }],
            ['O design system do governo federal é conhecido pela sigla [[GOVBR-DS]].', ['e-MAG', 'WCAG', 'PDPJ-Br', 'WAI-ARIA']],
          ],
        }),
        licao({
          titulo: 'Responsivo, adaptativo e mobile-first', rotulo: 'Telas de todo tamanho', incidencia: 'média', edital: ['UX4', 'FT32'],
          dicas: ['O layout flui ou troca entre versões fixas?', 'Olhe se a media query usa largura mínima ou máxima.'],
          fonte: { nome: 'MDN: design responsivo', url: 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/CSS_layout/Responsive_Design' },
          resumo: `
## Responsivo e adaptativo
| | Responsivo | Adaptativo |
| Layout | um só, fluido | alguns layouts fixos, um por faixa de tela |
| Mudança | acompanha a largura de forma contínua | troca de um layout para outro |
| Base técnica | grade flexível, mídia flexível e media queries | detecção da largura ou do dispositivo |
| Em tela de tamanho inesperado | acomoda-se bem | usa o layout mais próximo e pode sobrar espaço |

> Pegadinha FGV: os dois podem usar media queries. O que separa é o layout **fluido** de um lado e o conjunto de layouts **fixos** do outro.

## Peças do responsivo
- **Grade flexível**: medidas relativas, como \`%\`, \`fr\`, \`rem\` e \`vw\`, em vez de larguras fixas em pixels.
- **Mídia flexível**: \`max-width: 100%\` impede que a imagem ultrapasse o contêiner.
- **Media queries**: aplicam regras conforme a tela. A largura em que o layout muda é o **breakpoint**.
- **Viewport**: sem a linha abaixo, muitos celulares simulam uma tela larga e reduzem a página.
\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1">
\`\`\`
Não use \`user-scalable=no\`: isso atrapalha quem precisa ampliar a página.

## Mobile-first
O projeto começa pela tela **pequena**. O CSS base serve ao celular, e media queries com \`min-width\` acrescentam recursos às telas maiores.
\`\`\`css
.lista { display: grid; grid-template-columns: 1fr; }
@media (min-width: 768px) {
  .lista { grid-template-columns: 1fr 1fr; }
}
\`\`\`
Em uma tela de 500 px, há uma coluna. Em uma de 768 px ou mais, há duas, porque \`min-width\` inclui o próprio valor.

O caminho inverso, **desktop-first**, parte da tela grande e usa \`max-width\` para simplificar.

Mobile-first também obriga a escolher o que é essencial, já que falta espaço. Não quer dizer “só para celular” nem criar um aplicativo separado.

## Cuidados
- Escolha breakpoints pelo ponto em que o conteúdo quebra, não por marca de aparelho.
- Alvos de toque precisam de tamanho e espaço.
- Não dependa de passar o mouse: tela de toque pode não ter esse gesto.
- Imagens adequadas à tela, com \`srcset\`, economizam dados.
`,
          lacunas: [
            ['No design [[responsivo]], um único layout fluido acompanha a largura. No [[adaptativo]], o site escolhe entre alguns layouts fixos.', ['semântico', 'evolutivo', 'minimalista'], { titulo: 'Duas formas de atender várias telas' }],
            ['/* estilo base, para celular */\n.lista { grid-template-columns: 1fr; }\n@media ([[min-width]]: 768px) {\n  .lista { grid-template-columns: [[1fr 1fr]]; }\n}', ['max-width', 'max-height', '100%', '768px'], { codigo: true, titulo: 'Duas colunas em telas maiores' }],
            ['img { [[max-width]]: 100%; height: [[auto]]; }', ['min-width', 'none', 'fixed', 'float'], { codigo: true, titulo: 'Imagem que não ultrapassa o contêiner' }],
            ['<meta name="[[viewport]]" content="width=[[device-width]], initial-scale=1">', ['charset', 'description', 'max-width', 'screen'], { codigo: true, titulo: 'Largura da página no celular' }],
            ['A largura em que o layout muda chama-se [[breakpoint]]. Partir da tela grande e simplificar para as menores é a abordagem [[desktop-first]].', ['viewport', 'mobile-first', 'token']],
          ],
        }),
        missao({
          titulo: 'Sistemas de design e layout', rotulo: 'Componentes e responsividade', nivel: 'Médio',
          dicas: ['Leia o CSS como o navegador: a regra vale quando a condição é verdadeira.'],
          questoes: [
            {
              licoes: [4],
              enunciado: 'Observe o CSS da lista de processos de um portal.',
              codigo: '.lista { display: grid; grid-template-columns: 1fr; }\n\n@media (min-width: 600px) {\n  .lista { grid-template-columns: 1fr 1fr; }\n}\n\n@media (min-width: 1024px) {\n  .lista { grid-template-columns: 1fr 1fr 1fr; }\n}',
              comando: 'Em uma janela com 800 px de largura, a lista terá',
              alternativas: ['nenhuma coluna.', 'uma coluna.', 'duas colunas.', 'três colunas.', 'quatro colunas.'],
              certa: 'C',
              porque: 'Com 800 px, a condição de no mínimo 600 px é verdadeira e a de 1024 px é falsa. Vale então a segunda regra, com duas frações. A regra base, de uma coluna, é sobrescrita, porque a media query vem depois no arquivo com a mesma especificidade.',
            },
            {
              licoes: [3],
              enunciado: 'Um tribunal tem um PDF com cores, fontes e uso do logotipo. Cada equipe, porém, programa seus próprios botões e formulários, com comportamentos diferentes. A direção quer resolver isso de forma duradoura.',
              comando: 'A medida mais adequada é',
              alternativas: [
                'acrescentar mais cores ao PDF e pedir que todos o releiam.',
                'manter um design system, com componentes, documentação e responsáveis.',
                'exigir que cada equipe crie seu próprio guia de estilo.',
                'substituir os formulários por imagens feitas pela equipe de design.',
                'fazer um mockup de cada tela e arquivá-lo ao fim do projeto.',
              ],
              certa: 'B',
              porque: 'O PDF é um guia de estilo: orienta a aparência, mas não entrega peças prontas nem governança. O design system reúne regras, componentes reutilizáveis, documentação e responsáveis pela evolução. Um guia por equipe aumentaria a diferença entre as telas.',
            },
            {
              licoes: [4],
              enunciado: 'Um portal tem três layouts de largura fixa: 360, 768 e 1200 px. Ao abrir a página, o sistema detecta a largura da tela e entrega um dos três. Entre uma faixa e outra, nada se ajusta.',
              comando: 'Essa abordagem é chamada de design',
              alternativas: ['fluido.', 'responsivo.', 'atômico.', 'adaptativo.', 'universal.'],
              certa: 'D',
              porque: 'No design adaptativo, há um conjunto de layouts fixos, e o sistema escolhe o que melhor serve à tela. No responsivo, um único layout fluido se ajusta continuamente à largura. O termo atômico se refere à organização de componentes, não ao tamanho da tela.',
            },
            {
              licoes: [3],
              enunciado: 'A cor primária de um portal está escrita como #1351b4 em 140 arquivos de estilo. A marca mudou, e a equipe da analista Ivone precisa trocar a cor sem repetir esse esforço no futuro.',
              comando: 'A solução que melhor atende à equipe é',
              alternativas: [
                'definir a cor em um token e fazer os componentes usarem esse nome.',
                'trocar o valor nos 140 arquivos com localizar e substituir.',
                'aplicar a cor nova com estilo embutido em cada elemento HTML.',
                'criar um arquivo de estilo separado para cada página do portal.',
                'transformar os botões em imagens que já tenham a cor nova.',
              ],
              certa: 'A',
              porque: 'O token guarda a decisão em um só lugar. Na próxima mudança, basta alterar o valor, e tudo que usa o nome acompanha. Localizar e substituir resolve hoje, mas repete o trabalho depois. Estilo embutido e arquivos por página espalham ainda mais o valor.',
            },
            {
              licoes: [4],
              enunciado: 'A equipe vai criar um portal com a abordagem mobile-first.',
              comando: 'Assinale a opção que descreve corretamente essa abordagem.',
              alternativas: [
                'Desenvolver um aplicativo nativo antes do site e dispensar a versão web.',
                'Escrever o CSS para telas grandes e reduzir com media queries de largura máxima.',
                'Impedir o acesso por computador até que a versão de celular esteja estável.',
                'Entregar ao celular uma cópia reduzida da página feita para o computador.',
                'Escrever o CSS base para telas pequenas e ampliar com media queries de largura mínima.',
              ],
              certa: 'E',
              porque: 'No mobile-first, o estilo base atende à tela pequena, e regras com min-width acrescentam recursos às maiores. Partir da tela grande e reduzir com max-width é desktop-first. A abordagem trata de prioridade de projeto e não exige aplicativo nem bloqueia o computador.',
            },
            {
              licoes: [3],
              enunciado: [
                'Relacione os níveis do atomic design aos exemplos.',
                '1. Átomo',
                '2. Molécula',
                '3. Organismo',
                '( ) Campo de busca formado por rótulo, entrada de texto e botão.',
                '( ) Cabeçalho do portal, com logotipo, menu e busca.',
                '( ) Rótulo de um campo.',
              ],
              comando: 'A relação correta, na ordem apresentada, é',
              alternativas: ['1 – 2 – 3.', '2 – 1 – 3.', '2 – 3 – 1.', '3 – 2 – 1.', '3 – 1 – 2.'],
              certa: 'C',
              porque: 'O rótulo é uma peça básica, logo um átomo. A busca combina poucos átomos com uma função única, o que forma uma molécula. O cabeçalho reúne várias partes em uma seção completa da interface: é um organismo.',
            },
            {
              licoes: [4],
              enunciado: 'No celular, uma foto de 1600 px de largura ultrapassa a tela e cria rolagem horizontal. O contêiner da foto já ocupa a largura correta.',
              comando: 'A regra CSS que corrige o problema sem distorcer nem cortar a foto é',
              alternativas: [
                'img { width: 1600px; height: auto; }',
                'img { max-width: 100%; height: auto; }',
                'img { min-width: 100%; height: auto; }',
                'img { max-width: 100%; height: 1600px; }',
                'img { max-height: 100%; width: 1600px; }',
              ],
              certa: 'B',
              porque: 'O limite de 100% na largura máxima impede que a imagem passe do contêiner, e a altura automática mantém a proporção. Largura mínima não impõe limite. Fixar a largura em 1600 px mantém o estouro, e fixar a altura em 1600 px distorce a foto.',
            },
            {
              licoes: [3, 4],
              enunciado: [
                'Sobre design systems e layout para vários tamanhos de tela, assinale (V) para a afirmativa verdadeira e (F) para a falsa.',
                '( ) O guia de estilo pode ser uma das partes de um design system.',
                '( ) Usar componentes acessíveis dispensa testar a acessibilidade da página montada.',
                '( ) Media queries permitem aplicar regras conforme a largura da janela.',
              ],
              comando: 'As afirmativas são, respectivamente,',
              alternativas: ['V – V – F.', 'F – F – V.', 'F – V – V.', 'V – F – V.', 'V – V – V.'],
              certa: 'D',
              porque: 'O guia de estilo compõe o design system, ao lado de componentes e documentação. A segunda é falsa: a página montada pode ter ordem de leitura ruim, títulos fora de hierarquia ou textos sem sentido, mesmo com boas peças. A terceira descreve o uso mais comum das media queries.',
            },
          ],
        }),
      ],
    },
    {
      titulo: 'Acessibilidade na web', tituloCurto: 'Acessibilidade',
      fases: [
        licao({
          titulo: 'eMAG e WCAG 2.1 e 2.2', rotulo: 'eMAG e WCAG', incidencia: 'alta', edital: ['UX5', 'UX6'],
          dicas: ['Um usa níveis de conformidade e o outro não.', 'Separe os contrastes de texto normal, texto grande e componente.'],
          fonte: { nome: 'W3C: novidades da WCAG 2.2', url: 'https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/' },
          resumo: `
## WCAG
São as diretrizes de acessibilidade do W3C. Têm quatro princípios:
- **Perceptível**: a pessoa consegue perceber o conteúdo. Ex.: texto alternativo.
- **Operável**: consegue usar os controles. Ex.: tudo pelo teclado.
- **Compreensível**: entende o conteúdo e o funcionamento. Ex.: erro explicado.
- **Robusto**: funciona com navegadores e tecnologias assistivas.

Cada critério de sucesso tem nível **A**, **AA** ou **AAA**. Para declarar AA, é preciso cumprir todos os critérios A e AA.

## Contraste
| Conteúdo | AA | AAA |
| Texto normal | 4,5:1 | 7:1 |
| Texto grande (18 pt, ou 14 pt em negrito) | 3:1 | 4,5:1 |
| Componentes e gráficos essenciais | 3:1 | sem critério próprio |

## Novidades
A **2.1** acrescentou critérios para celular, baixa visão e limitações cognitivas, como refluxo em 320 px, contraste não textual e mensagens de status.

A **2.2**, recomendação desde outubro de 2023, trouxe nove critérios e **removeu o 4.1.1 (Análise)**, que ficou obsoleto.
| Critério | Nível |
| 2.4.11 Foco não obscurecido (mínimo) | AA |
| 2.4.12 Foco não obscurecido (aprimorado) | AAA |
| 2.4.13 Aparência do foco | AAA |
| 2.5.7 Movimentos de arrastar | AA |
| 2.5.8 Tamanho do alvo (mínimo): 24 × 24 px CSS, com exceções | AA |
| 3.2.6 Ajuda consistente | A |
| 3.3.7 Entrada redundante | A |
| 3.3.8 Autenticação acessível (mínimo) | AA |
| 3.3.9 Autenticação acessível (aprimorada) | AAA |

> Pegadinha FGV: o alvo de 44 × 44 px é o critério 2.5.5, AAA. O mínimo da 2.2 é de 24 × 24 px, AA.

## eMAG 3.1
É o Modelo de Acessibilidade em Governo Eletrônico, adaptação brasileira para os sítios do governo, baseada na WCAG 2.0. **Não** usa níveis A, AA e AAA. Tem 45 recomendações em seis seções: marcação, comportamento, conteúdo e informação, apresentação e design, multimídia e formulário.

Pontos que caem:
- toda função disponível pelo **teclado**;
- contraste mínimo de **4,5:1**, e nada indicado só por cor;
- texto ampliável até 200% e foco visível;
- sem atualização nem redirecionamento automáticos;
- nada que pisque, e opção de parar o que se move;
- tabelas só para dados, não para diagramação;
- atalhos: 1 para o conteúdo, 2 para o menu principal e 3 para a busca;
- barra de acessibilidade com alto contraste e atalhos.

## Vídeo
Legenda atende quem não ouve o áudio. **Audiodescrição** narra o que só aparece na imagem e atende quem não vê.
`,
          lacunas: [
            ['O texto alternativo de uma imagem atende ao princípio [[perceptível]]. Funcionar inteiro pelo teclado atende ao princípio [[operável]].', ['robusto', 'compreensível', 'responsivo']],
            ['No nível AA, o texto normal exige contraste de [[4,5:1]], e o texto grande exige [[3:1]].', ['7:1', '2:1', '21:1']],
            ['Na WCAG 2.2, o tamanho mínimo do alvo é de [[24 × 24]] px CSS, no nível [[AA]], com exceções.', ['44 × 44', '16 × 16', 'AAA']],
            ['A WCAG 2.2 removeu o critério 4.1.1, chamado [[Análise]]. Entre os novos está o que dá alternativa a movimentos de [[arrastar]].', ['Contraste', 'Teclado', 'piscar', 'rolar']],
            ['O eMAG 3.1 organiza as recomendações em [[seis seções]] e tem por base a WCAG [[2.0]].', ['três níveis', 'quatro princípios', '2.1', '2.2']],
            ['Quem não vê o vídeo é atendido pela [[audiodescrição]]. Quem não ouve é atendido pela [[legenda]].', ['folha de estilo', 'miniatura', 'paginação']],
          ],
        }),
        licao({
          titulo: 'HTML5 semântico, ARIA e leitores de tela', rotulo: 'Semântica e ARIA', incidencia: 'alta', edital: ['UX7', 'FT32'],
          dicas: ['Existe um elemento nativo que já faz isso?', 'Um papel declarado não cria comportamento.'],
          fonte: { nome: 'W3C: guia de práticas ARIA', url: 'https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/' },
          resumo: `
O leitor de tela transforma a página em voz ou braille. Ele usa a **árvore de acessibilidade**, que o navegador monta a partir do HTML. Sem semântica, a pessoa ouve uma lista de textos soltos.

## Elementos que dizem o que são
| Elemento | Uso |
| \`header\`, \`footer\` | abertura e rodapé da página ou da seção |
| \`nav\` | bloco de links de navegação |
| \`main\` | conteúdo principal, um só visível por página |
| \`article\` | conteúdo que faz sentido sozinho |
| \`section\` | grupo temático, em geral com título |
| \`aside\` | conteúdo complementar |
| \`button\` | ação na página |
| \`a\` com \`href\` | ir para outro lugar |

\`div\` e \`span\` não têm significado próprio. Títulos de \`h1\` a \`h6\` formam a hierarquia, e muita gente navega por eles.

## Texto alternativo
- Imagem informativa: \`alt\` com o sentido dela.
- Imagem **decorativa**: \`alt=""\`, para o leitor ignorar.
- Sem o atributo \`alt\`, alguns leitores anunciam o nome do arquivo.

## Formulário
\`\`\`html
<label for="cpf">CPF</label>
<input id="cpf" name="cpf" aria-describedby="dica">
<p id="dica">Somente números.</p>
\`\`\`
O \`for\` do rótulo aponta para o \`id\` do campo. O \`placeholder\` some quando a pessoa digita e não substitui o rótulo.

## ARIA
Complementa o HTML com **papéis** (\`role\`), **estados** e **propriedades** (\`aria-*\`).
| Atributo | Função |
| \`aria-label\` | nome acessível escrito no próprio atributo |
| \`aria-labelledby\` | nome vindo de outro elemento, pelo id |
| \`aria-describedby\` | descrição extra, lida em geral depois do nome |
| \`aria-expanded\` | se o item controlado está aberto ou fechado |
| \`aria-hidden="true"\` | esconde do leitor, mas não da tela |
| \`aria-live\` | anuncia mudanças: \`polite\` espera a vez, \`assertive\` interrompe |

**Primeira regra**: se um elemento nativo resolve, use-o em vez de ARIA.

> Pegadinha FGV: ARIA **não** cria comportamento. \`<div role="button">\` é anunciado como botão, mas não recebe foco nem responde a Enter e espaço. É preciso programar isso. O \`<button>\` já vem pronto.

## Teclado
- \`tabindex="0"\` põe o elemento na ordem natural do Tab.
- \`tabindex="-1"\` permite foco só por script ou clique.
- Valores positivos bagunçam a ordem: evite.
- Não use \`aria-hidden="true"\` em elemento que recebe foco.
- O link “pular para o conteúdo” poupa ouvir o menu em toda página.
`,
          lacunas: [
            ['<!-- bloco de links do menu -->\n<[[nav]]>…\n<!-- conteúdo central, único na página -->\n<[[main]]>…', ['aside', 'footer', 'figure'], { codigo: true, titulo: 'Menu e conteúdo principal' }],
            ['<label [[for]]="oab">Número da OAB</label>\n<input [[id]]="oab" name="inscricao">', ['class', 'alt', 'role'], { codigo: true, titulo: 'Rótulo ligado ao campo' }],
            ['Imagem apenas decorativa leva o atributo [[alt vazio]]. Para esconder um ícone do leitor de tela sem tirá-lo da tela, usa-se [[aria-hidden]].', ['aria-live', 'title repetido', 'aria-expanded']],
            ['Para o leitor anunciar uma mensagem de status sem interromper a fala, usa-se aria-live com o valor [[polite]]. Para um aviso urgente, que interrompe, usa-se [[assertive]].', ['hidden', 'expanded', 'off']],
            ['O atributo tabindex com valor [[0]] inclui o elemento na ordem natural do teclado. Com valor [[-1]], ele só recebe foco por script ou clique.', ['1', '99', '100']],
            ['Um papel ARIA muda o que o leitor [[anuncia]], mas não cria [[comportamento]] de teclado.', ['imprime', 'contraste', 'traduz']],
          ],
        }),
        missao({
          titulo: 'Acessibilidade em sistemas da Justiça', rotulo: 'WCAG, eMAG e ARIA', nivel: 'Médio',
          dicas: ['Pense em quem usa só o teclado ou o leitor de tela.', 'Confira a medida e o nível.'],
          questoes: [
            {
              licoes: [6],
              enunciado: 'Pessoas que usam leitor de tela e teclado não conseguem acionar o controle a seguir.',
              codigo: '<div class="btn" onclick="enviar()">Enviar petição</div>',
              comando: 'A correção mais simples e robusta é',
              alternativas: [
                'acrescentar role="button" ao div.',
                'acrescentar aria-hidden="true" ao div.',
                'trocar o div por span, com a mesma classe.',
                'acrescentar title="Botão enviar" ao div.',
                'trocar o div por um elemento button.',
              ],
              certa: 'E',
              porque: 'O elemento button já recebe foco, responde a Enter e espaço e é anunciado como botão. Só o role mudaria o anúncio, mas não daria foco nem resposta ao teclado. O aria-hidden esconderia o controle do leitor, e span e title não resolvem a operação por teclado.',
            },
            {
              licoes: [5],
              enunciado: 'Uma equipe mediu o contraste do texto comum de um portal, em 12 pt sem negrito, e obteve 4,6:1 em relação ao fundo.',
              comando: 'Quanto ao contraste de texto na WCAG, o resultado',
              alternativas: [
                'não atende a nível algum, pois o mínimo é 7:1.',
                'atende ao nível AA, mas não ao AAA.',
                'atende aos níveis AA e AAA.',
                'só atenderia ao AA se o texto fosse grande.',
                'atende ao nível AAA, mas não ao AA.',
              ],
              certa: 'B',
              porque: 'O texto normal exige 4,5:1 no nível AA e 7:1 no AAA, então 4,6:1 fica entre os dois. Para texto grande, os limites caem para 3:1 no AA e 4,5:1 no AAA. Um critério AAA é mais exigente que o AA de mesmo tema, logo não há como cumprir só o mais alto.',
            },
            {
              licoes: [5],
              enunciado: 'Em um quadro de tarefas de um gabinete, a única forma de mudar um cartão de coluna é arrastá-lo com o mouse.',
              comando: 'O critério de nível AA criado pela WCAG 2.2 que trata diretamente dessa barreira é o',
              alternativas: [
                '1.4.3 Contraste (mínimo).',
                '2.4.13 Aparência do foco.',
                '3.2.6 Ajuda consistente.',
                '2.5.7 Movimentos de arrastar.',
                '4.1.1 Análise.',
              ],
              certa: 'D',
              porque: 'O 2.5.7 pede que a ação feita por arrasto também possa ser feita com um ponteiro sem arrastar, como em um botão “Mover para”. O 2.4.13 também é novo, mas é AAA e trata do indicador de foco. O 3.2.6 é de nível A. O 4.1.1 foi removido, e o 1.4.3 já existia.',
            },
            {
              licoes: [5],
              enunciado: 'A analista Joana revisa um portal com base no eMAG 3.1.',
              comando: 'As práticas a seguir estão de acordo com o modelo, à exceção de uma. Assinale-a.',
              alternativas: [
                'Recarregar a página sozinha a cada minuto, para manter os dados atuais.',
                'Permitir o uso de todas as funções da página pelo teclado.',
                'Associar cada campo de formulário ao seu rótulo.',
                'Informar o idioma principal da página no código.',
                'Descrever em texto os links, de modo que o destino fique claro.',
              ],
              certa: 'A',
              porque: 'O eMAG recomenda não criar páginas com atualização automática, porque a mudança inesperada desorienta e faz o leitor de tela recomeçar. O melhor é oferecer um botão de atualizar. Teclado, rótulos associados, idioma declarado e links claros são recomendações do modelo.',
            },
            {
              licoes: [6],
              enunciado: 'Depois de salvar um rascunho, o sistema escreve “Rascunho salvo às 10h15” no rodapé, sem mover o foco. Quem usa leitor de tela não fica sabendo. O aviso não é urgente.',
              comando: 'A solução mais adequada é',
              alternativas: [
                'pôr o texto em um elemento já existente com aria-hidden="true".',
                'recarregar a página inteira a cada gravação do rascunho.',
                'pôr o texto em um elemento já existente com aria-live="polite".',
                'aplicar tabindex="5" ao rodapé da página.',
                'pôr o texto em um elemento já existente com aria-live="assertive".',
              ],
              certa: 'C',
              porque: 'A região aria-live com valor polite anuncia a mudança quando o leitor termina a fala, sem tirar o foco da pessoa. O valor assertive interrompe a leitura e serve a avisos urgentes. O aria-hidden esconderia o texto, e um tabindex positivo só mudaria a ordem do teclado.',
            },
            {
              licoes: [6],
              enunciado: 'Uma página tem uma imagem puramente decorativa, uma faixa ondulada entre duas seções. Ela não traz informação.',
              comando: 'A marcação mais adequada para o leitor de tela é',
              alternativas: [
                '<img src="faixa.png">',
                '<img src="faixa.png" alt="imagem">',
                '<img src="faixa.png" alt="faixa.png">',
                '<img src="faixa.png" title="Faixa ondulada">',
                '<img src="faixa.png" alt="">',
              ],
              certa: 'E',
              porque: 'O alt vazio informa que a imagem é decorativa, e o leitor a ignora. Sem o atributo, alguns leitores anunciam o nome do arquivo. Textos como “imagem” ou o nome do arquivo criam ruído, e o title não corrige a falta do alt.',
            },
            {
              licoes: [5, 6],
              enunciado: [
                'Sobre a WCAG 2.2, assinale (V) para a afirmativa verdadeira e (F) para a falsa.',
                '( ) O critério 4.1.1 (Análise) foi removido por ter ficado obsoleto.',
                '( ) O tamanho mínimo de alvo, no nível AA, é de 44 × 44 px CSS.',
                '( ) Para declarar conformidade AA, basta cumprir os critérios AA, sem os de nível A.',
              ],
              comando: 'As afirmativas são, respectivamente,',
              alternativas: ['V – V – F.', 'V – F – F.', 'F – V – V.', 'V – F – V.', 'F – F – V.'],
              certa: 'B',
              porque: 'A WCAG 2.2 retirou o critério 4.1.1. A segunda é falsa: o mínimo AA é de 24 × 24 px CSS, com exceções, e 44 × 44 é do critério AAA. A terceira também é falsa, porque a conformidade AA inclui todos os critérios de nível A.',
            },
            {
              licoes: [6],
              enunciado: 'Um botão abre e fecha o menu do portal. Ele é um elemento button, com texto visível “Menu”, e funciona pelo teclado. Falta informar ao leitor de tela se o menu está aberto ou fechado.',
              comando: 'O atributo que o script deve atualizar no botão a cada clique é o',
              alternativas: ['aria-label.', 'aria-describedby.', 'aria-live.', 'aria-expanded.', 'aria-hidden.'],
              certa: 'D',
              porque: 'O aria-expanded recebe true ou false e informa se o conteúdo controlado está aberto. O aria-label daria um nome, que o botão já tem pelo texto visível. O aria-describedby traz descrição extra, o aria-live anuncia mudanças em uma região, e o aria-hidden esconderia o botão do leitor.',
            },
          ],
        }),
      ],
    },
  ],
}
export default trilha

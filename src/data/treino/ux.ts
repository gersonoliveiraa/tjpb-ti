import type { TreinoEscrito } from '../construtor'

const treino: TreinoEscrito[] = [
  {
    nivel: 'Fácil', licoes: [1],
    enunciado: 'O cadastro de peritos é um assistente de sete telas, sem os botões “Voltar” e “Cancelar”. Quem entra por engano ou escolhe a opção errada precisa ir até o fim e depois pedir a exclusão ao suporte.',
    comando: 'A heurística de Nielsen violada de forma mais direta é',
    alternativas: [
      'visibilidade do status do sistema.',
      'controle e liberdade do usuário.',
      'correspondência com o mundo real.',
      'estética e design minimalista.',
      'ajuda e documentação.',
    ],
    certa: 'B',
    porque: 'A pessoa precisa de uma saída clara para cancelar, desfazer ou voltar, e é disso que trata a heurística de controle e liberdade. O enunciado não fala em falta de retorno sobre o andamento, em termos estranhos nem em excesso de elementos. Um manual explicaria o caminho, mas a pessoa continuaria presa nele.',
  },
  {
    nivel: 'Fácil', licoes: [2],
    enunciado: 'A equipe quer entender a experiência completa do cidadão que busca uma certidão: a dúvida inicial, a ligação ao balcão, o uso do portal, a espera e a entrega do documento, com o que ele sente em cada etapa.',
    comando: 'O artefato que representa essa visão é',
    alternativas: [
      'o mapa do site.',
      'o user flow.',
      'o wireframe.',
      'a jornada do usuário.',
      'o mockup.',
    ],
    certa: 'D',
    porque: 'A jornada do usuário reúne etapas, sentimentos e contatos fora do sistema, antes e depois do uso. O user flow se limita aos passos e às decisões de uma tarefa no sistema. O mapa do site mostra a hierarquia das páginas. Wireframe e mockup tratam de uma tela: o primeiro, da estrutura; o segundo, da aparência.',
  },
  {
    nivel: 'Fácil', licoes: [4],
    enunciado: 'A desenvolvedora Olga escreveu media queries para telas pequenas. No computador, ao estreitar a janela, o layout muda como esperado. No celular, a página aparece reduzida, como se a tela fosse larga, e as regras para telas pequenas não são aplicadas.',
    comando: 'A causa mais provável é a falta',
    alternativas: [
      'da meta viewport com width=device-width.',
      'do atributo srcset nas imagens da página.',
      'de breakpoints por marca de aparelho.',
      'de um layout separado para cada celular.',
      'do valor user-scalable=no na página.',
    ],
    certa: 'A',
    porque: 'Sem a meta viewport, muitos celulares simulam uma tela larga e reduzem a página, então as media queries enxergam uma largura maior que a real. O srcset só escolhe a imagem adequada. Breakpoints por marca de aparelho não são recomendados, e user-scalable=no atrapalha quem precisa ampliar o conteúdo.',
  },
  {
    nivel: 'Médio', licoes: [1],
    enunciado: [
      'Um sistema judicial recebeu três melhorias. Relacione as heurísticas de Nielsen às mudanças.',
      '1. Correspondência com o mundo real',
      '2. Reconhecimento em vez de memorização',
      '3. Flexibilidade e eficiência de uso',
      '( ) A mensagem “flag CONCL=1” virou “Processo pronto para decisão”.',
      '( ) Quem tem experiência pode usar atalhos de teclado para as tarefas frequentes.',
      '( ) O campo que exigia digitar o código da classe passou a mostrar a lista de classes.',
    ],
    comando: 'A relação correta, na ordem apresentada, é',
    alternativas: ['1 – 2 – 3.', '2 – 1 – 3.', '2 – 3 – 1.', '3 – 1 – 2.', '1 – 3 – 2.'],
    certa: 'E',
    porque: 'Trocar o termo técnico pela linguagem do usuário aproxima o sistema do mundo real. Atalhos aceleram o trabalho de quem tem experiência, sem atrapalhar os demais: flexibilidade e eficiência. Mostrar a lista evita que a pessoa guarde códigos na memória, o que é reconhecimento.',
  },
  {
    nivel: 'Médio', licoes: [3],
    enunciado: 'O CSS a seguir faz parte do design system de um tribunal. A identidade visual mudou, e a equipe alterou somente o valor de --cor-primaria, para #0b6b3a.',
    codigo: `:root { --cor-primaria: #1351b4; }
.botao { background: var(--cor-primaria); }
.menu  { background: #1351b4; }
.link  { color: var(--cor-primaria); }`,
    comando: 'Depois da alteração, passam a usar a nova cor',
    alternativas: [
      'apenas .botao.',
      'apenas .menu.',
      'apenas .botao e .link.',
      'apenas .botao e .menu.',
      '.botao, .menu e .link.',
    ],
    certa: 'C',
    porque: 'As classes .botao e .link leem o valor pelo nome do token, então acompanham a mudança. A classe .menu tem a cor escrita diretamente e continua com o azul antigo. É por isso que os componentes devem usar o token, e não o valor. O token vale para qualquer propriedade que o use, como background ou color.',
  },
  {
    nivel: 'Médio', licoes: [4],
    enunciado: 'Observe o CSS de um portal. A janela do navegador tem exatamente 600 px de largura.',
    codigo: `.caixa { padding: 32px; }

@media (max-width: 900px) {
  .caixa { padding: 24px; }
}

@media (max-width: 600px) {
  .caixa { padding: 16px; }
}`,
    comando: 'O padding aplicado à caixa e a abordagem usada são, respectivamente,',
    alternativas: [
      '16 px e desktop-first.',
      '16 px e mobile-first.',
      '24 px e desktop-first.',
      '24 px e mobile-first.',
      '32 px e desktop-first.',
    ],
    certa: 'A',
    porque: 'Em 600 px, as duas media queries valem, porque max-width inclui o próprio valor. Como os seletores têm o mesmo peso, vence a última regra, de 16 px. O CSS base serve à tela grande, e max-width simplifica para telas menores: isso é desktop-first. No mobile-first, a base serviria ao celular, e as regras usariam min-width.',
  },
  {
    nivel: 'Médio', licoes: [5],
    enunciado: [
      'Sobre o eMAG 3.1, assinale (V) para a afirmativa verdadeira e (F) para a falsa.',
      '( ) Suas recomendações são classificadas nos níveis A, AA e AAA.',
      '( ) O atalho 1 leva ao conteúdo, e o atalho 3 leva à busca.',
      '( ) O uso de tabelas para diagramar a página é aceito, desde que não tenham bordas.',
    ],
    comando: 'As afirmativas são, respectivamente,',
    alternativas: ['V – V – F.', 'V – F – V.', 'F – V – F.', 'F – F – V.', 'F – V – V.'],
    certa: 'C',
    porque: 'Os níveis A, AA e AAA são da WCAG; o eMAG se baseia nela, mas organiza suas recomendações em seções, sem níveis. Os atalhos previstos são 1 para o conteúdo, 2 para o menu principal e 3 para a busca. Tabelas servem só para dados: usá-las na diagramação confunde o leitor de tela, com ou sem bordas.',
  },
  {
    nivel: 'Médio', licoes: [6],
    enunciado: 'Ao chegar ao campo a seguir, o usuário precisa ver e ouvir o nome dele, mesmo depois de começar a digitar. Hoje, só há o texto do placeholder.',
    codigo: `<input id="proc" name="numero"
       placeholder="Número do processo">`,
    comando: 'O código que, incluído antes do campo, cria o rótulo associado a ele é',
    alternativas: [
      '<label for="numero">Número do processo</label>',
      '<label id="proc">Número do processo</label>',
      '<label name="numero">Número do processo</label>',
      '<label for="proc">Número do processo</label>',
      '<p aria-describedby="proc">Número do processo</p>',
    ],
    certa: 'D',
    porque: 'O for do rótulo precisa apontar para o id do campo, que é proc. Apontar para numero não funciona, pois esse é o valor de name, usado no envio do formulário. Repetir o id no rótulo gera um identificador duplicado e não cria ligação. O aria-describedby fica no próprio campo e aponta para uma descrição extra, que não substitui o nome.',
  },
  {
    nivel: 'Difícil', licoes: [5],
    enunciado: 'A analista Marina mediu o contraste de cinco elementos de um portal em relação ao fundo. Nenhum deles é logotipo, decoração ou controle desabilitado.',
    comando: 'O elemento que não atende ao nível AA da WCAG 2.2 é',
    alternativas: [
      'o título em 20 pt, sem negrito, com contraste de 3,2:1.',
      'a nota de rodapé em 10 pt, sem negrito, com contraste de 4,3:1.',
      'o subtítulo em 14 pt, em negrito, com contraste de 3,6:1.',
      'o parágrafo em 12 pt, sem negrito, com contraste de 4,8:1.',
      'o ícone essencial do botão de busca, com contraste de 3,1:1.',
    ],
    certa: 'B',
    porque: 'A nota em 10 pt é texto normal e exige 4,5:1, então 4,3:1 não basta. O título em 20 pt e o subtítulo em 14 pt com negrito são textos grandes, para os quais o mínimo é 3:1. O parágrafo passa dos 4,5:1. O ícone essencial segue a regra de componentes e gráficos, também de 3:1.',
  },
  {
    nivel: 'Difícil', licoes: [6],
    enunciado: 'Para abrir os autos, uma página usa o controle a seguir. Não há outro script nem outra regra ligada a ele.',
    codigo: `<div role="button" tabindex="0"
     onclick="abrirAutos()">Ver autos</div>`,
    comando: 'Sobre quem usa só o teclado, sem mouse, é correto afirmar que a pessoa',
    alternativas: [
      'não consegue chegar ao controle com Tab, pois ele é um div.',
      'aciona o controle com Enter, mas não com a barra de espaço.',
      'aciona o controle com Enter ou espaço, graças ao role="button".',
      'chega ao controle com Tab, mas o leitor de tela o anuncia como texto.',
      'chega ao controle com Tab, mas não o aciona com Enter nem com espaço.',
    ],
    certa: 'E',
    porque: 'O tabindex="0" põe o div na ordem do Tab, e o role="button" faz com que ele seja anunciado como botão. Porém, ARIA não cria comportamento: sem código para as teclas, Enter e espaço não disparam o onclick de um div. O elemento button nativo já traz foco, papel e resposta às duas teclas, por isso é a melhor escolha.',
  },
]

export default treino

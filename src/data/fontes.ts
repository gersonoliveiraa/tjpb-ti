export interface Fonte { nome: string; detalhe: string; url?: string }
export const NORMAS: Fonte[] = [
  { nome: 'Lei nº 13.709/2018 (LGPD)', detalhe: 'Texto compilado do Planalto.', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm' },
  { nome: 'Lei nº 12.965/2014 (Marco Civil da Internet)', detalhe: 'Texto compilado do Planalto.', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm' },
  { nome: 'Resolução CNJ nº 335/2020', detalhe: 'PDPJ-Br. Com a mudança da Resolução nº 574/2024.', url: 'https://atos.cnj.jus.br/atos/detalhar/3496' },
  { nome: 'Resolução CNJ nº 370/2021', detalhe: 'ENTIC-JUD.', url: 'https://atos.cnj.jus.br/atos/detalhar/3706' },
  { nome: 'Resolução CNJ nº 396/2021', detalhe: 'Segurança cibernética. Com a mudança da Resolução nº 706, de 16/11/2026.', url: 'https://atos.cnj.jus.br/atos/detalhar/3975' },
  { nome: 'Resolução CNJ nº 468/2022', detalhe: 'Contratações de TI. Com as mudanças das Resoluções nº 480/2022 e nº 616/2025.', url: 'https://atos.cnj.jus.br/atos/detalhar/4663' },
  { nome: 'Resolução CNJ nº 522/2023', detalhe: 'MoReq-Jus.', url: 'https://atos.cnj.jus.br/atos/detalhar/5266' },
  { nome: 'Resolução CNJ nº 615/2025', detalhe: 'Inteligência artificial. Com a mudança da Resolução nº 674/2026.', url: 'https://atos.cnj.jus.br/atos/detalhar/6001' },
  { nome: 'Resolução Conjunta CNJ/CNMP nº 3/2013', detalhe: 'Modelo Nacional de Interoperabilidade (MNI).', url: 'https://atos.cnj.jus.br/atos/detalhar/1721' },
  { nome: 'PDTI 2024/2026 do TJPB', detalhe: 'Plano Diretor de TI, atualizado pela Portaria DITEC nº 04/2026.', url: 'https://www.tjpb.jus.br/plano-diretor-de-ti-pdti-2024/2026' },
]
export const PROVAS = ['TJ-RJ 2026', 'AL-GO 2025', 'TJ-RR 2024', 'TJ-MT 2024', 'TJ-AP', 'TJ-SE']
/** Pontos em que o edital e as normas em vigor não batem. */
export const DIVERGENCIAS: { titulo: string; texto: string }[] = [
  { titulo: 'MNI e a Resolução CNJ nº 91/2009', texto: 'O edital liga o Modelo Nacional de Interoperabilidade à Resolução nº 91/2009. Ela tratava do MoReq-Jus, que são os requisitos de sistemas de gestão de documentos, e foi revogada pela Resolução nº 522/2023. O MNI vem da Resolução Conjunta CNJ/CNMP nº 3/2013. A lição ensina as duas coisas, para você acertar com qualquer redação.' },
  { titulo: 'ENTIC-JUD e ENGI-JUD', texto: 'O edital cobra a Resolução nº 370/2021 (ENTIC-JUD, 2021 a 2026). Em dezembro de 2026 o CNJ aprovou a sucessora, a ENGI-JUD, que vale de 1º de janeiro de 2027 a 2032. Não encontrei o texto final publicado nem a confirmação de que ela revoga a 370. A lição ensina a 370, que é a norma citada no edital. Confira no site do CNJ perto da prova.' },
  { titulo: 'MInG', texto: 'O edital cita a sigla MInG. Não encontrei norma oficial com esse nome. O app avisa isso na lição, em vez de inventar um conteúdo.' },
  { titulo: 'PDTI do TJPB', texto: 'O site do tribunal bloqueia a leitura automática. As lições seguem o PDF completo do plano 2024/2026, com a Portaria DITEC nº 04/2026. Um detalhe: ele fala em três eixos de transformação digital, enquanto a Resolução nº 370/2021 lista quatro ações.' },
]

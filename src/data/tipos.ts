export type LetraAlternativa = 'A' | 'B' | 'C' | 'D' | 'E'
export const LETRAS: LetraAlternativa[] = ['A', 'B', 'C', 'D', 'E']
export type Nivel = 'Fácil' | 'Médio' | 'Difícil'
/** Quanto o tema aparece nas provas FGV de TI analisadas e no banco de questões. */
export type Incidencia = 'alta' | 'média' | 'baixa'

export interface Modulo {
  id: number
  titulo: string
  /** Título curto usado no cartão do topo da trilha. */
  tituloCurto: string
}

interface FaseBase {
  /** Identifica a fase no progresso salvo. O número mostrado na tela vem da posição na lista. */
  id: number
  modulo: number
  titulo: string
  /** Rótulo curto exibido ao lado do nó da trilha. */
  rotulo: string
}
export interface FaseLicao extends FaseBase {
  tipo: 'licao'
  /** Número da lição na trilha, a partir de 1. */
  licao: number
}
export interface FaseQuestoes extends FaseBase {
  tipo: 'questoes'
  nivel: Nivel
  questoes: number[]
}
export type Fase = FaseLicao | FaseQuestoes

/**
 * literal: reproduz o texto oficial da norma, conferido automaticamente com fontes/leis.
 * fixacao: frase escrita para o app.
 */
export type TipoLacuna = 'literal' | 'fixacao'

export interface ExercicioLacuna {
  id: string
  licao: number
  tipo: TipoLacuna
  /** Título do exercício: o dispositivo da norma ou o tema da lição. */
  dispositivo: string
  /** Parágrafos com as lacunas no formato [[resposta]]. */
  texto: string
  distratores: string[]
  /** Mostra o texto com letra de código e espaços preservados. */
  codigo?: boolean
  /** Arquivo de fontes/leis de onde veio o texto literal. */
  norma?: string
}

/** Material de estudo de uma lição, em marcação simples: veja docs/GUIA_DE_CONTEUDO.md. */
export interface Licao {
  numero: number
  titulo: string
  incidencia: Incidencia
  /** Códigos dos itens do edital que a lição cobre. */
  edital: string[]
  resumo: string
  fonte?: { nome: string; url: string }
}

export interface Questao {
  numero: number
  assunto: string
  nivel: Nivel
  enunciado: string[]
  /** Trecho de código ou consulta mostrado entre o enunciado e o comando. */
  codigo?: string
  comando?: string
  alternativas: { letra: LetraAlternativa; texto: string }[]
}

export interface Comentario {
  licoes: number[]
  texto: string
}

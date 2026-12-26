import type { LetraAlternativa } from '../data/tipos'
import { REGRAS } from './config'
import type { CartaoRevisao } from './revisao'
import type { Vidas } from './vidas'

export interface Configuracoes {
  vidasAtivas: boolean
  percentualMinimo: number
  sons: boolean
  animacoes: boolean
  /** Libera todas as fases, sem exigir a anterior. */
  fasesLivres: boolean
  /** Meta diária de questões do plano. */
  questoesPorDia: number
}

/** Questão colada por quem estuda. Fica só neste aparelho e na cópia em arquivo. */
export interface MinhaQuestao { trilha: string; enunciado: string[]; alternativas: string[]; certa: LetraAlternativa; porque: string; em: number }

/** Questões do plano resolvidas, por dia e matéria. A chave é "AAAA-MM-DD/pt". */
export interface RegistroPlano { feitas: number; certas: number; em: number }

export interface ResultadoSimulado {
  tipo: 'completo' | 'curto'
  inicio: number
  fim: number
  /** Letra marcada em cada questão; vazio quando ficou em branco. */
  respostas: Record<string, string>
  certas: number
  total: number
  porTrilha: Record<string, { certas: number; total: number }>
}
export interface SimuladoAberto { tipo: ResultadoSimulado['tipo']; inicio: number; itens: string[]; respostas: Record<string, string>; marcadas: string[]; atual: number }
export interface RespostaDiscursiva { texto: string; criterios: string[]; em: number }

export interface ProgressoFase {
  concluidaEm: number | null
  melhorPercentual: number
  tentativas: number
  ultimaEm: number
}

export interface RegistroResposta {
  tentativas: number
  acertos: number
  ultimaCerta: boolean
  /** Última marcação: letra da questão ou palavras das lacunas. */
  ultimaMarcacao: string[]
  em: number
}

export interface PalavraErrada {
  item: string
  lacuna: number
  licao: number
  correta: string
  marcadas: Record<string, number>
  erros: number
  acertosSeguidos: number
  em: number
}

export interface Correcao {
  certo: boolean
  detalhes: boolean[]
  xp: number
  bonus: number
  perdeuVida: boolean
}

export interface ResumoSessao {
  percentual: number
  aprovado: boolean
  primeiraConclusao: boolean
  xp: number
  erros: string[]
  vidasGanhas: number
  conquistas: string[]
}

export interface Sessao {
  chave: string
  /** questoes: treino de uma matéria, que conta no plano. */
  modo: 'fase' | 'treino' | 'revisao' | 'questoes'
  fase: number | null
  titulo: string
  semente: string
  total: number
  /** O primeiro da fila é o item atual. */
  fila: string[]
  /** Lacunas certas na primeira tentativa de cada item; é o que define o percentual da fase. */
  primeira: Record<string, { certas: number; total: number }>
  resolvidos: string[]
  errados: string[]
  marcacao: (string | null)[]
  correcao: Correcao | null
  combo: number
  xp: number
  acertosParaVida: number
  vidasGanhas: number
  bau: number | null
  /** Matéria do treino de questões. */
  trilha?: string
  conquistasAntes: string[]
  resumo: ResumoSessao | null
}

export interface EstadoPerfil {
  versao: 1
  id: string
  nome: string
  avatar: string
  criadoEm: number
  xp: number
  vidas: Vidas
  diasDeEstudo: string[]
  fases: Record<number, ProgressoFase>
  respostas: Record<string, RegistroResposta>
  revisao: Record<string, CartaoRevisao>
  palavras: Record<string, PalavraErrada>
  revisoesCertas: number
  conquistas: Record<string, number>
  baus: Record<number, number>
  /** Dia em que o plano começou, AAAA-MM-DD. */
  planoDesde: string | null
  plano: Record<string, RegistroPlano>
  simulados: Record<string, ResultadoSimulado>
  simuladoAberto: SimuladoAberto | null
  discursivas: Record<string, RespostaDiscursiva>
  /** Questões coladas, pelo id. */
  minhas: Record<string, MinhaQuestao>
  sessoes: Record<string, Sessao>
  config: Configuracoes
  /** Quando cada parte mudou por último neste perfil. Na sincronização vence a mudança mais recente. */
  marcas?: Marcas
  /** XP e revisões que vieram de cada um dos outros aparelhos, para somar sem contar em dobro. */
  porAparelho?: Record<string, Contribuicao>
  /** Muda ao zerar ou restaurar uma cópia: a geração maior substitui as anteriores em todos os aparelhos. */
  geracao?: number
}

export interface Marcas { vidas?: number; config?: number; nome?: number; sessoes?: Record<string, number> }
export interface Contribuicao { xp: number; revisoes: number }

export function novoPerfil(id: string, nome: string, avatar: string, agora: number): EstadoPerfil {
  return {
    versao: 1, id, nome, avatar, criadoEm: agora, xp: 0,
    vidas: { quantidade: REGRAS.vidasMaximas, recargaDesde: null },
    diasDeEstudo: [], fases: {}, respostas: {}, revisao: {}, palavras: {}, revisoesCertas: 0, conquistas: {}, baus: {}, sessoes: {},
    planoDesde: null, plano: {}, simulados: {}, simuladoAberto: null, discursivas: {}, minhas: {},
    config: { vidasAtivas: true, percentualMinimo: REGRAS.percentualMinimoPadrao, sons: true, animacoes: true, fasesLivres: false, questoesPorDia: 40 },
  }
}

export type Marcacao = (string | null)[]
export type LetraOuNada = LetraAlternativa | null

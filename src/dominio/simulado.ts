import { TRILHAS } from '../data/trilhas'
import { REGRAS } from './config'
import { aplicarConquistas } from './conquistas'
import { diaLocal, MINUTO } from './datas'
import { embaralhar } from './embaralhar'
import type { EstadoPerfil, ResultadoSimulado, SimuladoAberto } from './estado'
import { idQuestao, itemDe } from './itens'
import { registrarNaRevisao } from './revisao'

export type TipoSimulado = ResultadoSimulado['tipo']
export const SIMULADOS: Record<TipoSimulado, { titulo: string; minutos: number; descricao: string }> = {
  completo: { titulo: 'Simulado completo', minutos: 225, descricao: '60 questões: 10 de Português, 10 de RLM e 40 específicas. A prova dá 5 horas para tudo; aqui são 3h45, para sobrar tempo para a discursiva.' },
  curto: { titulo: 'Simulado curto', minutos: 60, descricao: '20 questões, com todas as áreas, em 1 hora.' },
}
/** Mínimo do edital na objetiva: 60%. */
export const MINIMO = 0.6

/** Reparte o total do simulado curto na mesma proporção do completo. */
export function distribuicao(tipo: TipoSimulado): Map<string, number> {
  if (tipo === 'completo') return new Map(TRILHAS.map((t) => [t.id, t.noSimulado]))
  const curto: Record<string, number> = { pt: 3, rl: 3, ft: 2, es: 1, sd: 1, ar: 1, pg: 2, bd: 2, dv: 1, ia: 1, sg: 2, gr: 1 }
  return new Map(TRILHAS.map((t) => [t.id, curto[t.id] ?? 0]))
}

/** Prefere questões ainda não vistas; depois, as vistas há mais tempo. */
export function abrirSimulado(e: EstadoPerfil, tipo: TipoSimulado, agora: number): EstadoPerfil {
  if (e.simuladoAberto) return e
  const quantas = distribuicao(tipo)
  const itens = TRILHAS.flatMap((t) => embaralhar(t.questoes.map((q) => idQuestao(q.numero, t)), `${agora}-${t.id}`)
    .sort((a, b) => (e.respostas[a]?.em ?? 0) - (e.respostas[b]?.em ?? 0)).slice(0, quantas.get(t.id)))
  return { ...e, simuladoAberto: { tipo, inicio: agora, itens, respostas: {}, marcadas: [], atual: 0 } }
}

export const mudarSimulado = (e: EstadoPerfil, m: Partial<SimuladoAberto>): EstadoPerfil => (e.simuladoAberto ? { ...e, simuladoAberto: { ...e.simuladoAberto, ...m } } : e)
export const desistirDoSimulado = (e: EstadoPerfil): EstadoPerfil => ({ ...e, simuladoAberto: null })
export const msRestantes = (s: SimuladoAberto, agora: number) => Math.max(0, s.inicio + SIMULADOS[s.tipo].minutos * MINUTO - agora)

/** Corrige tudo de uma vez. O que foi errado ou deixado em branco entra na Revisão. */
export function encerrarSimulado(e: EstadoPerfil, agora: number): EstadoPerfil {
  const s = e.simuladoAberto
  if (!s) return e
  const fim = Math.min(agora, s.inicio + SIMULADOS[s.tipo].minutos * MINUTO)
  const [respostas, revisao] = [{ ...e.respostas }, { ...e.revisao }]
  const porTrilha: ResultadoSimulado['porTrilha'] = {}
  let certas = 0
  for (const id of s.itens) {
    const i = itemDe(id)
    if (i.tipo !== 'questao') continue
    const marcada = s.respostas[id] ?? ''
    const certo = marcada === i.trilha.gabarito[i.questao.numero]
    const p = porTrilha[i.trilha.id] ?? { certas: 0, total: 0 }
    porTrilha[i.trilha.id] = { certas: p.certas + (certo ? 1 : 0), total: p.total + 1 }
    if (certo) certas++
    if (marcada) {
      const r = respostas[id]
      respostas[id] = { tentativas: (r?.tentativas ?? 0) + 1, acertos: (r?.acertos ?? 0) + (certo ? 1 : 0), ultimaCerta: certo, ultimaMarcacao: [marcada], em: agora }
    }
    const c = registrarNaRevisao(revisao[id], id, certo, agora)
    if (c) revisao[id] = c
  }
  const resultado: ResultadoSimulado = { tipo: s.tipo, inicio: s.inicio, fim, respostas: Object.fromEntries(s.itens.map((id) => [id, s.respostas[id] ?? ''])), certas, total: s.itens.length, porTrilha }
  const respondeu = Object.keys(s.respostas).length
  // Sem nenhuma resposta não houve simulado.
  if (!respondeu) return desistirDoSimulado(e)
  const hoje = diaLocal(agora)
  return aplicarConquistas({
    ...e, respostas, revisao, simuladoAberto: null, simulados: { ...e.simulados, [s.inicio]: resultado },
    xp: e.xp + certas * REGRAS.xpRevisao + (respondeu >= s.itens.length / 2 ? (s.tipo === 'completo' ? REGRAS.xpSimuladoCompleto : REGRAS.xpSimuladoCurto) : 0),
    diasDeEstudo: e.diasDeEstudo.includes(hoje) ? e.diasDeEstudo : [...e.diasDeEstudo, hoje],
  }, agora)
}

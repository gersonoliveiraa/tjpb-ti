import { FASES, TRILHAS, type Trilha } from '../data/trilhas'
import type { Fase } from '../data/tipos'
import { REGRAS } from './config'
import { aplicarConquistas } from './conquistas'
import { diaLocal } from './datas'
import type { EstadoPerfil } from './estado'
import { faseConcluida } from './progresso'

/** Domingo, 13h às 18h em João Pessoa. Portões fecham às 12h30. */
export const DIA_DA_PROVA = '2027-01-24'

const meioDia = (dia: string) => { const [a, m, d] = dia.split('-').map(Number); return new Date(a, m - 1, d, 12).getTime() }
export const somarDias = (dia: string, n: number) => { const [a, m, d] = dia.split('-').map(Number); return diaLocal(new Date(a, m - 1, d + n, 12).getTime()) }
/** Dias de calendário de a até b. */
export const diasEntre = (a: string, b: string) => Math.round((meioDia(b) - meioDia(a)) / 86_400_000)

/** Quanto do tempo de questões cada matéria recebe. Português e RLM valem 20 das 60 e têm mínimo a cumprir. */
const PESOS: Record<string, number> = { pt: 10, rl: 9, ft: 7, es: 4, sd: 3, ar: 4, pg: 8, mb: 2, bd: 7, dv: 4, ia: 2, sg: 6, gr: 5, ux: 2, dc: 2 }

export type Extra = 'simulado' | 'discursiva' | 'revisao' | 'descanso'
export interface BlocoDoDia { trilha: Trilha; questoes: number; fases: Fase[] }
export interface DiaDoPlano { dia: string; blocos: BlocoDoDia[]; extras: Extra[] }

/**
 * Distribui as fases e as questões de treino entre hoje e a prova.
 * Os três últimos dias não têm conteúdo novo. As fases concluídas não mudam o plano:
 * ele depende só da data de início, para o dia de ontem continuar o mesmo amanhã.
 */
export function montarPlano(desde: string, questoesPorDia: number): DiaDoPlano[] {
  const total = Math.max(1, diasEntre(desde, DIA_DA_PROVA))
  const novos = Math.max(1, total - 3)
  const trilhas = TRILHAS.filter((t) => t.fases.length)
  const porDia = Math.min(trilhas.length, Math.max(3, Math.ceil((trilhas.length * 1.5) / novos)))
  const soma = trilhas.reduce((n, t) => n + PESOS[t.id], 0)
  const vezes = new Map(trilhas.map((t) => [t.id, 0]))
  const escala: Trilha[][] = []
  for (let d = 0; d < novos; d++) {
    const falta = (t: Trilha) => (PESOS[t.id] / soma) * porDia * (d + 1) - vezes.get(t.id)!
    // No fim, garante que nenhuma matéria fique sem dia.
    const restantes = novos - d
    const semDia = trilhas.filter((t) => !vezes.get(t.id))
    const urgentes = semDia.length >= (restantes - 1) * porDia ? semDia : []
    const ontem = escala.at(-1) ?? []
    const ordem = [...trilhas].sort((a, b) => Number(urgentes.includes(b)) - Number(urgentes.includes(a)) || Number(ontem.includes(a)) - Number(ontem.includes(b)) || falta(b) - falta(a))
    const hoje = ordem.slice(0, porDia)
    hoje.forEach((t) => vezes.set(t.id, vezes.get(t.id)! + 1))
    escala.push(hoje)
  }
  const usadas = new Map(trilhas.map((t) => [t.id, 0]))
  const dias = escala.map((ts, d): DiaDoPlano => {
    const dia = somarDias(desde, d)
    const semana = new Date(meioDia(dia)).getDay()
    const extras: Extra[] = semana === 0 ? ['simulado'] : semana === 6 || semana === 3 ? ['discursiva'] : []
    const deQuestoes = ts.filter((t) => t.id !== 'dc')
    const base = Math.floor(questoesPorDia / Math.max(1, deQuestoes.length))
    const sobra = questoesPorDia - base * deQuestoes.length
    const blocos = ts.map((t): BlocoDoDia => {
      const k = usadas.get(t.id)!
      usadas.set(t.id, k + 1)
      const n = vezes.get(t.id)!
      return {
        trilha: t, questoes: t.id === 'dc' ? 0 : base + (deQuestoes[0] === t ? sobra : 0),
        fases: t.fases.slice(Math.ceil((t.fases.length * k) / n), Math.ceil((t.fases.length * (k + 1)) / n)),
      }
    })
    return { dia, blocos, extras }
  })
  for (let d = novos; d < total; d++) dias.push({ dia: somarDias(desde, d), blocos: [], extras: d === total - 1 ? ['revisao', 'descanso'] : d === novos ? ['simulado', 'revisao'] : ['revisao', 'discursiva'] })
  return dias
}

export const chaveDoPlano = (dia: string, trilha: string) => `${dia}/${trilha}`

export function iniciarPlano(e: EstadoPerfil, agora: number): EstadoPerfil {
  return e.planoDesde ? e : { ...e, planoDesde: diaLocal(agora) }
}
/** Redistribui o que falta a partir de hoje. */
export const refazerPlano = (e: EstadoPerfil, agora: number): EstadoPerfil => ({ ...e, planoDesde: diaLocal(agora) })

/** Corrige à mão o total do dia, para somar questões feitas fora do app. O XP acompanha a diferença, para corrigir um número sem ganhar em dobro. */
export function registrarQuestoes(e: EstadoPerfil, dia: string, trilha: string, feitas: number, certas: number, agora: number): EstadoPerfil {
  const f = Math.max(0, Math.min(500, Math.floor(feitas) || 0))
  const c = Math.max(0, Math.min(f, Math.floor(certas) || 0))
  const chave = chaveDoPlano(dia, trilha)
  const antes = e.plano[chave]
  if (antes?.feitas === f && antes.certas === c) return e
  const hoje = diaLocal(agora)
  return aplicarConquistas({
    ...e, plano: { ...e.plano, [chave]: { feitas: f, certas: c, em: agora } },
    xp: Math.max(0, e.xp + (f - (antes?.feitas ?? 0)) * REGRAS.xpPorQuestaoDoPlano),
    diasDeEstudo: f > 0 && !e.diasDeEstudo.includes(hoje) ? [...e.diasDeEstudo, hoje] : e.diasDeEstudo,
  }, agora)
}

export interface ResumoMateria { feitas: number; certas: number; percentual: number | null; meta: number }
export function resumoDaMateria(e: EstadoPerfil, trilha: string, plano: DiaDoPlano[]): ResumoMateria {
  const rs = Object.entries(e.plano).filter(([k]) => k.endsWith(`/${trilha}`)).map(([, r]) => r)
  const feitas = rs.reduce((n, r) => n + r.feitas, 0)
  const certas = rs.reduce((n, r) => n + r.certas, 0)
  return { feitas, certas, percentual: feitas ? Math.floor((100 * certas) / feitas) : null, meta: plano.reduce((n, d) => n + d.blocos.reduce((m, b) => m + (b.trilha.id === trilha ? b.questoes : 0), 0), 0) }
}

export const blocoFeito = (e: EstadoPerfil, dia: string, b: BlocoDoDia) =>
  b.fases.every((f) => faseConcluida(e, f.id)) && (e.plano[chaveDoPlano(dia, b.trilha.id)]?.feitas ?? 0) >= b.questoes
/** Fases de dias passados que ainda não foram concluídas. */
export const atrasadas = (e: EstadoPerfil, plano: DiaDoPlano[], hoje: string) =>
  plano.filter((d) => d.dia < hoje).flatMap((d) => d.blocos.flatMap((b) => b.fases)).filter((f) => !faseConcluida(e, f.id))
export const totalDeFases = FASES.length

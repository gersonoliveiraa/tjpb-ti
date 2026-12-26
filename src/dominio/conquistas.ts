import { FASES, numeroDoModulo, TRILHAS, type Trilha } from '../data/trilhas'
import { maiorSequencia } from './datas'
import type { EstadoPerfil } from './estado'
import { estatisticas, faseConcluida, fasesConcluidas, moduloConcluido } from './progresso'

export interface Conquista {
  id: string
  titulo: string
  descricao: string
  icone: 'livro' | 'alvo' | 'chama' | 'escudo' | 'trofeu' | 'estrela' | 'relogio' | 'calendario' | 'lapis'
  meta: number
  /** Trilha a que pertence; sem ela, vale para o app todo. */
  trilha?: string
  valor: (e: EstadoPerfil) => number
}

const licoes = (e: EstadoPerfil) => FASES.filter((f) => f.tipo === 'licao' && faseConcluida(e, f.id)).length
const perfeitas = (e: EstadoPerfil) => FASES.filter((f) => faseConcluida(e, f.id) && e.fases[f.id].melhorPercentual === 100).length
const doPlano = (e: EstadoPerfil) => Object.values(e.plano).reduce((n, r) => n + r.feitas, 0)
const completos = (e: EstadoPerfil) => Object.values(e.simulados).filter((s) => s.tipo === 'completo')
const melhorSimulado = (e: EstadoPerfil) => Math.max(0, ...completos(e).map((s) => s.certas))

const nivel = (id: string, icone: Conquista['icone'], valor: Conquista['valor'], itens: [meta: number, titulo: string, descricao: string][]): Conquista[] =>
  itens.map(([meta, titulo, descricao]) => ({ id: `${id}-${meta}`, titulo, descricao, icone, meta, valor }))

const daTrilha = (t: Trilha): Conquista[] => ([
  ...t.modulos.map((m): Conquista => ({
    id: `modulo-${m.id}`, titulo: `Módulo ${numeroDoModulo(m.id)}`, descricao: `Conclua o módulo ${m.titulo}`,
    icone: 'trofeu', meta: 1, valor: (e) => (moduloConcluido(e, m.id) ? 1 : 0),
  })),
  { id: `${t.id}-completa`, titulo: `Domínio: ${t.curto}`, descricao: 'Conclua todas as fases da trilha', icone: 'escudo', meta: t.fases.length, valor: (e: EstadoPerfil) => fasesConcluidas(e, t) } satisfies Conquista,
]).map((c) => ({ ...c, trilha: t.id }))

/** Os ids ficam gravados no progresso de quem já ganhou: não mude nem reaproveite. */
export const CONQUISTAS: Conquista[] = [
  ...nivel('licoes', 'livro', licoes, [
    [1, 'Primeira missão', 'Conclua uma lição'],
    [25, 'Base sólida', 'Conclua 25 lições'],
    [75, 'Meio edital', 'Conclua 75 lições'],
    [150, 'Edital na ponta da asa', 'Conclua 150 lições'],
  ]),
  ...nivel('questoes', 'alvo', (e) => estatisticas(e).questoesCertas, [
    [10, 'Mira afiada', 'Tenha 10 questões certas'],
    [100, 'Cem no alvo', 'Tenha 100 questões certas'],
    [300, 'Fera das questões', 'Tenha 300 questões certas'],
    [500, 'Caderno quase fechado', 'Tenha 500 questões certas'],
  ]),
  ...nivel('dias', 'chama', (e) => maiorSequencia(e.diasDeEstudo), [
    [3, 'Aquecendo', 'Estude 3 dias seguidos'],
    [7, 'Semana de fogo', 'Estude 7 dias seguidos'],
    [15, 'Meio caminho', 'Estude 15 dias seguidos'],
    [28, 'Reta final inteira', 'Estude 28 dias seguidos'],
  ]),
  ...nivel('revisao', 'escudo', (e) => e.revisoesCertas, [
    [10, 'Aprendiz dos erros', 'Acerte 10 itens em revisões'],
    [50, 'Memória blindada', 'Acerte 50 itens em revisões'],
    [200, 'Nada escapa', 'Acerte 200 itens em revisões'],
  ]),
  ...nivel('perfeitas', 'estrela', perfeitas, [
    [1, 'Fase perfeita', 'Conclua uma fase com 100%'],
    [10, 'Colecionador de estrelas', 'Conclua 10 fases com 100%'],
    [50, 'Constelação', 'Conclua 50 fases com 100%'],
  ]),
  ...nivel('plano', 'calendario', doPlano, [
    [50, 'Plano em marcha', 'Registre 50 questões FGV no plano'],
    [300, 'Ritmo de prova', 'Registre 300 questões FGV no plano'],
    [1000, 'Mil questões', 'Registre 1.000 questões FGV no plano'],
  ]),
  ...nivel('simulado', 'relogio', (e) => completos(e).length, [
    [1, 'Ensaio geral', 'Termine um simulado de 60 questões'],
    [4, 'Veterano de simulado', 'Termine 4 simulados de 60 questões'],
  ]),
  ...nivel('nota', 'trofeu', melhorSimulado, [
    [36, 'Linha de corte', 'Faça 36 pontos em um simulado completo'],
    [48, 'Zona de aprovação', 'Faça 48 pontos em um simulado completo'],
  ]),
  ...nivel('discursiva', 'lapis', (e) => Object.values(e.discursivas).filter((d) => d.criterios.length > 0).length, [
    [1, 'Primeiro estudo de caso', 'Escreva e avalie uma discursiva'],
    [6, 'Pena afiada', 'Escreva e avalie 6 discursivas'],
  ]),
  ...TRILHAS.flatMap(daTrilha),
]

/** Conquistas gerais e, depois, as de cada trilha. */
export const GRUPOS_DE_CONQUISTAS = [
  { titulo: 'Gerais', itens: CONQUISTAS.filter((c) => !c.trilha) },
  ...TRILHAS.map((t) => ({ titulo: t.nome, itens: CONQUISTAS.filter((c) => c.trilha === t.id) })),
]

/** Registra as conquistas recém-atingidas. Uma conquista ganha não é retirada depois. */
export function aplicarConquistas(e: EstadoPerfil, agora: number): EstadoPerfil {
  const novas = CONQUISTAS.filter((c) => !e.conquistas[c.id] && c.valor(e) >= c.meta)
  if (!novas.length) return e
  return { ...e, conquistas: { ...e.conquistas, ...Object.fromEntries(novas.map((c) => [c.id, agora])) } }
}

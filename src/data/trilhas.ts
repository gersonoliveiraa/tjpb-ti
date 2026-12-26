import { montar, type ConteudoDaTrilha } from './construtor'
import ar from './conteudo/ar'
import bd from './conteudo/bd'
import dc from './conteudo/dc'
import dv from './conteudo/dv'
import es from './conteudo/es'
import ft from './conteudo/ft'
import gr from './conteudo/gr'
import ia from './conteudo/ia'
import mb from './conteudo/mb'
import pg from './conteudo/pg'
import pt from './conteudo/pt'
import rl from './conteudo/rl'
import sd from './conteudo/sd'
import sg from './conteudo/sg'
import ux from './conteudo/ux'
import { TREINO } from './treino'
import type { Fase, Licao, Modulo } from './tipos'

export interface Trilha extends ConteudoDaTrilha {
  id: string
  /** Faixa dos ids de fases e módulos: 100 → 101 a 199. Não mude depois de publicar. */
  base: number
  nome: string
  curto: string
  /** O que a matéria vale na prova. */
  peso: string
  /**
   * Quantas das 60 questões o simulado sorteia daqui. Português e RLM vêm do edital (10 cada).
   * As 40 específicas o edital não reparte: a divisão é uma estimativa do app, pela incidência nas provas FGV de TI.
   */
  noSimulado: number
}

const PARTE = 'parte das 40 específicas'
/** Para criar outra trilha, some uma linha com base própria e escreva o conteúdo conforme docs/GUIA_DE_CONTEUDO.md. */
export const TRILHAS: Trilha[] = ([
  [pt, 100, 'Língua Portuguesa', 'Português', '10 questões', 10],
  [rl, 200, 'Raciocínio Lógico e Matemático', 'RLM', '10 questões', 10],
  [ft, 300, 'Fundamentos de TI', 'Fundamentos', PARTE, 6],
  [es, 400, 'Engenharia de Software e Ágil', 'Eng. Software', PARTE, 3],
  [sd, 500, 'Design de Sistemas', 'System Design', PARTE, 3],
  [ar, 600, 'Arquitetura e Padrões', 'Arquitetura', PARTE, 3],
  [pg, 700, 'Algoritmos e Programação', 'Programação', PARTE, 6],
  [mb, 800, 'Desenvolvimento Mobile', 'Mobile', PARTE, 1],
  [bd, 900, 'Banco de Dados e Persistência', 'Banco de Dados', PARTE, 5],
  [dv, 1000, 'DevOps, IaC e Nuvem', 'DevOps', PARTE, 3],
  [ia, 1100, 'Inteligência Artificial', 'IA', PARTE, 2],
  [sg, 1200, 'Segurança e Qualidade de Software', 'Segurança', PARTE, 4],
  [gr, 1300, 'Governança, Regulação e Leis', 'Legislação', PARTE, 3],
  [ux, 1400, 'Interface, UX e Acessibilidade', 'UI/UX', PARTE, 1],
  [dc, 1500, 'Prova Discursiva', 'Discursiva', '40 pontos', 0],
] as const).map(([escrita, base, nome, curto, peso, noSimulado]) => ({ ...montar(escrita, base, TREINO[escrita.id]), id: escrita.id, base, nome, curto, peso, noSimulado }))

export const FASES: Fase[] = TRILHAS.flatMap((t) => t.fases)
const POR_FASE = new Map(FASES.map((f) => [f.id, f]))
const POR_BASE = new Map(TRILHAS.map((t) => [t.base, t]))
const POSICAO = new Map(TRILHAS.flatMap((t) => t.fases.map((f, i) => [f.id, i + 1] as const)))

export const trilhaPorId = (id: string | null | undefined): Trilha | undefined => TRILHAS.find((t) => t.id === id)
/** Trilha dona de uma fase ou de um módulo, pela faixa do id. */
export function trilhaDe(id: number): Trilha {
  const t = POR_BASE.get(Math.floor(id / 100) * 100)
  if (!t) throw new Error(`Nenhuma trilha tem o id ${id}`)
  return t
}
/** Número mostrado na tela: a posição na trilha, não o id. */
export const numeroDaFase = (id: number) => POSICAO.get(id) ?? 0
export const numeroDoModulo = (id: number) => trilhaDe(id).modulos.findIndex((m) => m.id === id) + 1
/** Fase anterior (-1) ou seguinte (1) na mesma trilha. */
export const faseVizinha = (id: number, passo: 1 | -1): Fase | undefined => trilhaDe(id).fases[numeroDaFase(id) - 1 + passo]

export const faseDe = (id: number): Fase => {
  const f = POR_FASE.get(id)
  if (!f) throw new Error(`Fase ${id} inexistente`)
  return f
}
export const moduloDe = (id: number): Modulo => trilhaDe(id).modulos.find((m) => m.id === id)!
export const licaoDe = (t: Trilha, n: number): Licao => t.licoes[n - 1]
export const faseDaLicao = (t: Trilha, n: number): Fase => t.fases.find((f) => f.tipo === 'licao' && f.licao === n)!

export const prefixoDaFase = (f: Fase) => (f.tipo === 'licao' ? `Lição ${f.licao}` : 'Questões')
export const nomeDaFase = (f: Fase) => `${prefixoDaFase(f)}: ${f.titulo}`

/** Resumo do módulo: lições e questões. */
export function conteudoDoModulo(modulo: number): string {
  const fs = trilhaDe(modulo).fases.filter((f) => f.modulo === modulo)
  const l = fs.filter((f) => f.tipo === 'licao').length
  const q = fs.reduce((n, f) => n + (f.tipo === 'questoes' ? f.questoes.length : 0), 0)
  return `${l} ${l === 1 ? 'lição' : 'lições'}${q ? ` · ${q} questões` : ''}`
}

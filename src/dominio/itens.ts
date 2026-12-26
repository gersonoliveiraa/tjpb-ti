import { FASES, trilhaDe, type Trilha } from '../data/trilhas'
import type { ExercicioLacuna, Questao } from '../data/tipos'

/** Unidade praticável do app: um exercício de lacunas ou uma questão. */
export type Item = { id: string; fase: number; trilha: Trilha; licoes: number[] } & (
  | { tipo: 'lacuna'; exercicio: ExercicioLacuna }
  | { tipo: 'questao'; questao: Questao }
)

export const idQuestao = (n: number, trilha: Trilha) => `${trilha.id}-q${String(n).padStart(3, '0')}`

export const ITENS = new Map<string, Item>()
const POR_FASE = new Map<number, Item[]>()
for (const f of FASES) {
  const trilha = trilhaDe(f.id)
  const itens: Item[] = f.tipo === 'licao'
    ? trilha.lacunas.filter((e) => e.licao === f.licao).map((exercicio) => ({ tipo: 'lacuna', id: exercicio.id, fase: f.id, trilha, licoes: [f.licao], exercicio }))
    : f.questoes.map((n) => ({ tipo: 'questao', id: idQuestao(n, trilha), fase: f.id, trilha, licoes: trilha.comentarios[n].licoes, questao: trilha.questoes[n - 1] }))
  POR_FASE.set(f.id, itens)
  for (const i of itens) ITENS.set(i.id, i)
}

export const itensDaFase = (fase: number) => POR_FASE.get(fase) ?? []
export const itemDe = (id: string): Item => {
  const i = ITENS.get(id)
  if (!i) throw new Error(`Item ${id} inexistente`)
  return i
}

import { FASES, faseDaLicao, trilhaDe, trilhaPorId, TRILHAS, type Trilha } from '../data/trilhas'
import { LETRAS, type ExercicioLacuna, type LetraAlternativa, type Questao } from '../data/tipos'
import type { MinhaQuestao } from './estado'

/** Unidade praticável do app: um exercício de lacunas ou uma questão. */
export type Item = { id: string; fase: number; trilha: Trilha; licoes: number[] } & (
  | { tipo: 'lacuna'; exercicio: ExercicioLacuna }
  | {
    tipo: 'questao'; questao: Questao; certa: LetraAlternativa; porque: string
    /** Fora das missões: `fase` é só a lição que ela cobra. */
    avulsa?: boolean
    /** Colada por quem estuda. */
    minha?: boolean
  }
)

export const idQuestao = (n: number, trilha: Trilha) => `${trilha.id}-q${String(n).padStart(3, '0')}`
export const ehMinha = (id: string) => id.startsWith('meu-')

export const ITENS = new Map<string, Item>()
const POR_FASE = new Map<number, Item[]>()
const deQuestao = (questao: Questao, trilha: Trilha, fase: number): Item => ({
  tipo: 'questao', id: idQuestao(questao.numero, trilha), fase, trilha, licoes: trilha.comentarios[questao.numero].licoes,
  questao, certa: trilha.gabarito[questao.numero], porque: trilha.comentarios[questao.numero].texto,
})
for (const f of FASES) {
  const trilha = trilhaDe(f.id)
  const itens: Item[] = f.tipo === 'licao'
    ? trilha.lacunas.filter((e) => e.licao === f.licao).map((exercicio) => ({ tipo: 'lacuna', id: exercicio.id, fase: f.id, trilha, licoes: [f.licao], exercicio }))
    : f.questoes.map((n) => deQuestao(trilha.questoes[n - 1], trilha, f.id))
  POR_FASE.set(f.id, itens)
  for (const i of itens) ITENS.set(i.id, i)
}
for (const t of TRILHAS) for (const q of t.extras) {
  const i = deQuestao(q, t, faseDaLicao(t, t.comentarios[q.numero].licoes[0]).id)
  ITENS.set(i.id, { ...i, avulsa: true } as Item)
}

/** Torna praticáveis as questões coladas. Roda ao abrir o perfil e ao guardar novas. */
export function registrarMinhas(minhas: Record<string, MinhaQuestao>) {
  for (const [id, m] of Object.entries(minhas)) {
    const trilha = trilhaPorId(m.trilha)
    if (!trilha) continue
    ITENS.set(id, {
      tipo: 'questao', id, fase: trilha.fases[0].id, trilha, licoes: [], certa: m.certa, porque: m.porque, avulsa: true, minha: true,
      questao: { numero: 0, assunto: 'Minha questão', nivel: 'Médio', enunciado: m.enunciado, alternativas: m.alternativas.map((texto, k) => ({ letra: LETRAS[k], texto })) },
    })
  }
}

export const itensDaFase = (fase: number) => POR_FASE.get(fase) ?? []
export const itemDe = (id: string): Item => {
  const i = ITENS.get(id)
  if (!i) throw new Error(`Item ${id} inexistente`)
  return i
}

import { LETRAS, type Comentario, type ExercicioLacuna, type Fase, type Incidencia, type LetraAlternativa, type Licao, type Modulo, type Nivel, type Questao } from './tipos'

/** Formato em que o conteúdo é escrito. O guia está em docs/GUIA_DE_CONTEUDO.md. */
export type LinhaFixacao = [texto: string, distratores: string[], opcoes?: { codigo?: boolean; titulo?: string }]
export type LinhaLiteral = [norma: string, dispositivo: string, texto: string, distratores: string[]]

export interface LicaoEscrita {
  tipo: 'licao'
  titulo: string
  rotulo: string
  incidencia: Incidencia
  edital: string[]
  dicas: string[]
  resumo: string
  fonte?: { nome: string; url: string }
  literais?: LinhaLiteral[]
  lacunas: LinhaFixacao[]
}
export interface QuestaoEscrita {
  /** Números das lições cobradas; a primeira é a principal. */
  licoes: number[]
  enunciado: string | string[]
  codigo?: string
  comando?: string
  alternativas: [string, string, string, string, string]
  certa: LetraAlternativa
  porque: string
}
/** Questão avulsa, só para o treino do dia. Fica em src/data/treino/<id>.ts. */
export interface TreinoEscrito extends QuestaoEscrita { nivel: Nivel }
export interface MissaoEscrita {
  tipo: 'questoes'
  titulo: string
  rotulo: string
  nivel: Nivel
  dicas: string[]
  questoes: QuestaoEscrita[]
}
export interface ModuloEscrito { titulo: string; tituloCurto: string; fases: (LicaoEscrita | MissaoEscrita)[] }
export interface TrilhaEscrita { id: string; modulos: ModuloEscrito[] }

export interface ConteudoDaTrilha {
  modulos: Modulo[]
  fases: Fase[]
  lacunas: ExercicioLacuna[]
  licoes: Licao[]
  questoes: Questao[]
  /** Questões avulsas do treino, numeradas a partir de 501. */
  extras: Questao[]
  gabarito: Record<string, LetraAlternativa>
  comentarios: Record<number, Comentario>
  dicas: Record<number, string[]>
}

export const licao = (l: Omit<LicaoEscrita, 'tipo'>): LicaoEscrita => ({ tipo: 'licao', ...l })
export const missao = (m: Omit<MissaoEscrita, 'tipo'>): MissaoEscrita => ({ tipo: 'questoes', ...m })

/** Número da primeira questão de treino. Deixa espaço para as missões crescerem. */
export const PRIMEIRA_EXTRA = 501

const questao = (q: QuestaoEscrita, numero: number, assunto: string, nivel: Nivel): Questao => ({
  numero, assunto, nivel, enunciado: [q.enunciado].flat(), codigo: q.codigo, comando: q.comando,
  alternativas: q.alternativas.map((texto, k) => ({ letra: LETRAS[k], texto })),
})

/** Numera tudo pela ordem de escrita. Depois de publicado, só acrescente no fim de cada lista: os ids ficam no progresso salvo. */
export function montar(t: TrilhaEscrita, base: number, treino: TreinoEscrito[] = []): ConteudoDaTrilha {
  const c: ConteudoDaTrilha = { modulos: [], fases: [], lacunas: [], licoes: [], questoes: [], extras: [], gabarito: {}, comentarios: {}, dicas: {} }
  t.modulos.forEach((m, i) => {
    const modulo = base + i + 1
    c.modulos.push({ id: modulo, titulo: m.titulo, tituloCurto: m.tituloCurto })
    for (const f of m.fases) {
      const id = base + c.fases.length + 1
      c.dicas[id] = f.dicas
      if (f.tipo === 'licao') {
        const n = c.licoes.length + 1
        const pre = `${t.id}-l${String(n).padStart(2, '0')}`
        c.fases.push({ tipo: 'licao', id, modulo, titulo: f.titulo, rotulo: f.rotulo, licao: n })
        c.licoes.push({ numero: n, titulo: f.titulo, incidencia: f.incidencia, edital: f.edital, resumo: f.resumo.trim(), fonte: f.fonte })
        f.literais?.forEach(([norma, dispositivo, texto, distratores], k) => c.lacunas.push({ id: `${pre}-t${k + 1}`, licao: n, tipo: 'literal', norma, dispositivo, texto, distratores }))
        f.lacunas.forEach(([texto, distratores, op], k) => c.lacunas.push({ id: `${pre}-f${k + 1}`, licao: n, tipo: 'fixacao', dispositivo: op?.titulo ?? f.titulo, texto, distratores, ...(op?.codigo && { codigo: true }) }))
      } else {
        const numeros = f.questoes.map((q) => {
          const numero = c.questoes.length + 1
          c.questoes.push(questao(q, numero, f.titulo, f.nivel))
          c.gabarito[numero] = q.certa
          c.comentarios[numero] = { licoes: q.licoes, texto: q.porque }
          return numero
        })
        c.fases.push({ tipo: 'questoes', id, modulo, titulo: f.titulo, rotulo: f.rotulo, nivel: f.nivel, questoes: numeros })
      }
    }
  })
  treino.forEach((q, i) => {
    const numero = PRIMEIRA_EXTRA + i
    c.extras.push(questao(q, numero, c.licoes[q.licoes[0] - 1]?.titulo ?? '', q.nivel))
    c.gabarito[numero] = q.certa
    c.comentarios[numero] = { licoes: q.licoes, texto: q.porque }
  })
  return c
}

import { LETRAS, type LetraAlternativa } from '../data/tipos'
import type { EstadoPerfil, MinhaQuestao } from './estado'
import { ehMinha, registrarMinhas } from './itens'

/** Questão lida de um texto colado. Sem `certa`, falta a pessoa escolher o gabarito. */
export interface QuestaoLida { enunciado: string[]; alternativas: string[]; certa: LetraAlternativa | null; porque: string }

const NUMERO = /^(?:quest[aã]o\s*(?:n[ºo.]*\s*)?)?(\d{1,4})\s*[).ªº°:–-]+\s*(.*)$/i
const TITULO = /^quest[aã]o\s*(?:n[ºo.]*\s*)?(\d{1,4})\s*(.*)$/i
const GABARITO = /^(?:gabarito|resposta(?:\s+(?:correta|certa))?|letra|alternativa\s+(?:correta|certa))(?:\s+(?:oficial|definitivo|preliminar|da\s+banca))?\s*[:–-]?\s*(?:letra\s*|alternativa\s*)?[("“]?([A-E])\b/i
const COMENTARIO = /^(?:coment[aá]rios?|explica[cç][aã]o|justificativa|resolu[cç][aã]o)(?:\s+(?:do|da)\s+[^:]{1,40})?\s*[:–-]\s*(.*)$/i
const CHAVE = /(\d{1,4})\s*[-–.):]?\s*([A-E])\b/g

/** Começo de alternativa só vale para a letra esperada: "E. coli" no enunciado não abre nada. */
function comecoDeAlternativa(linha: string, letra: string): string | null {
  const so = new RegExp(`^\\(?${letra}\\s*[).]?$`, 'i').exec(linha)
  if (so) return ''
  const m = new RegExp(`^(?:\\(${letra}\\)|${letra}\\s*[).:–-])\\s*(.+)$`, 'i').exec(linha)
  return m ? m[1] : null
}

/**
 * Separa em questões um texto colado. Aceita alternativas como "A) ", "(A) ", "a. " ou com a letra
 * sozinha na linha, o gabarito depois de cada questão ou uma lista no fim ("1-C 2-D").
 */
export function lerQuestoes(texto: string): QuestaoLida[] {
  type Aberta = { numero: number | null; enunciado: string[]; alternativas: string[]; certa: LetraAlternativa | null; porque: string[]; parte: 'enunciado' | 'alternativas' | 'comentario' | 'fim' }
  const nova = (numero: number | null = null): Aberta => ({ numero, enunciado: [], alternativas: [], certa: null, porque: [], parte: 'enunciado' })
  const prontas: Aberta[] = []
  const chave = new Map<number, LetraAlternativa>()
  let q = nova()
  let vazia = false
  const fechar = (numero: number | null = null) => { if (q.alternativas.length >= 2) prontas.push(q); q = nova(numero) }

  for (const bruta of texto.replace(/\r/g, '').replace(/[\u00a0\t]/g, ' ').split('\n')) {
    const linha = bruta.trim()
    if (!linha) { vazia = true; continue }
    const depoisDeVazia = vazia
    vazia = false

    const pares = [...linha.matchAll(CHAVE)]
    if (pares.length >= 2 && linha.replace(CHAVE, '').replace(/gabaritos?|respostas?|[\s,;|:.-]/gi, '') === '') { pares.forEach((p) => chave.set(Number(p[1]), p[2].toUpperCase() as LetraAlternativa)); continue }

    const cheia = q.alternativas.length >= 2
    const numero = TITULO.exec(linha) ?? NUMERO.exec(linha)
    if (numero && (cheia || !q.enunciado.length)) {
      fechar(Number(numero[1]))
      if (numero[2]) q.enunciado.push(numero[2])
      continue
    }
    const g = q.alternativas.length ? GABARITO.exec(linha) : null
    if (g && linha.length < 60) { q.certa = g[1].toUpperCase() as LetraAlternativa; q.parte = 'fim'; continue }
    const c = q.alternativas.length ? COMENTARIO.exec(linha) : null
    if (c) { q.parte = 'comentario'; if (c[1]) q.porque.push(c[1]); continue }
    if (q.parte === 'comentario') { q.porque.push(linha); continue }

    const esperada = LETRAS[q.alternativas.length]
    const alternativa = esperada && q.parte !== 'fim' && q.enunciado.length ? comecoDeAlternativa(linha, esperada) : null
    if (alternativa !== null) { q.alternativas.push(alternativa); q.parte = 'alternativas'; continue }

    // Texto solto depois da última alternativa: com linha em branco antes, já é a próxima questão.
    if (q.parte === 'fim' || (q.alternativas.length === LETRAS.length && depoisDeVazia && q.alternativas.at(-1))) fechar()
    if (q.parte === 'alternativas') {
      const i = q.alternativas.length - 1
      q.alternativas[i] = `${q.alternativas[i]} ${linha}`.trim()
    } else q.enunciado.push(linha)
  }
  fechar()
  return prontas.map((p, i) => {
    const certa = p.certa ?? chave.get(p.numero ?? i + 1) ?? null
    return { enunciado: p.enunciado, alternativas: p.alternativas, certa: certa && LETRAS.indexOf(certa) < p.alternativas.length ? certa : null, porque: p.porque.join(' ') }
  }).filter((p) => p.alternativas.every(Boolean))
}

const assinatura = (q: Pick<MinhaQuestao, 'enunciado' | 'alternativas'>) => [...q.enunciado, ...q.alternativas].join(' ').toLowerCase().replace(/[^\p{L}\d]/gu, '')

/** Id que depende só do texto: colar a mesma questão duas vezes não cria outra. */
function idDe(q: Pick<MinhaQuestao, 'enunciado' | 'alternativas'>): string {
  let [a, b] = [0xdeadbeef, 0x41c6ce57]
  for (const c of assinatura(q)) { const n = c.codePointAt(0)!; a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677) }
  return `meu-${(a >>> 0).toString(36)}${(b >>> 0).toString(36)}`
}

/** Guarda as que têm gabarito. Questão repetida mantém o histórico e troca o resto. */
export function guardarMinhas(e: EstadoPerfil, trilha: string, lidas: QuestaoLida[], agora: number): EstadoPerfil {
  const novas = Object.fromEntries(lidas.filter((q) => q.certa).map((q, i): [string, MinhaQuestao] => [idDe(q), { trilha, enunciado: q.enunciado, alternativas: q.alternativas, certa: q.certa!, porque: q.porque, em: agora + i }]))
  if (!Object.keys(novas).length) return e
  registrarMinhas(novas)
  return { ...e, minhas: { ...e.minhas, ...novas } }
}

const sem = <T>(r: Record<string, T>, id: string) => { const { [id]: _, ...resto } = r; return resto }
export function removerMinha(e: EstadoPerfil, id: string): EstadoPerfil {
  return {
    ...e, minhas: sem(e.minhas, id), respostas: sem(e.respostas, id), revisao: sem(e.revisao, id),
    sessoes: Object.fromEntries(Object.entries(e.sessoes).filter(([, s]) => ![...s.fila, ...s.resolvidos, ...s.errados].includes(id))),
  }
}

/** Tira do perfil tudo o que se refere às questões coladas: elas não saem do aparelho. */
export function semMinhas(e: EstadoPerfil): EstadoPerfil {
  const limpar = <T>(r: Record<string, T>) => Object.fromEntries(Object.entries(r).filter(([id]) => !ehMinha(id)))
  const presas = Object.entries(e.sessoes).filter(([, s]) => [...s.fila, ...s.resolvidos, ...s.errados].some(ehMinha)).map(([k]) => k)
  const fora = <T>(r: Record<string, T>) => Object.fromEntries(Object.entries(r).filter(([k]) => !presas.includes(k)))
  return {
    ...e, minhas: {}, respostas: limpar(e.respostas), revisao: limpar(e.revisao), sessoes: fora(e.sessoes),
    ...(e.marcas?.sessoes && { marcas: { ...e.marcas, sessoes: fora(e.marcas.sessoes) } }),
  }
}

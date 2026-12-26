import type { ExercicioLacuna } from './tipos'

const MARCA = /\[\[(.+?)\]\]/g

export const respostasDe = (e: ExercicioLacuna) => [...e.texto.matchAll(MARCA)].map((m) => m[1])
export const textoCompleto = (e: ExercicioLacuna) => e.texto.replace(MARCA, '$1')
export const textoVisivel = (e: ExercicioLacuna) => e.texto.replace(MARCA, '____')

export type Trecho = { tipo: 'texto'; valor: string } | { tipo: 'lacuna'; indice: number }

/** Divide o texto em parágrafos com trechos fixos e lacunas, sem carregar as respostas. */
export function paragrafosDe(e: ExercicioLacuna): Trecho[][] {
  let indice = 0
  return e.texto.split('\n').map((p) =>
    p.split(/(\[\[.+?\]\])/).filter(Boolean).map((t): Trecho =>
      t.startsWith('[[') ? { tipo: 'lacuna', indice: indice++ } : { tipo: 'texto', valor: t }),
  )
}

import type { Caso } from '../data/casos'
import { REGRAS } from './config'
import { aplicarConquistas } from './conquistas'
import { diaLocal } from './datas'
import type { EstadoPerfil } from './estado'

/** Linhas manuscritas aproximadas: cada parágrafo ocupa ao menos uma. */
export const contarLinhas = (texto: string, porLinha = 75) => texto.split('\n').filter((p) => p.trim()).reduce((n, p) => n + Math.ceil(p.trim().length / porLinha), 0)

export const notaDoCaso = (c: Caso, marcados: string[]) => c.pedidos.flatMap((p) => p.criterios).reduce((n, x) => n + (marcados.includes(x.id) ? x.pontos : 0), 0)

export function salvarRascunho(e: EstadoPerfil, id: string, texto: string, agora: number): EstadoPerfil {
  return { ...e, discursivas: { ...e.discursivas, [id]: { texto, criterios: e.discursivas[id]?.criterios ?? [], em: agora } } }
}

/** O XP só vem na primeira avaliação de cada caso. */
export function avaliarDiscursiva(e: EstadoPerfil, id: string, texto: string, criterios: string[], agora: number): EstadoPerfil {
  const primeira = !e.discursivas[id]?.criterios.length && criterios.length > 0
  const hoje = diaLocal(agora)
  return aplicarConquistas({
    ...e, discursivas: { ...e.discursivas, [id]: { texto, criterios, em: agora } }, xp: e.xp + (primeira ? REGRAS.xpDiscursiva : 0),
    diasDeEstudo: e.diasDeEstudo.includes(hoje) ? e.diasDeEstudo : [...e.diasDeEstudo, hoje],
  }, agora)
}

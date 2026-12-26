import type { Trilha } from '../data/trilhas'
import { DIA } from './datas'
import { embaralhar } from './embaralhar'
import type { EstadoPerfil } from './estado'
import { ITENS, type Item } from './itens'
import { faseConcluida } from './progresso'
import { chaveDasMinhas, chaveDasQuestoes, novaSessao } from './sessao'

export const questoesDaTrilha = (e: EstadoPerfil, trilha: Trilha) =>
  [...ITENS.values()].filter((i) => i.tipo === 'questao' && i.trilha === trilha && (!i.minha || i.id in e.minhas))

/** Menor vem primeiro: as suas, as novas do que já foi estudado, as antigas, as novas do que falta estudar e, por fim, as recentes. */
function ordem(e: EstadoPerfil, i: Item & { tipo: 'questao' }, agora: number): number {
  const r = e.respostas[i.id]
  if (r) return agora - r.em > 3 * DIA ? 2 : 4
  if (i.minha) return 0
  if (faseConcluida(e, i.fase)) return 1
  // Questão de missão ainda não feita fica para a missão.
  return i.avulsa ? 3 : 5
}

export function montarTreino(e: EstadoPerfil, trilha: Trilha, quantas: number, agora: number): string[] {
  const itens = embaralhar(questoesDaTrilha(e, trilha), String(agora)) as (Item & { tipo: 'questao' })[]
  return itens.map((i) => ({ id: i.id, o: ordem(e, i, agora), em: e.respostas[i.id]?.em ?? 0 }))
    .sort((a, b) => a.o - b.o || a.em - b.em).slice(0, quantas).map((x) => x.id)
}

/** Abre o treino da matéria ou retoma o que ficou pela metade. */
export function iniciarQuestoes(e: EstadoPerfil, trilha: Trilha, quantas: number, agora: number): EstadoPerfil {
  const chave = chaveDasQuestoes(trilha.id)
  const aberta = e.sessoes[chave]
  if (aberta && !aberta.resumo) return e
  return novaSessao(e, chave, 'questoes', null, `Questões de ${trilha.nome}`, montarTreino(e, trilha, quantas, agora), agora, null, trilha.id)
}

export const iniciarMinhas = (e: EstadoPerfil, trilha: Trilha, ids: string[], agora: number): EstadoPerfil =>
  novaSessao(e, chaveDasMinhas(trilha.id), 'questoes', null, `Minhas questões de ${trilha.nome}`, ids, agora, null, trilha.id)

/** Quantas faltam no treino aberto da matéria; 0 se não há treino pela metade. */
export function restantesDoTreino(e: EstadoPerfil, trilha: string): number {
  const s = e.sessoes[chaveDasQuestoes(trilha)]
  return s && !s.resumo ? s.fila.length - (s.correcao ? 1 : 0) : 0
}

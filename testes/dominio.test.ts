import { beforeEach, describe, expect, it } from 'vitest'
import { FASES, TRILHAS } from '../src/data/trilhas'
import { REGRAS } from '../src/dominio/config'
import { DIA, MINUTO, diaLocal, sequenciaDeDias } from '../src/dominio/datas'
import { embaralhar } from '../src/dominio/embaralhar'
import { novoPerfil, type EstadoPerfil } from '../src/dominio/estado'
import { itensDaFase, itemDe, ITENS } from '../src/dominio/itens'
import { cartoesVencidos, dificuldades, estatisticas, faseConcluida, fasesParaRever, montarRevisao, percentualGeral, situacaoDaFase } from '../src/dominio/progresso'
import { registrarNaRevisao } from '../src/dominio/revisao'
import * as S from '../src/dominio/sessao'
import { CASOS } from '../src/data/casos'
import { avaliarDiscursiva, notaDoCaso } from '../src/dominio/discursiva'
import { montarPlano, registrarQuestoes, resumoDaMateria } from '../src/dominio/plano'
import { abrirSimulado, encerrarSimulado, mudarSimulado, msRestantes } from '../src/dominio/simulado'
import { atualizarVidas, perderVida } from '../src/dominio/vidas'
import { bancoInicial, carregar, CHAVE, lerPerfil, salvar } from '../src/estado/armazenamento'
import { RANKING } from '../src/estado/ranking'

const [F1, F2, F3] = FASES.map((f) => f.id)
const K1 = S.chaveDaFase(F1)
const M1 = TRILHAS[0].modulos[0].id
const T0 = new Date(2026, 11, 25, 10).getTime()
let e: EstadoPerfil
let t = T0
beforeEach(() => { e = novoPerfil('p', 'Teste', 'coruja', T0); t = T0 })

const errada = (id: string) => {
  const c = S.respostasCertas(id)
  const i = itemDe(id)
  if (i.tipo === 'questao') return [i.questao.alternativas.find((a) => a.letra !== c[0])!.letra]
  return [i.exercicio.distratores[0], ...c.slice(1)]
}
const responder = (chave: string, certo: boolean) => {
  const id = e.sessoes[chave].fila[0]
  e = S.marcar(e, chave, certo ? S.respostasCertas(id) : errada(id))
  e = S.verificar(e, chave, t)
}
const avancar = (chave: string) => { e = S.continuar(e, chave, t) }
const jogar = (fase: number, erros = 0) => {
  const k = S.chaveDaFase(fase)
  e = S.iniciarFase(e, fase, t)
  for (let n = 0; !e.sessoes[k].resumo; n++) { responder(k, n >= erros); avancar(k) }
  return e.sessoes[k].resumo!
}

describe('vidas', () => {
  it('recarregam pelo relógio e param no máximo', () => {
    let v = perderVida({ quantidade: 5, recargaDesde: null }, T0, 2)
    expect(v).toEqual({ quantidade: 3, recargaDesde: T0 })
    v = atualizarVidas(v, T0 + 31 * MINUTO)
    expect(v).toEqual({ quantidade: 4, recargaDesde: T0 + 30 * MINUTO })
    expect(atualizarVidas(v, T0 + DIA)).toEqual({ quantidade: 5, recargaDesde: null })
  })
  it('não mudam ao recarregar a página nem com relógio atrasado', () => {
    const v = perderVida({ quantidade: 5, recargaDesde: null }, T0)
    expect(atualizarVidas(v, T0 + MINUTO)).toEqual(v)
    expect(atualizarVidas(v, T0 - DIA).quantidade).toBe(4)
  })
})

describe('chamas', () => {
  it('contam dias seguidos do calendário', () => {
    const d = (n: number) => diaLocal(T0 - n * DIA)
    expect(sequenciaDeDias([d(0), d(1), d(2), d(4)], T0)).toBe(3)
    expect(sequenciaDeDias([d(1), d(2)], T0)).toBe(2)
    expect(sequenciaDeDias([d(2)], T0)).toBe(0)
  })
  it('várias sessões no mesmo dia valem um dia', () => { jogar(F1); t += 60 * MINUTO; jogar(F2); expect(e.diasDeEstudo).toHaveLength(1) })
})

describe('repetição espaçada', () => {
  it('aumenta o intervalo com acertos e reduz com erro', () => {
    let c = registrarNaRevisao(undefined, 'x', false, T0)!
    const dias: number[] = []
    for (let i = 0; i < 4; i++) { const em = c.venceEm; c = registrarNaRevisao(c, 'x', true, em)!; dias.push((c.venceEm - em) / DIA) }
    expect(dias).toEqual([1, 3, 7, 14])
    const em = c.venceEm
    c = registrarNaRevisao(c, 'x', false, em)!
    expect([(c.venceEm - em) / DIA, c.acertosSeguidos]).toEqual([3, 0])
  })
  it('acerto antes da hora não alonga o intervalo; acerto sem erro anterior não cria cartão', () => {
    const c = registrarNaRevisao(registrarNaRevisao(undefined, 'x', false, T0), 'x', true, T0)!
    expect(registrarNaRevisao(c, 'x', true, T0 + MINUTO)!.venceEm).toBe(c.venceEm)
    expect(registrarNaRevisao(undefined, 'x', true, T0)).toBeUndefined()
  })
})

describe('sessão', () => {
  it('fase perfeita dá XP, conclui e libera a próxima', () => {
    expect([situacaoDaFase(e, F1), situacaoDaFase(e, F2)]).toEqual(['atual', 'bloqueada'])
    const r = jogar(F1)
    expect(r).toMatchObject({ percentual: 100, aprovado: true })
    const n = itensDaFase(F1).length
    expect(e.xp).toBe(n * REGRAS.xpAcerto + Math.floor(n / REGRAS.sequenciaParaBonus) * REGRAS.xpBonusSequencia + REGRAS.xpFaseConcluida + REGRAS.xpFasePerfeita)
    expect([situacaoDaFase(e, F1), situacaoDaFase(e, F2), situacaoDaFase(e, F3)]).toEqual(['concluida', 'atual', 'bloqueada'])
    expect(r.conquistas).toContain('licoes-1')
  })
  it('fase bloqueada não abre', () => expect(S.iniciarFase(e, F2, t)).toBe(e))
  it('erro tira um coração, volta na fila e entra na revisão com a palavra errada', () => {
    e = S.iniciarFase(e, F1, t)
    const id = e.sessoes[K1].fila[0]
    responder(K1, false)
    expect(e.vidas.quantidade).toBe(4)
    expect(e.revisao[id].erros).toBe(1)
    expect(Object.values(e.palavras)[0]).toMatchObject({ item: id, correta: S.respostasCertas(id)[0], marcadas: { [errada(id)[0]]: 1 } })
    avancar(K1)
    expect(e.sessoes[K1].fila.at(-1)).toBe(id)
  })
  it('não verifica com lacuna vazia nem corrige duas vezes', () => {
    e = S.iniciarFase(e, F1, t)
    expect(S.verificar(e, K1, t)).toBe(e)
    responder(K1, true)
    expect(S.verificar(e, K1, t)).toBe(e)
  })
  it('abaixo do mínimo não conclui; o mínimo é configurável', () => {
    e = { ...e, config: { ...e.config, percentualMinimo: 100 } }
    expect(jogar(F1, 1).aprovado).toBe(false)
    expect(faseConcluida(e, F1)).toBe(false)
    e = { ...e, config: { ...e.config, percentualMinimo: 60 } }
    expect(jogar(F1, 1).aprovado).toBe(true)
  })
  it('sem corações trava a fase e a revisão devolve um coração', () => {
    e = S.iniciarFase(e, F1, t)
    for (let i = 0; i < 5; i++) { responder(K1, false); avancar(K1) }
    expect(S.semVidas(e, t)).toBe(true)
    const parado = S.marcar(e, K1, S.respostasCertas(e.sessoes[K1].fila[0]))
    expect(S.verificar(parado, K1, t)).toBe(parado)
    e = S.iniciarRevisao(e, t)
    for (let i = 0; i < 5; i++) { responder('revisao', true); avancar('revisao') }
    expect(e.vidas.quantidade).toBe(1)
    expect(e.sessoes[K1]).toBeDefined()
  })
  it('pular custa um coração, não conta erro e leva ao fim da fila', () => {
    e = S.iniciarFase(e, F1, t)
    const id = e.sessoes[K1].fila[0]
    e = S.pular(e, K1, t)
    expect([e.vidas.quantidade, e.sessoes[K1].fila.at(-1), Object.keys(e.revisao).length]).toEqual([4, id, 0])
  })
  it('com vidas desligadas nada é cobrado', () => {
    e = S.iniciarFase({ ...e, config: { ...e.config, vidasAtivas: false } }, F1, t)
    responder(K1, false); avancar(K1); e = S.pular(e, K1, t)
    expect(e.vidas.quantidade).toBe(5)
  })
  it('refazer fase concluída é treino: sem custo e sem bônus repetido', () => {
    jogar(F1); const xp = e.xp
    expect(jogar(F1).primeiraConclusao).toBe(false)
    const n = itensDaFase(F1).length
    expect(e.xp - xp).toBe(n * REGRAS.xpRevisao + Math.floor(n / REGRAS.sequenciaParaBonus) * REGRAS.xpBonusSequencia)
  })
  it('baú só abre com o módulo concluído e paga uma vez', () => {
    expect(S.abrirBau(e, M1, t)).toBe(e)
    for (const f of TRILHAS[0].fases.filter((x) => x.modulo === M1)) jogar(f.id)
    for (const pago of [REGRAS.xpBau, 0]) {
      e = S.abrirBau(e, M1, t)
      let soma = 0
      while (!e.sessoes.revisao.resumo) { responder('revisao', true); soma += e.sessoes.revisao.correcao!.xp; avancar('revisao') }
      expect(e.sessoes.revisao.resumo!.xp - soma).toBe(pago)
    }
  })
  it('percorre todas as trilhas inteiras, uma sem depender da outra', () => {
    const [a, b] = TRILHAS
    for (const f of b.fases) expect(jogar(f.id).aprovado, `fase ${f.id}`).toBe(true)
    expect([percentualGeral(e, a), percentualGeral(e, b)]).toEqual([0, 100])
    expect(estatisticas(e, b)).toMatchObject({ questoesCertas: b.questoes.length, questoesErradas: 0, aproveitamento: 100 })
    expect([Boolean(e.conquistas[`${b.id}-completa`]), Boolean(e.conquistas[`${a.id}-completa`])]).toEqual([true, false])
    for (const u of TRILHAS) if (u !== b) for (const f of u.fases) jogar(f.id)
    expect(percentualGeral(e)).toBe(100)
    expect(Object.keys(e.respostas)).toHaveLength(ITENS.size - TRILHAS.reduce((n, t) => n + t.extras.length, 0))
    for (const u of TRILHAS) expect(e.conquistas[`${u.id}-completa`], u.id).toBeTruthy()
  })
  it('a segunda trilha abre na primeira fase dela; com fases livres, tudo abre', () => {
    const [g1, g2] = TRILHAS[1].fases.map((f) => f.id)
    expect([g1, g2].map((f) => situacaoDaFase(e, f))).toEqual(['atual', 'bloqueada'])
    jogar(g1)
    expect([F2, g2].map((f) => situacaoDaFase(e, f))).toEqual(['bloqueada', 'atual'])
    e = { ...e, config: { ...e.config, fasesLivres: true } }
    expect([F1, F3, g2].map((f) => situacaoDaFase(e, f))).toEqual(['atual', 'aberta', 'atual'])
    expect(jogar(F3).aprovado).toBe(true)
  })
})

describe('listas de revisão', () => {
  it('priorizam o maior índice de erro e preveem fases antigas', () => {
    jogar(F1, 1); jogar(F2, 1)
    expect(cartoesVencidos(e, t + 2 * DIA).length).toBeGreaterThan(0)
    expect(dificuldades(e)[0].taxa).toBeGreaterThanOrEqual(dificuldades(e).at(-1)!.taxa)
    expect(fasesParaRever(e, t + 15 * DIA).map((f) => f.fase).sort((x, y) => x - y)).toEqual([F1, F2])
    expect(new Set(montarRevisao(e, t)).size).toBe(REGRAS.tamanhoRevisao)
  })
})

describe('embaralhar', () => {
  it('é estável para a mesma semente e varia a posição da resposta', () => {
    expect(embaralhar([1, 2, 3, 4, 5], 's')).toEqual(embaralhar([1, 2, 3, 4, 5], 's'))
    const pos = new Set(Array.from({ length: 60 }, (_, i) => embaralhar(['certa', 'b', 'c', 'd', 'e'], `s${i}`).indexOf('certa')))
    expect(pos.size).toBe(5)
  })
})

describe('armazenamento', () => {
  const memoria = () => { const m = new Map<string, string>(); return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) } }
  it('devolve o mesmo estado e se recupera de registro corrompido', () => {
    jogar(F1)
    const a = memoria()
    const b = { ...bancoInicial(t), ativo: 'p', perfis: { p: e } }
    salvar(a, b)
    expect(carregar(a, t)).toEqual(b)
    a.m.set(CHAVE, '{quebrado')
    expect(carregar(a, t)).toEqual(b)
  })
  it('recusa arquivo de importação inválido', () => {
    expect(lerPerfil({ versao: 1, id: 'x' }, t)).toBeNull()
    expect(lerPerfil({ ...e, fases: [] }, t)).toBeNull()
    expect(lerPerfil(JSON.parse(JSON.stringify(e)), t)).toEqual(e)
  })
  it('lê cópia antiga sem os campos novos e descarta atividade com item que não existe', () => {
    e = S.iniciarFase(e, F1, t)
    const { plano: _p, simulados: _s, discursivas: _d, simuladoAberto: _a, planoDesde: _i, ...antiga } = JSON.parse(JSON.stringify(e))
    antiga.sessoes.velha = { ...e.sessoes[K1], chave: 'velha', fila: ['sumiu'] }
    const novo = lerPerfil(antiga, t)!
    expect([novo.plano, novo.simulados, novo.discursivas, novo.simuladoAberto]).toEqual([{}, {}, {}, null])
    expect(Object.keys(novo.sessoes)).toEqual([K1])
  })
  it('ranking ordena só perfis reais do aparelho', () => {
    const b = { versao: 1 as const, ativo: 'a', perfis: { a: { ...e, id: 'a', xp: 5 }, b: { ...e, id: 'b', xp: 9 } } }
    expect(RANKING.listar(b, t).map((l) => [l.id, l.voce])).toEqual([['b', false], ['a', true]])
  })
})

it('toda fase tem itens', () => { for (const f of FASES) expect(itensDaFase(f.id).length).toBeGreaterThan(0) })

describe('plano', () => {
  const dias = montarPlano('2026-12-25', 40)
  it('vai até a véspera da prova, passa por todas as fases uma vez e deixa o fim para revisar', () => {
    expect([dias[0].dia, dias.at(-1)!.dia, dias.length]).toEqual(['2026-12-25', '2027-01-23', 30])
    const fases = dias.flatMap((d) => d.blocos.flatMap((b) => b.fases.map((f) => f.id)))
    expect([...fases].sort((a, b) => a - b)).toEqual(FASES.map((f) => f.id).sort((a, b) => a - b))
    expect(dias.slice(-3).every((d) => d.blocos.length === 0)).toBe(true)
  })
  it('mantém a ordem das fases, a meta do dia e não repete matéria no mesmo dia', () => {
    for (const d of dias.slice(0, -3)) {
      expect(new Set(d.blocos.map((b) => b.trilha.id)).size).toBe(d.blocos.length)
      expect(d.blocos.reduce((n, b) => n + b.questoes, 0)).toBe(40)
    }
    for (const u of TRILHAS) { const ids = dias.flatMap((d) => d.blocos.filter((b) => b.trilha === u).flatMap((b) => b.fases.map((f) => f.id))); expect(ids).toEqual(u.fases.map((f) => f.id)) }
  })
  it('cabe mesmo para quem começa tarde', () => {
    for (const desde of ['2027-01-10', '2027-01-18', '2027-01-22', '2027-01-23']) {
      const p = montarPlano(desde, 40)
      expect(p.flatMap((d) => d.blocos.flatMap((b) => b.fases)).length, desde).toBe(FASES.length)
    }
  })
  it('anota questões sem pagar XP em dobro ao corrigir', () => {
    e = registrarQuestoes(e, '2026-12-25', 'pt', 20, 15, t)
    expect(e.xp).toBe(20 * REGRAS.xpPorQuestaoDoPlano)
    e = registrarQuestoes(e, '2026-12-25', 'pt', 10, 30, t)
    expect(e.xp).toBe(10 * REGRAS.xpPorQuestaoDoPlano)
    expect(resumoDaMateria(e, 'pt', dias)).toMatchObject({ feitas: 10, certas: 10, percentual: 100 })
    expect(e.diasDeEstudo).toHaveLength(1)
  })
})

describe('simulado', () => {
  const gabaritar = (certas: number) => {
    const s = e.simuladoAberto!
    const respostas = Object.fromEntries(s.itens.map((id, i) => [id, i < certas ? S.respostasCertas(id)[0] : errada(id)[0]]))
    e = mudarSimulado(e, { respostas })
  }
  it('monta 60 questões sem repetir e corrige só no fim', () => {
    e = abrirSimulado(e, 'completo', t)
    expect(new Set(e.simuladoAberto!.itens).size).toBe(60)
    gabaritar(40)
    e = encerrarSimulado(e, t + 60 * MINUTO)
    const r = Object.values(e.simulados)[0]
    expect([r.certas, r.total, r.porTrilha.pt.total, e.simuladoAberto]).toEqual([40, 60, 10, null])
    expect(Object.keys(e.revisao)).toHaveLength(20)
    expect([Boolean(e.conquistas['simulado-1']), Boolean(e.conquistas['nota-36']), Boolean(e.conquistas['nota-48'])]).toEqual([true, true, false])
  })
  it('o segundo simulado prefere questões não vistas, e entregar em branco não conta', () => {
    e = abrirSimulado(e, 'curto', t); const a = e.simuladoAberto!.itens
    expect(a).toHaveLength(20)
    gabaritar(20); e = encerrarSimulado(e, t + MINUTO)
    e = abrirSimulado(e, 'curto', t + DIA)
    expect(e.simuladoAberto!.itens.filter((i) => a.includes(i))).toEqual([])
    e = encerrarSimulado(e, t + DIA)
    expect(Object.keys(e.simulados)).toHaveLength(1)
  })
  it('o tempo acaba', () => { e = abrirSimulado(e, 'curto', t); expect([msRestantes(e.simuladoAberto!, t), msRestantes(e.simuladoAberto!, t + DIA)]).toEqual([60 * MINUTO, 0]) })
})

it('a discursiva paga XP só na primeira avaliação', () => {
  const [c] = CASOS
  const todos = c.pedidos.flatMap((p) => p.criterios.map((x) => x.id))
  e = avaliarDiscursiva(e, c.id, 'texto', todos, t)
  e = avaliarDiscursiva(e, c.id, 'texto novo', todos.slice(1), t)
  expect(e.xp).toBe(REGRAS.xpDiscursiva)
  expect([notaDoCaso(c, todos), notaDoCaso(c, [])]).toEqual([40, 0])
})

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { APK } from '../src/data/apk'
import { CASOS } from '../src/data/casos'
import { EDITAL } from '../src/data/edital'
import { CADERNOS, linkDoCaderno } from '../src/data/gran'
import { FASES, TRILHAS, trilhaDe } from '../src/data/trilhas'
import { conferirEstrutura, conferirLacunas, conferirProgressao, conferirQuestoes, normalizar } from '../src/data/validacao'
import { CONQUISTAS } from '../src/dominio/conquistas'
import { ITENS } from '../src/dominio/itens'
import { contarLinhas } from '../src/dominio/discursiva'

const normas = Object.fromEntries(readdirSync('fontes/leis').map((n) => [n.replace('.txt', ''), normalizar(readFileSync(`fontes/leis/${n}`, 'utf8'))]))

describe.each(TRILHAS.map((t) => [t.nome, t] as const))('%s', (_, t) => {
  it('tem módulos, fases e lições completos', () => expect(conferirEstrutura(t)).toEqual([]))
  it('tem questões com um gabarito e em uma única fase', () => expect(conferirQuestoes(t)).toEqual([]))
  it('tem lacunas claras e fiéis ao texto oficial', () => expect(conferirLacunas(t, normas)).toEqual([]))
  it('só cobra o que já foi estudado', () => expect(conferirProgressao(t)).toEqual([]))
})

describe('trilhas juntas', () => {
  it('cobrem todos os itens do edital', () => {
    const cobertos = new Set(TRILHAS.flatMap((t) => t.licoes.flatMap((l) => l.edital)))
    expect(EDITAL.flatMap((b) => b.itens).map((i) => i.codigo).filter((c) => !cobertos.has(c))).toEqual([])
  })
  it('não repetem ids de fase, módulo, item nem conquista', () => {
    const unico = (ids: (string | number)[]) => expect(new Set(ids).size).toBe(ids.length)
    unico(FASES.map((f) => f.id))
    unico(TRILHAS.flatMap((t) => t.modulos.map((m) => m.id)))
    unico(CONQUISTAS.map((c) => c.id))
    expect(ITENS.size).toBe(TRILHAS.reduce((n, t) => n + t.lacunas.length + t.questoes.length + t.extras.length, 0))
  })
  it('mantêm as fases na faixa da própria trilha', () => { for (const t of TRILHAS) for (const f of t.fases) expect(trilhaDe(f.id)).toBe(t) })
  it('não repetem enunciado', () => {
    const vistos = new Map<string, string>()
    for (const t of TRILHAS) for (const q of [...t.questoes, ...t.extras]) {
      const k = [...q.enunciado, q.codigo ?? '', q.comando ?? '', ...q.alternativas.map((a) => a.texto)].join('|')
      expect(vistos.get(k), `${t.id}-q${q.numero}`).toBeUndefined()
      vistos.set(k, `${t.id}-q${q.numero}`)
    }
  })
  it.skipIf(!existsSync('testes/ids-publicados.json'))('mantêm os ids que já estão no progresso salvo', () => {
    const antigos: { itens: string[]; conquistas: string[] } = JSON.parse(readFileSync('testes/ids-publicados.json', 'utf8'))
    expect(antigos.itens.filter((i) => !ITENS.has(i))).toEqual([])
    expect(antigos.conquistas.filter((c) => !CONQUISTAS.some((x) => x.id === c))).toEqual([])
  })
})

describe('simulado e discursiva', () => {
  it('o simulado completo tem 60 questões, 10 de Português e 10 de RLM, e há questões de sobra', () => {
    expect(TRILHAS.reduce((n, t) => n + t.noSimulado, 0)).toBe(60)
    expect(TRILHAS.slice(0, 2).map((t) => t.noSimulado)).toEqual([10, 10])
    for (const t of TRILHAS) expect(t.questoes.length).toBeGreaterThanOrEqual(t.noSimulado * 2)
  })
  it('cada caso vale 40 pontos e a resposta possível cabe em 30 linhas', () => {
    for (const c of CASOS) {
      expect(c.pedidos.reduce((n, p) => n + p.pontos, 0), c.id).toBe(40)
      expect(contarLinhas(c.modelo.join('\n')), c.id).toBeLessThanOrEqual(30)
    }
  })
})

describe('cadernos do Gran', () => {
  it('existem para todas as matérias da objetiva e sempre filtram a FGV, salvo onde ela não tem questão', () => {
    expect(Object.keys(CADERNOS)).toEqual(TRILHAS.map((t) => t.id).filter((id) => id !== 'dc'))
    for (const [id, c] of Object.entries(CADERNOS)) {
      expect(c.assuntos).toMatch(/^\d+(,\d+)*$/)
      expect(linkDoCaderno(id)!.includes('banca=102')).toBe(c.total > 0)
    }
  })
})

it.skipIf(!APK)('o APK é o mesmo que a página de download anuncia', () => {
  expect(statSync(`public/${APK!.arquivo}`).size).toBe(APK!.bytes)
  expect(readFileSync('android/app/build.gradle', 'utf8')).toContain(`versionName '${APK!.versao}'`)
})

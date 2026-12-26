import { describe, expect, it } from 'vitest'
import { trilhaPorId, TRILHAS } from '../src/data/trilhas'
import { DIA, diaLocal } from '../src/dominio/datas'
import { novoPerfil, type EstadoPerfil } from '../src/dominio/estado'
import { ehMinha, itemDe } from '../src/dominio/itens'
import { mesclar, paraNuvem } from '../src/dominio/mesclar'
import { guardarMinhas, lerQuestoes, removerMinha } from '../src/dominio/minhas'
import { cartoes, dificuldades, fasesParaRever } from '../src/dominio/progresso'
import { chaveDasQuestoes, continuar, marcar, respostasCertas, verificar } from '../src/dominio/sessao'
import { iniciarQuestoes, montarTreino, questoesDaTrilha, restantesDoTreino } from '../src/dominio/treino'
import { lerPerfil } from '../src/estado/armazenamento'

const t0 = new Date(2026, 11, 26, 10).getTime()
const pt = trilhaPorId('pt')!
const novo = () => novoPerfil('p', 'Teste', 'coruja', t0)
const responder = (e: EstadoPerfil, chave: string, certo: boolean, t = t0) => {
  const certa = respostasCertas(e.sessoes[chave].fila[0])[0]
  return continuar(verificar(marcar(e, chave, [certo ? certa : certa === 'A' ? 'B' : 'A']), chave, t), chave, t)
}

const DUAS = `Questão 7
O analista leu "E. coli" no laudo.
A respeito disso, assinale a correta.
(A) um
(B) dois,
que continua na linha de baixo
(C) três
(D) quatro
(E) cinco
Gabarito: Letra B
Comentário: porque é dois.
Segue o comentário.

8) Outro enunciado
A
primeira
B
segunda
C
terceira
D
quarta
E
quinta`

describe('questões coladas', () => {
  it('separa enunciado, alternativas, gabarito e comentário', () => {
    const [a, b, ...resto] = lerQuestoes(DUAS)
    expect(resto).toEqual([])
    expect(a.enunciado).toEqual(['O analista leu "E. coli" no laudo.', 'A respeito disso, assinale a correta.'])
    expect(a.alternativas).toEqual(['um', 'dois, que continua na linha de baixo', 'três', 'quatro', 'cinco'])
    expect([a.certa, a.porque]).toEqual(['B', 'porque é dois. Segue o comentário.'])
    expect(b).toEqual({ enunciado: ['Outro enunciado'], alternativas: ['primeira', 'segunda', 'terceira', 'quarta', 'quinta'], certa: null, porque: '' })
  })
  it('usa a lista de gabaritos no fim, pelo número da questão', () => {
    const q = (n: number) => `${n}. Pergunta ${n}?\na) x${n}\nb) y${n}\nc) z${n}\nd) w${n}\ne) v${n}\n`
    const lidas = lerQuestoes(`${q(11)}\n${q(12)}\nGabarito: 11-C, 12-E`)
    expect(lidas.map((l) => l.certa)).toEqual(['C', 'E'])
    expect(lidas[1].alternativas[4]).toBe('v12')
  })
  it('separa questões sem número por linha em branco e ignora texto sem alternativas', () => {
    const q = (n: string) => `Pergunta ${n}?\nA) 1\nB) 2\nC) 3\nD) 4\nE) 5\n`
    expect(lerQuestoes(`${q('um')}\n${q('dois')}`).map((l) => l.enunciado[0])).toEqual(['Pergunta um?', 'Pergunta dois?'])
    expect(lerQuestoes('só um texto\nqualquer')).toEqual([])
    expect(lerQuestoes('')).toEqual([])
  })
  it('gabarito fora das alternativas não vale', () => {
    expect(lerQuestoes('Pergunta?\nA) 1\nB) 2\nGabarito: E')[0].certa).toBeNull()
  })
  it('enunciado com lista numerada não vira outra questão', () => {
    const [q, ...resto] = lerQuestoes('12. Considere:\n1. primeiro item\n2. segundo item\nEstá correto\nA) só 1\nB) só 2\nC) ambos\nD) nenhum\nE) outro\nGabarito: C')
    expect([resto.length, q.enunciado.length, q.certa]).toEqual([0, 4, 'C'])
  })
  it('colar de novo não duplica, e só guarda quem tem gabarito', () => {
    let e = guardarMinhas(novo(), 'pt', lerQuestoes(DUAS), t0)
    e = guardarMinhas(e, 'pt', lerQuestoes(DUAS), t0 + 1)
    expect(Object.keys(e.minhas)).toHaveLength(1)
  })
  it('vêm primeiro no treino, entram na Revisão e somem por completo ao apagar', () => {
    let e = guardarMinhas(novo(), 'pt', lerQuestoes(DUAS), t0)
    const [id] = Object.keys(e.minhas)
    e = iniciarQuestoes(e, pt, 5, t0)
    const chave = chaveDasQuestoes('pt')
    expect(e.sessoes[chave].fila[0]).toBe(id)
    e = responder(e, chave, false)
    expect(cartoes(e).map((c) => c.id)).toEqual([id])
    expect([dificuldades(e), fasesParaRever(e, t0 + 1)]).toEqual([[], []])
    e = removerMinha(e, id)
    expect([e.minhas, e.revisao, e.respostas, e.sessoes]).toEqual([{}, {}, {}, {}])
    expect(questoesDaTrilha(e, pt).some((i) => ehMinha(i.id))).toBe(false)
  })
  it('sobrevivem à leitura do aparelho, e as malformadas são descartadas', () => {
    const e = guardarMinhas(novo(), 'pt', lerQuestoes(DUAS), t0)
    const [id, m] = Object.entries(e.minhas)[0]
    const lido = lerPerfil(JSON.parse(JSON.stringify({ ...e, minhas: { [id]: m, 'meu-x': { trilha: 'pt' }, 'meu-y': { ...m, certa: 'Z' } } })), t0)!
    expect(lido.minhas).toEqual({ [id]: m })
    const { minhas: _, ...antigo } = e
    expect(lerPerfil(JSON.parse(JSON.stringify(antigo)), t0)!.minhas).toEqual({})
  })
  it('nunca vão para a nuvem, e sincronizar não as apaga daqui', () => {
    let e = guardarMinhas(novo(), 'pt', lerQuestoes(DUAS), t0)
    e = responder(iniciarQuestoes(e, pt, 3, t0), chaveDasQuestoes('pt'), false)
    e = { ...e, marcas: { sessoes: { [chaveDasQuestoes('pt')]: t0 } } }
    const doc = paraNuvem(e, 'pc')
    expect(JSON.stringify(doc)).not.toMatch(/meu-|E\. coli/)
    const depois = mesclar(e, doc, 'pc', t0 + 1)
    expect([depois.minhas, depois.revisao, depois.sessoes]).toEqual([e.minhas, e.revisao, e.sessoes])
    const zerado = mesclar(e, { ...doc, perfil: { ...doc.perfil, geracao: 9 } }, 'pc', t0 + 1)
    expect(zerado.minhas).toEqual(e.minhas)
  })
})

describe('treino de questões', () => {
  it('cada resposta conta no plano do dia, uma vez, e o treino pode ser retomado', () => {
    const chave = chaveDasQuestoes('pt')
    let e = iniciarQuestoes(novo(), pt, 3, t0)
    const vidas = e.vidas.quantidade
    e = responder(e, chave, true)
    e = responder(e, chave, false)
    expect(e.plano[`${diaLocal(t0)}/pt`]).toMatchObject({ feitas: 2, certas: 1 })
    expect([e.vidas.quantidade, restantesDoTreino(e, 'pt')]).toEqual([vidas, 1])
    expect(iniciarQuestoes(e, pt, 10, t0)).toBe(e)
    e = responder(e, chave, true)
    expect(e.sessoes[chave].resumo).toMatchObject({ aprovado: true, percentual: 66 })
    expect(restantesDoTreino(e, 'pt')).toBe(0)
  })
  it('não repete questão no mesmo treino e prefere as novas às recém-feitas', () => {
    for (const t of TRILHAS.filter((x) => x.noSimulado)) {
      let e = novo()
      const primeiro = montarTreino(e, t, 5, t0)
      expect(new Set(primeiro).size).toBe(5)
      expect(primeiro.every((id) => itemDe(id).trilha === t && itemDe(id).tipo === 'questao')).toBe(true)
      e = { ...e, respostas: Object.fromEntries(primeiro.map((id) => [id, { tentativas: 1, acertos: 1, ultimaCerta: true, ultimaMarcacao: ['A'], em: t0 }])) }
      if (t.extras.length >= 10) expect(montarTreino(e, t, 5, t0 + DIA).some((id) => primeiro.includes(id))).toBe(false)
    }
  })
  it('poupa as questões de missão ainda não feitas enquanto houver avulsas', () => {
    for (const t of TRILHAS.filter((x) => x.extras.length >= 10)) {
      expect(montarTreino(novo(), t, 10, t0).every((id) => { const i = itemDe(id); return i.tipo === 'questao' && i.avulsa }), t.id).toBe(true)
    }
  })
})

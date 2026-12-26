import { beforeEach, describe, expect, it } from 'vitest'
import { FASES } from '../src/data/trilhas'
import { REGRAS } from '../src/dominio/config'
import { DIA } from '../src/dominio/datas'
import { novoPerfil, type EstadoPerfil } from '../src/dominio/estado'
import { carimbar, iguais, mesclar, paraNuvem, type Documento } from '../src/dominio/mesclar'
import { faseConcluida } from '../src/dominio/progresso'
import { iniciarPlano, registrarQuestoes } from '../src/dominio/plano'
import { avaliarDiscursiva } from '../src/dominio/discursiva'
import * as S from '../src/dominio/sessao'
import { abrirSimulado, encerrarSimulado, mudarSimulado } from '../src/dominio/simulado'

const [F1, F2] = FASES.map((f) => f.id)
const T0 = new Date(2026, 11, 25, 10).getTime()
let t = T0
let nuvem: Documento | null = null

/** Um aparelho com o mesmo ciclo do app: ler, juntar, gravar aqui e gravar lá. */
class Aparelho {
  primeira = true
  p: EstadoPerfil
  constructor(readonly id: string, nome = 'Estudante', base?: EstadoPerfil) { this.p = base ?? novoPerfil(`perfil-${id}`, nome, 'coruja', T0) }
  agir(f: (e: EstadoPerfil) => EstadoPerfil) { t += 1000; const d = f(this.p); if (d !== this.p) this.p = carimbar(this.p, d, t) }
  receber(doc: Documento | null, aberta: string | null = null) {
    if (doc) { this.p = mesclar(this.p, doc, this.id, t, { primeira: this.primeira, aberta }); this.primeira = false }
    else this.p = { ...this.p, porAparelho: this.p.porAparelho ?? {} }
    return JSON.parse(JSON.stringify(paraNuvem(this.p, this.id, doc?.origens))) as Documento
  }
  sinc(aberta: string | null = null) { nuvem = this.receber(nuvem, aberta); this.primeira = false }
  jogar(fase: number, passos = Infinity) {
    const k = S.chaveDaFase(fase)
    this.agir((e) => S.iniciarFase(e, fase, t))
    for (let i = 0; i < passos && !this.p.sessoes[k].resumo; i++) {
      this.agir((e) => S.marcar(e, k, S.respostasCertas(e.sessoes[k].fila[0])))
      this.agir((e) => S.verificar(e, k, t))
      this.agir((e) => S.continuar(e, k, t))
    }
  }
  zerar() { this.p = { ...novoPerfil(this.p.id, this.p.nome, this.p.avatar, t), geracao: ++t } }
}
const semLocal = (a: Aparelho) => { const { id: _, ...r } = paraNuvem(a.p, 'x').perfil; return { ...r, porAparelho: null } }
let pc: Aparelho
let cel: Aparelho
beforeEach(() => { t = T0; nuvem = null; pc = new Aparelho('pc', 'Ana'); cel = new Aparelho('cel') })

describe('sincronização', () => {
  it('celular novo recebe tudo do computador, e nada muda ao repetir', () => {
    pc.jogar(F1); pc.sinc(); cel.sinc()
    expect([cel.p.xp, cel.p.nome, faseConcluida(cel.p, F1), cel.p.id]).toEqual([pc.p.xp, 'Ana', true, 'perfil-cel'])
    pc.sinc()
    const antes = nuvem
    for (let i = 0; i < 3; i++) { cel.sinc(); pc.sinc() }
    expect(iguais(nuvem, antes)).toBe(true)
    expect(semLocal(pc)).toEqual(semLocal(cel))
  })
  it('soma o XP ganho nos dois sem internet, sem contar em dobro', () => {
    pc.jogar(F1); pc.sinc(); cel.sinc()
    const base = pc.p.xp
    pc.jogar(F2); cel.jogar(F1)
    const [a, b] = [pc.p.xp - base, cel.p.xp - base]
    expect(a).toBeGreaterThan(0); expect(b).toBeGreaterThan(0)
    for (let i = 0; i < 3; i++) { pc.sinc(); cel.sinc() }
    expect([pc.p.xp, cel.p.xp]).toEqual([base + a + b, base + a + b])
    expect(faseConcluida(cel.p, F2)).toBe(true)
  })
  it('gravações simultâneas ou perdidas se consertam sozinhas', () => {
    pc.jogar(F1); pc.sinc(); cel.sinc(); pc.sinc()
    const base = pc.p.xp
    pc.jogar(F2); cel.jogar(F1)
    const total = pc.p.xp + cel.p.xp - base
    const lida = nuvem
    const doPc = pc.receber(lida); const doCel = cel.receber(lida)
    nuvem = doPc; nuvem = doCel // o celular grava por cima do computador
    pc.receber(nuvem) // leu, juntou e a gravação falhou
    pc.sinc(); cel.sinc(); pc.sinc()
    expect([pc.p.xp, cel.p.xp]).toEqual([total, total])
    expect(semLocal(pc)).toEqual(semLocal(cel))
  })
  it('fase pela metade continua no outro aparelho e some ao ser concluída', () => {
    pc.jogar(F1, 2); pc.sinc(); cel.sinc()
    const k = S.chaveDaFase(F1)
    expect(cel.p.sessoes[k].resolvidos).toHaveLength(2)
    cel.jogar(F1); cel.sinc(); pc.sinc()
    expect([pc.p.sessoes[k], faseConcluida(pc.p, F1), pc.p.xp]).toEqual([undefined, true, cel.p.xp])
  })
  it('não troca a atividade que está na tela e não paga a mesma fase duas vezes', () => {
    pc.jogar(F1, 2); cel.jogar(F1); cel.sinc()
    const k = S.chaveDaFase(F1)
    pc.sinc(k)
    expect([pc.p.sessoes[k].modo, pc.p.sessoes[k].resolvidos.length]).toEqual(['treino', 2])
    const antes = pc.p.xp
    pc.jogar(F1)
    expect(pc.p.xp - antes).toBeLessThan(REGRAS.xpFaseConcluida)
  })
  it('corações seguem a mudança mais recente', () => {
    pc.sinc(); cel.sinc(); pc.sinc()
    const k = S.chaveDaFase(F1)
    cel.agir((e) => S.iniciarFase(e, F1, t)); cel.agir((e) => S.pular(e, k, t)); cel.sinc(); pc.sinc()
    expect(pc.p.vidas).toEqual(cel.p.vidas)
    expect(pc.p.vidas.quantidade).toBe(4)
  })
  it('zerar vale para todos, mas conectar um aparelho zerado não apaga a nuvem', () => {
    pc.jogar(F1); pc.sinc(); cel.zerar(); cel.sinc()
    expect(cel.p.xp).toBe(pc.p.xp)
    pc.sinc(); pc.zerar(); pc.sinc(); cel.sinc()
    expect([pc.p.xp, cel.p.xp, faseConcluida(cel.p, F1)]).toEqual([0, 0, false])
    cel.jogar(F1); cel.sinc(); pc.sinc()
    expect(pc.p.xp).toBe(cel.p.xp)
  })
  it('progresso levado antes por cópia não dobra o XP ao conectar', () => {
    pc.jogar(F1)
    const copia = new Aparelho('cel', 'Ana', { ...pc.p, marcas: undefined, porAparelho: undefined })
    pc.jogar(F2); pc.sinc(); copia.sinc()
    expect(copia.p.xp).toBe(pc.p.xp)
  })
  it('foto e sons são do aparelho; nome e dias de estudo acompanham', () => {
    pc.agir((e) => ({ ...e, avatar: 'data:image/jpeg;base64,xx', config: { ...e.config, sons: false } }))
    pc.sinc()
    expect(JSON.stringify(nuvem)).not.toContain('data:image')
    t += DIA; cel.jogar(F1); cel.sinc(); pc.sinc()
    expect([cel.p.nome, cel.p.config.sons, pc.p.config.sons, pc.p.avatar.slice(0, 5)]).toEqual(['Ana', true, false, 'data:'])
    expect(pc.p.diasDeEstudo).toEqual(cel.p.diasDeEstudo)
  })
  it('plano, simulados e discursivas se juntam; o simulado aberto fica no aparelho', () => {
    pc.agir((e) => iniciarPlano(e, t)); pc.agir((e) => registrarQuestoes(e, '2026-12-25', 'pt', 10, 7, t)); pc.sinc()
    cel.agir((e) => registrarQuestoes(e, '2026-12-25', 'rl', 5, 5, t))
    cel.agir((e) => abrirSimulado(e, 'curto', t))
    cel.agir((e) => mudarSimulado(e, { respostas: { [e.simuladoAberto!.itens[0]]: 'A' } }))
    cel.agir((e) => encerrarSimulado(e, t))
    cel.agir((e) => avaliarDiscursiva(e, 'ia', 'texto', ['ia-1a'], t))
    cel.agir((e) => abrirSimulado(e, 'curto', t))
    cel.sinc(); pc.sinc(); cel.sinc()
    expect(Object.keys(pc.p.plano).sort()).toEqual(['2026-12-25/pt', '2026-12-25/rl'])
    expect([Object.keys(pc.p.simulados).length, pc.p.discursivas.ia.texto, pc.p.simuladoAberto, cel.p.simuladoAberto === null]).toEqual([1, 'texto', null, false])
    expect([cel.p.planoDesde, cel.p.xp]).toEqual([pc.p.planoDesde, pc.p.xp])
  })
})

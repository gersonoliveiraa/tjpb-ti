import { useMemo, useState } from 'react'
import { CADERNOS, linkDoCaderno } from '../data/gran'
import { nomeDaFase, numeroDaFase, trilhaDe, TRILHAS } from '../data/trilhas'
import type { Fase } from '../data/tipos'
import { REGRAS } from '../dominio/config'
import { diaLocal } from '../dominio/datas'
import { atrasadas, blocoFeito, chaveDoPlano, DIA_DA_PROVA, diasEntre, iniciarPlano, montarPlano, refazerPlano, registrarQuestoes, resumoDaMateria, type BlocoDoDia, type DiaDoPlano, type Extra } from '../dominio/plano'
import { faseConcluida, faseLiberada, fasesConcluidas } from '../dominio/progresso'
import { chaveDaFase, iniciarFase } from '../dominio/sessao'
import { agir, useAgora, usePerfil } from '../estado/loja'
import { abrirTrilha } from '../estado/trilha'
import { irPara } from '../rotas'
import { Barra } from '../componentes/Barra'
import { Icone } from '../componentes/Icone'
import { abrirRevisao, numero } from '../componentes/Indicadores'

const EXTRAS: Record<Extra, { titulo: string; texto: string; rota?: string }> = {
  simulado: { titulo: 'Simulado', texto: 'Faça sem consulta e sem parar.', rota: '/simulado' },
  discursiva: { titulo: 'Estudo de caso', texto: 'Escreva até 30 linhas e avalie.', rota: '/discursiva' },
  revisao: { titulo: 'Revisão', texto: 'Só o que você errou. Nada de conteúdo novo.' },
  descanso: { titulo: 'Véspera', texto: 'Separe documento e caneta azul ou preta. Durma cedo.' },
}
const dataCurta = (dia: string) => { const [a, m, d] = dia.split('-').map(Number); return new Date(a, m - 1, d, 12).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' }).replace('.', '') }

const abrirFase = (f: Fase) => {
  abrirTrilha(trilhaDe(f.id))
  agir((e, t) => iniciarFase(e, f.id, t))
  irPara(`/atividade/${chaveDaFase(f.id)}`)
}

function LinhaDaFase({ f }: { f: Fase }) {
  const e = usePerfil()
  const feita = faseConcluida(e, f.id)
  const livre = faseLiberada(e, f.id)
  return (
    <li className={`tarefa ${feita ? 'feita' : ''}`}>
      <span className="marca">{feita && <Icone nome="check" tamanho={14} />}</span>
      <button disabled={!livre} onClick={() => abrirFase(f)}><b>Fase {numeroDaFase(f.id)}</b> {nomeDaFase(f)}</button>
      {!livre && <Icone nome="cadeado" tamanho={16} />}
    </li>
  )
}

function Questoes({ dia, bloco }: { dia: string; bloco: BlocoDoDia }) {
  const e = usePerfil()
  const r = e.plano[chaveDoPlano(dia, bloco.trilha.id)]
  const [feitas, mudarFeitas] = useState(r ? String(r.feitas) : '')
  const [certas, mudarCertas] = useState(r ? String(r.certas) : '')
  const [aviso, avisar] = useState('')
  const link = linkDoCaderno(bloco.trilha.id)
  const caderno = CADERNOS[bloco.trilha.id]
  const salvar = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (Number(certas) > Number(feitas)) return avisar('As certas não podem passar das feitas.')
    agir((x, t) => registrarQuestoes(x, dia, bloco.trilha.id, Number(feitas), Number(certas), t))
    avisar('Salvo.')
  }
  const n = bloco.questoes
  return (
    <div className="gran">
      <p><b>{r ? `${r.feitas} de ${n}` : n} questões FGV</b>{link && <a href={link} target="_blank" rel="noreferrer">Abrir no Gran <Icone nome="seta" tamanho={14} /></a>}</p>
      {caderno?.aviso && <p className="nota-fonte">{caderno.aviso}</p>}
      <form onSubmit={salvar}>
        <label>Feitas<input type="number" inputMode="numeric" min="0" max="500" value={feitas} onChange={(ev) => { mudarFeitas(ev.target.value); avisar('') }} /></label>
        <label>Certas<input type="number" inputMode="numeric" min="0" max="500" value={certas} onChange={(ev) => { mudarCertas(ev.target.value); avisar('') }} /></label>
        <button className="botao-mini" disabled={feitas === ''}>Anotar</button>
      </form>
      <p role="status" className="nota-fonte">{aviso}</p>
    </div>
  )
}

function Dia({ d, aberto }: { d: DiaDoPlano; aberto: boolean }) {
  const e = usePerfil()
  return (
    <div className="dia">
      {d.extras.map((x) => (
        <button key={x} className="linha linha-link extra" disabled={x === 'descanso'} onClick={() => { if (x === 'revisao') abrirRevisao(); else if (EXTRAS[x].rota) irPara(EXTRAS[x].rota) }}>
          <Icone nome={x === 'simulado' ? 'relogio' : x === 'discursiva' ? 'lapis' : x === 'revisao' ? 'haltere' : 'estrela'} /><span className="linha-corpo"><b>{EXTRAS[x].titulo}</b><small>{EXTRAS[x].texto}</small></span>
        </button>
      ))}
      {d.blocos.map((b) => (
        <section key={b.trilha.id} className={`cartao bloco-dia ${blocoFeito(e, d.dia, b) ? 'feito' : ''}`}>
          <h3>{b.trilha.nome}{blocoFeito(e, d.dia, b) && <span className="verde"><Icone nome="check" /></span>}</h3>
          {b.fases.length > 0 && <ul className="tarefas">{b.fases.map((f) => <LinhaDaFase key={f.id} f={f} />)}</ul>}
          {aberto && b.questoes > 0 && <Questoes key={`${d.dia}${b.trilha.id}`} dia={d.dia} bloco={b} />}
          {!aberto && b.questoes > 0 && <p className="apagado">{b.questoes} questões FGV no Gran</p>}
        </section>
      ))}
    </div>
  )
}

export function Plano() {
  const e = usePerfil()
  const hoje = diaLocal(useAgora(60_000))
  const desde = e.planoDesde ?? hoje
  const plano = useMemo(() => montarPlano(desde, e.config.questoesPorDia), [desde, e.config.questoesPorDia])
  const [confirmando, confirmar] = useState(false)
  const faltam = diasEntre(hoje, DIA_DA_PROVA)
  const doDia = plano.find((d) => d.dia === hoje)
  const pendentes = atrasadas(e, plano, hoje)
  const futuros = plano.filter((d) => d.dia > hoje)
  const passados = plano.filter((d) => d.dia < hoje)
  const trilhas = TRILHAS.filter((t) => t.id in CADERNOS)
  return (
    <div className="pagina">
      <h1>Plano até a prova</h1>
      <section className="cartao destaque-prova">
        <strong className="numerao">{faltam > 0 ? faltam : faltam === 0 ? 'Hoje' : '–'}</strong>
        <div><b>{faltam > 1 ? 'dias para a prova' : faltam === 1 ? 'dia para a prova' : faltam === 0 ? 'é o dia da prova' : 'A prova já passou'}</b>
          <p className="apagado">Domingo, 24/01/2027, das 13h às 18h. Os portões fecham às 12h30.</p></div>
      </section>
      {!e.planoDesde && faltam > 0 && (
        <section className="cartao">
          <h2>Como funciona</h2>
          <p>Cada dia tem três matérias. Em cada uma, você faz as fases do app e depois resolve questões da FGV no Gran, já filtradas. Anote quantas acertou: o plano mostra onde falta treino.</p>
          <button className="botao" onClick={() => agir(iniciarPlano)}>Começar o plano hoje</button>
        </section>
      )}
      <div className="par"><button className="botao botao-discreto" onClick={() => irPara('/simulado')}><Icone nome="relogio" /> Simulados</button><button className="botao botao-discreto" onClick={() => irPara('/discursiva')}><Icone nome="lapis" /> Discursiva</button></div>
      <label className="chave"><span><b>Questões FGV por dia</b><small>Meta somada das matérias do dia.</small></span>
        <select value={e.config.questoesPorDia} onChange={(ev) => { const q = Number(ev.target.value); agir((x) => ({ ...x, config: { ...x.config, questoesPorDia: q } })) }}>{REGRAS.opcoesQuestoesPorDia.map((q) => <option key={q} value={q}>{q}</option>)}</select>
      </label>

      {doDia && <section className="secao"><h2>Hoje, {dataCurta(hoje)}</h2><Dia d={doDia} aberto /></section>}
      {pendentes.length > 0 && (
        <details className="cartao"><summary>{pendentes.length} {pendentes.length === 1 ? 'fase atrasada' : 'fases atrasadas'}</summary>
          <ul className="tarefas">{pendentes.slice(0, 12).map((f) => <LinhaDaFase key={f.id} f={f} />)}</ul>
          {pendentes.length > 12 && <p className="apagado">E mais {pendentes.length - 12}.</p>}
          <button className="botao botao-discreto" onClick={() => confirmar(true)}>Redistribuir a partir de hoje</button>
          {confirmando && <p>O calendário recomeça hoje. Seu progresso não muda. <button className="botao-mini" onClick={() => { agir(refazerPlano); confirmar(false) }}>Redistribuir</button></p>}
        </details>
      )}

      <section className="secao">
        <h2>Questões por matéria</h2>
        <p className="apagado">As questões ficam no Gran e pedem a sua conta. O filtro já vem com a banca FGV, sem anuladas nem desatualizadas. Totais de 25/12/2026.</p>
        <ul className="lista">{trilhas.map((t) => {
          const r = resumoDaMateria(e, t.id, plano)
          return (
            <li key={t.id} className="linha materia">
              <span className="linha-corpo"><b>{t.nome}</b>
                <small>{r.feitas} de {numero(r.meta)} da meta{r.percentual !== null && <> · <span className={r.percentual >= 70 ? 'verde' : 'baixo'}>{r.percentual}% certas</span></>} · {CADERNOS[t.id].total ? `${numero(CADERNOS[t.id].total)} no banco` : 'sem FGV no banco'}</small>
                <Barra valor={(100 * r.feitas) / Math.max(1, r.meta)} rotulo={`Meta de ${t.nome}`} />
                <small>{fasesConcluidas(e, t)} de {t.fases.length} fases do app</small></span>
              <a className="botao-mini" href={linkDoCaderno(t.id)!} target="_blank" rel="noreferrer">Resolver</a>
            </li>
          )
        })}</ul>
        <p className="apagado">Abaixo de 70% de acertos, volte à lição antes de fazer mais questões.</p>
      </section>

      {futuros.length > 0 && <section className="secao"><h2>Próximos dias</h2>{futuros.map((d) => <details key={d.dia} className="cartao dia-futuro"><summary><b>{dataCurta(d.dia)}</b><span>{[...d.blocos.map((b) => b.trilha.curto), ...d.extras.map((x) => EXTRAS[x].titulo)].join(', ')}</span></summary><Dia d={d} aberto={false} /></details>)}</section>}
      {passados.length > 0 && <section className="secao"><h2>Dias anteriores</h2>{passados.reverse().map((d) => <details key={d.dia} className="cartao dia-futuro"><summary><b>{dataCurta(d.dia)}</b><span>{d.blocos.map((b) => b.trilha.curto).join(', ')}</span></summary><Dia d={d} aberto /></details>)}</section>}
      <p className="nota-fonte">O edital não diz quantas questões cada assunto específico terá. O peso de cada matéria aqui é uma estimativa, feita com seis provas de TI da FGV e com o tamanho dos cadernos.</p>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { CADERNOS, linkDoCaderno } from '../data/gran'
import { TRILHAS, type Trilha } from '../data/trilhas'
import { REGRAS } from '../dominio/config'
import { diaLocal } from '../dominio/datas'
import { chaveDoPlano, montarPlano, registrarQuestoes, resumoDaMateria } from '../dominio/plano'
import { chaveDasQuestoes } from '../dominio/sessao'
import { iniciarQuestoes, questoesDaTrilha, restantesDoTreino } from '../dominio/treino'
import { agir, useAgora, usePerfil } from '../estado/loja'
import { irPara } from '../rotas'
import { Barra } from '../componentes/Barra'
import { Icone } from '../componentes/Icone'

export function abrirQuestoes(t: Trilha, quantas: number) {
  agir((e, agora) => iniciarQuestoes(e, t, quantas, agora))
  irPara(`/atividade/${chaveDasQuestoes(t.id)}`)
}

/** Para quem também resolve em outro lugar: corrige o total do dia. */
function DeFora({ hoje }: { hoje: string }) {
  const e = usePerfil()
  const materias = TRILHAS.filter((t) => t.id in CADERNOS)
  const [id, escolher] = useState(materias[0].id)
  const [feitas, mudarFeitas] = useState('')
  const [certas, mudarCertas] = useState('')
  const [aviso, avisar] = useState('')
  const r = e.plano[chaveDoPlano(hoje, id)]
  const somar = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (Number(certas) > Number(feitas)) return avisar('As certas não podem passar das feitas.')
    agir((x, t) => registrarQuestoes(x, hoje, id, (r?.feitas ?? 0) + Number(feitas), (r?.certas ?? 0) + Number(certas), t))
    mudarFeitas(''); mudarCertas(''); avisar('Somado ao placar de hoje.')
  }
  return (
    <details className="cartao">
      <summary>Fez questões fora do app?</summary>
      <p className="apagado">Some aqui para o placar de hoje ficar completo.</p>
      <form className="de-fora" onSubmit={somar}>
        <label className="toda">Matéria<select value={id} onChange={(ev) => { escolher(ev.target.value); avisar('') }}>{materias.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}</select></label>
        <label>Feitas<input type="number" inputMode="numeric" min="0" max="500" value={feitas} onChange={(ev) => { mudarFeitas(ev.target.value); avisar('') }} /></label>
        <label>Certas<input type="number" inputMode="numeric" min="0" max="500" value={certas} onChange={(ev) => { mudarCertas(ev.target.value); avisar('') }} /></label>
        <button className="botao-mini" disabled={!Number(feitas)}>Somar</button>
      </form>
      <p role="status" className="nota-fonte">{aviso}</p>
      <p className="nota-fonte"><a href={linkDoCaderno(id)!} target="_blank" rel="noreferrer">Abrir esta matéria no Gran</a> (opcional, pede a sua conta).</p>
    </details>
  )
}

export function Questoes() {
  const e = usePerfil()
  const hoje = diaLocal(useAgora(60_000))
  const desde = e.planoDesde ?? hoje
  const plano = useMemo(() => montarPlano(desde, e.config.questoesPorDia), [desde, e.config.questoesPorDia])
  const [quantas, mudarQuantas] = useState<number>(REGRAS.tamanhoTreino)
  const minhas = Object.keys(e.minhas).length
  return (
    <div className="pagina">
      <h1>Questões</h1>
      <p>Resolva aqui mesmo, com correção na hora. Cada resposta entra sozinha no seu placar, e o que você errar vai para a Revisão.</p>
      <button className="linha linha-link extra" onClick={() => irPara('/minhas')}>
        <Icone nome="lapis" /><span className="linha-corpo"><b>Minhas questões</b><small>{minhas ? `${minhas} ${minhas === 1 ? 'guardada' : 'guardadas'}. Elas aparecem primeiro no treino.` : 'Cole questões que você já tem e resolva no app.'}</small></span><Icone nome="seta" />
      </button>
      <label className="chave"><span><b>Tamanho do treino</b><small>Questões por vez.</small></span>
        <select value={quantas} onChange={(ev) => mudarQuantas(Number(ev.target.value))}>{REGRAS.opcoesTreino.map((n) => <option key={n} value={n}>{n}</option>)}</select>
      </label>
      <ul className="lista">{TRILHAS.filter((t) => t.id in CADERNOS).map((t) => {
        const r = resumoDaMateria(e, t.id, plano)
        const todas = questoesDaTrilha(e, t)
        const ineditas = todas.filter((i) => !e.respostas[i.id]).length
        const faltam = restantesDoTreino(e, t.id)
        return (
          <li key={t.id} className="linha materia">
            <span className="linha-corpo"><b>{t.nome}</b>
              <small>{r.feitas} de {r.meta} da meta{r.percentual !== null && <> · <span className={r.percentual >= 70 ? 'verde' : 'baixo'}>{r.percentual}% certas</span></>}</small>
              <Barra valor={(100 * r.feitas) / Math.max(1, r.meta)} rotulo={`Meta de ${t.nome}`} />
              <small>{todas.length} no app · {ineditas ? `${ineditas} ainda não vistas` : 'todas já vistas'}</small></span>
            <button className="botao-mini" aria-label={`${faltam ? 'Continuar' : 'Resolver'} ${t.nome}`} onClick={() => abrirQuestoes(t, quantas)}>{faltam ? `Faltam ${faltam}` : 'Resolver'}</button>
          </li>
        )
      })}</ul>
      <p className="apagado">Abaixo de 70% de acertos, volte à lição antes de fazer mais questões.</p>
      <DeFora hoje={hoje} />
    </div>
  )
}

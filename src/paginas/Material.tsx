import { useEffect } from 'react'
import { ITENS_EDITAL } from '../data/edital'
import { faseDaLicao, moduloDe, TRILHAS, type Trilha } from '../data/trilhas'
import { faseConcluida, faseLiberada } from '../dominio/progresso'
import { chaveDaFase, iniciarFase } from '../dominio/sessao'
import { agir, usePerfil } from '../estado/loja'
import { irPara } from '../rotas'
import { Icone } from '../componentes/Icone'
import { MaterialDaLicao } from '../componentes/Material'
import { Voltar } from '../componentes/Voltar'

export function Material({ trilha, numero }: { trilha: Trilha; numero?: number }) {
  const e = usePerfil()
  const l = numero ? trilha.licoes[numero - 1] : undefined
  useEffect(() => { scrollTo({ top: 0, behavior: 'instant' }) }, [trilha, numero])
  if (l) {
    const fase = faseDaLicao(trilha, l.numero)
    const praticar = () => { agir((x, t) => iniciarFase(x, fase.id, t)); irPara(`/atividade/${chaveDaFase(fase.id)}`) }
    return (
      <div className="pagina">
        <Voltar para={`/material/${trilha.id}`} />
        <header><p className="apagado">{trilha.nome} · Lição {l.numero}</p><h1>{l.titulo}</h1></header>
        <p className="etiquetas"><span className={`incidencia incidencia-${l.incidencia === 'média' ? 'media' : l.incidencia}`}>Incidência {l.incidencia}</span>{l.edital.map((c) => <span key={c}>{ITENS_EDITAL.get(c)?.texto}</span>)}</p>
        <section className="cartao"><MaterialDaLicao licao={l} /></section>
        {faseLiberada(e, fase.id) ? <button className="botao" onClick={praticar}>Praticar esta lição</button> : <p className="apagado">Conclua as fases anteriores para liberar os exercícios. O material pode ser lido a qualquer hora.</p>}
        <div className="par">
          {l.numero > 1 && <button className="botao botao-discreto" onClick={() => irPara(`/material/${trilha.id}/${l.numero - 1}`)}>Anterior</button>}
          {l.numero < trilha.licoes.length && <button className="botao botao-discreto" onClick={() => irPara(`/material/${trilha.id}/${l.numero + 1}`)}>Próxima</button>}
        </div>
      </div>
    )
  }
  return (
    <div className="pagina">
      <Voltar para="/" />
      <h1>Material de estudo</h1>
      <nav className="opcoes-lei" aria-label="Escolher a matéria">{TRILHAS.map((t) => <a key={t.id} href={`#/material/${t.id}`} aria-current={t === trilha ? 'page' : undefined}>{t.curto}</a>)}</nav>
      {trilha.modulos.map((m, i) => (
        <section key={m.id} className="secao">
          <h2>{i + 1}. {moduloDe(m.id).titulo}</h2>
          <ul className="lista">{trilha.fases.flatMap((f) => (f.tipo === 'licao' && f.modulo === m.id ? [trilha.licoes[f.licao - 1]] : [])).map((x) => (
            <li key={x.numero}><a className="linha linha-link" href={`#/material/${trilha.id}/${x.numero}`}>
              <span className="linha-corpo"><b>{x.titulo}</b><small>Lição {x.numero} · incidência {x.incidencia}</small></span>
              {faseConcluida(e, faseDaLicao(trilha, x.numero).id) ? <span className="verde"><Icone nome="check" /></span> : <Icone nome="seta" />}
            </a></li>
          ))}</ul>
        </section>
      ))}
    </div>
  )
}

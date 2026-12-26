import { EDITAL } from '../data/edital'
import { faseDaLicao, TRILHAS } from '../data/trilhas'
import { faseConcluida } from '../dominio/progresso'
import { usePerfil } from '../estado/loja'
import { Barra } from '../componentes/Barra'
import { Icone } from '../componentes/Icone'
import { Voltar } from '../componentes/Voltar'

const LICOES = new Map<string, { trilha: (typeof TRILHAS)[number]; numero: number }[]>()
for (const t of TRILHAS) for (const l of t.licoes) for (const c of l.edital) LICOES.set(c, [...(LICOES.get(c) ?? []), { trilha: t, numero: l.numero }])

/** Edital verticalizado: cada item leva às lições que o cobrem. */
export function Edital() {
  const e = usePerfil()
  const feito = (codigo: string) => { const ls = LICOES.get(codigo) ?? []; return ls.length > 0 && ls.every((l) => faseConcluida(e, faseDaLicao(l.trilha, l.numero).id)) }
  const todos = EDITAL.flatMap((b) => b.itens)
  const prontos = todos.filter((i) => feito(i.codigo)).length
  return (
    <div className="pagina">
      <Voltar para="/" />
      <h1>Edital item por item</h1>
      <section className="cartao">
        <p><b>{prontos} de {todos.length} itens estudados.</b> Um item fica pronto quando você conclui todas as lições que tratam dele.</p>
        <div className="cartao-progresso"><Barra valor={(100 * prontos) / todos.length} rotulo="Itens do edital estudados" /></div>
        <p className="apagado">Edital nº 01/2026 do TJPB, retificado. Cargo: Analista Judiciário, TI, Desenvolvimento de Sistemas.</p>
      </section>
      {EDITAL.map((b) => {
        const n = b.itens.filter((i) => feito(i.codigo)).length
        return (
          <details key={b.bloco} className="cartao bloco-edital">
            <summary><span>{b.bloco}<small>{b.peso}</small></span><em>{n}/{b.itens.length}</em></summary>
            <ul>{b.itens.map((i) => (
              <li key={i.codigo} className={feito(i.codigo) ? 'feito' : ''}>
                <span className="marca">{feito(i.codigo) && <Icone nome="check" tamanho={14} />}</span>
                <span>{i.texto}<small>{LICOES.get(i.codigo)?.map((l) => <a key={`${l.trilha.id}${l.numero}`} href={`#/material/${l.trilha.id}/${l.numero}`}>{l.trilha.curto} {l.numero}</a>)}</small></span>
              </li>
            ))}</ul>
          </details>
        )
      })}
    </div>
  )
}

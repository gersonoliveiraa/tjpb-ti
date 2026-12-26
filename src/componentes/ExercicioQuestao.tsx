import type { Questao } from '../data/tipos'
import type { Trilha } from '../data/trilhas'
import type { Correcao, Marcacao } from '../dominio/estado'
import { Icone } from './Icone'
import { Codigo, EmLinha, MaterialDaLicao } from './Material'

export function ExercicioQuestao({ trilha, questao, marcacao, correcao, aoMarcar }: { trilha: Trilha; questao: Questao; marcacao: Marcacao; correcao: Correcao | null; aoMarcar: (m: Marcacao) => void }) {
  const certa = correcao ? trilha.gabarito[questao.numero] : null
  const c = trilha.comentarios[questao.numero]
  return (
    <>
      <article className="cartao cartao-questao">
        <h2 className="etiqueta">{trilha.curto} · {questao.nivel}</h2>
        <p className="origem">Questão inédita, no estilo FGV</p>
        {questao.enunciado.map((p, i) => <p key={i} className="enunciado"><EmLinha texto={p} /></p>)}
        {questao.codigo && <Codigo texto={questao.codigo} />}
        {questao.comando && <p className="enunciado"><EmLinha texto={questao.comando} /></p>}
      </article>
      <div className="alternativas" role="radiogroup" aria-label="Alternativas">
        {questao.alternativas.map((a) => {
          const marcada = marcacao[0] === a.letra
          const estado = certa ? (a.letra === certa ? 'certa' : marcada ? 'errada' : 'neutra') : marcada ? 'marcada' : ''
          return (
            <button key={a.letra} type="button" role="radio" aria-checked={marcada} disabled={correcao !== null} className={`alternativa ${estado}`} onClick={() => aoMarcar([a.letra])}>
              <b className="letra">{estado === 'certa' ? <Icone nome="check" tamanho={18} /> : estado === 'errada' ? <Icone nome="fechar" tamanho={16} /> : a.letra}</b>
              <span className="texto-alternativa"><EmLinha texto={a.texto} negrito={false} /></span>
            </button>
          )
        })}
      </div>
      {correcao && (
        <section className="cartao explicacao">
          <h3>Por que é a letra {certa}</h3>
          <p><EmLinha texto={c.texto} /></p>
          {c.licoes.map((n) => <details key={n}><summary>Rever a lição: {trilha.licoes[n - 1].titulo}</summary><MaterialDaLicao licao={trilha.licoes[n - 1]} /></details>)}
          <p className="nota-fonte">Questão e explicação escritas para este app. Não são da banca.</p>
        </section>
      )}
    </>
  )
}

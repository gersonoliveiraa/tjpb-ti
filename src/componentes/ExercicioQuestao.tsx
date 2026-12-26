import type { Correcao, Marcacao } from '../dominio/estado'
import type { Item } from '../dominio/itens'
import { Icone } from './Icone'
import { Codigo, EmLinha, MaterialDaLicao } from './Material'

export function ExercicioQuestao({ item, marcacao, correcao, aoMarcar }: { item: Item & { tipo: 'questao' }; marcacao: Marcacao; correcao: Correcao | null; aoMarcar: (m: Marcacao) => void }) {
  const { trilha, questao, licoes, porque, minha } = item
  const certa = correcao ? item.certa : null
  return (
    <>
      <article className="cartao cartao-questao">
        <h2 className="etiqueta">{trilha.curto} · {minha ? 'Minhas questões' : questao.nivel}</h2>
        <p className="origem">{minha ? 'Questão que você guardou' : 'Questão inédita, no estilo FGV'}</p>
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
          <p>{porque ? <EmLinha texto={porque} /> : 'Você guardou esta questão sem comentário.'}</p>
          {licoes.map((n) => <details key={n}><summary>Rever a lição: {trilha.licoes[n - 1].titulo}</summary><MaterialDaLicao licao={trilha.licoes[n - 1]} /></details>)}
          {!minha && <p className="nota-fonte">Questão e explicação escritas para este app. Não são da banca.</p>}
        </section>
      )}
    </>
  )
}

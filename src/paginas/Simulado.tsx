import { useEffect, useState } from 'react'
import { trilhaPorId } from '../data/trilhas'
import { LETRAS } from '../data/tipos'
import type { ResultadoSimulado } from '../dominio/estado'
import { itemDe, ITENS } from '../dominio/itens'
import { abrirSimulado, desistirDoSimulado, encerrarSimulado, MINIMO, msRestantes, mudarSimulado, SIMULADOS, type TipoSimulado } from '../dominio/simulado'
import { agir, perfilAtual, useAgora, usePerfil } from '../estado/loja'
import { irPara } from '../rotas'
import { Barra } from '../componentes/Barra'
import { ExercicioQuestao } from '../componentes/ExercicioQuestao'
import { Icone } from '../componentes/Icone'
import { abrirRevisao } from '../componentes/Indicadores'
import { Janela } from '../componentes/Janela'
import { Voltar } from '../componentes/Voltar'

const tempo = (ms: number) => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` }
const minimo = (r: ResultadoSimulado) => Math.ceil(r.total * MINIMO)

/** Tela cheia, sem correção até o fim, como na prova. */
export function SimuladoAberto() {
  const e = usePerfil()
  const agora = useAgora()
  const s = e.simuladoAberto
  const [janela, abrir] = useState<'mapa' | 'entregar' | 'sair' | null>(null)
  const resta = s ? msRestantes(s, agora) : 1
  const entregar = () => {
    const inicio = perfilAtual().simuladoAberto?.inicio
    agir(encerrarSimulado)
    irPara(inicio && perfilAtual().simulados[inicio] ? `/simulado/${inicio}` : '/simulado')
  }
  useEffect(() => { if (s && resta === 0) entregar() }, [resta === 0])
  useEffect(() => { if (!s) irPara('/simulado') }, [Boolean(s)])
  useEffect(() => { document.querySelector('.atividade-corpo')?.scrollTo(0, 0) }, [s?.atual])
  if (!s) return null
  const id = s.itens[s.atual]
  const item = itemDe(id)
  if (item.tipo !== 'questao') return null
  const respondidas = Object.keys(s.respostas).length
  const ir = (n: number) => { agir((x) => mudarSimulado(x, { atual: Math.max(0, Math.min(s.itens.length - 1, n)) })); abrir(null) }
  const marcada = s.marcadas.includes(id)
  return (
    <div className="atividade">
      <header className="atividade-topo">
        <button className="botao-icone" onClick={() => abrir('sair')} aria-label="Sair do simulado"><Icone nome="fechar" tamanho={26} /></button>
        <Barra valor={(100 * respondidas) / s.itens.length} rotulo="Questões respondidas" />
        <span className={`contador ${resta < 600_000 ? 'ind-vida' : ''}`} role="timer" aria-label="Tempo restante"><Icone nome="relogio" tamanho={20} /> {tempo(resta)}</span>
      </header>
      <main className="atividade-corpo">
        <div className="atividade-titulo linha-simulado"><h1>QUESTÃO {s.atual + 1} DE {s.itens.length}</h1><button className={`botao-mini ${marcada ? 'marcada' : ''}`} aria-pressed={marcada} onClick={() => agir((x) => mudarSimulado(x, { marcadas: marcada ? s.marcadas.filter((m) => m !== id) : [...s.marcadas, id] }))}>{marcada ? 'Em dúvida' : 'Marcar dúvida'}</button></div>
        <ExercicioQuestao key={id} trilha={item.trilha} questao={item.questao} marcacao={[(s.respostas[id] as (typeof LETRAS)[number]) ?? null]} correcao={null} aoMarcar={([l]) => agir((x) => mudarSimulado(x, { respostas: { ...s.respostas, [id]: l! } }))} />
      </main>
      <footer className="atividade-rodape"><div className="rodape-conteudo rodape-botoes">
        <button className="botao-texto" disabled={s.atual === 0} onClick={() => ir(s.atual - 1)}>Anterior</button>
        <button className="botao botao-discreto" onClick={() => abrir('mapa')}>Gabarito</button>
        {s.atual < s.itens.length - 1 ? <button className="botao" onClick={() => ir(s.atual + 1)}>Próxima</button> : <button className="botao" onClick={() => abrir('entregar')}>Entregar</button>}
      </div></footer>
      {janela === 'mapa' && <Janela titulo="Cartão de respostas" aoFechar={() => abrir(null)}>
        <ol className="mapa">{s.itens.map((x, i) => <li key={x}><button className={`${s.respostas[x] ? 'cheia' : ''} ${s.marcadas.includes(x) ? 'duvida' : ''} ${i === s.atual ? 'atual' : ''}`} aria-label={`Questão ${i + 1}, ${s.respostas[x] ? `letra ${s.respostas[x]}` : 'em branco'}${s.marcadas.includes(x) ? ', em dúvida' : ''}`} onClick={() => ir(i)}>{i + 1}<b>{s.respostas[x] ?? '–'}</b></button></li>)}</ol>
        <button className="botao" onClick={() => abrir('entregar')}>Entregar a prova</button>
      </Janela>}
      {janela === 'entregar' && <Janela titulo="Entregar a prova?" aoFechar={() => abrir(null)}>
        <p>{respondidas < s.itens.length ? <>Faltam <b>{s.itens.length - respondidas}</b> questões em branco. Na FGV, erro não tira ponto: marque todas.</> : 'Você respondeu a todas as questões.'}</p>
        <button className="botao" onClick={entregar}>Entregar</button><button className="botao botao-discreto" onClick={() => abrir(null)}>Continuar respondendo</button>
      </Janela>}
      {janela === 'sair' && <Janela titulo="Sair do simulado?" aoFechar={() => abrir(null)}>
        <p>As respostas ficam guardadas, mas o relógio continua correndo.</p>
        <button className="botao" onClick={() => abrir(null)}>Continuar</button>
        <button className="botao botao-discreto" onClick={() => irPara('/simulado')}>Sair e voltar depois</button>
        <button className="botao botao-perigo" onClick={() => { agir(desistirDoSimulado); irPara('/simulado') }}>Desistir e descartar</button>
      </Janela>}
    </div>
  )
}

function Resultado({ r }: { r: ResultadoSimulado }) {
  const [so, filtrar] = useState(true)
  const passou = r.certas >= minimo(r)
  const erradas = Object.entries(r.respostas).filter(([id, l]) => { const i = ITENS.get(id); return i?.tipo === 'questao' && i.trilha.gabarito[i.questao.numero] !== l })
  const lista = so ? erradas : Object.entries(r.respostas)
  return (
    <div className="pagina">
      <Voltar para="/simulado" />
      <h1>{SIMULADOS[r.tipo].titulo}</h1>
      <section className="cartao destaque-prova"><strong className="numerao">{r.certas}</strong><div><b>de {r.total} pontos ({Math.floor((100 * r.certas) / r.total)}%)</b><p className={passou ? 'verde' : 'baixo'}>{passou ? 'Acima do mínimo de 60% do edital.' : `Faltaram ${minimo(r) - r.certas} para o mínimo de ${minimo(r)}.`}</p><p className="apagado">Tempo: {tempo(r.fim - r.inicio)}</p></div></section>
      <section className="secao"><h2>Por matéria</h2><ul className="lista">{Object.entries(r.porTrilha).map(([id, p]) => <li key={id} className="linha"><span className="linha-corpo"><b>{trilhaPorId(id)?.nome}</b><Barra valor={(100 * p.certas) / p.total} rotulo={`Acertos em ${trilhaPorId(id)?.nome}`} /></span><strong>{p.certas}/{p.total}</strong></li>)}</ul></section>
      {erradas.length > 0 && <button className="botao" onClick={() => abrirRevisao(erradas.map(([id]) => id).slice(0, 20), 'Erros do simulado')}>Refazer {erradas.length > 20 ? 'os 20 primeiros erros' : erradas.length === 1 ? 'o erro' : `os ${erradas.length} erros`}</button>}
      <section className="secao"><h2>Correção</h2>
        <button className="botao-texto" onClick={() => filtrar(!so)}>{so ? 'Mostrar todas as questões' : 'Mostrar só as erradas'}</button>
        {lista.map(([id, letra]) => {
          const i = ITENS.get(id)
          if (i?.tipo !== 'questao') return null
          const certa = i.trilha.gabarito[i.questao.numero]
          return <details key={id} className="cartao correcao"><summary>{Object.keys(r.respostas).indexOf(id) + 1}. {i.trilha.curto}: {letra === certa ? `certa (${certa})` : `${letra ? `marcou ${letra}` : 'em branco'}, era ${certa}`}</summary>
            <ExercicioQuestao trilha={i.trilha} questao={i.questao} marcacao={[(letra as (typeof LETRAS)[number]) || null]} correcao={{ certo: letra === certa, detalhes: [letra === certa], xp: 0, bonus: 0, perdeuVida: false }} aoMarcar={() => {}} /></details>
        })}
      </section>
    </div>
  )
}

export function Simulado({ qual }: { qual?: string }) {
  const e = usePerfil()
  const r = qual ? e.simulados[qual] : undefined
  if (r) return <Resultado r={r} />
  const feitos = Object.values(e.simulados).sort((a, b) => b.inicio - a.inicio)
  const comecar = (t: TipoSimulado) => { agir((x, agora) => abrirSimulado(x, t, agora)); irPara('/prova') }
  return (
    <div className="pagina">
      <Voltar para="/plano" />
      <h1>Simulados</h1>
      {e.simuladoAberto ? (
        <section className="cartao"><h2>Você tem um simulado em andamento</h2><p>{Object.keys(e.simuladoAberto.respostas).length} de {e.simuladoAberto.itens.length} questões respondidas. O relógio não para.</p><button className="botao" onClick={() => irPara('/prova')}>Continuar</button></section>
      ) : (Object.keys(SIMULADOS) as TipoSimulado[]).map((t) => (
        <section key={t} className="cartao"><h2>{SIMULADOS[t].titulo}</h2><p>{SIMULADOS[t].descricao}</p><button className={`botao ${t === 'curto' ? 'botao-discreto' : ''}`} onClick={() => comecar(t)}>Começar</button></section>
      ))}
      <p className="apagado">A correção só aparece no fim. O que você errar ou deixar em branco vai para a Revisão. A divisão das 40 específicas é uma estimativa: o edital não a define.</p>
      {feitos.length > 0 && <section className="secao"><h2>Resultados</h2><ul className="lista">{feitos.map((x) => <li key={x.inicio}><a className="linha linha-link" href={`#/simulado/${x.inicio}`}><span className="linha-corpo"><b>{SIMULADOS[x.tipo].titulo}</b><small>{new Date(x.inicio).toLocaleDateString('pt-BR')} · {tempo(x.fim - x.inicio)}</small></span><strong className={x.certas >= minimo(x) ? 'verde' : 'baixo'}>{x.certas}/{x.total}</strong></a></li>)}</ul></section>}
    </div>
  )
}

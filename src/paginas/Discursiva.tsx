import { useEffect, useRef, useState } from 'react'
import { CASOS, casoPorId, type Caso } from '../data/casos'
import { avaliarDiscursiva, contarLinhas, notaDoCaso, salvarRascunho } from '../dominio/discursiva'
import { agir, usePerfil } from '../estado/loja'
import { abrirTrilha } from '../estado/trilha'
import { trilhaPorId } from '../data/trilhas'
import { irPara } from '../rotas'
import { Icone } from '../componentes/Icone'
import { Voltar } from '../componentes/Voltar'

function TelaDoCaso({ caso }: { caso: Caso }) {
  const e = usePerfil()
  const salvo = e.discursivas[caso.id]
  const [texto, escrever] = useState(salvo?.texto ?? '')
  const [vendo, ver] = useState(Boolean(salvo?.criterios.length))
  const [marcados, marcar] = useState<string[]>(salvo?.criterios ?? [])
  const [aviso, avisar] = useState('')
  const pendente = useRef<string | null>(null)
  // Grava o rascunho um segundo depois da última tecla e ao sair da tela.
  useEffect(() => {
    if (texto === (salvo?.texto ?? '')) return
    pendente.current = texto
    const t = setTimeout(() => { agir((x, agora) => salvarRascunho(x, caso.id, texto, agora)); pendente.current = null }, 1000)
    return () => clearTimeout(t)
  }, [texto])
  useEffect(() => () => { const p = pendente.current; if (p !== null) agir((x, agora) => salvarRascunho(x, caso.id, p, agora)) }, [])
  const linhas = contarLinhas(texto)
  const nota = notaDoCaso(caso, marcados)
  return (
    <div className="pagina">
      <Voltar para="/discursiva" />
      <header><p className="apagado">Caso {CASOS.indexOf(caso) + 1} · {caso.tema}</p><h1>{caso.titulo}</h1></header>
      <section className="cartao caso">{caso.situacao.map((p) => <p key={p}>{p}</p>)}<p><b>{caso.comando}</b></p><ol className="lista-numerada">{caso.pedidos.map((p) => <li key={p.texto}>{p.texto} <small className="apagado">({p.pontos} pontos)</small></li>)}</ol></section>
      <section className="secao">
        <label className="escrita"><b>Sua resposta</b><textarea value={texto} onChange={(ev) => escrever(ev.target.value)} rows={18} spellCheck lang="pt-BR" placeholder="Apresente o problema, fundamente e proponha a solução." /></label>
        <p className={linhas > 30 ? 'baixo' : 'apagado'}>Cerca de {linhas} de 30 linhas manuscritas. {linhas > 30 && 'Corte: o que passa de 30 não cabe na folha.'}</p>
        <p className="nota-fonte">O cálculo usa 75 letras por linha. O rascunho é salvo sozinho.</p>
      </section>
      {!vendo ? <><button className="botao" disabled={texto.trim().length < 200} onClick={() => ver(true)}>Ver o espelho e avaliar</button>{texto.trim().length < 200 && <p className="apagado">Escreva a sua resposta antes. Comparar depois é o que ensina.</p>}</> : (
        <section className="secao">
          <h2>Avalie a sua resposta</h2>
          <p className="apagado">Marque só o que está escrito de forma clara no seu texto. A FGV corrige por itens, como aqui.</p>
          <ul className="lista">{caso.pedidos.flatMap((p) => p.criterios).map((c) => <li key={c.id}><label className="linha criterio"><input type="checkbox" checked={marcados.includes(c.id)} onChange={() => { marcar(marcados.includes(c.id) ? marcados.filter((x) => x !== c.id) : [...marcados, c.id]); avisar('') }} /><span className="linha-corpo">{c.texto}</span><b>{c.pontos}</b></label></li>)}</ul>
          <p><b>Nota: {nota} de 40.</b> <span className={nota >= 24 ? 'verde' : 'baixo'}>{nota >= 24 ? 'Acima do mínimo de 24.' : 'O mínimo do edital é 24.'}</span></p>
          <button className="botao" onClick={() => { agir((x, t) => avaliarDiscursiva(x, caso.id, texto, marcados, t)); avisar('Avaliação salva.') }} disabled={!marcados.length}>Salvar avaliação</button>
          <p role="status" className="verde">{aviso}</p>
          <details className="cartao" open><summary>Resposta possível</summary><div className="caso">{caso.modelo.map((p) => <p key={p}>{p}</p>)}</div></details>
        </section>
      )}
    </div>
  )
}

export function Discursiva({ id }: { id?: string }) {
  const e = usePerfil()
  const caso = casoPorId(id)
  if (caso) return <TelaDoCaso key={caso.id} caso={caso} />
  return (
    <div className="pagina">
      <Voltar para="/plano" />
      <h1>Prova discursiva</h1>
      <section className="cartao"><p>Um estudo de caso, até 30 linhas, 40 pontos. É preciso fazer 24 para passar, e só são corrigidas as provas até a 100ª posição da ampla concorrência no seu cargo.</p><button className="botao botao-discreto" onClick={() => { abrirTrilha(trilhaPorId('dc')!); irPara('/') }}>Aprender a técnica na trilha</button></section>
      <p className="apagado">Casos escritos para o app, no formato do edital. Não são provas reais. Reserve 60 minutos para cada um.</p>
      <ul className="lista">{CASOS.map((c, i) => {
        const r = e.discursivas[c.id]
        return <li key={c.id}><a className="linha linha-link" href={`#/discursiva/${c.id}`}><span className="linha-corpo"><b>{i + 1}. {c.titulo}</b><small>{c.tema}</small></span>{r?.criterios.length ? <strong className={notaDoCaso(c, r.criterios) >= 24 ? 'verde' : 'baixo'}>{notaDoCaso(c, r.criterios)}/40</strong> : r?.texto ? <small className="apagado">rascunho</small> : <Icone nome="seta" />}</a></li>
      })}</ul>
    </div>
  )
}

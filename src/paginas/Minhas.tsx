import { useState } from 'react'
import { LETRAS, type LetraAlternativa } from '../data/tipos'
import { TRILHAS, trilhaPorId } from '../data/trilhas'
import { guardarMinhas, lerQuestoes, removerMinha, type QuestaoLida } from '../dominio/minhas'
import { chaveDasMinhas } from '../dominio/sessao'
import { iniciarMinhas } from '../dominio/treino'
import { agir, usePerfil } from '../estado/loja'
import { irPara } from '../rotas'
import { Icone } from '../componentes/Icone'
import { Janela } from '../componentes/Janela'
import { Voltar } from '../componentes/Voltar'

const EXEMPLO = `1. Texto da questão, em uma ou mais linhas.
A) primeira alternativa
B) segunda alternativa
C) terceira alternativa
D) quarta alternativa
E) quinta alternativa
Gabarito: C
Comentário: por que é a C (opcional)`

function Colar() {
  const [trilha, escolher] = useState(TRILHAS[0].id)
  const [texto, escrever] = useState('')
  const [lidas, mostrar] = useState<QuestaoLida[] | null>(null)
  const [aviso, avisar] = useState('')
  const separar = () => {
    const l = lerQuestoes(texto)
    mostrar(l.length ? l : null)
    avisar(l.length ? '' : 'Não achei nenhuma questão. Confira se cada alternativa começa em uma linha nova, com a letra na frente.')
  }
  const mudar = (i: number, m: Partial<QuestaoLida>) => mostrar(lidas!.map((q, k) => (k === i ? { ...q, ...m } : q)))
  const semGabarito = lidas?.filter((q) => !q.certa).length ?? 0
  const guardar = () => {
    const n = lidas!.length
    agir((e, t) => guardarMinhas(e, trilha, lidas!, t))
    mostrar(null); escrever('')
    avisar(n === 1 ? '1 questão guardada.' : `${n} questões guardadas.`)
  }
  return (
    <section className="cartao colar">
      <h2>Colar questões</h2>
      <label>Matéria<select value={trilha} onChange={(ev) => escolher(ev.target.value)}>{TRILHAS.filter((t) => t.noSimulado > 0).map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}</select></label>
      {!lidas && <>
        <label>Texto de uma ou mais questões<textarea rows={9} value={texto} placeholder={EXEMPLO} onChange={(ev) => { escrever(ev.target.value); avisar('') }} /></label>
        <button className="botao" disabled={!texto.trim()} onClick={separar}>Separar questões</button>
      </>}
      {lidas && <>
        <p><b>{lidas.length === 1 ? '1 questão encontrada.' : `${lidas.length} questões encontradas.`}</b> {semGabarito > 0 ? `Marque a resposta certa ${semGabarito === 1 ? 'da que está' : `das ${semGabarito} que estão`} sem gabarito.` : 'Confira antes de guardar.'}</p>
        <ol className="lidas">{lidas.map((q, i) => (
          <li key={i} className="cartao">
            <p>{q.enunciado.join(' ')}</p>
            <div role="radiogroup" aria-label={`Resposta certa da questão ${i + 1}`}>{q.alternativas.map((a, k) => (
              <label key={LETRAS[k]} className={q.certa === LETRAS[k] ? 'verde' : ''}><input type="radio" name={`certa-${i}`} checked={q.certa === LETRAS[k]} onChange={() => mudar(i, { certa: LETRAS[k] as LetraAlternativa })} /><b>{LETRAS[k]}</b> {a}</label>
            ))}</div>
            <button className="botao-texto" onClick={() => { const r = lidas.filter((_, k) => k !== i); mostrar(r.length ? r : null) }}>Descartar esta</button>
          </li>
        ))}</ol>
        <button className="botao" disabled={semGabarito > 0} onClick={guardar}>{lidas.length === 1 ? 'Guardar questão' : `Guardar ${lidas.length} questões`}</button>
        <button className="botao botao-discreto" onClick={() => mostrar(null)}>Voltar ao texto</button>
      </>}
      <p role="status" className="nota-fonte">{aviso}</p>
    </section>
  )
}

export function Minhas() {
  const e = usePerfil()
  const [apagar, confirmar] = useState<string | null>(null)
  const todas = Object.entries(e.minhas).sort((a, b) => b[1].em - a[1].em)
  const resolver = (trilha: string, ids: string[]) => {
    agir((x, t) => iniciarMinhas(x, trilhaPorId(trilha)!, ids, t))
    irPara(`/atividade/${chaveDasMinhas(trilha)}`)
  }
  return (
    <div className="pagina">
      <Voltar para="/questoes" />
      <h1>Minhas questões</h1>
      <p>Cole aqui questões que você já tem, do seu material ou de uma prova. O app separa as alternativas, corrige e leva os erros para a Revisão.</p>
      <Colar />
      {TRILHAS.map((t) => {
        const qs = todas.filter(([, q]) => q.trilha === t.id)
        if (!qs.length) return null
        return (
          <section key={t.id} className="secao">
            <h2>{t.nome} <span className="contagem">{qs.length}</span></h2>
            <button className="botao botao-discreto" onClick={() => resolver(t.id, qs.map(([id]) => id).slice(0, 30))}>Resolver {qs.length > 30 ? 'as 30 mais recentes' : qs.length === 1 ? 'esta questão' : `as ${qs.length}`}</button>
            <ul className="lista">{qs.map(([id, q]) => {
              const r = e.respostas[id]
              return (
                <li key={id} className="linha">
                  <span className="linha-corpo"><small className="uma-linha">{q.enunciado.join(' ')}</small><small className={r ? (r.ultimaCerta ? 'verde' : 'baixo') : ''}>{r ? (r.ultimaCerta ? 'Acertou na última vez' : 'Errou na última vez') : 'Ainda não resolvida'}</small></span>
                  <button className="botao-icone" aria-label="Apagar questão" onClick={() => confirmar(id)}><Icone nome="fechar" tamanho={18} /></button>
                </li>
              )
            })}</ul>
          </section>
        )
      })}
      <p className="nota-fonte">Suas questões ficam só neste aparelho. Não vão para a internet nem para o GitHub. Para levar a outro aparelho, exporte o perfil em Ajustes.</p>
      {apagar && e.minhas[apagar] && (
        <Janela titulo="Apagar esta questão?" aoFechar={() => confirmar(null)}>
          <p className="uma-linha">{e.minhas[apagar].enunciado.join(' ')}</p>
          <p>O histórico dela também sai. O placar do plano não muda.</p>
          <button className="botao botao-perigo" onClick={() => { agir((x) => removerMinha(x, apagar)); confirmar(null) }}>Apagar</button>
          <button className="botao botao-discreto" onClick={() => confirmar(null)}>Manter</button>
        </Janela>
      )}
    </div>
  )
}

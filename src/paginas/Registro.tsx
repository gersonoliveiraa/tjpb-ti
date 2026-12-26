import { useMemo } from 'react'
import { EDITAL } from '../data/edital'
import { DIVERGENCIAS, NORMAS, PROVAS } from '../data/fontes'
import { TRILHAS } from '../data/trilhas'
import { conferir } from '../data/validacao'
import { Voltar } from '../componentes/Voltar'

export function Registro() {
  const testes = useMemo(() => {
    const cobertos = new Set(TRILHAS.flatMap((t) => t.licoes.flatMap((l) => l.edital)))
    return {
      trilhas: TRILHAS.map((t) => ({ t, erros: conferir(t) })),
      faltando: EDITAL.flatMap((b) => b.itens).filter((i) => !cobertos.has(i.codigo)).map((i) => i.codigo),
      itens: EDITAL.reduce((n, b) => n + b.itens.length, 0),
    }
  }, [])
  const soma = (f: (t: (typeof TRILHAS)[number]) => number) => TRILHAS.reduce((n, t) => n + f(t), 0).toLocaleString('pt-BR')
  return (
    <div className="pagina">
      <Voltar para="/ajustes" />
      <h1>Fontes e correções</h1>
      <section className="secao cartao">
        <h2>De onde vêm as questões</h2>
        <p>As {soma((t) => t.questoes.length + t.extras.length)} questões e os {soma((t) => t.lacunas.length)} exercícios do app são <b>inéditos</b>. Foram escritos para este cargo, no estilo da FGV, e não são questões de prova.</p>
        <p>As questões do Gran e das provas têm dono e não podem ser copiadas para uma página pública. Se você já tem alguma em mãos, cole em Minhas questões: ela fica só no seu aparelho.</p>
        <p className="apagado">Temas e incidência vêm de seis provas de TI da FGV: {PROVAS.join(', ')}. Erro de conteúdo ainda é possível: na dúvida, vale a norma ou a documentação oficial.</p>
      </section>
      <section className="secao cartao">
        <h2>Edital e normas em vigor</h2>
        {DIVERGENCIAS.map((d) => <div key={d.titulo}><h3>{d.titulo}</h3><p>{d.texto}</p></div>)}
      </section>
      <section className="secao cartao">
        <h2>Textos oficiais</h2>
        <p className="apagado">Os exercícios de “Memorização” repetem o texto oficial, conferido trecho a trecho em 25/12/2026.</p>
        <ul className="conferencia">{NORMAS.map((n) => <li key={n.nome}>{n.url ? <a href={n.url} target="_blank" rel="noreferrer">{n.nome}</a> : n.nome}<br /><small className="apagado">{n.detalhe}</small></li>)}</ul>
      </section>
      <section className="secao cartao">
        <h2>Conferência automática</h2>
        <ul className="conferencia">
          <li className={testes.faltando.length ? 'erro' : 'verde'}>{testes.faltando.length ? `✗ Itens do edital sem lição: ${testes.faltando.join(', ')}` : `✓ ${testes.itens} itens do edital, todos com lição`}</li>
          {testes.trilhas.map(({ t, erros }) => <li key={t.id} className={erros.length ? 'erro' : 'verde'}>{erros.length ? `✗ ${t.nome}: ${erros.join('; ')}` : `✓ ${t.nome}: ${t.licoes.length} lições, ${t.lacunas.length} exercícios, ${t.questoes.length + t.extras.length} questões`}</li>)}
        </ul>
        <p className="apagado">Roda agora, neste aparelho. Confere estrutura, gabarito único por questão, ordem de estudo e resposta exposta. Não substitui a leitura de um professor.</p>
      </section>
    </div>
  )
}

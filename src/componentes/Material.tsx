import type { ReactNode } from 'react'
import type { Licao } from '../data/tipos'

/** Negrito e código dentro de uma linha. */
export function EmLinha({ texto, negrito = true }: { texto: string; negrito?: boolean }) {
  return <>{texto.split(negrito ? /(`[^`]+`|\*\*.+?\*\*)/ : /(`[^`]+`)/).map((p, i) => {
    if (p.length > 2 && p.startsWith('`') && p.endsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>
    if (negrito && p.length > 4 && p.startsWith('**') && p.endsWith('**')) return <strong key={i}><EmLinha texto={p.slice(2, -2)} /></strong>
    return p
  })}</>
}
export const Codigo = ({ texto }: { texto: string }) => <pre className="codigo" tabIndex={0}><code>{texto}</code></pre>

/** Divide a linha da tabela sem quebrar em barras que estejam dentro de código. */
const celulas = (l: string) => (l.trim().replace(/^\||\|$/g, '').match(/(?:`[^`]*`|\\\||[^|])+/g) ?? []).map((c) => c.replace(/\\\|/g, '|').trim())
const TIPOS: [string, RegExp][] = [['ul', /^- /], ['ol', /^\d+\. /], ['tabela', /^\|/], ['destaque', /^> /]]
const tipoDe = (l: string) => TIPOS.find(([, r]) => r.test(l))?.[0] ?? 'p'

/** Mostra o material escrito na marcação de docs/GUIA_DE_CONTEUDO.md. */
export function Marcacao({ texto }: { texto: string }) {
  const linhas = texto.split('\n')
  const blocos: ReactNode[] = []
  for (let i = 0; i < linhas.length;) {
    const l = linhas[i]
    const k = blocos.length
    if (!l.trim()) { i++; continue }
    if (l.startsWith('```')) {
      const fim = linhas.findIndex((x, j) => j > i && x.startsWith('```'))
      const ate = fim < 0 ? linhas.length : fim
      blocos.push(<Codigo key={k} texto={linhas.slice(i + 1, ate).join('\n')} />)
      i = ate + 1
      continue
    }
    if (/^#+ /.test(l)) { blocos.push(<h3 key={k}><EmLinha texto={l.replace(/^#+ /, '')} /></h3>); i++; continue }
    const tipo = tipoDe(l)
    const grupo: string[] = []
    while (i < linhas.length && linhas[i].trim() && !linhas[i].startsWith('```') && !/^#+ /.test(linhas[i]) && tipoDe(linhas[i]) === tipo) grupo.push(linhas[i++])
    if (tipo === 'ul') blocos.push(<ul key={k}>{grupo.map((x, j) => <li key={j}><EmLinha texto={x.slice(2)} /></li>)}</ul>)
    else if (tipo === 'ol') blocos.push(<ol key={k}>{grupo.map((x, j) => <li key={j}><EmLinha texto={x.replace(/^\d+\. /, '')} /></li>)}</ol>)
    else if (tipo === 'destaque') blocos.push(<aside key={k}>{grupo.map((x, j) => <p key={j}><EmLinha texto={x.slice(2)} /></p>)}</aside>)
    else if (tipo === 'tabela') {
      const [topo, ...corpo] = grupo.map(celulas).filter((c) => !c.every((x) => /^:?-+:?$/.test(x)))
      blocos.push(<div key={k} className="tabela" tabIndex={0}><table><thead><tr>{topo.map((c, j) => <th key={j}><EmLinha texto={c} /></th>)}</tr></thead><tbody>{corpo.map((c, j) => <tr key={j}>{c.map((x, n) => <td key={n}><EmLinha texto={x} /></td>)}</tr>)}</tbody></table></div>)
    } else grupo.forEach((x, j) => blocos.push(<p key={`${k}-${j}`}><EmLinha texto={x} /></p>))
  }
  return <div className="material">{blocos}</div>
}

export function MaterialDaLicao({ licao }: { licao: Licao }) {
  return (
    <>
      <Marcacao texto={licao.resumo} />
      {licao.fonte && <p className="nota-fonte">Fonte: <a href={licao.fonte.url} target="_blank" rel="noreferrer">{licao.fonte.nome}</a></p>}
    </>
  )
}

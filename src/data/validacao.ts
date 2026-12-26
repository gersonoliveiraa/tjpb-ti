import type { ConteudoDaTrilha } from './construtor'
import { ITENS_EDITAL } from './edital'
import { respostasDe, textoCompleto, textoVisivel } from './lacunas'
import { LETRAS } from './tipos'

const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const NIVEIS = ['Fácil', 'Médio', 'Difícil']
/** Compara textos oficiais sem depender de espaços e do tipo de hífen, aspas ou ordinal. */
export const normalizar = (s: string) => s.replace(/[–—]/g, '-').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/°/g, 'º').replace(/\s+/g, ' ').trim()

export function conferirEstrutura(t: ConteudoDaTrilha): string[] {
  const erros: string[] = []
  if (t.fases.length > 99 || t.modulos.length > 99) erros.push('Mais de 99 fases: não cabe na faixa de ids')
  for (const m of t.modulos) if (!t.fases.some((f) => f.modulo === m.id && f.tipo === 'licao')) erros.push(`Módulo ${m.titulo}: sem lição`)
  for (const f of t.fases) {
    if (!t.dicas[f.id]?.length) erros.push(`${f.titulo}: sem dica`)
    if (f.rotulo.length > 34) erros.push(`${f.titulo}: rótulo com ${f.rotulo.length} caracteres (máximo 34)`)
  }
  for (const l of t.licoes) {
    if (!l.edital.length) erros.push(`Lição ${l.numero}: sem item do edital`)
    for (const c of l.edital) if (!ITENS_EDITAL.has(c)) erros.push(`Lição ${l.numero}: item ${c} não existe no edital`)
    if (l.resumo.length < 500) erros.push(`Lição ${l.numero}: material curto demais (${l.resumo.length} caracteres)`)
    if ((l.resumo.match(/^```/gm) ?? []).length % 2) erros.push(`Lição ${l.numero}: bloco de código sem fechar`)
  }
  return erros
}

export function conferirQuestoes(t: ConteudoDaTrilha): string[] {
  const erros: string[] = []
  const vistas = new Set<string>()
  for (const q of [...t.questoes, ...t.extras]) {
    const o = `Questão ${q.numero}`
    const textos = q.alternativas.map((a) => a.texto.trim())
    if (textos.length !== 5 || textos.some((x) => !x)) erros.push(`${o}: precisa de 5 alternativas`)
    if (new Set(textos.map((x) => x.toLowerCase())).size !== textos.length) erros.push(`${o}: alternativa repetida`)
    if (!LETRAS.includes(t.gabarito[q.numero])) erros.push(`${o}: sem gabarito`)
    if (t.comentarios[q.numero].texto.length < 120) erros.push(`${o}: explicação curta demais`)
    if (!t.comentarios[q.numero].licoes.length) erros.push(`${o}: sem lição`)
    const chave = normalizar(q.enunciado.join(' ') + (q.codigo ?? '')).toLowerCase()
    if (vistas.has(chave)) erros.push(`${o}: enunciado repetido`)
    vistas.add(chave)
  }
  // Letras equilibradas: ninguém deve acertar chutando sempre a mesma.
  for (const [nome, lista] of [['missões', t.questoes], ['treino', t.extras]] as const) if (lista.length >= 10) for (const l of LETRAS) {
    const n = lista.filter((q) => t.gabarito[q.numero] === l).length / lista.length
    if (n < 0.1 || n > 0.32) erros.push(`Letra ${l} é gabarito de ${Math.round(n * 100)}% das questões de ${nome} (entre 10% e 32%)`)
  }
  // A certa também não pode se entregar pelo tamanho.
  for (const lista of [t.questoes, t.extras]) {
    const maior = lista.filter((q) => {
      const certa = q.alternativas.find((a) => a.letra === t.gabarito[q.numero])!.texto.length
      return q.alternativas.every((a) => a.letra === t.gabarito[q.numero] || a.texto.length < certa * 0.85)
    })
    if (lista.length >= 10 && maior.length / lista.length > 0.25) erros.push(`A certa é bem mais longa que as outras em ${maior.length} questões (máximo 25%): ${maior.map((q) => q.numero).join(', ')}`)
  }
  for (const q of t.extras) for (const l of t.comentarios[q.numero].licoes) if (!t.licoes[l - 1]) erros.push(`Questão ${q.numero}: lição ${l} não existe`)
  return erros
}

/** A questão só cobra lição já estudada e a dificuldade não cai dentro do módulo. */
export function conferirProgressao(t: ConteudoDaTrilha): string[] {
  const erros: string[] = []
  const estudadas = new Set<number>()
  let anterior = { modulo: 0, nivel: 0 }
  for (const f of t.fases) {
    if (f.tipo === 'licao') { estudadas.add(f.licao); continue }
    if (f.questoes.length < 4 || f.questoes.length > 12) erros.push(`${f.titulo}: ${f.questoes.length} questões (de 4 a 12)`)
    for (const q of f.questoes) for (const l of t.comentarios[q].licoes) if (!estudadas.has(l)) erros.push(`Questão ${q} cobra a lição ${l} antes de ela ser estudada`)
    const nivel = NIVEIS.indexOf(f.nivel)
    if (f.modulo === anterior.modulo && nivel < anterior.nivel) erros.push(`${f.titulo}: mais fácil que a missão anterior do módulo`)
    anterior = { modulo: f.modulo, nivel }
  }
  return erros
}

/** Lacunas sem ambiguidade. Os textos oficiais só chegam nos testes; o app não os carrega. */
export function conferirLacunas(t: ConteudoDaTrilha, normas?: Record<string, string>): string[] {
  const erros: string[] = []
  for (const e of t.lacunas) {
    const respostas = respostasDe(e)
    if (!respostas.length) erros.push(`${e.id}: sem lacuna`)
    if (respostas.length > 5) erros.push(`${e.id}: mais de 5 lacunas`)
    if (e.distratores.length < 3) erros.push(`${e.id}: menos de 3 distratores`)
    if (respostas.length + e.distratores.length > 9) erros.push(`${e.id}: mais de 9 opções`)
    const opcoes = [...respostas, ...e.distratores]
    if (new Set(opcoes).size !== opcoes.length) erros.push(`${e.id}: opção repetida`)
    for (const o of opcoes) if (o.length > 60) erros.push(`${e.id}: opção longa demais: ${o}`)
    if (!e.codigo) for (const r of respostas) {
      const re = new RegExp(`(?<![\\p{L}\\d])${escapar(r)}(?![\\p{L}\\d])`, 'iu')
      if (re.test(textoVisivel(e))) erros.push(`${e.id}: "${r}" aparece no texto visível`)
      if (re.test(e.dispositivo)) erros.push(`${e.id}: "${r}" aparece no título`)
    }
    if (e.tipo === 'literal' && normas) {
      const oficial = normas[e.norma!]
      if (!oficial) { erros.push(`${e.id}: norma ${e.norma} sem arquivo em fontes/leis`); continue }
      for (const p of textoCompleto(e).split('\n')) if (!oficial.includes(normalizar(p))) erros.push(`${e.id}: difere do texto oficial → ${p}`)
    }
  }
  for (const l of t.licoes) {
    const n = t.lacunas.filter((e) => e.licao === l.numero).length
    if (n < 4 || n > 9) erros.push(`Lição ${l.numero}: ${n} exercícios (de 4 a 9)`)
  }
  return erros
}

export const conferir = (t: ConteudoDaTrilha, normas?: Record<string, string>) => [conferirEstrutura(t), conferirQuestoes(t), conferirProgressao(t), conferirLacunas(t, normas)].flat()

/** Confere uma ou mais trilhas: npm run conferir -- pt bd */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { montar } from '../src/data/construtor'
import { TREINO } from '../src/data/treino'
import { EDITAL } from '../src/data/edital'
import { conferir, normalizar } from '../src/data/validacao'

const normas = Object.fromEntries(readdirSync('fontes/leis').filter((n) => n.endsWith('.txt')).map((n) => [n.slice(0, -4), normalizar(readFileSync(`fontes/leis/${n}`, 'utf8'))]))
const ids = process.argv.slice(2).filter((a) => /^[a-z]{2}$/.test(a))
let falhas = 0
for (const id of ids) {
  if (!existsSync(`src/data/conteudo/${id}.ts`)) { console.log(`${id}: arquivo ausente`); falhas++; continue }
  const t = montar((await import(`../src/data/conteudo/${id}.ts`)).default, 100, TREINO[id])
  const erros = conferir(t, normas)
  const cobertos = new Set(t.licoes.flatMap((l) => l.edital))
  const bloco = EDITAL.find((b) => b.itens[0].codigo.toLowerCase().startsWith(id))
  const faltam = bloco?.itens.filter((i) => !cobertos.has(i.codigo)).map((i) => `${i.codigo} ${i.texto}`) ?? []
  falhas += erros.length + faltam.length
  console.log(`\n${id}: ${t.modulos.length} módulos, ${t.licoes.length} lições, ${t.lacunas.length} exercícios, ${t.fases.length - t.licoes.length} missões, ${t.questoes.length} questões de missão, ${t.extras.length} de treino`)
  console.log('gabarito do treino:', t.extras.map((q) => t.gabarito[q.numero]).reduce<Record<string, number>>((a, l) => ({ ...a, [l]: (a[l] ?? 0) + 1 }), {}))
  erros.forEach((e) => console.log('  ✗', e))
  faltam.forEach((e) => console.log('  ✗ edital sem lição:', e))
  if (!erros.length && !faltam.length) console.log('  ✓ sem erros')
}
process.exit(falhas ? 1 : 0)

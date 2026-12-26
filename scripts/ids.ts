// Grava os ids que já podem estar no progresso de quem estuda. Rode depois de publicar conteúdo novo.
import { writeFileSync } from 'node:fs'
import { CONQUISTAS } from '../src/dominio/conquistas'
import { ITENS } from '../src/dominio/itens'

writeFileSync('testes/ids-publicados.json', JSON.stringify({ itens: [...ITENS.keys()], conquistas: CONQUISTAS.map((c) => c.id) }))

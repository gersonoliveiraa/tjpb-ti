import type { TreinoEscrito } from '../construtor'
import pt from './pt'
import rl from './rl'
import ft from './ft'
import es from './es'
import sd from './sd'
import ar from './ar'
import pg from './pg'
import mb from './mb'
import bd from './bd'
import dv from './dv'
import ia from './ia'
import sg from './sg'
import gr from './gr'
import ux from './ux'

/** Questões avulsas do treino do dia, por trilha. A Prova Discursiva não tem. */
export const TREINO: Record<string, TreinoEscrito[]> = { pt, rl, ft, es, sd, ar, pg, mb, bd, dv, ia, sg, gr, ux }

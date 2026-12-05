import type { Exercise } from '../../exercises'
import { QUESTIONS_G01 } from './g01'
import { QUESTIONS_G02 } from './g02'
import { QUESTIONS_G03 } from './g03'
import { QUESTIONS_G04 } from './g04'
import { QUESTIONS_G05 } from './g05'
import { QUESTIONS_G06 } from './g06'
import { QUESTIONS_G07 } from './g07'
import { QUESTIONS_G08 } from './g08'
import { QUESTIONS_G09 } from './g09'
import { QUESTIONS_G10 } from './g10'
import { QUESTIONS_G11 } from './g11'
import { QUESTIONS_G12 } from './g12'
import { QUESTIONS_G13 } from './g13'
import { QUESTIONS_G14 } from './g14'

/**
 * Questões da versão 2 (a partir de 7/12): substituem todas as questões da aula de cada tarefa
 * (nas práticas, as questões oficiais continuam e estas completam 5 fáceis, 5 médias e 2 difíceis).
 */
export const QUESTIONS_V2: Record<string, Exercise[]> = {
  ...QUESTIONS_G01,
  ...QUESTIONS_G02,
  ...QUESTIONS_G03,
  ...QUESTIONS_G04,
  ...QUESTIONS_G05,
  ...QUESTIONS_G06,
  ...QUESTIONS_G07,
  ...QUESTIONS_G08,
  ...QUESTIONS_G09,
  ...QUESTIONS_G10,
  ...QUESTIONS_G11,
  ...QUESTIONS_G12,
  ...QUESTIONS_G13,
  ...QUESTIONS_G14,
}

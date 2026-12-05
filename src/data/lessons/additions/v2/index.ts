import type { Block } from '../../../../domain/lesson'
import { ADDITIONS_G01 } from './g01'
import { ADDITIONS_G02 } from './g02'
import { ADDITIONS_G03 } from './g03'
import { ADDITIONS_G04 } from './g04'
import { ADDITIONS_G05 } from './g05'
import { ADDITIONS_G06 } from './g06'
import { ADDITIONS_G07 } from './g07'
import { ADDITIONS_G08 } from './g08'
import { ADDITIONS_G09 } from './g09'
import { ADDITIONS_G10 } from './g10'
import { ADDITIONS_G11 } from './g11'
import { ADDITIONS_G12 } from './g12'
import { ADDITIONS_G13 } from './g13'
import { ADDITIONS_G14 } from './g14'

/** Complementos de aula que acompanham as questões da versão 2. */
export const ADDITIONS_V2: Record<string, Block[]> = {
  ...ADDITIONS_G01,
  ...ADDITIONS_G02,
  ...ADDITIONS_G03,
  ...ADDITIONS_G04,
  ...ADDITIONS_G05,
  ...ADDITIONS_G06,
  ...ADDITIONS_G07,
  ...ADDITIONS_G08,
  ...ADDITIONS_G09,
  ...ADDITIONS_G10,
  ...ADDITIONS_G11,
  ...ADDITIONS_G12,
  ...ADDITIONS_G13,
  ...ADDITIONS_G14,
}

import type { Block } from '../../../../domain/lesson'
import { call, h, list, math, p } from '../b'

/** Complementos de aula para as questões novas do grupo g01. */
export const ADDITIONS_G01: Record<string, Block[]> = {
  'quimica-pratica-1': [
    h('Mais três lembretes para as questões extras'),
    list([
      '**Mudança de estado não quebra moléculas:** quando a água evapora, as moléculas de $H_2O$ continuam inteiras; só aumentam a distância e a agitação entre elas.',
      '**Metal ou ametal?** São metais, por exemplo, Na, K, Ca, Mg, Fe e Al; são ametais H, C, N, O, S e Cl. Metal + ametal: ligação iônica (NaCl, KCl). Ametal + ametal: ligação covalente ($H_2O$, $CO_2$).',
      '**Massa molar** é a soma das massas atômicas de todos os átomos da fórmula: $M(H_2O) = 2\\cdot 1 + 16 = 18$ g/mol. Parênteses multiplicam tudo o que está dentro: em $Mg(OH)_2$ há 2 O e 2 H.',
    ]),
    p('Do pH volta-se à concentração com a operação inversa do logaritmo:'),
    math('[H^+] = 10^{-pH} \\quad (pH = 4 \\Rightarrow [H^+] = 10^{-4}\\ \\text{mol/L})'),
  ],
  'matematica-7': [
    h('Algoritmo da divisão e combinações das raízes'),
    p('Toda divisão de polinômios obedece à mesma relação da divisão de números inteiros (dividendo = divisor × quociente + resto):'),
    math('P(x) = D(x)\\cdot Q(x) + R(x)'),
    call('exemplo', 'Dividindo $P(x)$ por $x - 1$, obteve-se quociente $x + 4$ e resto $2$. Então $P(x) = (x-1)(x+4) + 2 = x^2 + 3x - 2$, e, por exemplo, $P(0) = (-1)\\cdot 4 + 2 = -2$. Você pode calcular valores de $P$ direto pela relação, sem expandir.'),
    p('Com as relações de Girard dá para calcular expressões com as raízes $r, s, t$ **sem descobrir as raízes**. Uma das mais cobradas é a soma dos inversos: reduza ao mesmo denominador.'),
    math('\\dfrac{1}{r} + \\dfrac{1}{s} + \\dfrac{1}{t} = \\dfrac{st + rt + rs}{rst} = \\dfrac{\\text{soma dos produtos dois a dois}}{\\text{produto das raízes}}'),
  ],
}

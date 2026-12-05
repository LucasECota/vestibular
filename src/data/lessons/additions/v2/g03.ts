import type { Block } from '../../../../domain/lesson'
import { call, h, list, math, p } from '../b'

/** Complementos de aula para as questões novas do grupo g03. */
export const ADDITIONS_G03: Record<string, Block[]> = {
  'matematica-8': [
    h('4. Porcentagens e problemas com PG e PA'),
    p('**Aumentos e descontos percentuais repetidos formam uma PG.** Aumentar $i\\%$ a cada período é multiplicar por $q = 1 + i$; perder $i\\%$ é multiplicar por $q = 1 - i$.'),
    math('M_n = C \\cdot (1 + i)^n \\qquad V_n = V_0 \\cdot (1 - i)^n'),
    list([
      'Juros compostos de 5% ao mês: razão $q = 1{,}05$. Depois de 2 meses, um capital de 1 000 reais vira $1000 \\cdot 1{,}05^2 = 1102{,}50$ reais.',
      'Juros **simples** somam sempre o mesmo valor por período: formam uma PA, e não uma PG.',
      'Desvalorização de 10% ao ano: razão $q = 0{,}9$; cada ano vale 90% do ano anterior (e não do valor inicial).',
    ]),
    p('**Pontos igualmente espaçados:** se há $k$ pontos novos entre dois extremos, a PA completa tem $k + 2$ termos e $k + 1$ intervalos. Conte os intervalos, e não os pontos, para achar a razão.'),
    call('dica', 'Em problemas de ida e volta (algo que desce e sobe, vai e volta), monte uma PG para cada sentido e some as duas, verificando qual é o primeiro termo de cada uma.'),
    p('**PA com geometria (triângulo retângulo):** no triângulo retângulo, o maior lado é a **hipotenusa** $a$, e os outros dois são os **catetos** $b$ e $c$. Vale o **teorema de Pitágoras**, e a área é metade do produto dos catetos:'),
    math('a^2 = b^2 + c^2 \\qquad A = \\dfrac{b \\cdot c}{2}'),
    call('exemplo', 'Os lados de um triângulo retângulo estão em PA e o perímetro é 24. Chame os lados de $x - r$, $x$ e $x + r$: $3x = 24$, então $x = 8$. A hipotenusa é o maior, $8 + r$: $(8 - r)^2 + 8^2 = (8 + r)^2$ dá $64 = 32r$, logo $r = 2$. Os lados são 6, 8 e 10 (o famoso 3, 4, 5 dobrado), e a área é $6 \\cdot 8 / 2 = 24$.'),
  ],
  'biologia-pratica-1': [
    call('dica', 'A pele dos anfíbios é fina, úmida e **permeável**: por ela passam gases (respiração cutânea) e também água e substâncias dissolvidas. Por isso agrotóxicos, metais e esgoto da água entram com facilidade no corpo do animal. Além disso, a maioria passa a fase de girino na água. Sapos e rãs são, então, muito sensíveis à poluição e servem como **bioindicadores** da qualidade ambiental: o sumiço deles de uma lagoa é sinal de alerta.', 'Anfíbios como bioindicadores'),
  ],
}

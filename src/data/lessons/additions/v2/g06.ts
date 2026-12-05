import type { Block } from '../../../../domain/lesson'
import { call, h, list, math, p, table } from '../b'

/** Complementos de aula para as questões novas do grupo g06. */
export const ADDITIONS_G06: Record<string, Block[]> = {
  'ingles-5': [
    h('6. Idioms em tirinhas'),
    p('Muitas tirinhas fazem humor com **idioms** (expressões fixas): o personagem entende a expressão ao pé da letra, e a graça está na diferença entre o sentido literal e o sentido real.'),
    table(
      ['Idiom', 'Sentido literal', 'Sentido real'],
      [
        ["It's raining cats and dogs", 'Está chovendo gatos e cachorros', 'Está chovendo muito'],
        ['Break a leg!', 'Quebre uma perna!', 'Boa sorte! (antes de uma apresentação)'],
        ["It's a piece of cake", 'É um pedaço de bolo', 'É muito fácil'],
        ['Once in a blue moon', 'Uma vez numa lua azul', 'Raramente'],
      ],
    ),
    h('7. Palavras frequentes em notícias ambientais'),
    list([
      '**according to** = de acordo com (indica a fonte)',
      '**heatwave** = onda de calor; **drought** = seca; **flood** = enchente',
      '**sewage** = esgoto; **samples** = amostras; **waste** = lixo, resíduo',
      '**avoid** = evitar; **outdoor** = ao ar livre; **ban** = proibir',
      '**main** = principal; **only** = apenas, único; **needed** = necessário',
    ]),
    call('dica', 'Em textos científicos, diferencie certeza de hipótese: *found* e *shows* apresentam resultados; *suggests* e *may* indicam possibilidade, e não prova definitiva.'),
  ],
  'matematica-11': [
    h('6. Posição de um ponto e de uma reta em relação à circunferência'),
    p('Compare uma **distância** com o **raio** $r$. Para um ponto $P$, calcule a distância $d$ de $P$ ao centro (ou substitua $P$ na equação e compare com $r^2$):'),
    table(
      ['Situação', 'Ponto P', 'Reta s (d = distância do centro à reta)'],
      [
        ['$d < r$', 'interno (dentro)', 'secante: corta a circunferência em 2 pontos'],
        ['$d = r$', 'pertence à circunferência', 'tangente: toca em 1 ponto'],
        ['$d > r$', 'externo (fora)', 'externa: não toca a circunferência'],
      ],
    ),
    math('d_{C,s} = \\dfrac{|a\\,x_C + b\\,y_C + c|}{\\sqrt{a^2+b^2}}'),
    call('exemplo', 'Circunferência de centro $(0,0)$ e raio $2$ e reta $x + y - 4 = 0$: $d = \\dfrac{|0+0-4|}{\\sqrt{2}} = 2\\sqrt{2} \\approx 2{,}8 > 2$, então a reta é externa.'),
    p('Se uma reta horizontal $y = b$ passa pelo centro $(a, b)$, ela corta a circunferência nos pontos $(a - r,\\ b)$ e $(a + r,\\ b)$, nas pontas de um diâmetro.'),
  ],
}

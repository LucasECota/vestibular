import type { Block } from '../../../../domain/lesson'
import { call, h, list, p, table } from '../b'

/** Complementos de aula para as questões novas do grupo g08. */
export const ADDITIONS_G08: Record<string, Block[]> = {
  'matematica-12': [
    h('7. Quadrantes, ângulos obtusos e equações com cosseno'),
    table(
      ['Quadrante', 'Ângulos', 'sen', 'cos'],
      [
        ['1º', 'entre 0° e 90°', '+', '+'],
        ['2º', 'entre 90° e 180°', '+', '−'],
        ['3º', 'entre 180° e 270°', '−', '−'],
        ['4º', 'entre 270° e 360°', '−', '+'],
      ],
    ),
    p('**Ângulo obtuso (entre 90° e 180°):** $\\text{sen}(180^\\circ-\\theta)=\\text{sen}\\,\\theta$ e $\\cos(180^\\circ-\\theta)=-\\cos\\theta$. Por exemplo, $\\cos 150^\\circ=-\\cos 30^\\circ=-\\tfrac{\\sqrt3}{2}$. Isso é importante na lei dos cossenos: com um ângulo obtuso, o termo $-2bc\\cos A$ fica **positivo**.'),
    p('**Equação $\\cos x = c$** (com $0<c<1$): há duas soluções em $[0,2\\pi)$, uma no 1º quadrante ($x_1$) e outra no 4º, dada por $2\\pi - x_1$ (e não por $\\pi - x_1$, que é a regra do seno). Por exemplo, $\\cos x = \\tfrac{\\sqrt2}{2}$ dá $x=\\tfrac{\\pi}{4}$ ou $x=\\tfrac{7\\pi}{4}$.'),
    call('atencao', 'Valores máximo e mínimo: como seno e cosseno variam entre −1 e 1, uma expressão como $a + b\\,\\text{sen}\\,x$ (com $b>0$) vai de $a-b$ até $a+b$.'),
  ],
  'matematica-pratica-2': [
    h('Complemento: Sarrus e aumentos percentuais'),
    list([
      '**Regra de Sarrus (3×3):** repita as duas primeiras colunas à direita da matriz. Some os produtos das três diagonais que descem para a direita (principais) e **subtraia** a soma dos produtos das três diagonais que descem para a esquerda (secundárias).',
      '**Aumento ou desconto percentual:** um acréscimo de $p\\%$ multiplica o valor por $(1+\\tfrac{p}{100})$; um desconto de $p\\%$, por $(1-\\tfrac{p}{100})$. Ex.: R$ 200 com aumento de 10% vira $1{,}10\\cdot 200 = 220$.',
      '**Anagramas com uma letra fixa:** fixe a letra no lugar pedido e conte apenas as permutações das letras que sobraram (dividindo pelas repetições que restarem).',
    ]),
    call('exemplo', 'Linhas (1, 0, 2), (3, 1, 0), (0, 1, 1). Principais: $1\\cdot1\\cdot1 + 0\\cdot0\\cdot0 + 2\\cdot3\\cdot1 = 7$. Secundárias: $2\\cdot1\\cdot0 + 1\\cdot0\\cdot1 + 0\\cdot3\\cdot1 = 0$. $\\det = 7 - 0 = 7$.', 'Sarrus passo a passo'),
  ],
}

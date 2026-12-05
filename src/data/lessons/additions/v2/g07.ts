import type { Block } from '../../../../domain/lesson'
import { call, h, list, p } from '../b'

/** Complementos de aula para as questões novas do grupo g07. */
export const ADDITIONS_G07: Record<string, Block[]> = {
  'fisica-6': [
    h('Refração: o que muda e o que não muda'),
    p('Quando uma onda passa de um meio para outro, a **frequência não muda**: ela é definida pela fonte que produziu a onda. O que muda é a **velocidade** e, junto com ela, o **comprimento de onda**, já que $\\lambda = \\dfrac{v}{f}$. Se a velocidade aumenta, o comprimento de onda aumenta na mesma proporção, e vice-versa.'),
    list([
      'O som é mais rápido na água (cerca de 1 500 m/s) do que no ar (cerca de 340 m/s); por isso, para a mesma frequência, seu comprimento de onda é maior na água.',
      'O ouvido humano percebe sons de cerca de 20 Hz a 20 000 Hz. Acima disso está o **ultrassom**, usado por morcegos, golfinhos, sonares e exames médicos.',
      'O **sonar** de barcos mede profundidades pelo eco no fundo, com a mesma conta do eco: $d = \\dfrac{v\\cdot t}{2}$, usando a velocidade do som na água.',
    ]),
  ],
  'biologia-6': [
    h('Detalhes que ajudam a responder'),
    list([
      '**Bile:** produzida pelo fígado e **armazenada na vesícula biliar**, que a libera no intestino quando comemos alimentos gordurosos.',
      '**Insulina e glucagon** são produzidos pelo **pâncreas** (nas ilhotas pancreáticas). Depois das refeições, a insulina baixa a glicose; no jejum, o glucagon faz o fígado liberar glicose para o sangue.',
      '**Ato reflexo:** o estímulo chega à **medula espinhal**, que manda a resposta direto ao músculo, sem esperar o encéfalo. Por isso é rápido e involuntário (você tira a mão antes de sentir dor).',
      '**Rins e água:** quando falta água no corpo (calor, suor, pouca ingestão), o **hormônio antidiurético (ADH)** faz os néfrons reabsorverem mais água. A urina sai em menor volume e mais concentrada (mais escura).',
    ]),
    h('O caminho do sangue no coração'),
    p('O sangue sempre passa do **átrio** para o **ventrículo** do mesmo lado. Lado direito: sangue pobre em O₂ chega do corpo pelas **veias cavas** ao átrio direito, passa ao ventrículo direito e segue pelas **artérias pulmonares** até os pulmões. Lado esquerdo: o sangue oxigenado volta dos pulmões pelas **veias pulmonares** ao átrio esquerdo, passa ao ventrículo esquerdo e sai pela **aorta** para as artérias do corpo.'),
  ],
  'quimica-6': [
    h('Pilha de Daniell por dentro'),
    list([
      '**Zinco (ânodo, polo −):** Zn → Zn²⁺ + 2e⁻. A placa se desgasta (**perde massa**) e a solução fica com mais Zn²⁺.',
      '**Cobre (cátodo, polo +):** Cu²⁺ + 2e⁻ → Cu. O cobre metálico se deposita na placa (**ganha massa**) e a solução perde Cu²⁺ (fica menos azul).',
      'Os **elétrons** caminham pelo fio externo **do ânodo para o cátodo** (do zinco para o cobre). A **ponte salina** fecha o circuito, equilibrando as cargas das soluções.',
    ]),
    h('Acidificação dos oceanos'),
    p('Parte do CO₂ emitido pela queima de combustíveis fósseis se dissolve no mar: $CO_2 + H_2O \\rightleftharpoons H_2CO_3 \\rightleftharpoons H^+ + HCO_3^-$. Com mais CO₂ (um reagente), o equilíbrio se desloca para a direita (Le Chatelier), aumenta a concentração de H⁺ e o pH diminui. Isso prejudica corais e moluscos, que constroem conchas e esqueletos de carbonato de cálcio. A água do mar tem pH em torno de 8,1: a "acidificação" quer dizer que esse pH está caindo, mas a água continua básica.'),
    call('atencao', 'A 25 °C, pH menor que 7 é ácido, igual a 7 é neutro e maior que 7 é básico. Uma solução cujo pH cai de 8,2 para 8,1 ficou **menos básica**, mas ainda não é ácida. Para neutralizar um efluente básico, adiciona-se ácido: o H⁺ reage com o OH⁻ formando água, e o pH desce.', 'pH caindo não é o mesmo que meio ácido'),
  ],
}

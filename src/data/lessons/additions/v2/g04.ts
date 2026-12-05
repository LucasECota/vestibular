import type { Block } from '../../../../domain/lesson'
import { call, h, list, math, p, table } from '../b'

/** Complementos de aula para as questões novas do grupo g04. */
export const ADDITIONS_G04: Record<string, Block[]> = {
  'matematica-9': [
    h('6. Polígonos regulares, trapézio isósceles e escalas'),
    p('Em um **polígono regular** todos os lados e todos os ângulos internos são iguais. Cada ângulo interno é a soma dividida pelo número de lados: $a_i = \\dfrac{(n-2)\\cdot 180^\\circ}{n}$. Já os ângulos **externos** de qualquer polígono somam $360^\\circ$.'),
    p('**Altura do trapézio isósceles:** a diferença entre as bases se divide igualmente nos dois lados. Cada "sobra" $\\dfrac{B-b}{2}$ forma, com a altura e o lado inclinado, um triângulo retângulo em que o lado inclinado é a hipotenusa. Use Pitágoras para achar $h$.'),
    table(['Unidade', 'Equivale a'], [
      ['1 m', '100 cm'],
      ['1 m²', '$100 \\cdot 100 = 10\\,000$ cm²'],
      ['1 km²', '$1\\,000\\,000$ m²'],
      ['1 hectare (ha)', '$10\\,000$ m²'],
    ]),
    p('**Escala** de mapas e plantas: na escala $1 : k$, cada medida de comprimento real é $k$ vezes a do desenho, e cada **área** real é $k^2$ vezes a do desenho. Depois converta a unidade de área com a tabela acima.'),
    call('atencao', 'Em unidades de área, o fator de conversão também fica ao quadrado: como 1 m = 100 cm, 1 m² = 10 000 cm² (e não 100 cm²).'),
  ],

  'portugues-5': [
    h('6. Oração adjetiva restritiva × explicativa'),
    p('A vírgula pode mudar o sentido de uma oração iniciada por "que". Sem vírgulas, a oração é **restritiva**: limita o termo a uma parte do grupo. Entre vírgulas, ela é **explicativa**: acrescenta uma informação sobre o termo inteiro.'),
    table(['Frase', 'Tipo', 'Sentido'], [
      ['Os alunos que estudaram passaram.', 'Restritiva (sem vírgula)', 'Só uma parte dos alunos (os que estudaram) passou.'],
      ['Os alunos, que estudaram, passaram.', 'Explicativa (com vírgulas)', 'Todos os alunos estudaram e todos passaram.'],
    ]),
    h('7. Mais conectivos e retomadas'),
    list([
      '**Oposição:** mas, porém, contudo, todavia, no entanto, **ainda assim**, **mesmo assim** (apesar do que foi dito, algo acontece).',
      '**Causa:** porque, visto que, uma vez que, **graças a**, **devido a** (indicam o motivo).',
      '**Pronomes demonstrativos** como **isso** e **isto** podem retomar uma ideia inteira, e não só uma palavra: "Choveu muito. **Isso** alagou as ruas." ("isso" = o fato de ter chovido muito).',
      'Formas como **dele, dela, deles, delas** concordam com o termo retomado, o que ajuda a identificá-lo.',
    ]),
    call('dica', 'Para testar o valor de um conectivo, troque-o por outro do mesmo grupo. Se o sentido se mantém, você acertou a relação; se a frase fica sem lógica, a relação é outra.'),
  ],

  'fisica-5': [
    h('7. Mais ferramentas de calorimetria e gases'),
    p('**Mistura de águas em equilíbrio:** em um recipiente isolado, some os calores e iguale a zero: $m_1 c (T - T_1) + m_2 c (T - T_2) = 0$. A temperatura final fica mais perto da temperatura da porção de maior massa.'),
    p('**Aquecimento em etapas:** para levar gelo abaixo de 0 °C até água líquida mais quente, some as etapas: aquecer o gelo até 0 °C ($m\\cdot c_{gelo}\\cdot\\Delta T$, com $c_{gelo} = 0{,}5$ cal/g·°C), derreter a 0 °C ($m\\cdot L_f$, com $L_f = 80$ cal/g) e aquecer a água ($m\\cdot 1\\cdot\\Delta T$). Para ferver a água a 100 °C, o calor latente de vaporização é $L_v = 540$ cal/g.'),
    p('**Lei geral dos gases:** para a mesma quantidade de gás,'),
    math('\\dfrac{P_1 V_1}{T_1} = \\dfrac{P_2 V_2}{T_2}'),
    p('Com volume constante (um pneu, por exemplo), $\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}$: a pressão é proporcional à temperatura **em kelvin**.'),
    table(['Grandeza na 1ª lei ($\\Delta U = Q - W$)', 'Positiva quando...', 'Negativa quando...'], [
      ['$Q$ (calor)', 'o gás recebe calor', 'o gás perde calor'],
      ['$W$ (trabalho)', 'o gás se expande (realiza trabalho)', 'o gás é comprimido (recebe trabalho)'],
      ['$\\Delta U$ (energia interna)', 'a temperatura aumenta', 'a temperatura diminui'],
    ]),
  ],

  'biologia-5': [
    h('7. Detalhes que as provas cobram'),
    list([
      'Em uma **teia alimentar**, a mesma espécie pode ocupar **mais de um nível trófico**, conforme a cadeia considerada (uma cobra que come preás é consumidora secundária; se come sapos que comem insetos, é terciária).',
      '**Como a eutrofização mata os peixes:** o excesso de nutrientes faz as algas proliferarem e cobrirem a superfície; ao morrerem em massa, elas são decompostas por bactérias **aeróbias**, que consomem o oxigênio dissolvido, e os peixes morrem asfixiados.',
      '**Por que os poluentes se acumulam:** mercúrio e DDT são **persistentes**: não são degradados nem eliminados com facilidade e ficam guardados no corpo. Cada predador ingere muitas presas e acumula o poluente de todas elas. A energia, ao contrário, se perde a cada nível.',
      'A maioria das plantas **não aproveita o N₂ do ar** diretamente: elas absorvem nitratos do solo, produzidos a partir da fixação feita por bactérias.',
      '**Mata ciliar** é a vegetação das margens de rios e nascentes. Ela segura o solo; sem ela, a terra é levada pela chuva para o leito (erosão e **assoreamento**).',
      'O carbono dos **combustíveis fósseis** (petróleo, carvão, gás natural) ficou guardado no subsolo por milhões de anos; queimá-los devolve esse carbono ao ar como CO₂, que se soma ao que já circula no ciclo.',
    ]),
  ],
}

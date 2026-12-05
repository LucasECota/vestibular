import type { Block } from '../../../../domain/lesson'
import { call, h, list, math, p, table } from '../b'

/** Complementos de aula para as questões novas do grupo g12. */
export const ADDITIONS_G12: Record<string, Block[]> = {
  'fisica-pratica-3': [
    h('Complementos para as questões extras'),
    p('**Energia entre dois pontos quaisquer:** sem perdas, o que vale na conservação é o **desnível** $\\Delta h$ entre o ponto de partida e o ponto de chegada. Partindo do repouso:'),
    math('v=\\sqrt{2\\,g\\,\\Delta h}'),
    p('**Radiações nucleares e poder de penetração:**'),
    table(
      ['Radiação', 'O que é', 'Poder de penetração', 'O que barra'],
      [
        ['Alfa (α)', 'Núcleo de hélio (2 prótons e 2 nêutrons)', 'Baixo', 'Uma folha de papel ou a pele'],
        ['Beta (β)', 'Elétron emitido pelo núcleo', 'Médio', 'Placa fina de metal (alumínio)'],
        ['Gama (γ)', 'Onda eletromagnética de alta frequência', 'Alto', 'Camadas grossas de chumbo ou concreto'],
      ],
    ),
    p('**Aparelhos em paralelo na casa:** todos ficam sob a mesma tensão da rede, e a **corrente total é a soma** das correntes de cada aparelho, com $i=\\dfrac{P}{U}$. O **disjuntor** desliga o circuito quando a corrente total passa do valor dele (por exemplo, 20 A).'),
    p('**Circuito misto (série + paralelo):** 1) troque o trecho em paralelo pela sua resistência equivalente; 2) some com os resistores em série; 3) ache a corrente total $i=U/R_{eq}$; 4) volte ao trecho em paralelo: ele recebe a tensão $U=R_{par}\\cdot i$, e cada ramo tem corrente $U/R$, então o **resistor menor recebe a maior corrente**. A potência fornecida pela fonte é $P=U\\cdot i_{total}$.'),
    p('**Energia elétrica virando calor:** em joules, $E=P\\cdot\\Delta t$ com $P$ em watts e $\\Delta t$ em **segundos** (1 min = 60 s). Para passar para calorias, use $1\\ \\text{cal}\\approx 4{,}2\\ \\text{J}$ e depois $Q=m\\,c\\,\\Delta T$ com a massa em gramas.'),
    call('atencao', 'Na gravitação, a distância é medida entre os **centros** dos corpos: um satélite a 2 raios do centro da Terra está duas vezes mais longe que um objeto na superfície.'),
  ],
  'biologia-pratica-2': [
    h('Complementos para as questões extras'),
    list([
      '**Níveis tróficos:** produtor (faz fotossíntese, como plantas e algas) → consumidor primário (come o produtor) → consumidor secundário (come o primário) → consumidor terciário (come o secundário). Os **decompositores** (fungos e bactérias) reciclam a matéria de todos os níveis.',
      '**Fermentação alcoólica:** as leveduras transformam o açúcar em **álcool etílico e gás carbônico (CO₂)**, sem oxigênio. No pão, as bolhas de CO₂ fazem a massa crescer; na cerveja e no vinho, aproveita-se o álcool.',
      '**Mitose × meiose:** a mitose forma **2 células** iguais à original (2n), para crescimento e renovação. A meiose tem duas divisões e forma **4 células haploides (n)**, com metade dos cromossomos (no ser humano, de 46 para 23), para formar gametas. As cromátides-irmãs se separam na anáfase da mitose e na **anáfase II** da meiose.',
      '**Regra do produto:** com genes de segregação independente, resolva cada gene separado e multiplique. Aa × Aa → $\\frac14$ AA, $\\frac12$ Aa, $\\frac14$ aa. Aa × aa (ou Bb × bb) → $\\frac12$ heterozigoto e $\\frac12$ recessivo.',
    ]),
  ],
  'quimica-pratica-2': [
    h('Complementos para as questões extras'),
    list([
      '**Como achar o Nox:** substância simples (Fe, O₂, N₂) tem Nox 0; o oxigênio nos compostos vale −2 e o hidrogênio, +1; a soma dos Nox em uma molécula neutra é zero. Ex.: em Fe₂O₃, $2x+3(-2)=0 \\Rightarrow x=+3$.',
      '**Nox subiu = oxidação** (perdeu elétrons; a espécie é o **agente redutor**). **Nox desceu = redução** (ganhou elétrons; a espécie é o **agente oxidante**).',
      '**Estequiometria com massas grandes:** a proporção em gramas da equação vale para qualquer unidade de massa (g, kg, t). Calcule a massa molar, use os coeficientes da equação balanceada e faça a regra de três.',
      '**Neutralização total:** ácido forte + base forte em quantidades iguais em mol formam sal e água, e a solução final fica **neutra (pH ≈ 7)**.',
      '**Cetona × ácido carboxílico:** a cetona tem a carbonila (C=O) entre dois carbonos; o ácido carboxílico tem a carboxila (–COOH), com o –OH ligado ao carbono da carbonila.',
    ]),
  ],
  'geografia-pratica-1': [
    h('Complementos para as questões extras'),
    p('**Escala:** na escala 1 : N, 1 cm no mapa vale N cm no terreno. Para passar para km, divida por 100 000 (1 km = 100 000 cm).'),
    p('**Fusos e viagens:** some a duração da viagem no horário de partida e só depois converta para o fuso do destino (a leste, horas adiantadas). Fique de olho na passagem da meia-noite.'),
    table(
      ['Bioma', 'Onde', 'Marcas principais'],
      [
        ['Cerrado', 'Centro do Brasil e grande parte de Minas', 'Árvores baixas e tortuosas, casca grossa, gramíneas; clima tropical com inverno seco'],
        ['Mata Atlântica', 'Litoral e leste de Minas (Vale do Aço)', 'Floresta densa e úmida, muito devastada'],
        ['Caatinga', 'Semiárido do Nordeste e norte de Minas', 'Plantas espinhosas que perdem as folhas na seca'],
        ['Amazônia', 'Norte do país', 'Floresta equatorial densa, quente e chuvosa'],
        ['Pantanal', 'MT e MS', 'Planície alagável'],
        ['Pampa', 'Rio Grande do Sul', 'Campos; clima subtropical'],
      ],
    ),
    p('**Placas e terremotos:** terremotos fortes e vulcões se concentram nas **bordas** das placas. A oeste da América do Sul, a Placa de Nazca se choca com a Sul-Americana e forma os Andes (Chile, Peru). O Brasil fica no **interior** da Placa Sul-Americana.'),
    p('**Hidrelétrica é renovável:** a água passa pelas turbinas e segue o curso do rio; ela não é consumida.'),
  ],
}

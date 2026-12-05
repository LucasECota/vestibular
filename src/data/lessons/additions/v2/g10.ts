import type { Block } from '../../../../domain/lesson'
import { call, h, list, math, p, table } from '../b'

/** Complementos de aula para as questões novas do grupo g10. */
export const ADDITIONS_G10: Record<string, Block[]> = {
  'quimica-7': [
    h('7. Tipos de isomeria, com exemplos'),
    table(
      ['Tipo', 'O que muda', 'Exemplo'],
      [
        ['De cadeia', 'O tipo de cadeia (reta × ramificada, aberta × fechada), mesma função', 'Butano (reto) e metilpropano (ramificado), ambos C₄H₁₀'],
        ['De posição', 'A posição de um grupo ou de uma ligação dupla na mesma cadeia', 'But-1-eno e but-2-eno'],
        ['De função', 'A função orgânica', 'Etanol (álcool) e éter dimetílico (éter), ambos C₂H₆O'],
        ['Geométrica (cis-trans)', 'A posição dos grupos em relação a uma ligação dupla', 'Gorduras cis e trans'],
        ['Óptica', 'A molécula tem carbono quiral: um carbono ligado a 4 grupos diferentes', 'Ácido lático'],
      ],
    ),
    call('dica', 'Para classificar: 1) confira se a fórmula molecular é a mesma; 2) veja se a função é a mesma; 3) se for, descubra o que mudou (cadeia ou posição).'),
    h('8. Balanceando uma combustão e calculando massas'),
    p('Na combustão completa de um hidrocarboneto, acerte primeiro os **carbonos** (cada C vira um CO₂), depois os **hidrogênios** (cada 2 H viram um H₂O) e por último os **oxigênios** (conte os O dos produtos e divida por 2 para achar o O₂). Exemplo com o metano:'),
    math('CH_4 + 2\\,O_2 \\to CO_2 + 2\\,H_2O'),
    p('Para passar de mol para massa, use a **massa molar** (soma das massas dos átomos). Com C = 12, H = 1 e O = 16: CH₄ = 16 g/mol e CO₂ = 44 g/mol. Então 16 g de metano formam 44 g de CO₂; 1,6 kg de metano formariam 4,4 kg de CO₂.'),
    h('9. Biocombustíveis e o ciclo do carbono'),
    p('A queima do etanol também libera CO₂, mas a cana-de-açúcar retira CO₂ do ar pela **fotossíntese** enquanto cresce. Assim, boa parte do carbono emitido apenas volta para onde estava, e a **emissão líquida** é menor. Os combustíveis fósseis (gasolina, diesel, carvão) liberam carbono que estava guardado no subsolo havia milhões de anos, aumentando o CO₂ da atmosfera.'),
    h('10. Eutrofização'),
    p('Esgoto sem tratamento e excesso de fertilizantes levam **nutrientes** (fósforo e nitrogênio) aos rios e lagos. As algas se multiplicam, a água fica turva e, quando elas morrem, a decomposição por bactérias consome o **oxigênio dissolvido**, o que provoca a morte de peixes.'),
    call('atencao', 'Não confunda: gases de efeito estufa (CO₂, CH₄) → aquecimento global; CFCs → destruição da camada de ozônio; óxidos de S e N → chuva ácida; nutrientes do esgoto → eutrofização.'),
  ],
  'geografia-7': [
    h('7. Etapas da integração econômica'),
    table(
      ['Etapa', 'O que tem', 'Exemplo'],
      [
        ['Zona de livre-comércio', 'Redução ou fim das tarifas entre os membros', 'USMCA (EUA, México e Canadá)'],
        ['União aduaneira', 'Livre-comércio + tarifa externa comum (TEC) para produtos de fora do bloco', 'Mercosul'],
        ['Mercado comum', 'União aduaneira + livre circulação de pessoas, serviços e capitais', 'União Europeia'],
        ['União econômica e monetária', 'Mercado comum + moeda única e banco central comum', 'Zona do euro (parte da UE)'],
      ],
    ),
    call('dica', 'Cada etapa inclui as anteriores. A tarifa externa comum é o que separa a união aduaneira da zona de livre-comércio.'),
    h('8. PIB não é o mesmo que IDH'),
    p('O **PIB** (Produto Interno Bruto) mede o valor total de tudo o que a economia de um país produz em um ano. O **IDH** também considera saúde e educação. Por isso, um país pode ter um PIB muito alto e um IDH apenas médio ou alto, quando a riqueza é mal distribuída ou quando faltam serviços de saúde e educação para parte da população. Brasil e China são exemplos de economias grandes com IDH abaixo do dos países desenvolvidos.'),
    p('O IDH vai de 0 a 1 e é dividido em faixas: **baixo**, **médio**, **alto** (de 0,700 a 0,799) e **muito alto** (0,800 ou mais). Os países desenvolvidos têm IDH muito alto. Brasil e China, entre as maiores economias do mundo, têm IDH **alto**; a **Índia**, que também tem um dos maiores PIBs do planeta, tem IDH apenas **médio**.'),
  ],
  'matematica-14': [
    h('6. Sorteio de vários objetos ao mesmo tempo'),
    p('Quando vários objetos são sorteados **juntos** (ou sem reposição e sem importar a ordem), conte os casos possíveis com **combinação** e os favoráveis com o princípio da contagem.'),
    call('exemplo', 'Urna com 3 bolas vermelhas e 2 azuis; sorteiam-se 2 bolas juntas. Possíveis: $C(5,2)=10$. Duas vermelhas: $C(3,2)=3$. Então $P=\\dfrac{3}{10}$.'),
    p('Se o objeto sorteado é **devolvido** antes do próximo sorteio (com reposição), as retiradas são independentes e se usa a regra do "e": $P(A)\\cdot P(B)$.'),
    h('7. "Pelo menos um"'),
    p('A probabilidade de **pelo menos um** acontecer é mais fácil pelo evento contrário: $P(\\text{pelo menos um}) = 1 - P(\\text{nenhum})$.'),
  ],
  'historia-7': [
    h('5. Do Tratado de Versalhes à ascensão do nazismo'),
    p('Na Alemanha, as perdas de território, as reparações e a limitação militar impostas em **Versalhes** foram vistas como humilhação. Com a **crise de 1929**, vieram desemprego e miséria. Hitler explorou esse ressentimento na propaganda nazista, prometendo recuperar o orgulho nacional, e chegou ao poder em 1933. A expansão alemã levou à invasão da Polônia (1939) e à Segunda Guerra.'),
    list([
      '**Primeira Guerra:** estopim em Sarajevo (1914).',
      '**Segunda Guerra:** começa com a invasão da Polônia (1939).',
      '**ONU:** criada em 1945, após a Segunda Guerra. **OTAN:** 1949, já na Guerra Fria.',
    ]),
  ],
}

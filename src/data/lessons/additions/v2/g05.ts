import type { Block } from '../../../../domain/lesson'
import { call, h, list, math, p, table } from '../b'

/** Complementos de aula para as questões novas do grupo g05. */
export const ADDITIONS_G05: Record<string, Block[]> = {
  'quimica-5': [
    h('5. Diagrama de energia, Hess com equações e energia por massa'),
    p('**Diagrama de energia (caminho da reação):** o gráfico mostra a energia dos reagentes, um "morro" no meio e a energia dos produtos. O topo do morro é o **complexo ativado**, um estado intermediário instável.'),
    list([
      '$E_a$ (energia de ativação) = energia do complexo ativado − energia dos **reagentes** (é a subida a partir do ponto de partida).',
      '$\\Delta H$ = energia dos produtos − energia dos reagentes (não depende da altura do morro).',
      'Com catalisador, o morro fica mais baixo ($E_a$ menor), mas reagentes e produtos continuam no mesmo nível: o $\\Delta H$ não muda.',
    ]),
    p('**Lei de Hess na prática:** para chegar à equação desejada, você pode mexer nas equações dadas e depois somá-las, cancelando o que aparece dos dois lados.'),
    table(['O que você faz com a equação', 'O que acontece com o ΔH'], [
      ['Mantém como está', 'Mantém o valor'],
      ['Inverte (reagentes viram produtos)', 'Troca o sinal (−283 vira +283)'],
      ['Multiplica por um número (ex.: ×2)', 'Multiplica o ΔH pelo mesmo número'],
    ]),
    call('dica', 'Olhe para a equação final: se uma substância deve aparecer como reagente e está nos produtos de uma equação dada, inverta essa equação. Se o coeficiente precisa ser 2, multiplique a equação toda (e o ΔH) por 2.'),
    p('**Energia a partir da massa:** o ΔH vem por mol. Se o problema der a massa, converta antes: $n = \\dfrac{m}{M}$ (massa em gramas ÷ massa molar). Para comparar combustíveis "por grama", divida o ΔH por mol pela massa molar.'),
    math('\\text{energia por grama} = \\dfrac{|\\Delta H| \\text{ (kJ/mol)}}{M \\text{ (g/mol)}}'),
    call('atencao', 'Comparar combustíveis por mol pode enganar: um combustível de massa molar pequena libera pouca energia por mol, mas cada mol pesa pouco. Ex.: o metano (16 g/mol, 890 kJ/mol) libera cerca de 55,6 kJ/g, mais que o etanol (46 g/mol, 1 370 kJ/mol), com cerca de 29,8 kJ/g, embora o etanol libere mais por mol.'),
  ],

  'geografia-5': [
    h('6. Crescimento total e saldo migratório'),
    p('O crescimento vegetativo mostra só nascimentos menos mortes. Para saber quanto a população realmente mudou, some também o **saldo migratório**.'),
    list([
      '**Saldo migratório** = imigrantes (quem chega) − emigrantes (quem sai).',
      '**Crescimento total** = crescimento vegetativo + saldo migratório.',
      'Taxas "por mil" (‰): multiplique a população pela taxa e divida por 1 000. Ex.: 3‰ de 40 000 = 40 000 · 3 ÷ 1 000 = 120.',
      'Se a mortalidade supera a natalidade, o crescimento vegetativo é **negativo**: a população diminui, a não ser que a imigração compense (caso de países muito envelhecidos, como Japão e Itália).',
    ]),
    call('atencao', 'Imigrante e emigrante dependem do ponto de vista: a mesma pessoa é emigrante para o país que deixa e imigrante para o país onde chega.'),
    p('**Exemplo em Minas:** Ipatinga, Coronel Fabriciano e Timóteo formam a **Região Metropolitana do Vale do Aço**, ligada às siderúrgicas da região.'),
  ],

  'matematica-10': [
    h('5. Área lateral da pirâmide e volume de chuva'),
    p('**Pirâmide regular:** as faces laterais são triângulos iguais. A altura de cada um desses triângulos se chama **apótema da pirâmide** ($m$). Ela forma um triângulo retângulo com a altura $h$ da pirâmide e o apótema da base (na base quadrada de lado $\\ell$, metade do lado):'),
    math('m^2 = h^2 + \\left(\\dfrac{\\ell}{2}\\right)^2 \\qquad A_{\\text{face}} = \\dfrac{\\ell\\cdot m}{2}'),
    p('A área lateral é a soma das faces (na pirâmide quadrangular, 4 faces). A área total soma ainda a base.'),
    p('**Chuva em milímetros:** "choveu 10 mm" significa que, se a água não escoasse, formaria uma lâmina de 10 mm de altura. O volume é área (vista de cima) × altura da lâmina, com tudo em metros. Como 1 mm = 0,001 m, cada 1 mm de chuva sobre 1 m² dá 0,001 m³ = **1 litro**.'),
    call('exemplo', 'Um pátio de 20 m² recebe 15 mm de chuva: $V = 20 \\cdot 0{,}015 = 0{,}3$ m³ $= 300$ L.', 'Chuva no pátio'),
    call('atencao', 'Ao multiplicar as medidas lineares de um sólido por $k$, as áreas são multiplicadas por $k^2$ e os volumes por $k^3$. No cilindro, só o raio aparece ao quadrado: mudar o raio pesa mais que mudar a altura.'),
  ],

  'historia-5': [
    h('8. Ligações que a prova cobra'),
    list([
      '**Abertura dos portos (1808):** acabou com o **exclusivo colonial** (o monopólio de Portugal sobre o comércio do Brasil). A maior beneficiada foi a **Inglaterra**, aliada de Portugal contra Napoleão, cujos produtos passaram a entrar no Brasil.',
      '**Golpe da Maioridade (1840):** liberais e conservadores apoiaram a declaração antecipada da maioridade de D. Pedro II, aos 14 anos, para dar ao país um governante com autoridade e conter a instabilidade e as revoltas das regências.',
      '**Fim do tráfico → imigração:** depois de 1850, não era mais possível trazer novos africanos escravizados. Com o café em expansão, sobretudo no Oeste Paulista, os fazendeiros passaram a trazer imigrantes europeus como mão de obra.',
      '**Guerra do Paraguai → Questão Militar:** o Exército saiu da guerra maior e prestigiado e passou a exigir mais espaço político; os conflitos dos oficiais com o governo civil formaram a Questão Militar.',
      '**Abolição → República:** a Lei Áurea não indenizou os senhores de escravizados. Muitos fazendeiros, sentindo-se prejudicados, retiraram o apoio à monarquia e aderiram à República (os "republicanos de 13 de maio").',
      '**Questão Religiosa (anos 1870):** choque entre bispos e o governo imperial, que puniu os bispos; a Igreja se afastou da monarquia.',
    ]),
  ],
}

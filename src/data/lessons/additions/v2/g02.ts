import type { Block } from '../../../../domain/lesson'
import { call, h, list, math, p } from '../b'

/** Complementos de aula para as questões novas do grupo g02. */
export const ADDITIONS_G02: Record<string, Block[]> = {
  'fisica-4': [
    h('Mais aplicações: prensa hidráulica, força em comportas e peso aparente'),
    p('**Prensa hidráulica (Pascal):** a pressão aplicada no pistão pequeno chega igual ao pistão grande. Como $p = F/A$ é a mesma nos dois lados:'),
    math('\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}'),
    p('Se a área grande é 10 vezes a pequena, a força no pistão grande é 10 vezes maior. É assim que um elevador de oficina ergue um carro com uma força pequena. As áreas podem estar em cm² nos dois lados, porque só a razão entre elas importa.'),
    p('**Força da água sobre uma superfície:** primeiro calcule a pressão na profundidade ($p = d\\,g\\,h$) e depois multiplique pela área: $F = p \\cdot A$. Com a mesma pressão, uma área maior recebe uma força maior.'),
    p('**Peso aparente:** um corpo mergulhado continua com o mesmo peso, mas o empuxo (para cima) "alivia" parte dele. Um dinamômetro que segura o corpo dentro do líquido marca:'),
    math('P_{\\text{aparente}} = P - E'),
    call('dica', 'Um corpo que flutua só aguenta carga até ficar totalmente submerso: o empuxo máximo é $E_{\\text{máx}} = d_{\\text{líq}}\\cdot V_{\\text{corpo}}\\cdot g$. Se o peso total passar desse valor, ele afunda.', 'Limite da flutuação'),
    h('Usando as leis na prática'),
    list([
      '**3ª lei de Kepler com números:** medindo o raio da órbita em relação ao da Terra e o período em anos terrestres, vale $T^2 = R^3$. Exemplo: um planeta com órbita de raio 9 vezes o da Terra tem $T^2 = 9^3 = 729$, logo $T = 27$ anos.',
      '**Gravidade de outro planeta:** em $g = G M / R^2$, multiplicar a massa por k multiplica g por k; multiplicar o raio por k divide g por $k^2$. Combine os dois efeitos.',
      '**Força e massa:** em $F = G M m / d^2$, dobrar uma das massas dobra a força; dobrar a distância divide a força por 4.',
    ]),
  ],

  'biologia-4': [
    h('Complementos: transgênicos, fatores evolutivos e evidências moleculares'),
    p('**Milho Bt:** recebeu um gene da bactéria *Bacillus thuringiensis* (daí o "Bt") que produz uma proteína tóxica para certas lagartas. Por ter gene de outra espécie, é transgênico. O plantio contínuo funciona como agente de seleção sobre as lagartas, como o antibiótico sobre as bactérias.'),
    list([
      '**Mutação:** alteração no DNA; é a fonte original de alelos novos. Ocorre ao acaso, não "para" adaptar o organismo.',
      '**Recombinação gênica:** na meiose, os cromossomos dos pais se misturam e cada gameta leva uma combinação diferente; por isso irmãos (que não sejam gêmeos idênticos) são diferentes.',
      '**Seleção natural:** o ambiente favorece quem tem características vantajosas, que deixam mais descendentes.',
      '**Deriva genética:** mudança das frequências dos genes **por acaso** (por exemplo, uma catástrofe que mata indivíduos aleatoriamente), sem relação com vantagem. É mais forte em populações pequenas.',
      '**Migração (fluxo gênico):** entrada ou saída de indivíduos, que leva genes de uma população para outra e as torna mais parecidas. Uma barreira geográfica interrompe o fluxo gênico e favorece a especiação.',
    ]),
    p('**Evidências moleculares na prática:** comparando a sequência de uma mesma proteína (ou do DNA) em várias espécies, **quanto menos diferenças, mais recente o ancestral comum e maior o parentesco**. Ter a proteína em comum, mesmo com muitas diferenças, já indica um ancestral comum distante.'),
    call('atencao', 'Células-tronco se multiplicam por **mitose** (gera células iguais). A **meiose** é a divisão que forma gametas e produz variabilidade.'),
  ],

  'quimica-4': [
    h('Complementos: conversões entre as concentrações e contagem de átomos'),
    list([
      '**De mol/L para g/L:** multiplique pela massa molar do soluto: $C\\,(\\text{g/L}) = M\\,(\\text{mol/L}) \\times \\text{massa molar}$. Para voltar, divida.',
      '**Título em porcentagem:** 5% significa 5 g de soluto em 100 g de solução ($\\tau = 0{,}05$). Massa de soluto $= \\tau \\times$ massa da solução.',
      '**ppm em água:** 1 ppm = 1 mg/L. Lembre que 1 g = 1 000 mg; então 0,005 g/L = 5 mg/L = 5 ppm.',
      '**Átomos × moléculas:** cada molécula tem vários átomos. Em 1 mol de CO₂ há 1 mol de moléculas, mas 3 mol de átomos (1 C + 2 O). Multiplique o número de moléculas pelo número de átomos da fórmula.',
      '**Volume de gás:** nas CNTP, $V = n \\times 22{,}4$ L, para qualquer gás.',
    ]),
    p('**Preparar uma solução diluída a partir de um estoque:** calcule o volume do estoque com $M_1 V_1 = M_2 V_2$ (ou $C_1 V_1 = C_2 V_2$, em g/L ou mg/L, sempre com as mesmas unidades dos dois lados) e complete com água até o volume final. A água acrescentada é $V_2 - V_1$.'),
    call('exemplo', 'Quanto de uma solução 2 mol/L é preciso para preparar 1 L a 0,5 mol/L? $2 \\cdot V_1 = 0{,}5 \\cdot 1$, então $V_1 = 0{,}25$ L = 250 mL de estoque, completados com 750 mL de água.'),
  ],

  'geografia-4': [
    h('Complementos: secas, termelétricas e a bacia onde você mora'),
    p('**Quando falta chuva:** com os reservatórios baixos, as hidrelétricas geram menos. Para não faltar energia, o país aciona mais **usinas termelétricas** (a gás natural, óleo ou carvão), que são mais caras e emitem gases de efeito estufa. O custo extra chega à conta de luz pelas **bandeiras tarifárias**. Diversificar a matriz com **eólica** e **solar**, que não dependem do nível dos rios, reduz esse risco.'),
    list([
      '**Rios de planalto** têm desníveis (quedas e corredeiras): bons para hidrelétricas.',
      '**Rios de planície** correm em terreno plano: bons para navegação, com baixo aproveitamento hidrelétrico.',
      '**Mata ciliar** é a vegetação das margens; ela segura o solo. Sem ela, a terra é levada para o leito, o rio fica mais raso (assoreamento) e os reservatórios perdem capacidade.',
      '**Gestão por bacia:** os rios seguem o relevo, não as fronteiras de municípios ou estados; por isso a gestão da água é feita por bacia hidrográfica.',
    ]),
    call('dica', 'João Monlevade fica na bacia do rio Piracicaba, afluente do rio Doce, que pertence às bacias do Atlântico Sudeste. É uma região de mineração e siderurgia, com problemas de poluição e assoreamento.', 'A sua bacia'),
  ],
}

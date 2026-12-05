import type { Block } from '../../../../domain/lesson'
import { call, h, list, p } from '../b'

/** Complementos de aula para as questões novas do grupo g09. */
export const ADDITIONS_G09: Record<string, Block[]> = {
  'matematica-13': [
    h('Lei de formação e matriz simétrica'),
    p('Muitas vezes a matriz é dada por uma **lei de formação**: uma fórmula que diz quanto vale $a_{ij}$ a partir de $i$ (linha) e $j$ (coluna). Para montar a matriz, calcule elemento por elemento, sem trocar $i$ com $j$.'),
    call('exemplo', 'Se $A$ é 2×2 com $a_{ij} = i + 3j$: $a_{11} = 1+3 = 4$, $a_{12} = 1+6 = 7$, $a_{21} = 2+3 = 5$, $a_{22} = 2+6 = 8$. Então $A = \\begin{pmatrix} 4 & 7 \\\\ 5 & 8 \\end{pmatrix}$.'),
    p('Em uma matriz **simétrica** ($A = A^T$), os elementos "espelhados" em relação à diagonal principal são iguais: $a_{ij} = a_{ji}$. Exemplo: $a_{12} = a_{21}$ e $a_{23} = a_{32}$.'),
  ],
  'portugues-7': [
    h('Textos que ajudam a reconhecer cada escola'),
    list([
      '**Parnasianismo:** em "Profissão de fé", Olavo Bilac compara o poeta a um **ourives**, que trabalha o verso como uma joia: imagem do rigor formal.',
      '**Simbolismo:** Cruz e Sousa ("Antífona") abusa da repetição de sons (aliteração), das imagens vagas (névoas, luares) e da cor branca, ligada ao espiritual.',
      '**Pré-Modernismo:** *Os Sertões* (1902), de Euclides da Cunha, relata a **Guerra de Canudos** (Bahia) e revela o sertão pobre e esquecido. Frase famosa: "O sertanejo é, antes de tudo, um forte."',
      '**1ª fase modernista:** "Os Sapos", de Manuel Bandeira, lido na Semana de 1922, **satiriza os parnasianos** (o "sapo-tanoeiro" de verso "martelado").',
      '**Drummond e a linguagem modernista:** "No meio do caminho tinha uma pedra / tinha uma pedra no meio do caminho" usa "tinha" no lugar de "havia" (fala do dia a dia), repete as mesmas palavras invertidas e dispensa métrica e rima rica. O poema saiu em 1928, ainda no clima de ruptura da 1ª fase, mas Drummond é classificado na **2ª fase** (livro *Alguma Poesia*, 1930), a da poesia de reflexão.',
      '**Contemporânea:** *Quarto de Despejo* (1960) é o **diário** de Carolina Maria de Jesus, catadora de papel de uma favela de São Paulo, que registra a fome e o cotidiano da comunidade.',
    ]),
  ],
  'fisica-7': [
    h('Circuito misto e ligações em casa'),
    p('Em um **circuito misto**, resolva primeiro a parte em paralelo, depois some com o que está em série. Com a corrente total, ache a tensão em cada trecho ($U = R\\,i$) e, então, a corrente em cada ramo.'),
    call('exemplo', 'Bateria de 18 V, resistor de 4 Ω em série com dois de 4 Ω em paralelo (equivalem a 2 Ω). $R_{eq} = 6\\ \\Omega$, $i = 3$ A. Tensão no paralelo: $2\\cdot 3 = 6$ V; em cada resistor de 4 Ω do paralelo passa $6/4 = 1{,}5$ A.'),
    list([
      'Em **paralelo**, a corrente total é a **soma** das correntes dos ramos. Se uma lâmpada queima, as outras continuam com a mesma tensão e o mesmo brilho, e a corrente total diminui.',
      'Em **série**, há um único caminho: se uma lâmpada queima, o circuito se abre e **todas apagam**.',
    ]),
    call('atencao', 'No efeito fotoelétrico, quem decide se o elétron sai é a **frequência** da luz (energia de cada fóton). Se $h f$ for menor que a função trabalho $W$, nenhum elétron sai, por mais intensa que seja a luz; a intensidade só muda **quantos** elétrons saem quando a frequência já é suficiente. Com $h$ em eV·s, a energia sai em elétron-volt (eV).'),
  ],
  'biologia-7': [
    h('Mais alguns detalhes'),
    list([
      '**Espécie na prática:** a égua e o jumento cruzam e geram a mula, que é **estéril**. Como o descendente não é fértil, égua e jumento são espécies diferentes.',
      '**Pinhão:** é a **semente** da araucária, uma gimnosperma. Não é fruto, porque gimnospermas não formam frutos (a semente fica "nua").',
      '**Micorrizas:** associações entre fungos e raízes de plantas; o fungo amplia a absorção de água e sais minerais e recebe açúcares da planta.',
      '**Moluscos sem concha externa:** o polvo não tem concha e a lula tem só uma concha interna reduzida, mas ambos são moluscos (corpo mole).',
      '**Polinização:** sem polinizadores (abelhas, borboletas, morcegos), muitas angiospermas não formam frutos nem sementes.',
    ]),
  ],
}

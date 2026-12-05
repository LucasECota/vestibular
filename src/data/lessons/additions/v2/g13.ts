import type { Block } from '../../../../domain/lesson'
import { h, list, table } from '../b'

/** Complementos de aula para as questões novas do grupo g13. */
export const ADDITIONS_G13: Record<string, Block[]> = {
  'matematica-pratica-4': [
    h('Mais ferramentas para as questões extras'),
    list([
      '**Triângulo retângulo:** cateto oposto $=$ hipotenusa $\\cdot\\ \\text{sen}\\,\\alpha$; cateto adjacente $=$ hipotenusa $\\cdot \\cos\\alpha$. Com $\\cos 60^\\circ=\\dfrac12$ e $\\text{sen}\\,60^\\circ=\\dfrac{\\sqrt3}{2}$.',
      '**Pitágoras:** $a^2=b^2+c^2$. A diagonal de um retângulo de lados $b$ e $c$ mede $\\sqrt{b^2+c^2}$ (é a mesma conta da distância entre pontos).',
      '**Polinômio de grau 2 com raízes conhecidas:** $P(x)=a(x-r_1)(x-r_2)$; use um valor dado para achar $a$, como no caso de grau 3.',
      '**Cone:** $V=\\dfrac13\\pi r^2 h$ (um terço do cilindro de mesma base e altura). A **geratriz** $g$ liga o vértice à borda da base: $g^2=r^2+h^2$. Como o volume depende de $r^2$, multiplicar o raio por $k$ multiplica o volume por $k^2$.',
      '**Propriedades do logaritmo:** $\\log(a^n)=n\\cdot\\log a$ e $\\log 10=1$ (base 10). Para resolver $2^x=10$, aplique log dos dois lados: $x\\cdot\\log 2=1$. Use $\\log 2\\approx 0{,}30$ quando o enunciado der.',
      '**Conversão:** $1\\ \\text{m}^3=1\\,000\\ \\text{L}$.',
    ]),
  ],

  'historia-pratica-1': [
    h('Os períodos em poucas linhas'),
    table(
      ['Período', 'O que lembrar'],
      [
        ['Revolução Francesa (1789)', 'Inspirada no **Iluminismo**; atacou os privilégios do clero e da nobreza (**Antigo Regime**); Declaração dos Direitos do Homem e do Cidadão; lema "liberdade, igualdade, fraternidade".'],
        ['Ciclo do ouro (séc. XVIII)', 'Ocupação de Minas (Vila Rica, Mariana), uso de mão de obra escravizada, cobrança do **quinto**, Casas de Fundição e **derrama**; o eixo econômico foi para o Centro-Sul e a capital passou de Salvador para o **Rio de Janeiro (1763)**.'],
        ['Independência e Império (1822–1889)', 'Independência feita "pelo alto": manteve monarquia, latifúndio e escravidão. Abolição gradual: **Lei Eusébio de Queirós (1850)**, fim do tráfico, com pressão inglesa; **Ventre Livre (1871)**, livres os filhos de escravizadas nascidos dali em diante; **Sexagenários (1885)**; **Lei Áurea (1888)**. República em **1889**.'],
        ['Era Vargas (1930–1945)', 'Revolução de 1930; **Estado Novo (1937–1945)**: ditadura, Congresso fechado, censura do **DIP**; ao mesmo tempo, direitos trabalhistas (salário mínimo, **CLT em 1943**) e a imagem de "pai dos pobres".'],
        ['Guerra Fria (1947–1991)', 'Mundo bipolar: **EUA (capitalismo)** × **URSS (socialismo)**, sem guerra direta entre os dois. **Muro de Berlim**: erguido em 1961, derrubado em 1989; fim da URSS em 1991.'],
        ['Ditadura militar (1964–1985)', 'Golpe de 1964; **AI-5 (1968)**: fechou o Congresso, suspendeu o habeas corpus para crimes políticos e ampliou a censura ("anos de chumbo"); Anistia (1979), Diretas Já (1984), fim em 1985; Constituição em 1988.'],
      ],
    ),
  ],

  'ingles-revisao': [
    h('Mais dois lembretes'),
    list([
      '**Frequência, com tradução:** *always* = sempre; *usually* = geralmente (na maioria das vezes); *often* = frequentemente; *sometimes* = às vezes; *rarely* = raramente; *never* = nunca.',
      '**Although / even though** = embora (concessão, ideia de contraste): "*Although* it rained, we went out" = Embora tenha chovido, saímos.',
      '**Present perfect com for:** "She **has worked** here **for** six years" = ela começou há seis anos e **continua** trabalhando aqui. Para algo terminado, usa-se o passado simples: "She **worked** here six years ago".',
    ]),
  ],

  'quimica-revisao': [
    h('Mais ferramentas para as questões'),
    list([
      '**Estequiometria:** com a equação balanceada, os coeficientes dão a proporção em mol; transforme em massa com $m=n\\cdot M$. Ex.: em $CaCO_3 \\rightarrow CaO + CO_2$, 100 g de CaCO₃ dão 56 g de CaO e 44 g de CO₂.',
      '**Diluição:** acrescentar água não muda a quantidade de soluto, só o volume: $C_1V_1=C_2V_2$. Se o volume fica 10 vezes maior, a concentração cai 10 vezes. Para um ácido forte, dividir $[H^+]$ por 10 **aumenta o pH em 1** (pH 2 → 3; para ir a pH 4, é preciso diluir 100 vezes).',
      '**Nox:** substância simples (Fe, O₂, Cl₂) tem Nox 0; o oxigênio costuma ter −2; a soma dos Nox em uma substância neutra é 0. Ex.: no Fe₂O₃, $2x+3(-2)=0 \\Rightarrow x=+3$.',
      '**Agentes:** o **agente redutor** é a espécie que **se oxida** (perde elétrons) e provoca a redução da outra; o **agente oxidante** é a que **se reduz**.',
      '**Química ambiental:** o **CO₂** (e o metano, CH₄) são os principais gases do **efeito estufa**; o CO₂ forma ácido carbônico, que é fraco. A **chuva ácida** forte vem do **SO₂** (vira ácido sulfúrico, H₂SO₄) e dos **óxidos de nitrogênio** (viram ácido nítrico, HNO₃), liberados pela queima de combustíveis.',
    ]),
  ],
}

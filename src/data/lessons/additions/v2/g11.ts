import type { Block } from '../../../../domain/lesson'
import { call, h, list, table } from '../b'

/** Complementos de aula para as questões novas do grupo g11. */
export const ADDITIONS_G11: Record<string, Block[]> = {
  'ingles-pratica-2': [
    h('Falsos cognatos e perguntas de quantidade'),
    table(
      ['Palavra', 'Parece', 'Significa'],
      [
        ['actually', 'atualmente', 'na verdade, de fato (atualmente = currently, nowadays)'],
        ['pretend', 'pretender', 'fingir (pretender = intend)'],
        ['attend', 'atender', 'assistir a, comparecer a'],
        ['parents', 'parentes', 'pais (parentes = relatives)'],
        ['library', 'livraria', 'biblioteca (livraria = bookstore)'],
      ],
    ),
    list([
      '**How much** pergunta preço ou quantidade de coisas não contáveis: "How much is it?", "How much water?".',
      '**How many** pergunta quantidade de coisas contáveis, no plural: "How many tickets?".',
      '**so** introduz a consequência (então, por isso); **because** introduz a causa (porque).',
      'Com *does*/*doesn\'t*, o verbo principal fica sem -s: "She **doesn\'t work**", nunca "doesn\'t works".',
    ]),
  ],
  'fisica-pratica-2': [
    h('Dois detalhes que caem junto com essas questões'),
    list([
      '**Intensidade × frequência no efeito fotoelétrico:** aumentar a intensidade da luz aumenta o **número** de fótons, mas não a energia de cada um ($E=h\\,f$). Se a frequência está abaixo de $f_{\\min}=W/h$, nenhuma intensidade arranca elétrons. Quanto maior a função trabalho $W$, maior a frequência mínima.',
      '**Corpo flutuando em equilíbrio:** o empuxo equilibra o peso, $E=P=m\\,g$. Daí sai o volume submerso: $V=\\dfrac{m\\,g}{\\rho\\,g}=\\dfrac{m}{\\rho}$. Lembre que $1\\ \\text{m}^3 = 1\\,000$ L.',
      '**Pressão para profundidade:** de $p=\\rho\\,g\\,h$ vem $h=\\dfrac{p}{\\rho\\,g}$.',
    ]),
  ],
  'matematica-pratica-3': [
    h('Complementos rápidos'),
    list([
      '**"Pelo menos um":** use o complementar. $P(\\text{pelo menos um}) = 1 - P(\\text{nenhum})$.',
      '**Ordem importa:** "a primeira vermelha e a segunda azul" é um só caminho; "uma de cada" soma os dois caminhos (vermelha-azul e azul-vermelha).',
      '**Área do círculo:** $A=\\pi r^2$ (o comprimento da circunferência é $2\\pi r$).',
      '**Escala em área:** se 1 unidade do mapa vale 100 m, 1 unidade de área vale $100\\cdot 100 = 10\\,000\\ \\text{m}^2 = 1$ hectare.',
    ]),
  ],
  'portugues-pratica-2': [
    h('Há × a, o "se" causal e as escolas literárias'),
    list([
      '**Há** (verbo haver) indica tempo **passado** e pode ser trocado por "faz": "Moro aqui **há** cinco anos". **A** indica tempo **futuro** ("daqui **a** dois dias") ou **distância** ("fica **a** 30 km").',
      '**Pois** introduz uma explicação ou justificativa; **portanto**, **logo** e **por isso** introduzem conclusão (consequência).',
      'O "se" também pode ser **conjunção causal**, com sentido de "já que", "visto que", quando o fato é dado como certo: "Melhor não tocar nele **se** está machucado" = já que está machucado. É **condicional** quando apresenta uma hipótese, trocável por "caso": "**Se** chover, a excursão será adiada".',
    ]),
    table(
      ['Escola', 'Marcas principais', 'Autores'],
      [
        ['Barroco', 'conflito entre fé e prazer, linguagem rebuscada', 'Gregório de Matos, Padre Vieira'],
        ['Arcadismo', 'vida simples no campo, equilíbrio', 'Cláudio Manuel da Costa, Tomás Antônio Gonzaga'],
        ['Romantismo', 'emoção, idealização do amor e da mulher, nacionalismo', 'José de Alencar, Álvares de Azevedo'],
        ['Realismo', 'objetividade, crítica à sociedade burguesa, ironia, análise psicológica', 'Machado de Assis, Aluísio Azevedo'],
        ['Modernismo', 'ruptura, liberdade estética, vanguardas europeias', 'Mário de Andrade, Graciliano Ramos, Murilo Mendes'],
      ],
    ),
    call('atencao', 'Na questão da tirinha de Calvin (UEMG 2024), o gabarito oficial considera o "se" **causal** (= já que), pois o personagem afirma que o animal está machucado; não é uma hipótese.'),
  ],
}

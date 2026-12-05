import type { Block } from '../../../../domain/lesson'
import { h, list, p, table } from '../b'

/** Complementos de aula para as questões novas do grupo g14. */
export const ADDITIONS_G14: Record<string, Block[]> = {
  'matematica-revisao': [
    h('Estatística básica'),
    list([
      '**Média aritmética:** some todos os valores e divida pela quantidade de valores.',
      '**Mediana:** coloque os dados **em ordem** e pegue o termo do meio. Se a quantidade for par, faça a média dos dois termos centrais.',
      '**Moda:** o valor que mais se repete.',
    ]),
    p('Exemplo: em 3, 9, 4, 4, 10 a média é $30/5 = 6$; ordenando (3, 4, 4, 9, 10), a mediana é 4 e a moda também é 4.'),
  ],
  'portugues-revisao': [
    h('Conjunções e relações de sentido'),
    table(['Relação', 'Exemplos'], [
      ['Adição', 'e, nem, não só... mas também'],
      ['Oposição (adversativa)', 'mas, porém, contudo, todavia, no entanto'],
      ['Conclusão', 'portanto, logo, por isso, assim'],
      ['Causa', 'porque, como (no início da frase), já que, visto que'],
      ['Concessão', 'embora, ainda que, mesmo que, apesar de'],
      ['Condição', 'se, caso, desde que'],
      ['Finalidade', 'para que, a fim de'],
    ]),
    p('Ao reescrever uma frase, troque a conjunção por outra **da mesma relação**; se trocar a relação (concessão por causa, por exemplo), o sentido muda.'),
    h('Mais concordância'),
    p('**Existir, ocorrer, faltar e restar** são verbos pessoais: concordam com o sujeito, mesmo quando ele vem depois do verbo ("Existem dúvidas"; "Faltam laudos"). Só **haver** (no sentido de existir) e **fazer** (tempo) ficam no singular.'),
    h('Variação linguística'),
    list([
      '**Regional (geográfica):** muda conforme o lugar ("uai", "ocê", "trem" em Minas).',
      '**Social:** muda conforme o grupo, a idade ou a profissão (gírias, jargões).',
      '**Situacional:** mais formal ou informal conforme a situação.',
      '**Histórica:** muda com o tempo ("vossa mercê" → "você").',
    ]),
    p('Nenhuma variedade é "errada": o que existe é uso **adequado** ou inadequado à situação. A norma-padrão é a exigida em textos formais, como a redação.'),
    h('Escolas literárias: marcas e nomes'),
    table(['Escola', 'Marcas', 'Nomes'], [
      ['Barroco', 'conflito fé × razão, antíteses, linguagem rebuscada', 'Gregório de Matos, Padre Vieira'],
      ['Arcadismo', 'bucolismo, pastores, vida simples no campo; em Minas, ligado a Vila Rica e à Inconfidência', 'Tomás Antônio Gonzaga (Marília de Dirceu), Cláudio Manuel da Costa'],
      ['Romantismo', 'emoção, idealização da mulher e do amor, fuga da realidade, nacionalismo, índio como herói', 'José de Alencar, Gonçalves Dias, Álvares de Azevedo'],
      ['Realismo', 'objetividade, crítica social, análise psicológica', 'Machado de Assis'],
      ['Parnasianismo', 'arte pela arte, rigor da forma e da métrica', 'Olavo Bilac'],
      ['Simbolismo', 'musicalidade, aliteração, sinestesia, imagens vagas e espirituais', 'Cruz e Sousa, Alphonsus de Guimaraens'],
      ['Modernismo', 'ruptura com a tradição, Semana de Arte Moderna de 1922, verso livre, linguagem coloquial', 'Mário e Oswald de Andrade, Drummond'],
    ]),
  ],
  'fisica-revisao': [
    h('Flutuação'),
    p('Um corpo que **flutua em equilíbrio** tem empuxo igual ao peso: $E = P$. Como $E = d_{líq}\\cdot V_{sub}\\cdot g$, a fração do corpo que fica submersa é $\\dfrac{V_{sub}}{V} = \\dfrac{d_{corpo}}{d_{líq}}$. Um corpo com densidade 80% da densidade da água fica com 80% do volume submerso.'),
    h('Limiar do efeito fotoelétrico'),
    p('Em $E_c = h\\cdot f - W$, o elétron só é arrancado se a energia do fóton for pelo menos igual à função trabalho ($h\\cdot f \\ge W$). Abaixo disso nenhum elétron sai, por mais intensa que seja a luz.'),
  ],
  'biologia-revisao': [
    h('Sistema ABO'),
    table(['Tipo', 'Aglutinogênio (hemácia)', 'Anticorpo (plasma)', 'Recebe de'], [
      ['A', 'A', 'anti-B', 'A e O'],
      ['B', 'B', 'anti-A', 'B e O'],
      ['AB', 'A e B', 'nenhum', 'todos'],
      ['O', 'nenhum', 'anti-A e anti-B', 'só O'],
    ]),
    h('Grupos de plantas'),
    list([
      '**Briófitas** (musgos): sem vasos condutores.',
      '**Pteridófitas** (samambaias): com vasos, mas sem sementes.',
      '**Gimnospermas** (pinheiros, araucária): com sementes, mas sem frutos ("semente nua").',
      '**Angiospermas** (ipê, feijão): com flores e frutos que envolvem as sementes.',
    ]),
    h('Mais genética e divisão celular'),
    list([
      'A chance de um filho ser menino (ou menina) é $\\dfrac12$. Se a pergunta junta sexo e doença ("menina afetada"), multiplique as duas probabilidades.',
      'Na espécie humana, $2n = 46$: a **mitose** gera 2 células com 46 cromossomos (crescimento e renovação de tecidos); a **meiose** gera 4 células com $n = 23$ (gametas).',
      '**Órgãos análogos** têm a mesma função e origens diferentes (asa de morcego e asa de borboleta).',
    ]),
  ],
}

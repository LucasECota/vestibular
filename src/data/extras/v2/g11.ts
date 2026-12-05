import type { Exercise } from '../../exercises'
import { q2 } from '../../lessons/helpers'

const IN = 'ingles-pratica-2'
const FI = 'fisica-pratica-2'
const MA = 'matematica-pratica-3'
const PO = 'portugues-pratica-2'

/** Questões novas (versão 2) do grupo g11: ingles-pratica-2, fisica-pratica-2, matematica-pratica-3, portugues-pratica-2. */
export const QUESTIONS_G11: Record<string, Exercise[]> = {
  [IN]: [
    q2(
      IN, 1, 'ingles', 'facil',
      'Read the text: "The Doce River crosses the states of Minas Gerais and Espírito Santo. Its water is used by dozens of cities for drinking and irrigation."\nNo texto, o pronome "Its" se refere a:',
      ['The Doce River.', 'Minas Gerais.', 'Dozens of cities.', 'Espírito Santo.'],
      0,
      'Resposta A. "Its" é pronome possessivo de coisa no singular (dele/dela) e retoma o substantivo da frase anterior que "possui" a água: o rio Doce ("a água dele"). Minas Gerais e Espírito Santo aparecem só como os estados que o rio atravessa, e "dozens of cities" é plural, que pediria "their".',
    ),
    q2(
      IN, 2, 'ingles', 'facil',
      'Read the sentence: "Tom pretended to be sick so he could stay home and play video games."\nO verbo "pretended", nesse contexto, significa:',
      ['pretendeu (planejou).', 'fingiu.', 'preferiu.', 'precisou.'],
      1,
      'Resposta B (fingiu). "Pretend" é falso cognato: significa fingir, e não "pretender". O contexto confirma: Tom fingiu estar doente para ficar em casa jogando. "Pretender" (ter a intenção) em inglês seria "intend"; "preferiu" seria "preferred" e "precisou" seria "needed".',
    ),
    q2(
      IN, 3, 'ingles', 'facil',
      'Na rodoviária, Daniela pergunta ao atendente: "____ does the ticket to João Monlevade cost?" e ouve: "It costs forty-five reais."\nA palavra que completa corretamente a pergunta é:',
      ['How many', 'How old', 'Whose', 'How much'],
      3,
      'Resposta D (How much). A resposta informa um preço ("forty-five reais"), e preço se pergunta com "How much". "How many" pergunta quantidade de coisas contáveis (How many tickets?), "How old" pergunta idade e "Whose" pergunta de quem é algo.',
    ),
    q2(
      IN, 4, 'ingles', 'facil',
      'Read the news: "It rained heavily in Belo Horizonte all afternoon, so the outdoor concert at Mineirão was cancelled."\nA palavra "so" estabelece entre as duas partes da frase uma relação de:',
      ['oposição.', 'causa.', 'consequência.', 'adição.'],
      2,
      'Resposta C (consequência). A chuva forte veio primeiro e, por causa dela, o show foi cancelado: "so" introduz o resultado (então, por isso). A causa (a chuva) está na primeira parte e seria introduzida por "because". Oposição seria "but/however"; adição, "and/also".',
    ),
    q2(
      IN, 5, 'ingles', 'facil',
      'Read the dialogue: "How was the Math test, Daniela?" "Oh, it was a piece of cake! I finished it in thirty minutes."\nA expressão "a piece of cake" indica que a prova foi:',
      ['muito difícil.', 'um pedaço de bolo.', 'muito fácil.', 'uma comemoração.'],
      2,
      'Resposta C (muito fácil). "A piece of cake" é expressão idiomática e significa "moleza". O próprio diálogo confirma: ela terminou em trinta minutos. A tradução palavra por palavra ("um pedaço de bolo") não faz sentido aqui, e "muito difícil" é o oposto do que o contexto mostra.',
    ),
    q2(
      IN, 6, 'ingles', 'dificil',
      'Read the text:\n"Brumadinho, a small town in Minas Gerais, became known around the world in 2019, when a mining dam collapsed. The mud destroyed houses, farms and roads. However, its residents have not given up. Many of them actually work today in projects which help to recover the Paraopeba River, whose water was polluted by the mining waste."\nAnalise as afirmativas sobre o texto:\nI. "its" se refere a Brumadinho.\nII. "actually" significa "atualmente".\nIII. "which" se refere a "projects".\nIV. "whose water" indica posse: a água do rio Paraopeba.\nEstá correto o que se afirma em:',
      ['I e II, apenas.', 'I, III e IV, apenas.', 'II, III e IV, apenas.', 'I, II, III e IV.'],
      1,
      'Resposta B. I: correta, "its residents" = os moradores dela, de Brumadinho (a cidade, coisa no singular). II: incorreta, "actually" é falso cognato e significa "na verdade, de fato"; "atualmente" seria "currently/nowadays". III: correta, "which" é o pronome relativo para coisas e retoma "projects" (projetos que ajudam a recuperar o rio). IV: correta, "whose" indica posse: a água que pertence ao rio Paraopeba. Quem marca II cai na armadilha do falso cognato.',
    ),
    q2(
      IN, 7, 'ingles', 'dificil',
      'Assinale a alternativa em que a análise da frase em inglês está INCORRETA.',
      [
        'Em "Did you see any birds at the park?", o uso de "any" está correto porque a frase é uma pergunta.',
        'Em "If we had planted more trees, the city would have been cooler", entende-se que não se plantaram mais árvores e a cidade não ficou mais fresca.',
        'A frase "My cousin doesn\'t works on Saturdays" está correta, pois o sujeito é da 3ª pessoa do singular.',
        'Em "The woman whose car was stolen called the police", "whose" indica posse: o carro era da mulher.',
      ],
      2,
      'Resposta C (é a incorreta). Com he/she/it, o "-s" vai para o auxiliar (does/doesn\'t) e o verbo principal fica na forma base: "My cousin doesn\'t work on Saturdays". "doesn\'t works" marca a 3ª pessoa duas vezes. A está certa: "any" em perguntas. B está certa: terceiro condicional (had + particípio / would have + particípio) fala de algo irreal no passado. D está certa: "whose" = cujo, de quem.',
    ),
  ],
  [FI]: [
    q2(
      FI, 1, 'fisica', 'facil',
      'Um ônibus sai de Belo Horizonte e percorre 100 km até João Monlevade em 1 hora e 15 minutos. A velocidade média do ônibus nesse trajeto é de:',
      ['75 km/h.', '80 km/h.', '87 km/h.', '133 km/h.'],
      1,
      'Resposta B (80 km/h). Converta o tempo para horas decimais: 15 min = 15/60 = 0,25 h, então 1 h 15 min = 1,25 h. v = Δs/Δt = 100/1,25 = 80 km/h. O erro comum é escrever 1,15 h (100/1,15 ≈ 87 km/h). 75 km/h viria de usar 100 · 0,75, e 133 km/h de dividir por 0,75 h.',
    ),
    q2(
      FI, 2, 'fisica', 'facil',
      'Durante uma trilha na Serra do Cipó, uma pessoa grita de frente para um paredão de pedra e ouve o eco 1,2 s depois. Considerando a velocidade do som no ar igual a 340 m/s, a distância entre a pessoa e o paredão é de:',
      ['102 m.', '283 m.', '408 m.', '204 m.'],
      3,
      'Resposta D (204 m). O som vai até o paredão e volta, percorrendo 2d no tempo de 1,2 s: d = v·t/2 = 340 · 1,2 / 2 = 408/2 = 204 m. 408 m é o caminho de ida e volta (esqueceu de dividir por 2). 102 m divide por 2 duas vezes, e 283 m vem de dividir 340 por 1,2.',
    ),
    q2(
      FI, 3, 'fisica', 'facil',
      'Um sensor no fundo de um tanque de uma estação de tratamento de água registra que a pressão exercida apenas pela coluna de água é de 50 000 Pa. Considerando a densidade da água 1 000 kg/m³ e g = 10 m/s², a profundidade da água no tanque é de:',
      ['5 m.', '50 m.', '0,5 m.', '500 m.'],
      0,
      'Resposta A (5 m). Pela pressão hidrostática, p = ρ·g·h, então h = p/(ρ·g) = 50 000/(1 000 · 10) = 50 000/10 000 = 5 m. As outras alternativas erram a potência de 10 na divisão (dividir só por 1 000 dá 50 m, por exemplo).',
    ),
    q2(
      FI, 4, 'fisica', 'facil',
      'Em um eclipse solar, a sombra de um astro cai sobre a superfície da Terra. Sobre a posição dos astros e a fase da Lua nesse fenômeno, é correto afirmar que o alinhamento é:',
      ['Sol – Terra – Lua, na fase de Lua cheia.', 'Sol – Lua – Terra, na fase de Lua nova.', 'Sol – Lua – Terra, na fase de Lua cheia.', 'Terra – Sol – Lua, na fase de Lua nova.'],
      1,
      'Resposta B. No eclipse solar a Lua fica entre o Sol e a Terra, e sua sombra cai sobre a Terra. Nessa posição a face iluminada da Lua está voltada para o Sol, e não vemos nada dela: é a Lua nova. A ordem Sol – Terra – Lua, na Lua cheia, é a do eclipse lunar (alternativa A). C mistura o alinhamento do solar com a fase do lunar, e em D o Sol ficaria no meio, o que não gera eclipse.',
    ),
    q2(
      FI, 5, 'fisica', 'facil',
      'Um metal tem função trabalho W = 2,05 eV. Considerando a constante de Planck h = 4,1 · 10⁻¹⁵ eV·s, a frequência mínima da luz capaz de arrancar elétrons desse metal (efeito fotoelétrico) é de:',
      ['5,0 · 10¹⁴ Hz (500 THz).', '2,0 · 10¹⁴ Hz (200 THz).', '8,4 · 10⁻¹⁵ Hz.', '5,0 · 10¹⁵ Hz (5 000 THz).'],
      0,
      'Resposta A. Um fóton só arranca elétrons se h·f ≥ W, então a frequência mínima é f = W/h = 2,05/(4,1 · 10⁻¹⁵) = 0,5 · 10¹⁵ = 5,0 · 10¹⁴ Hz (500 THz). 8,4 · 10⁻¹⁵ vem de multiplicar W por h em vez de dividir. 5,0 · 10¹⁵ esquece de ajustar a potência ao passar 0,5 para 5,0.',
    ),
    q2(
      FI, 6, 'fisica', 'media',
      'Um bloco de madeira de massa 2 kg flutua em repouso na água de uma lagoa, com parte do volume fora da água. Considerando a densidade da água 1 000 kg/m³ e g = 10 m/s², o volume da parte do bloco que fica submersa é de:',
      ['0,2 L.', '0,02 L.', '2 L.', '20 L.'],
      2,
      'Resposta C (2 L). Se o bloco flutua em equilíbrio, o empuxo equilibra o peso: E = P = m·g = 2 · 10 = 20 N. Como E = ρ·g·V (V = volume submerso): 20 = 1 000 · 10 · V → V = 20/10 000 = 0,002 m³. Como 1 m³ = 1 000 L, V = 2 L. Quem usa a massa (2) no lugar do peso (20 N) encontra 0,2 L; quem converte m³ para litros multiplicando por 10 000 encontra 20 L.',
    ),
    q2(
      FI, 7, 'fisica', 'dificil',
      'Um caminhão de minério de massa 10 toneladas trafega a 72 km/h em uma estrada de Itabira quando o motorista freia. Supondo que a força de frenagem seja constante e igual a 50 000 N, e que ela seja a única força horizontal relevante, a distância percorrida pelo caminhão até parar é de:',
      ['2 m.', '40 m.', '80 m.', '518,4 m.'],
      1,
      'Resposta B (40 m). Converta para o SI: m = 10 t = 10 000 kg e v = 72/3,6 = 20 m/s. A energia cinética inicial é Ec = m·v²/2 = 10 000 · 400/2 = 2 000 000 J. O trabalho da força de frenagem é igual à variação da energia cinética: F·d = Ec → d = 2 000 000/50 000 = 40 m. 518,4 m aparece se você usar 72 km/h sem converter; 80 m, se esquecer o 1/2 da energia cinética; e 2 m, se não elevar a velocidade ao quadrado.',
    ),
    q2(
      FI, 8, 'fisica', 'dificil',
      'Analise as afirmativas sobre fenômenos estudados na Física e marque V para verdadeira e F para falsa.\n( ) No afélio, ponto da órbita mais distante do Sol, a velocidade de um planeta é máxima.\n( ) Um eclipse lunar só pode ocorrer na fase de Lua cheia.\n( ) Quanto maior a função trabalho de um metal, maior a frequência mínima da luz necessária para produzir o efeito fotoelétrico nele.\n( ) Se uma luz verde não arranca elétrons de um metal, basta dobrar a intensidade dessa mesma luz verde para que ela passe a arrancar.\nA sequência correta, de cima para baixo, é:',
      ['V – V – F – F.', 'F – F – V – V.', 'F – V – F – V.', 'F – V – V – F.'],
      3,
      'Resposta D (F – V – V – F). 1ª: falsa, pela 2ª lei de Kepler o planeta é mais lento no afélio; a velocidade é máxima no periélio. 2ª: verdadeira, o eclipse lunar exige o alinhamento Sol – Terra – Lua, que só acontece na Lua cheia. 3ª: verdadeira, pois f mínima = W/h: W maior dá f mínima maior. 4ª: falsa, a intensidade aumenta o número de fótons, mas não a energia de cada fóton (E = h·f); se um fóton verde não tem energia suficiente, muitos fótons verdes também não arrancam elétrons.',
    ),
  ],
  [MA]: [
    q2(
      MA, 1, 'matematica', 'facil',
      'A tarifa de água de uma cidade mineira sofreu dois reajustes seguidos: primeiro de 20% e, alguns meses depois, de 10% sobre o novo valor. Em relação à tarifa original, o aumento acumulado foi de:',
      ['30%.', '32%.', '2%.', '22%.'],
      1,
      'Resposta B (32%). Em porcentagens sucessivas, multiplique os fatores: 1,20 · 1,10 = 1,32, ou seja, a tarifa final é 132% da original, um aumento de 32%. Somar os percentuais (30%) ignora que o segundo reajuste incide sobre um valor já aumentado. Por exemplo, R$ 100 → R$ 120 → R$ 132.',
    ),
    q2(
      MA, 2, 'matematica', 'facil',
      'Em um viveiro de mudas, uma caixa tem 10 mudas: 4 de ipê-amarelo e 6 de jacarandá. Um técnico retira duas mudas ao acaso, uma após a outra, sem reposição. A probabilidade de a primeira ser de ipê-amarelo e a segunda de jacarandá é:',
      ['4/15.', '6/25.', '8/15.', '2/5.'],
      0,
      'Resposta A (4/15). Na 1ª retirada: 4 ipês em 10 mudas, P = 4/10. Sem reposição, sobram 9 mudas, das quais 6 jacarandás: P = 6/9. Multiplicando: 4/10 · 6/9 = 24/90 = 4/15. 6/25 (= 4/10 · 6/10) seria com reposição. 8/15 é a probabilidade de sair uma de cada em qualquer ordem, que não foi o pedido.',
    ),
    q2(
      MA, 3, 'matematica', 'facil',
      'Em um mapa com plano cartesiano (unidades em metros), um irrigador gira e molha uma região circular de centro (−3, 5). A borda dessa região apenas toca o eixo x, que representa uma cerca. A área molhada pelo irrigador é de:',
      ['9π m².', '10π m².', '25π m².', '34π m².'],
      2,
      'Resposta C (25π m²). Se a circunferência só toca o eixo x, ela é tangente a ele, e o raio é a distância do centro ao eixo: o módulo da ordenada, r = |5| = 5 m. Área do círculo: π·r² = 25π m². 9π usaria a abscissa (−3) como raio; 10π confunde área com comprimento (2πr); 34π usa a distância do centro à origem ao quadrado (9 + 25).',
    ),
    q2(
      MA, 4, 'matematica', 'facil',
      'Em um mês, três bairros de João Monlevade reciclaram as seguintes frações do lixo que produziram: bairro X, 3/8; bairro Y, 2/5; bairro Z, 5/12. O bairro que reciclou a maior fração do seu lixo foi:',
      ['X, com 3/8.', 'Y, com 2/5.', 'os três reciclaram a mesma fração.', 'Z, com 5/12.'],
      3,
      'Resposta D (Z). Convertendo para decimais: 3/8 = 0,375; 2/5 = 0,400; 5/12 ≈ 0,417. Pelo mmc 120: 45/120, 48/120 e 50/120. A maior é 5/12. Quem compara só os numeradores ou só os denominadores pode achar que 3/8 ou 2/5 são maiores.',
    ),
    q2(
      MA, 5, 'matematica', 'facil',
      'Um terreno triangular está representado em um plano cartesiano, com coordenadas em metros, pelos vértices (1, 1), (7, 1) e (4, 5). A área desse terreno é de:',
      ['12 m².', '24 m².', '10 m².', '6 m².'],
      0,
      'Resposta A (12 m²). Pela área por coordenadas: (1·1 − 7·1) + (7·5 − 4·1) + (4·1 − 1·5) = −6 + 31 − 1 = 24; a área é |24|/2 = 12 m². Conferindo: a base de (1, 1) a (7, 1) mede 6 e a altura até y = 5 é 4, então 6·4/2 = 12. 24 m² esquece de dividir por 2.',
    ),
    q2(
      MA, 6, 'matematica', 'media',
      'Duas caixas-d’água têm formato de cubo, com arestas a e b (em metros). Sabe-se que a + b = 5 e que a · b = 4. A capacidade total das duas caixas, a³ + b³, em metros cúbicos, é igual a:',
      ['113.', '125.', '65.', '185.'],
      2,
      'Resposta C (65 m³). Use a³ + b³ = (a + b)³ − 3ab(a + b) = 5³ − 3·4·5 = 125 − 60 = 65. Conferindo: as arestas são 1 m e 4 m (soma 5, produto 4), e 1 + 64 = 65. 125 é só (a + b)³, como se (a + b)³ = a³ + b³; 185 soma 60 em vez de subtrair; 113 esquece de multiplicar por (a + b).',
    ),
    q2(
      MA, 7, 'matematica', 'media',
      'Uma bicicleta custa R$ 400,00. A loja A oferece um desconto único de 30%. A loja B oferece dois descontos sucessivos de 15%, o segundo aplicado sobre o preço já com o primeiro desconto. A diferença entre os preços finais nas duas lojas é de:',
      ['R$ 0,00, pois os descontos são equivalentes.', 'R$ 9,00, sendo a loja A mais barata.', 'R$ 12,00, sendo a loja B mais barata.', 'R$ 9,00, sendo a loja B mais barata.'],
      1,
      'Resposta B. Loja A: 400 · 0,70 = R$ 280,00. Loja B: 400 · 0,85 · 0,85 = 400 · 0,7225 = R$ 289,00 (desconto total de 27,75%, e não de 30%). Diferença: 289 − 280 = R$ 9,00, com a loja A mais barata. Achar que dois descontos de 15% equivalem a um de 30% é o erro de somar percentuais.',
    ),
    q2(
      MA, 8, 'matematica', 'dificil',
      'Uma área de reflorestamento às margens do rio Piracicaba foi desenhada em um mapa quadriculado, no qual cada unidade corresponde a 100 m. Os vértices da área, em ordem, são (0, 0), (6, 0), (8, 5) e (2, 7). Sabendo que 1 hectare (ha) equivale a 10 000 m², a área real a ser reflorestada é de:',
      ['0,38 ha.', '76 ha.', '380 ha.', '38 ha.'],
      3,
      'Resposta D (38 ha). Área por coordenadas: (0·0 − 6·0) + (6·5 − 8·0) + (8·7 − 2·5) + (2·0 − 0·7) = 0 + 30 + 46 + 0 = 76; área no mapa = 76/2 = 38 unidades². Cada unidade de comprimento vale 100 m, então cada unidade de área vale 100 · 100 = 10 000 m² = 1 ha. Logo, a área real é 38 ha. 76 ha esquece de dividir por 2; 0,38 ha erra a escala da área (38 · 100 = 3 800 m², usando 100 em vez de 100²); 380 ha converte 380 000 m² dividindo por 1 000, e não por 10 000.',
    ),
    q2(
      MA, 9, 'matematica', 'dificil',
      'Um lote de 12 lâmpadas LED, destinado à iluminação de uma escola, contém 3 lâmpadas defeituosas. Um técnico testa 2 lâmpadas escolhidas ao acaso, uma após a outra, sem reposição. A probabilidade de que pelo menos uma das lâmpadas testadas seja defeituosa é:',
      ['7/16.', '6/11.', '1/22.', '5/11.'],
      3,
      'Resposta D (5/11). Use o complementar: P(pelo menos uma defeituosa) = 1 − P(nenhuma defeituosa). Há 9 boas: P(as duas boas) = 9/12 · 8/11 = 72/132 = 6/11. Logo, 1 − 6/11 = 5/11. 6/11 é a probabilidade de nenhuma defeituosa; 1/22 (= 3/12 · 2/11) é a de as duas serem defeituosas; 7/16 (= 1 − (9/12)²) seria com reposição.',
    ),
  ],
  [PO]: [
    q2(
      PO, 1, 'portugues', 'facil',
      'Leia o aviso de uma companhia de saneamento: "O nível dos reservatórios que abastecem a Região Metropolitana está abaixo de 30% da capacidade; portanto, pedimos que a população economize água."\nO conectivo "portanto" estabelece entre as orações uma relação de:',
      ['adição.', 'oposição.', 'conclusão (consequência).', 'explicação.'],
      2,
      'Resposta C. "Portanto" introduz a conclusão tirada do fato anterior: como o nível está baixo, conclui-se que é preciso economizar. Pode ser trocado por "por isso" ou "logo". Adição seria "além disso"; oposição, "porém"; explicação, "pois" (que viria antes da justificativa, e não da conclusão).',
    ),
    q2(
      PO, 2, 'portugues', 'facil',
      'Leia o recado da professora: "Se chover amanhã, a excursão da turma a Ouro Preto será adiada para a próxima semana."\nNa frase, a palavra "se" é classificada como:',
      ['pronome reflexivo.', 'conjunção condicional.', 'pronome apassivador.', 'índice de indeterminação do sujeito.'],
      1,
      'Resposta B (conjunção condicional). O "se" liga duas orações e apresenta uma hipótese que precisa acontecer para que a outra se realize; pode ser trocado por "caso": "Caso chova amanhã, a excursão será adiada". Como pronome, o "se" acompanharia um verbo ("ele se feriu", "vendem-se casas"), o que não ocorre aqui.',
    ),
    q2(
      PO, 3, 'portugues', 'facil',
      'Leia o trecho: "Acordei antes do sol, abri a janela e senti o cheiro de café vindo da cozinha. Naquele instante, lembrei-me da casa da minha avó, em Itabira, e tive vontade de chorar."\nO narrador desse trecho é classificado como:',
      ['narrador-personagem.', 'narrador-observador.', 'narrador-onisciente.', 'narrador ausente, pois o texto é descritivo.'],
      0,
      'Resposta A (narrador-personagem). O texto está em 1ª pessoa ("acordei", "abri", "lembrei-me", "minha avó"): quem conta a história é quem a vive. O narrador-observador e o onisciente narram em 3ª pessoa ("ele acordou"). Sentimentos aparecem, mas são do próprio narrador, e não de outro personagem.',
    ),
    q2(
      PO, 4, 'portugues', 'facil',
      'Assinale a alternativa em que o uso de "há" ou "a" está de acordo com a norma-padrão.',
      ['Daqui há duas semanas começa o vestibular.', 'A cidade de Itabira fica há 30 km de João Monlevade.', 'Moro em João Monlevade há cinco anos.', 'Ela saiu a pouco tempo e já deve estar chegando.'],
      2,
      'Resposta C. "Há" (verbo haver) indica tempo passado e pode ser trocado por "faz": "Moro aqui faz cinco anos". Em A, o tempo é futuro, então o certo é "daqui a duas semanas". Em B, é distância: "fica a 30 km". Em D, o tempo já passou: "saiu há pouco tempo" (= faz pouco tempo).',
    ),
    q2(
      PO, 5, 'portugues', 'facil',
      'Objetividade, crítica à sociedade burguesa, análise psicológica dos personagens, ironia e denúncia do casamento por interesse, como em "Dom Casmurro" e "Memórias Póstumas de Brás Cubas", de Machado de Assis, são características do:',
      ['Romantismo.', 'Barroco.', 'Arcadismo.', 'Realismo.'],
      3,
      'Resposta D (Realismo). A objetividade, a crítica social, a ironia e a análise psicológica são marcas do Realismo, que reage ao sentimentalismo romântico; Machado de Assis é o principal autor realista do Brasil. O Romantismo idealiza o amor e a mulher; o Barroco expressa o conflito entre fé e prazer; o Arcadismo exalta a vida simples no campo.',
    ),
    q2(
      PO, 6, 'portugues', 'dificil',
      'Leia o texto:\n"Há décadas, a mineração movimenta a economia de Minas Gerais. Porém, os rompimentos das barragens de Mariana, em 2015, e de Brumadinho, em 2019, mostraram o alto custo ambiental dessa atividade. Se as empresas não investirem em segurança, novas tragédias poderão ocorrer. Além disso, é preciso ouvir as comunidades atingidas, pois são elas que convivem diariamente com os riscos."\nAnalise as afirmativas:\nI. "Porém" introduz uma ideia de oposição em relação ao que foi dito na frase anterior.\nII. Em "Se as empresas não investirem em segurança", o "se" é uma conjunção condicional.\nIII. O conectivo "pois" expressa consequência do que foi dito antes.\nIV. A expressão "Há décadas" poderia ser reescrita como "Fazem décadas", sem desrespeitar a norma-padrão.\nEstá correto o que se afirma em:',
      ['I e III, apenas.', 'I e II, apenas.', 'II e IV, apenas.', 'I, II e IV, apenas.'],
      1,
      'Resposta B (I e II). I: correta, "porém" opõe o lado econômico (movimenta a economia) ao custo ambiental. II: correta, o "se" apresenta uma hipótese e equivale a "caso". III: incorreta, "pois" tem valor de explicação: justifica por que é preciso ouvir as comunidades (são elas que convivem com os riscos). IV: incorreta, "fazer" indicando tempo decorrido é impessoal e fica no singular: "Faz décadas", nunca "Fazem décadas".',
    ),
  ],
}

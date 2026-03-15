/**
 * Static curated reviews for all 10 products.
 *
 * 3-5 reviews per product with realistic Brazilian names,
 * cities, and testimonials. Rating distribution: mostly 4-5 stars.
 */

// ─── Types ──────────────────────────────────────────────────────

export interface Review {
  id: number
  productId: number
  name: string
  city: string
  state: string
  rating: number          // 1-5
  text: string
  date: string            // ISO date string
  photoUrl?: string       // optional customer photo
}

// ─── Review Data ────────────────────────────────────────────────

const reviewsMap: Record<number, Review[]> = {
  // 1. Morosil Laranja Moro 500mg
  1: [
    {
      id: 101,
      productId: 1,
      name: 'Fernanda Costa',
      city: 'Sao Paulo',
      state: 'SP',
      rating: 5,
      text: 'Estou no terceiro pote e ja perdi 4cm de cintura! Associei com caminhada e reeducacao alimentar. O produto e excelente e chegou rapido.',
      date: '2026-01-15',
      photoUrl: '/images/reviews/review-1-1.webp',
    },
    {
      id: 102,
      productId: 1,
      name: 'Mariana Oliveira',
      city: 'Belo Horizonte',
      state: 'MG',
      rating: 5,
      text: 'Melhor custo-beneficio em Morosil que encontrei. Comprei o kit de 3 potes e saiu muito em conta. Ja recomendei para todas as amigas.',
      date: '2026-02-03',
    },
    {
      id: 103,
      productId: 1,
      name: 'Patricia Almeida',
      city: 'Rio de Janeiro',
      state: 'RJ',
      rating: 4,
      text: 'Estou no segundo mes de uso e ja percebo diferenca na regiao abdominal. Demora um pouco para fazer efeito mas funciona. Recomendo ter paciencia.',
      date: '2026-01-28',
    },
    {
      id: 104,
      productId: 1,
      name: 'Juliana Santos',
      city: 'Curitiba',
      state: 'PR',
      rating: 5,
      text: 'Produto de qualidade! Capsulas faceis de engolir e sem gosto. Minha nutricionista que indicou e estou adorando os resultados.',
      date: '2026-02-10',
    },
  ],

  // 2. Berberina 500mg
  2: [
    {
      id: 201,
      productId: 2,
      name: 'Carlos Eduardo Mendes',
      city: 'Brasilia',
      state: 'DF',
      rating: 5,
      text: 'Meu endocrinologista indicou a Berberina como auxiliar e estou impressionado. Minha glicemia de jejum baixou significativamente em 2 meses. Produto serio.',
      date: '2026-01-20',
      photoUrl: '/images/reviews/review-2-1.webp',
    },
    {
      id: 202,
      productId: 2,
      name: 'Ana Lucia Ferreira',
      city: 'Salvador',
      state: 'BA',
      rating: 5,
      text: 'Otimo produto! Comecei a tomar ha 6 semanas e ja sinto menos vontade de comer doces. A embalagem chegou bem lacrada e dentro do prazo.',
      date: '2026-02-05',
    },
    {
      id: 203,
      productId: 2,
      name: 'Roberto Silva',
      city: 'Porto Alegre',
      state: 'RS',
      rating: 4,
      text: 'Bom produto, estou usando ha um mes. Senti uma leve melhora na disposicao e no inchaco. Vou continuar para ver resultados mais expressivos.',
      date: '2026-01-30',
    },
    {
      id: 204,
      productId: 2,
      name: 'Claudia Regina Souza',
      city: 'Goiania',
      state: 'GO',
      rating: 5,
      text: 'Ja usei diversas marcas de Berberina e essa e a melhor. Capsulas vegetais de qualidade, sem cheiro e faceis de tomar. Comprei kit de 5 e valeu muito.',
      date: '2026-02-12',
    },
  ],

  // 3. Seca Barriga Composto Termogenico
  3: [
    {
      id: 301,
      productId: 3,
      name: 'Thiago Ribeiro',
      city: 'Recife',
      state: 'PE',
      rating: 5,
      text: 'Tomo antes do treino e a diferenca e brutal! Muito mais suor e disposicao. Ja perdi 3kg em um mes combinando com musculacao e dieta.',
      date: '2026-01-18',
      photoUrl: '/images/reviews/review-3-1.webp',
    },
    {
      id: 302,
      productId: 3,
      name: 'Camila Nunes',
      city: 'Fortaleza',
      state: 'CE',
      rating: 4,
      text: 'Bom termogenico, da bastante energia. So cuidado para nao tomar tarde porque dificulta o sono. Fora isso, super recomendo!',
      date: '2026-02-01',
    },
    {
      id: 303,
      productId: 3,
      name: 'Lucas Pereira',
      city: 'Manaus',
      state: 'AM',
      rating: 5,
      text: 'Melhor termogenico natural que ja usei. A combinacao de cha verde com gengibre e genial. Sinto que meu metabolismo acelerou muito.',
      date: '2026-02-08',
    },
  ],

  // 4. Tribulus Terrestris 1000mg
  4: [
    {
      id: 401,
      productId: 4,
      name: 'Marcos Antonio Lima',
      city: 'Campinas',
      state: 'SP',
      rating: 5,
      text: 'Excelente! A dosagem de 1000mg com 40% de saponinas faz toda a diferenca. Em 3 semanas ja senti melhora na disposicao e nos treinos. Nota 10.',
      date: '2026-01-22',
      photoUrl: '/images/reviews/review-4-1.webp',
    },
    {
      id: 402,
      productId: 4,
      name: 'Rafael de Souza',
      city: 'Florianopolis',
      state: 'SC',
      rating: 5,
      text: 'Produto de alta qualidade. Pesquisei muito antes de comprar e nao me arrependi. A concentracao e realmente alta e os resultados sao visiveis.',
      date: '2026-02-07',
    },
    {
      id: 403,
      productId: 4,
      name: 'Anderson Carvalho',
      city: 'Vitoria',
      state: 'ES',
      rating: 4,
      text: 'Bom suplemento, estou usando ha 1 mes. Senti melhora na energia e disposicao geral. Pretendo continuar e comprar o kit maior.',
      date: '2026-01-25',
    },
    {
      id: 404,
      productId: 4,
      name: 'Pedro Henrique Dias',
      city: 'Natal',
      state: 'RN',
      rating: 5,
      text: 'Tribulus da GE Naturais e superior a outras marcas que ja testei. A diferenca esta na concentracao de saponinas. Comprei 5 potes com desconto e recomendo!',
      date: '2026-02-14',
    },
    {
      id: 405,
      productId: 4,
      name: 'Giovanni Martins',
      city: 'Ribeirao Preto',
      state: 'SP',
      rating: 5,
      text: 'Tenho 45 anos e esse produto me devolveu a disposicao dos 30. Combinei com Maca Peruana e os resultados foram ainda melhores. Top demais!',
      date: '2026-02-11',
    },
  ],

  // 5. Maca Peruana Negra Premium 1200mg
  5: [
    {
      id: 501,
      productId: 5,
      name: 'Gabriel Moreira',
      city: 'Santo Andre',
      state: 'SP',
      rating: 5,
      text: 'Maca Negra Premium e outro nivel! A dosagem de 1200mg e a mais alta que encontrei. Sinto muito mais energia e disposicao no dia a dia.',
      date: '2026-01-25',
      photoUrl: '/images/reviews/review-5-1.webp',
    },
    {
      id: 502,
      productId: 5,
      name: 'Diego Fernandes',
      city: 'Uberlandia',
      state: 'MG',
      rating: 4,
      text: 'Produto bom, mas leva algumas semanas para sentir o efeito completo. A partir da terceira semana percebi melhora significativa na energia e libido.',
      date: '2026-02-02',
    },
    {
      id: 503,
      productId: 5,
      name: 'Ricardo Santos',
      city: 'Joinville',
      state: 'SC',
      rating: 5,
      text: 'Ja uso Maca ha anos e essa e a melhor que ja comprei. A variedade negra realmente e mais potente. Capsulas vegetais sem cheiro, otima qualidade.',
      date: '2026-02-09',
    },
    {
      id: 504,
      productId: 5,
      name: 'Bruno Teixeira',
      city: 'Campo Grande',
      state: 'MS',
      rating: 5,
      text: 'Comprei para mim e para minha esposa. Ambos sentimos melhora na disposicao e bem-estar geral. Frete gratis e entrega em 5 dias uteis. Muito satisfeito!',
      date: '2026-02-15',
    },
  ],

  // 6. Testomax Complexo Masculino
  6: [
    {
      id: 601,
      productId: 6,
      name: 'Alexandre Costa',
      city: 'Sorocaba',
      state: 'SP',
      rating: 5,
      text: 'Formula completa e bem pensada. Ter Tribulus, Maca, Zinco e B6 em uma unica capsula facilita muito. Senti melhora na disposicao ja na segunda semana.',
      date: '2026-01-28',
    },
    {
      id: 602,
      productId: 6,
      name: 'Fernando Rocha',
      city: 'Belem',
      state: 'PA',
      rating: 5,
      text: 'Tenho 52 anos e o Testomax me ajudou demais. Mais energia, melhor humor e disposicao para treinar. O Zinco quelato nessa formula faz diferenca.',
      date: '2026-02-04',
      photoUrl: '/images/reviews/review-6-1.webp',
    },
    {
      id: 603,
      productId: 6,
      name: 'Leandro Alves',
      city: 'Cuiaba',
      state: 'MT',
      rating: 4,
      text: 'Bom produto, so acho que poderia ter mais capsulas por pote. 60 capsulas dura 1 mes, entao ja comprei o kit de 3 potes que sai mais em conta.',
      date: '2026-01-30',
    },
  ],

  // 7. Ashwagandha KSM-66 600mg
  7: [
    {
      id: 701,
      productId: 7,
      name: 'Marina Cardoso',
      city: 'Sao Paulo',
      state: 'SP',
      rating: 5,
      text: 'Mudou minha vida! Sofria muito com ansiedade e o KSM-66 me ajudou demais a dormir melhor e ter mais calma no dia a dia. Uso ha 3 meses e nao largo mais.',
      date: '2026-01-20',
      photoUrl: '/images/reviews/review-7-1.webp',
    },
    {
      id: 702,
      productId: 7,
      name: 'Daniela Martins',
      city: 'Porto Alegre',
      state: 'RS',
      rating: 5,
      text: 'Produto excepcional! Minha psiquiatra aprovou o uso como complemento ao tratamento. Sinto que o estresse diminuiu muito e durmo muito melhor.',
      date: '2026-02-06',
    },
    {
      id: 703,
      productId: 7,
      name: 'Felipe Goncalves',
      city: 'Curitiba',
      state: 'PR',
      rating: 5,
      text: 'Ashwagandha KSM-66 e o padrao ouro e esse produto entrega o que promete. Foco e concentracao no trabalho melhoraram muito. Vale cada centavo.',
      date: '2026-02-10',
    },
    {
      id: 704,
      productId: 7,
      name: 'Isabela Reis',
      city: 'Brasilia',
      state: 'DF',
      rating: 4,
      text: 'Otimo produto, so demorou um pouquinho para eu sentir os efeitos (umas 3 semanas). Mas depois que fez efeito, a diferenca no sono e no estresse e muito perceptivel.',
      date: '2026-01-28',
    },
    {
      id: 705,
      productId: 7,
      name: 'Andre Lopes',
      city: 'Goiania',
      state: 'GO',
      rating: 5,
      text: 'Comecei tomando para o estresse e descobri que tambem melhorou minha performance no treino. Aumento de forca e recuperacao muscular nitida. Produto top!',
      date: '2026-02-13',
    },
  ],

  // 8. Colageno Verisol + Acido Hialuronico
  8: [
    {
      id: 801,
      productId: 8,
      name: 'Luciana Barros',
      city: 'Rio de Janeiro',
      state: 'RJ',
      rating: 5,
      text: 'Minhas unhas estavam quebradicando muito e em 6 semanas de Verisol ja pararam de quebrar! A pele tambem esta mais hidratada. Amei!',
      date: '2026-01-22',
      photoUrl: '/images/reviews/review-8-1.webp',
    },
    {
      id: 802,
      productId: 8,
      name: 'Renata Vieira',
      city: 'Campinas',
      state: 'SP',
      rating: 5,
      text: 'Produto maravilhoso! O acido hialuronico junto com o Verisol faz toda a diferenca. Minha pele nunca esteve tao bonita. Vou comprar mais!',
      date: '2026-02-03',
    },
    {
      id: 803,
      productId: 8,
      name: 'Tatiana Moura',
      city: 'Belo Horizonte',
      state: 'MG',
      rating: 4,
      text: 'Estou no segundo pote e ja vejo melhora nas unhas e cabelo. A pele ainda nao percebi tanta diferenca, mas disseram que demora 8 semanas. Vou continuar.',
      date: '2026-01-30',
    },
    {
      id: 804,
      productId: 8,
      name: 'Cristina Azevedo',
      city: 'Salvador',
      state: 'BA',
      rating: 5,
      text: 'Melhor investimento que fiz em beleza! Muito mais eficiente que cremes caros. O colageno de dentro pra fora faz a diferenca real. Super recomendo!',
      date: '2026-02-11',
    },
  ],

  // 9. Vitamina D3 10.000 UI + K2 MK-7
  9: [
    {
      id: 901,
      productId: 9,
      name: 'Rodrigo Ferreira',
      city: 'Florianopolis',
      state: 'SC',
      rating: 5,
      text: 'Meus niveis de Vitamina D estavam em 15ng/ml. Apos 3 meses com esse suplemento, subiram para 45ng/ml. A combinacao com K2 e essencial. Excelente produto!',
      date: '2026-01-18',
    },
    {
      id: 902,
      productId: 9,
      name: 'Sandra Oliveira',
      city: 'Fortaleza',
      state: 'CE',
      rating: 5,
      text: 'Otima relacao custo-beneficio! 120 capsulas duram 4 meses. Capsulas softgel pequenas e faceis de engolir. Minha imunidade melhorou demais.',
      date: '2026-02-01',
      photoUrl: '/images/reviews/review-9-1.webp',
    },
    {
      id: 903,
      productId: 9,
      name: 'Paulo Henrique Nascimento',
      city: 'Recife',
      state: 'PE',
      rating: 5,
      text: 'Compro essa marca ha 6 meses e sempre com otima qualidade. Meu medico ficou impressionado com a melhora nos exames de sangue. Recomendo demais!',
      date: '2026-02-08',
    },
    {
      id: 904,
      productId: 9,
      name: 'Carla Mendes',
      city: 'Manaus',
      state: 'AM',
      rating: 4,
      text: 'Bom produto, capsulas softgel sao praticas. So gostaria que viesse com mais informacoes sobre a dosagem ideal. Mas o suplemento em si e otimo.',
      date: '2026-01-25',
    },
  ],

  // 10. Oleo de Cartamo + Oleo de Coco 1000mg
  10: [
    {
      id: 1001,
      productId: 10,
      name: 'Priscila Ramos',
      city: 'Sao Paulo',
      state: 'SP',
      rating: 5,
      text: 'Comecei a tomar antes dos treinos de HIIT e senti muito mais disposicao. Alem disso, minha cintura diminuiu 2cm em 6 semanas. Adorei a combinacao com coco!',
      date: '2026-01-20',
    },
    {
      id: 1002,
      productId: 10,
      name: 'Vanessa Barbosa',
      city: 'Curitiba',
      state: 'PR',
      rating: 4,
      text: 'Produto bom e com preco justo. As capsulas sao softgel e nao repetem. Estou no primeiro pote e ja sinto mais disposicao. Vou continuar.',
      date: '2026-02-04',
    },
    {
      id: 1003,
      productId: 10,
      name: 'Gustavo Lima',
      city: 'Goiania',
      state: 'GO',
      rating: 5,
      text: 'Excelente combinacao de CLA com TCM! Uso junto com dieta low carb e os resultados sao visiveis. Energia boa e saciedade. Melhor investimento.',
      date: '2026-02-10',
      photoUrl: '/images/reviews/review-10-1.webp',
    },
  ],
}

// ─── Public API ─────────────────────────────────────────────────

export function getProductReviews(productId: number): Review[] {
  return reviewsMap[productId] ?? []
}

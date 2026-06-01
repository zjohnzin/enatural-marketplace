/**
 * Static curated reviews for all 10 products.
 *
 * 3-5 reviews per product with realistic Portuguese names,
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
      city: 'Lisboa',
      state: 'Lisboa',
      rating: 5,
      text: 'Estou no terceiro frasco e já perdi 4cm de cintura! Associei com caminhada e reeducação alimentar. O produto é excelente e chegou rápido.',
      date: '2026-01-15',
      photoUrl: '/images/reviews/review-1-1.webp',
    },
    {
      id: 102,
      productId: 1,
      name: 'Mariana Oliveira',
      city: 'Porto',
      state: 'Porto',
      rating: 5,
      text: 'Melhor relação qualidade-preço em Morosil que encontrei. Comprei o kit de 3 frascos e ficou muito em conta. Já recomendei a todas as amigas.',
      date: '2026-02-03',
    },
    {
      id: 103,
      productId: 1,
      name: 'Patricia Almeida',
      city: 'Braga',
      state: 'Braga',
      rating: 4,
      text: 'Estou no segundo mês de uso e já percebo diferença na região abdominal. Demora um pouco para fazer efeito mas funciona. Recomendo ter paciência.',
      date: '2026-01-28',
    },
    {
      id: 104,
      productId: 1,
      name: 'Juliana Santos',
      city: 'Coimbra',
      state: 'Coimbra',
      rating: 5,
      text: 'Produto de qualidade! Cápsulas fáceis de engolir e sem gosto. A minha nutricionista que indicou e estou a adorar os resultados.',
      date: '2026-02-10',
    },
  ],

  // 2. Berberina 500mg
  2: [
    {
      id: 201,
      productId: 2,
      name: 'Carlos Eduardo Mendes',
      city: 'Aveiro',
      state: 'Aveiro',
      rating: 5,
      text: 'O meu endocrinologista indicou a Berberina como auxiliar e estou impressionado. A minha glicemia de jejum baixou significativamente em 2 meses. Produto sério.',
      date: '2026-01-20',
      photoUrl: '/images/reviews/review-2-1.webp',
    },
    {
      id: 202,
      productId: 2,
      name: 'Ana Lucia Ferreira',
      city: 'Lisboa',
      state: 'Lisboa',
      rating: 5,
      text: 'Ótimo produto! Comecei a tomar há 6 semanas e já sinto menos vontade de comer doces. A embalagem chegou bem lacrada e dentro do prazo.',
      date: '2026-02-05',
    },
    {
      id: 203,
      productId: 2,
      name: 'Roberto Silva',
      city: 'Porto',
      state: 'Porto',
      rating: 4,
      text: 'Bom produto, estou a usar há um mês. Senti uma leve melhora na disposição e no inchaço. Vou continuar para ver resultados mais expressivos.',
      date: '2026-01-30',
    },
    {
      id: 204,
      productId: 2,
      name: 'Claudia Regina Souza',
      city: 'Braga',
      state: 'Braga',
      rating: 5,
      text: 'Já usei diversas marcas de Berberina e esta é a melhor. Cápsulas vegetais de qualidade, sem cheiro e fáceis de tomar. Comprei kit de 5 e valeu muito.',
      date: '2026-02-12',
    },
  ],

  // 3. Seca Barriga Composto Termogenico
  3: [
    {
      id: 301,
      productId: 3,
      name: 'Thiago Ribeiro',
      city: 'Coimbra',
      state: 'Coimbra',
      rating: 5,
      text: 'Tomo antes do treino e a diferença é brutal! Muito mais suor e disposição. Já perdi 3kg num mês combinando com musculação e dieta.',
      date: '2026-01-18',
      photoUrl: '/images/reviews/review-3-1.webp',
    },
    {
      id: 302,
      productId: 3,
      name: 'Camila Nunes',
      city: 'Aveiro',
      state: 'Aveiro',
      rating: 4,
      text: 'Bom termogénico, dá bastante energia. Só cuidado para não tomar tarde porque dificulta o sono. Fora isso, super recomendo!',
      date: '2026-02-01',
    },
    {
      id: 303,
      productId: 3,
      name: 'Lucas Pereira',
      city: 'Lisboa',
      state: 'Lisboa',
      rating: 5,
      text: 'Melhor termogénico natural que já usei. A combinação de chá verde com gengibre é genial. Sinto que o meu metabolismo acelerou muito.',
      date: '2026-02-08',
    },
  ],

  // 4. Tribulus Terrestris 1000mg
  4: [
    {
      id: 401,
      productId: 4,
      name: 'Marcos Antonio Lima',
      city: 'Porto',
      state: 'Porto',
      rating: 5,
      text: 'Excelente! A dosagem de 1000mg com 40% de saponinas faz toda a diferença. Em 3 semanas já senti melhora na disposição e nos treinos. Nota 10.',
      date: '2026-01-22',
      photoUrl: '/images/reviews/review-4-1.webp',
    },
    {
      id: 402,
      productId: 4,
      name: 'Rafael de Souza',
      city: 'Braga',
      state: 'Braga',
      rating: 5,
      text: 'Produto de alta qualidade. Pesquisei muito antes de comprar e não me arrependi. A concentração é realmente alta e os resultados são visíveis.',
      date: '2026-02-07',
    },
    {
      id: 403,
      productId: 4,
      name: 'Anderson Carvalho',
      city: 'Coimbra',
      state: 'Coimbra',
      rating: 4,
      text: 'Bom suplemento, estou a usar há 1 mês. Senti melhora na energia e disposição geral. Pretendo continuar e comprar o kit maior.',
      date: '2026-01-25',
    },
    {
      id: 404,
      productId: 4,
      name: 'Pedro Henrique Dias',
      city: 'Aveiro',
      state: 'Aveiro',
      rating: 5,
      text: 'Tribulus da GE Naturais é superior a outras marcas que já testei. A diferença está na concentração de saponinas. Comprei 5 potes com desconto e recomendo!',
      date: '2026-02-14',
    },
    {
      id: 405,
      productId: 4,
      name: 'Giovanni Martins',
      city: 'Lisboa',
      state: 'Lisboa',
      rating: 5,
      text: 'Tenho 45 anos e este produto devolveu-me a disposição dos 30. Combinei com Maca Peruana e os resultados foram ainda melhores. Top demais!',
      date: '2026-02-11',
    },
  ],

  // 5. Maca Peruana Negra Premium 1200mg
  5: [
    {
      id: 501,
      productId: 5,
      name: 'Gabriel Moreira',
      city: 'Porto',
      state: 'Porto',
      rating: 5,
      text: 'Maca Negra Premium é outro nível! A dosagem de 1200mg é a mais alta que encontrei. Sinto muito mais energia e disposição no dia a dia.',
      date: '2026-01-25',
      photoUrl: '/images/reviews/review-5-1.webp',
    },
    {
      id: 502,
      productId: 5,
      name: 'Diego Fernandes',
      city: 'Braga',
      state: 'Braga',
      rating: 4,
      text: 'Produto bom, mas leva algumas semanas para sentir o efeito completo. A partir da terceira semana percebi melhora significativa na energia e líbido.',
      date: '2026-02-02',
    },
    {
      id: 503,
      productId: 5,
      name: 'Ricardo Santos',
      city: 'Coimbra',
      state: 'Coimbra',
      rating: 5,
      text: 'Já uso Maca há anos e esta é a melhor que já comprei. A variedade negra realmente é mais potente. Cápsulas vegetais sem cheiro, ótima qualidade.',
      date: '2026-02-09',
    },
    {
      id: 504,
      productId: 5,
      name: 'Bruno Teixeira',
      city: 'Aveiro',
      state: 'Aveiro',
      rating: 5,
      text: 'Comprei para mim e para a minha esposa. Ambos sentimos melhora na disposição e bem-estar geral. Portes grátis e entrega em 5 dias úteis. Muito satisfeito!',
      date: '2026-02-15',
    },
  ],

  // 6. Testomax Complexo Masculino
  6: [
    {
      id: 601,
      productId: 6,
      name: 'Alexandre Costa',
      city: 'Lisboa',
      state: 'Lisboa',
      rating: 5,
      text: 'Fórmula completa e bem pensada. Ter Tribulus, Maca, Zinco e B6 numa única cápsula facilita muito. Senti melhora na disposição já na segunda semana.',
      date: '2026-01-28',
    },
    {
      id: 602,
      productId: 6,
      name: 'Fernando Rocha',
      city: 'Porto',
      state: 'Porto',
      rating: 5,
      text: 'Tenho 52 anos e o Testomax ajudou-me imenso. Mais energia, melhor humor e disposição para treinar. O Zinco quelato nesta fórmula faz diferença.',
      date: '2026-02-04',
      photoUrl: '/images/reviews/review-6-1.webp',
    },
    {
      id: 603,
      productId: 6,
      name: 'Leandro Alves',
      city: 'Braga',
      state: 'Braga',
      rating: 4,
      text: 'Bom produto, só acho que poderia ter mais cápsulas por pote. 60 cápsulas duram 1 mês, então já comprei o kit de 3 potes que sai mais em conta.',
      date: '2026-01-30',
    },
  ],

  // 7. Ashwagandha KSM-66 600mg
  7: [
    {
      id: 701,
      productId: 7,
      name: 'Marina Cardoso',
      city: 'Coimbra',
      state: 'Coimbra',
      rating: 5,
      text: 'Mudou a minha vida! Sofria muito com ansiedade e o KSM-66 ajudou-me imenso a dormir melhor e ter mais calma no dia a dia. Uso há 3 meses e não largo mais.',
      date: '2026-01-20',
      photoUrl: '/images/reviews/review-7-1.webp',
    },
    {
      id: 702,
      productId: 7,
      name: 'Daniela Martins',
      city: 'Aveiro',
      state: 'Aveiro',
      rating: 5,
      text: 'Produto excepcional! A minha psiquiatra aprovou o uso como complemento ao tratamento. Sinto que o stress diminuiu muito e durmo muito melhor.',
      date: '2026-02-06',
    },
    {
      id: 703,
      productId: 7,
      name: 'Felipe Goncalves',
      city: 'Lisboa',
      state: 'Lisboa',
      rating: 5,
      text: 'Ashwagandha KSM-66 é o padrão ouro e este produto entrega o que promete. Foco e concentração no trabalho melhoraram muito. Vale cada cêntimo.',
      date: '2026-02-10',
    },
    {
      id: 704,
      productId: 7,
      name: 'Isabela Reis',
      city: 'Porto',
      state: 'Porto',
      rating: 4,
      text: 'Ótimo produto, só demorou um pouquinho para eu sentir os efeitos (umas 3 semanas). Mas depois que fez efeito, a diferença no sono e no stress é muito percetível.',
      date: '2026-01-28',
    },
    {
      id: 705,
      productId: 7,
      name: 'Andre Lopes',
      city: 'Braga',
      state: 'Braga',
      rating: 5,
      text: 'Comecei a tomar para o stress e descobri que também melhorou a minha performance no treino. Aumento de força e recuperação muscular nítida. Produto top!',
      date: '2026-02-13',
    },
  ],

  // 8. Colageno Verisol + Acido Hialuronico
  8: [
    {
      id: 801,
      productId: 8,
      name: 'Luciana Barros',
      city: 'Coimbra',
      state: 'Coimbra',
      rating: 5,
      text: 'As minhas unhas estavam a partir muito e em 6 semanas de Verisol já pararam de partir! A pele também está mais hidratada. Adorei!',
      date: '2026-01-22',
      photoUrl: '/images/reviews/review-8-1.webp',
    },
    {
      id: 802,
      productId: 8,
      name: 'Renata Vieira',
      city: 'Aveiro',
      state: 'Aveiro',
      rating: 5,
      text: 'Produto maravilhoso! O ácido hialurónico junto com o Verisol faz toda a diferença. A minha pele nunca esteve tão bonita. Vou comprar mais!',
      date: '2026-02-03',
    },
    {
      id: 803,
      productId: 8,
      name: 'Tatiana Moura',
      city: 'Lisboa',
      state: 'Lisboa',
      rating: 4,
      text: 'Estou no segundo pote e já vejo melhora nas unhas e cabelo. A pele ainda não percebi tanta diferença, mas disseram que demora 8 semanas. Vou continuar.',
      date: '2026-01-30',
    },
    {
      id: 804,
      productId: 8,
      name: 'Cristina Azevedo',
      city: 'Porto',
      state: 'Porto',
      rating: 5,
      text: 'Melhor investimento que fiz em beleza! Muito mais eficiente que cremes caros. O colagénio de dentro para fora faz a diferença real. Super recomendo!',
      date: '2026-02-11',
    },
  ],

  // 9. Vitamina D3 10.000 UI + K2 MK-7
  9: [
    {
      id: 901,
      productId: 9,
      name: 'Rodrigo Ferreira',
      city: 'Braga',
      state: 'Braga',
      rating: 5,
      text: 'Os meus níveis de Vitamina D estavam em 15ng/ml. Após 3 meses com este suplemento, subiram para 45ng/ml. A combinação com K2 é essencial. Excelente produto!',
      date: '2026-01-18',
    },
    {
      id: 902,
      productId: 9,
      name: 'Sandra Oliveira',
      city: 'Coimbra',
      state: 'Coimbra',
      rating: 5,
      text: 'Ótima relação custo-benefício! 120 cápsulas duram 4 meses. Cápsulas softgel pequenas e fáceis de engolir. A minha imunidade melhorou imenso.',
      date: '2026-02-01',
      photoUrl: '/images/reviews/review-9-1.webp',
    },
    {
      id: 903,
      productId: 9,
      name: 'Paulo Henrique Nascimento',
      city: 'Aveiro',
      state: 'Aveiro',
      rating: 5,
      text: 'Compro esta marca há 6 meses e sempre com ótima qualidade. O meu médico ficou impressionado com a melhora nos exames de sangue. Recomendo imenso!',
      date: '2026-02-08',
    },
    {
      id: 904,
      productId: 9,
      name: 'Carla Mendes',
      city: 'Lisboa',
      state: 'Lisboa',
      rating: 4,
      text: 'Bom produto, cápsulas softgel são práticas. Só gostaria que viesse com mais informações sobre a dosagem ideal. Mas o suplemento em si é ótimo.',
      date: '2026-01-25',
    },
  ],

  // 10. Oleo de Cartamo + Oleo de Coco 1000mg
  10: [
    {
      id: 1001,
      productId: 10,
      name: 'Priscila Ramos',
      city: 'Porto',
      state: 'Porto',
      rating: 5,
      text: 'Comecei a tomar antes dos treinos de HIIT e senti muito mais disposição. Além disso, a minha cintura diminuiu 2cm em 6 semanas. Adorei a combinação com coco!',
      date: '2026-01-20',
    },
    {
      id: 1002,
      productId: 10,
      name: 'Vanessa Barbosa',
      city: 'Braga',
      state: 'Braga',
      rating: 4,
      text: 'Produto bom e com preço justo. As cápsulas são softgel e não repetem. Estou no primeiro pote e já sinto mais disposição. Vou continuar.',
      date: '2026-02-04',
    },
    {
      id: 1003,
      productId: 10,
      name: 'Gustavo Lima',
      city: 'Coimbra',
      state: 'Coimbra',
      rating: 5,
      text: 'Excelente combinação de CLA com TCM! Uso junto com dieta low carb e os resultados são visíveis. Energia boa e saciedade. Melhor investimento.',
      date: '2026-02-10',
      photoUrl: '/images/reviews/review-10-1.webp',
    },
  ],
}

// ─── Public API ─────────────────────────────────────────────────

export function getProductReviews(productId: number): Review[] {
  return reviewsMap[productId] ?? []
}

/* ============================================================
   GE Naturais Marketplace — Scripts
   Handles: data rendering, animations, carousel, interactions
   ============================================================ */

// ========== UTILS ==========
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ========== PRODUCT DATA ==========
const products = [
  {
    id: 1,
    name: 'Mel Orgânico Silvestre 500g',
    seller: 'Apiário São José',
    price: 42.90,
    originalPrice: 54.90,
    rating: 4.8,
    reviews: 234,
    image: 'img/product-honey.png',
    images: ['img/product-honey.png', 'img/product-granola.png', 'img/product-tea.png'],
    badges: ['organic'],
    tags: ['organic'],
    pix: true,
    category: 'Alimentos Naturais',
    weight: '500g',
    sku: 'MEL-ORG-500',
    stock: 47,
    shortDescription: 'Mel puro extraído de flores silvestres da Mata Atlântica, certificado orgânico pelo IBD.',
    description: 'Nosso Mel Orgânico Silvestre é coletado de colmeias localizadas em áreas de preservação da Mata Atlântica, longe de agrotóxicos e poluição. O processo de extração a frio preserva todas as enzimas, antioxidantes e propriedades antibacterianas naturais do mel. Cada lote é testado em laboratório e certificado pelo IBD (Instituto Biodinâmico). Produção familiar sustentável, sem uso de antibióticos ou produtos químicos nas colmeias.',
    ingredients: ['Mel puro de flores silvestres 100%'],
    howToUse: 'Consuma 1 a 2 colheres de sopa por dia. Pode ser usado puro, em bebidas mornas (não ferventes, para preservar as enzimas), em receitas de culinária ou como adoçante natural.',
    benefits: ['Rico em antioxidantes', 'Propriedades antibacterianas', 'Fonte de energia natural', 'Auxilia na imunidade', 'Adoçante saudável'],
    specifications: { 'Embalagem': 'Vidro âmbar', 'Validade': '24 meses', 'Origem': 'Mata Atlântica, SP', 'Certificação': 'IBD Orgânico', 'Armazenamento': 'Ambiente, longe do calor' },
    sellerInfo: { name: 'Apiário São José', tagline: 'Apicultura familiar sustentável desde 1982', rating: 4.9, totalReviews: 487, productsCount: 24, verified: true },
    reviewsList: [
      { author: 'Mariana C.', rating: 5, date: 'Jan 2026', text: 'Mel incrível! Sabor diferenciado, claramente de qualidade superior. Recebi rápido e bem embalado.' },
      { author: 'Roberto S.', rating: 5, date: 'Dez 2025', text: 'Uso todo dia no chá. Muito melhor que o mel de supermercado. Vale cada centavo.' },
      { author: 'Priscila M.', rating: 4, date: 'Nov 2025', text: 'Excelente produto, orgânico de verdade. Só achei o preço um pouco salgado, mas a qualidade justifica.' }
    ]
  },
  {
    id: 2,
    name: 'Matcha Premium Ceremonial Grade 80g',
    seller: 'Chá & Vida',
    price: 69.90,
    originalPrice: 89.90,
    rating: 4.9,
    reviews: 187,
    image: 'img/product-matcha.png',
    images: ['img/product-matcha.png', 'img/product-tea.png', 'img/product-supplements.png'],
    badges: ['natural', 'vegan'],
    tags: ['vegan', 'organic'],
    pix: true,
    category: 'Chás e Infusões',
    weight: '80g',
    sku: 'MAT-CER-080',
    stock: 23,
    shortDescription: 'Matcha Ceremonial Grade autêntico do Japão, cultivado à sombra e moído em pedra para sabor superior.',
    description: 'Nosso Matcha Ceremonial Grade é proveniente das regiões de Uji e Kagoshima, no Japão, onde as tradições milenares de cultivo são preservadas. As folhas de chá são cultivadas à sombra por 3–4 semanas antes da colheita, o que aumenta a concentração de clorofila e L-teanina. Após a colheita, as folhas são vaporizadas, secas e moídas lentamente em pedras de granito para produzir um pó ultrafino de coloração verde vibrante. Sem aditivos, sem açúcar, 100% folha de chá.',
    ingredients: ['Folha de chá verde (Camellia sinensis) moída 100%'],
    howToUse: 'Peneire 1–2 colheres de chá (2–4g) em uma tigela. Adicione 60–70ml de água a 70°C–80°C. Bata com um chasen (batedor de bambu) em movimentos em "W" até formar espuma. Beba imediatamente. Pode ser usado em receitas, lattes e smoothies.',
    benefits: ['Rico em L-teanina (relaxamento focado)', 'Alto teor de antioxidantes (EGCG)', 'Energia sustentada sem nervosismo', 'Acelera o metabolismo', 'Detox natural'],
    specifications: { 'Grau': 'Ceremonial Grade', 'Origem': 'Uji, Japão', 'Embalagem': 'Lata hermética', 'Validade': '12 meses', 'Armazenamento': 'Refrigerado após aberto' },
    sellerInfo: { name: 'Chá & Vida', tagline: 'Especialistas em chás orientais e infusões premium', rating: 4.8, totalReviews: 312, productsCount: 41, verified: true },
    reviewsList: [
      { author: 'Fernanda L.', rating: 5, date: 'Fev 2026', text: 'O melhor matcha que já experimentei no Brasil. Coloração verde intensa e sabor umami perfeito.' },
      { author: 'Lucas P.', rating: 5, date: 'Jan 2026', text: 'Substituí o café pelo matcha há 3 meses. Energia mais estável, sem ansiedade. Recomendo!' },
      { author: 'Ana B.', rating: 5, date: 'Dez 2025', text: 'Produto de altíssima qualidade. A lata hermética mantém o frescor. Comprarei sempre aqui.' },
      { author: 'Carlos T.', rating: 4, date: 'Nov 2025', text: 'Muito bom, mas prefiro um sabor um pouco menos amargo. Para fãs de matcha tradicional é perfeito.' }
    ]
  },
  {
    id: 3,
    name: 'Kit Óleos Essenciais Relaxamento',
    seller: 'Aroma Natural',
    price: 89.90,
    originalPrice: 119.90,
    rating: 4.7,
    reviews: 156,
    image: 'img/product-oils.png',
    images: ['img/product-oils.png', 'img/product-honey.png', 'img/product-matcha.png'],
    badges: ['natural'],
    tags: ['vegan'],
    pix: true,
    category: 'Óleos Essenciais',
    weight: '3 × 10ml',
    sku: 'KIT-OEO-REL',
    stock: 15,
    shortDescription: 'Kit com 3 óleos essenciais puros para aromaterapia: Lavanda, Ylang Ylang e Bergamota.',
    description: 'Este kit cuidadosamente selecionado reúne os três óleos essenciais mais indicados para relaxamento e bem-estar emocional. A Lavanda (Lavandula angustifolia) é conhecida por suas propriedades calmantes. O Ylang Ylang reduz o estresse e eleva o humor. A Bergamota promove leveza e clareza mental. Todos os óleos são 100% puros, sem diluição, sem aditivos sintéticos, obtidos por destilação a vapor ou prensagem a frio.',
    ingredients: ['Óleo essencial de Lavanda 10ml', 'Óleo essencial de Ylang Ylang 10ml', 'Óleo essencial de Bergamota 10ml'],
    howToUse: 'Difusor: adicione 5–10 gotas. Banho relaxante: misture 15 gotas em sal grosso antes de adicionar à banheira. Massagem: dilua 3–5 gotas em 10ml de óleo vegetal. Inalação direta: pingue 1–2 gotas nas palmas, esfregue e inale profundamente.',
    benefits: ['Reduz ansiedade e estresse', 'Melhora a qualidade do sono', 'Eleva o humor naturalmente', 'Aromaterapia terapêutica', 'Vegano e cruelty-free'],
    specifications: { 'Conteúdo': '3 frascos de 10ml', 'Extração': 'Destilação a vapor / Prensagem a frio', 'Pureza': '100% puro sem diluição', 'Embalagem': 'Vidro âmbar com gotejador', 'Validade': '36 meses' },
    sellerInfo: { name: 'Aroma Natural', tagline: 'Aromaterapia e bem-estar desde 2010', rating: 4.7, totalReviews: 289, productsCount: 35, verified: true },
    reviewsList: [
      { author: 'Juliana F.', rating: 5, date: 'Jan 2026', text: 'Uso o kit todo dia antes de dormir. A combinação de lavanda e ylang ylang é simplesmente divina!' },
      { author: 'Beatriz A.', rating: 5, date: 'Dez 2025', text: 'Qualidade excepcional. Os óleos são muito concentrados e duram bastante. Perfeito para o difusor.' },
      { author: 'Marina R.', rating: 4, date: 'Nov 2025', text: 'Amei o kit, a bergamota tem cheiro maravilhoso. Só achei a embalagem um pouco frágil no transporte.' }
    ]
  },
  {
    id: 4,
    name: 'Granola Artesanal com Castanhas 400g',
    seller: 'Grãos da Terra',
    price: 29.90,
    originalPrice: 36.90,
    rating: 4.6,
    reviews: 312,
    image: 'img/product-granola.png',
    images: ['img/product-granola.png', 'img/product-honey.png', 'img/product-tea.png'],
    badges: ['organic', 'glutenfree'],
    tags: ['organic', 'glutenfree', 'lowcarb'],
    pix: true,
    category: 'Alimentos Naturais',
    weight: '400g',
    sku: 'GRA-ART-400',
    stock: 82,
    shortDescription: 'Granola artesanal sem glúten com mix de castanhas, aveia certificada e mel orgânico, assada lentamente.',
    description: 'Nossa Granola Artesanal é produzida em pequenos lotes para garantir qualidade e frescor. A receita foi desenvolvida por nutricionistas para oferecer o equilíbrio perfeito entre sabor e nutrição. Assada lentamente em baixa temperatura, preserva os nutrientes dos ingredientes. Sem conservantes artificiais, sem corantes, sem glúten certificado. Ideal para café da manhã, lanches ou como cobertura de iogurtes e frutas.',
    ingredients: ['Aveia em flocos certificada sem glúten', 'Castanha-do-Brasil', 'Amêndoas', 'Mel orgânico', 'Óleo de coco extravirgem', 'Coco ralado sem açúcar', 'Canela em pó', 'Sal marinho'],
    howToUse: 'Sirva com iogurte natural, leite vegetal ou frutas frescas. Pode ser consumida pura como snack saudável. Sugestão de porção: 40–50g por refeição.',
    benefits: ['Fonte de fibras e proteínas', 'Sem glúten certificado', 'Energia de longa duração', 'Sem conservantes artificiais', 'Certificada orgânica'],
    specifications: { 'Porção': '40g', 'Calorias': '180kcal por porção', 'Proteínas': '5g', 'Fibras': '4g', 'Embalagem': 'Stand-up pouch com zip-lock', 'Validade': '6 meses' },
    sellerInfo: { name: 'Grãos da Terra', tagline: 'Granolas e cereais artesanais produzidos com amor', rating: 4.8, totalReviews: 392, productsCount: 18, verified: true },
    reviewsList: [
      { author: 'Camila N.', rating: 5, date: 'Fev 2026', text: 'A granola mais gostosa que já comi! Crocante, com gosto de mel e as castanhas deixam tudo mais especial.' },
      { author: 'Diego M.', rating: 5, date: 'Jan 2026', text: 'Celíaco aqui e super aprovado. Sem glúten de verdade, com sabor incrível. Já é produto fixo na minha compra.' },
      { author: 'Sofia V.', rating: 4, date: 'Dez 2025', text: 'Muito boa! Gostaria de uma versão com menos açúcar, mas assim também está ótima. Recomendo.' },
      { author: 'André L.', rating: 5, date: 'Nov 2025', text: 'Uso toda manhã com iogurte de coco. A embalagem com zip-lock mantém crocante por semanas.' }
    ]
  },
  {
    id: 5,
    name: 'Multivitamínico Natural Plant-Based 60caps',
    seller: 'VidaVerde Labs',
    price: 79.90,
    originalPrice: 99.90,
    rating: 4.5,
    reviews: 98,
    image: 'img/product-supplements.png',
    images: ['img/product-supplements.png', 'img/product-matcha.png', 'img/product-granola.png'],
    badges: ['vegan', 'natural'],
    tags: ['vegan', 'sugarfree'],
    pix: true,
    category: 'Suplementos',
    weight: '60 cápsulas',
    sku: 'MUL-VEG-060',
    stock: 34,
    shortDescription: 'Multivitamínico 100% vegano com 23 vitaminas e minerais de fontes vegetais. Sem gelatin, sem lactose.',
    description: 'O Multivitamínico Plant-Based da VidaVerde Labs foi formulado por uma equipe de nutricionistas especializados em nutrição vegana. Cada cápsula fornece 23 micronutrientes essenciais derivados exclusivamente de fontes vegetais, sem ingredientes animais. As cápsulas são de celulose vegetal (HPMC), sem gelatin. Fórmula bioativa com formas mais absorvíveis de cada nutriente: metilfolato (B9), metilcobalamina (B12), vitamina D3 de líquen.',
    ingredients: ['Vitamina A (de cenoura)', 'Vitamina C (de acerola)', 'Vitamina D3 (de líquen)', 'Vitamina E (de girassol)', 'Vitaminas do complexo B (metiladas)', 'Ferro quelato', 'Zinco quelato', 'Selênio', 'Iodo', 'Cápsula de celulose vegetal (HPMC)'],
    howToUse: 'Tome 1 cápsula ao dia, preferencialmente com uma refeição. Não exceda a dose recomendada sem orientação médica ou nutricional.',
    benefits: ['100% vegano e cruelty-free', 'Sem gelatin, lactose ou glúten', 'Formas bioativas mais absorvíveis', 'Formulação completa 23 nutrientes', 'Cápsula de celulose vegetal'],
    specifications: { 'Cápsulas': '60 por frasco', 'Duração': '2 meses', 'Embalagem': 'Frasco HDPE com tampa de segurança', 'Registro': 'ANVISA', 'Validade': '24 meses' },
    sellerInfo: { name: 'VidaVerde Labs', tagline: 'Suplementos 100% vegetais com base científica', rating: 4.6, totalReviews: 203, productsCount: 22, verified: true },
    reviewsList: [
      { author: 'Thaís B.', rating: 5, date: 'Fev 2026', text: 'Sou vegana há 5 anos e esse é o melhor multivitamínico que encontrei. Sem gosto ruim e bem completo.' },
      { author: 'Rafael O.', rating: 4, date: 'Jan 2026', text: 'Boa formulação, especialmente a B12 na forma metilada. Estou usando há 2 meses e me sinto com mais energia.' },
      { author: 'Larissa C.', rating: 5, date: 'Dez 2025', text: 'Finalmente um multivitamínico vegano de qualidade no Brasil. Cápsulas fáceis de engolir, sem cheiro forte.' }
    ]
  },
  {
    id: 6,
    name: 'Chá de Camomila & Mel Orgânico 30 sachês',
    seller: 'Erva Pura',
    price: 34.90,
    originalPrice: 42.90,
    rating: 4.8,
    reviews: 276,
    image: 'img/product-tea.png',
    images: ['img/product-tea.png', 'img/product-honey.png', 'img/product-matcha.png'],
    badges: ['organic'],
    tags: ['organic', 'sugarfree'],
    pix: true,
    category: 'Chás e Infusões',
    weight: '30 sachês (45g)',
    sku: 'CHA-CAM-030',
    stock: 61,
    shortDescription: 'Chá de camomila orgânica com mel desidratado natural. 30 sachês biodegradáveis, sabor suave e reconfortante.',
    description: 'Nosso Chá de Camomila & Mel é cultivado em fazendas orgânicas certificadas no interior de Minas Gerais. A camomila (Matricaria chamomilla) é colhida manualmente no pico da floração para garantir máxima concentração de apigenina, o principal flavonoide responsável pelos efeitos calmantes. O mel desidratado é adicionado na proporção ideal para um toque de doçura natural sem açúcar refinado. Os sachês são biodegradáveis e a caixa é reciclável.',
    ingredients: ['Camomila orgânica (Matricaria chamomilla)', 'Mel desidratado orgânico'],
    howToUse: 'Coloque 1 sachê em uma xícara (200ml). Despeje água quente (90°C) e deixe infundir por 3–5 minutos. Retire o sachê e sirva. Pode ser apreciado quente ou gelado. Recomenda-se 2–3 xícaras ao dia.',
    benefits: ['Efeito calmante natural', 'Auxilia no sono de qualidade', 'Anti-inflamatório natural', 'Sem açúcar adicionado', 'Sachês biodegradáveis'],
    specifications: { 'Sachês': '30 unidades', 'Peso': '45g', 'Embalagem': 'Caixa reciclável', 'Sachê': 'Biodegradável sem agrafes', 'Validade': '24 meses', 'Certificação': 'IBD Orgânico' },
    sellerInfo: { name: 'Erva Pura', tagline: 'Chás e infusões naturais colhidos com respeito à natureza', rating: 4.7, totalReviews: 310, productsCount: 32, verified: true },
    reviewsList: [
      { author: 'Patrícia G.', rating: 5, date: 'Fev 2026', text: 'Uso todo dia antes de dormir. Meu sono melhorou muito desde que comecei. Sabor delicioso e suave.' },
      { author: 'Henrique R.', rating: 5, date: 'Jan 2026', text: 'O toque de mel é perfeito. Não precisa adicionar açúcar nenhum. Chá de qualidade superior.' },
      { author: 'Vanessa K.', rating: 5, date: 'Dez 2025', text: 'Compro para toda a família. As crianças adoram! A embalagem dos sachês é fofa e ecológica.' },
      { author: 'Marcos S.', rating: 4, date: 'Nov 2025', text: 'Chá muito bom. Gostaria que viesse em caixa com 60 sachês. Acaba rápido!' }
    ]
  },
  {
    id: 7,
    name: 'Spirulina em Pó Orgânica 200g',
    seller: 'SuperAlimentos BR',
    price: 54.90,
    originalPrice: 69.90,
    rating: 4.4,
    reviews: 89,
    image: 'img/product-supplements.png',
    images: ['img/product-supplements.png', 'img/product-granola.png', 'img/product-matcha.png'],
    badges: ['organic', 'vegan'],
    tags: ['organic', 'vegan', 'glutenfree'],
    pix: true,
    category: 'Suplementos',
    weight: '200g',
    sku: 'SPI-ORG-200',
    stock: 28,
    shortDescription: 'Spirulina orgânica em pó com alto teor de proteínas (~70%), rica em ferro, B12 e betacaroteno. Pura e sem aditivos.',
    description: 'A Spirulina (Arthrospira platensis) é considerada um dos alimentos mais nutritivos do planeta. Nossa Spirulina Orgânica é cultivada em tanques controlados com água pura e luz solar natural, sem pesticidas ou fertilizantes químicos. Com cerca de 70% de proteína de alta biodisponibilidade, é especialmente indicada para veganos e atletas. Rica em ferro, betacaroteno, vitamina B12, ácidos graxos essenciais e ficocianina (pigmento antioxidante exclusivo das algas azul-verdes).',
    ingredients: ['Spirulina orgânica (Arthrospira platensis) 100%'],
    howToUse: 'Comece com 1/2 colher de chá (2g) ao dia e aumente gradualmente até 1 colher de sopa (5–7g). Misture em sucos, smoothies, vitaminas ou água com limão. Não aqueça para preservar nutrientes.',
    benefits: ['~70% proteína completa', 'Rica em ferro e B12', 'Poderoso antioxidante (ficocianina)', 'Desintoxicação do organismo', 'Ideal para veganos e atletas'],
    specifications: { 'Proteína': '~70% em peso seco', 'Origem': 'Cultivo nacional controlado', 'Embalagem': 'Pouch stand-up com zip-lock', 'Validade': '24 meses', 'Certificação': 'IBD Orgânico' },
    sellerInfo: { name: 'SuperAlimentos BR', tagline: 'Superalimentos orgânicos para máxima performance', rating: 4.5, totalReviews: 178, productsCount: 16, verified: false },
    reviewsList: [
      { author: 'Igor M.', rating: 5, date: 'Jan 2026', text: 'Coloco todo dia no smoothie matinal. Meus exames de ferro melhoraram muito. Produto excelente!' },
      { author: 'Débora L.', rating: 4, date: 'Dez 2025', text: 'Qualidade muito boa. O sabor é forte, mas misturado com banana e laranja fica ótimo.' },
      { author: 'Paulo R.', rating: 4, date: 'Nov 2025', text: 'Spirulina de boa procedência. Gosto que vem com a informação de rastreabilidade do lote.' }
    ]
  },
  {
    id: 8,
    name: 'Manteiga de Karité Pura 200ml',
    seller: 'Beleza Consciente',
    price: 44.90,
    originalPrice: 59.90,
    rating: 4.9,
    reviews: 203,
    image: 'img/product-oils.png',
    images: ['img/product-oils.png', 'img/product-honey.png', 'img/product-granola.png'],
    badges: ['natural', 'vegan'],
    tags: ['vegan', 'organic'],
    pix: true,
    category: 'Cosméticos Naturais',
    weight: '200ml',
    sku: 'KAR-PUR-200',
    stock: 39,
    shortDescription: 'Manteiga de Karité Pura não refinada, extraída a frio no Gana. 100% natural, vegana e cruelty-free.',
    description: 'Nossa Manteiga de Karité (Shea Butter) é proveniente do Gana, onde mulheres cooperativadas extraem manualmente a manteiga das nozes de karitê usando métodos tradicionais. A versão não refinada preserva todos os nutrientes, inclusive ácidos graxos insaturados (oleico e esteárico), vitaminas A, E e F, e triterpenos com propriedades anti-inflamatórias. Consistência mais firme no inverno e mais cremosa no verão — isso é natural e indica ausência de processamento.',
    ingredients: ['Manteiga de Karité (Butyrospermum parkii) 100% não refinada'],
    howToUse: 'Pele: aplique pequena quantidade nas mãos aquecidas e massageie suavemente na área desejada. Ideal para peles secas, cabelos, cutículas e lábios. Cabelos: use como máscara de hidratação profunda, aplique da raiz às pontas, deixe agir 30 minutos e lave.',
    benefits: ['Hidratação profunda e duradoura', 'Anti-inflamatório natural', 'Rico em vitaminas A, E e F', 'Auxilia na cicatrização', '100% vegano e cruelty-free'],
    specifications: { 'Tipo': 'Não refinada (raw)', 'Origem': 'Gana, África Ocidental', 'Embalagem': 'Pote de vidro', 'Validade': '24 meses', 'Certificação': 'Cosmos Natural, Vegan Society' },
    sellerInfo: { name: 'Beleza Consciente', tagline: 'Cosméticos naturais e veganos com impacto positivo', rating: 4.9, totalReviews: 265, productsCount: 15, verified: false },
    reviewsList: [
      { author: 'Aline F.', rating: 5, date: 'Fev 2026', text: 'Uso na pele e nos cabelos. Minha pele nunca esteve tão hidratada. Vale muito mais do que paguei!' },
      { author: 'Renata S.', rating: 5, date: 'Jan 2026', text: 'Produto incrível! Resolvi meu problema de ressecamento nas mãos que nenhum creme comum resolvia.' },
      { author: 'Isabela M.', rating: 5, date: 'Dez 2025', text: 'A manteiga não refinada tem aroma suave e textura deliciosa. Sinto diferença na pele em 2 dias.' },
      { author: 'Thiago B.', rating: 4, date: 'Nov 2025', text: 'Comprei para minha esposa, ela amou! O pote de vidro é um diferencial, fácil de reciclar.' }
    ]
  },
  {
    id: 9,
    name: 'Iogurte de Coco Zero Lactose 400g',
    seller: 'Naturalmente Puro',
    price: 32.90,
    originalPrice: 42.90,
    rating: 4.7,
    reviews: 148,
    image: 'img/product-granola.png',
    images: ['img/product-granola.png', 'img/product-honey.png', 'img/product-tea.png'],
    badges: ['natural', 'vegan'],
    tags: ['lactosefree', 'vegan', 'sugarfree'],
    pix: true,
    category: 'Alimentos Naturais',
    weight: '400g',
    sku: 'IOG-COC-400',
    stock: 19,
    shortDescription: 'Iogurte cremoso de leite de coco fermentado com probióticos vivos. Sem lactose, vegano e sem açúcar adicionado.',
    description: 'Nosso Iogurte de Coco é produzido a partir do leite de coco integral, fermentado com culturas probióticas vivas (Lactobacillus acidophilus, Bifidobacterium lactis e Streptococcus thermophilus). A fermentação natural produz uma textura cremosa semelhante ao iogurte grego tradicional. Sem leite animal, sem lactose, sem soja, sem glúten e sem açúcar adicionado. O sabor levemente ácido é natural do processo de fermentação.',
    ingredients: ['Leite de coco integral (50%)', 'Água', 'Culturas probióticas vivas (L. acidophilus, B. lactis, S. thermophilus)', 'Amido de tapioca (espessante natural)'],
    howToUse: 'Consuma puro, com frutas, granola ou mel. Pode ser usado em receitas salgadas como substituto do iogurte comum ou creme azedo. Mantenha refrigerado (2°–8°C) e consuma em até 5 dias após aberto.',
    benefits: ['Probióticos vivos para saúde intestinal', 'Sem lactose e sem soja', 'Vegano e cruelty-free', 'Rico em gorduras boas do coco', 'Sem açúcar adicionado'],
    specifications: { 'Peso': '400g', 'Refrigeração': 'Obrigatória (2°–8°C)', 'Validade fechado': '30 dias', 'Validade aberto': '5 dias', 'Probióticos': '3 cepas certificadas' },
    sellerInfo: { name: 'Naturalmente Puro', tagline: 'Laticínios vegetais artesanais fermentados com amor', rating: 4.7, totalReviews: 198, productsCount: 9, verified: true },
    reviewsList: [
      { author: 'Gabriela O.', rating: 5, date: 'Jan 2026', text: 'Intolerante à lactose há anos e esse é o melhor iogurte de coco que já provei. Cremoso de verdade!' },
      { author: 'Felipe T.', rating: 5, date: 'Dez 2025', text: 'Perfeito com granola pela manhã. Sem açúcar e ainda assim tem sabor ótimo. Compro toda semana.' },
      { author: 'Simone A.', rating: 4, date: 'Nov 2025', text: 'Gosto muito do produto. Só queria que a validade fosse maior, pois às vezes não consumo a tempo.' }
    ]
  }
];

// ========== SELLERS DATA ==========
const sellers = [
  { name: 'Apiário São José', specialty: 'Mel e Própolis Orgânicos', rating: 4.9, reviews: 487, initial: 'A', emoji: '🍯', color: 'linear-gradient(135deg,#F59E0B,#B45309)', products: 24, verified: true },
  { name: 'Grãos da Terra', specialty: 'Granolas e Cereais Artesanais', rating: 4.8, reviews: 392, initial: 'G', emoji: '🌾', color: 'linear-gradient(135deg,#84CC16,#3F6212)', products: 18, verified: true },
  { name: 'Erva Pura', specialty: 'Chás e Infusões Naturais', rating: 4.7, reviews: 310, initial: 'E', emoji: '🌿', color: 'linear-gradient(135deg,#10B981,#065F46)', products: 32, verified: true },
  { name: 'Beleza Consciente', specialty: 'Cosméticos Naturais e Veganos', rating: 4.9, reviews: 265, initial: 'B', emoji: '🌸', color: 'linear-gradient(135deg,#F472B6,#9D174D)', products: 15, verified: false }
];

// ========== KITS DATA ==========
const kits = [
  {
    name: 'Kit Imunidade Total',
    items: 'Mel Orgânico + Própolis + Vitamina C + Chá de Equinácea',
    price: 149.90,
    originalPrice: 199.60,
    discount: 25,
    image: 'img/product-honey.png',
    tag: 'Mais Vendido'
  },
  {
    name: 'Kit Energia & Foco',
    items: 'Matcha Premium + Spirulina + Guaraná em Pó + Granola Energética',
    price: 169.90,
    originalPrice: 224.70,
    discount: 24,
    image: 'img/product-matcha.png',
    tag: 'Novidade'
  },
  {
    name: 'Kit Relaxamento & Bem-Estar',
    items: 'Óleos Essenciais + Chá Camomila + Melatonina Natural + Lavanda',
    price: 139.90,
    originalPrice: 179.60,
    discount: 22,
    image: 'img/product-tea.png',
    tag: 'Exclusivo'
  }
];

// ========== TESTIMONIALS DATA ==========
const testimonials = [
  {
    name: 'Mariana Costa',
    location: 'Belo Horizonte, MG',
    rating: 5,
    product: 'Mel Orgânico Silvestre',
    text: 'Entrega rápida e o mel veio com sabor incrível. Dá para sentir a qualidade artesanal de verdade.'
  },
  {
    name: 'Rafael Souza',
    location: 'Curitiba, PR',
    rating: 5,
    product: 'Matcha Premium Ceremonial',
    text: 'O matcha chegou muito bem embalado e com excelente aroma. Virou parte da minha rotina da manhã.'
  },
  {
    name: 'Juliana Nunes',
    location: 'São Paulo, SP',
    rating: 4,
    product: 'Granola Artesanal',
    text: 'Granola crocante e sabor equilibrado. Gostei bastante de poder comprar de pequenos produtores em um só lugar.'
  },
  {
    name: 'Carlos Henrique',
    location: 'Recife, PE',
    rating: 5,
    product: 'Kit Óleos Essenciais',
    text: 'Os produtos do kit são ótimos e ajudaram muito na minha rotina de relaxamento. Excelente custo-benefício.'
  },
  {
    name: 'Patrícia Lima',
    location: 'Florianópolis, SC',
    rating: 5,
    product: 'Chá de Camomila & Mel',
    text: 'Chá muito saboroso e com aroma suave. Atendimento atencioso e experiência de compra super tranquila.'
  },
  {
    name: 'Fernanda Alves',
    location: 'Goiânia, GO',
    rating: 4,
    product: 'Multivitamínico Natural',
    text: 'Gostei da seleção de produtos veganos e naturais. A navegação é fácil e encontrei tudo sem dificuldade.'
  }
];

// ========== BLOG DATA ==========
const blogPosts = [
  {
    title: 'Como montar uma rotina natural para começar o dia com mais energia',
    excerpt: 'Dicas práticas com alimentos, chás e hábitos simples para trazer mais disposição para a sua manhã.',
    category: 'Bem-estar',
    readTime: '5 min de leitura',
    image: 'img/product-matcha.png',
    href: '#blog-preview'
  },
  {
    title: 'Guia rápido: como escolher produtos orgânicos de pequenos produtores',
    excerpt: 'Aprenda a avaliar origem, certificações e qualidade para comprar com mais confiança e consciência.',
    category: 'Consumo consciente',
    readTime: '7 min de leitura',
    image: 'img/product-granola.png',
    href: '#blog-preview'
  },
  {
    title: 'Óleos essenciais no dia a dia: usos seguros para relaxamento',
    excerpt: 'Veja formas simples de usar óleos essenciais em casa com foco em bem-estar e segurança.',
    category: 'Autocuidado',
    readTime: '6 min de leitura',
    image: 'img/product-oils.png',
    href: '#blog-preview'
  }
];

// ========== BADGE MAP ==========
const badgeLabels = {
  organic: 'Orgânico',
  natural: '100% Natural',
  vegan: 'Vegano',
  sale: 'Oferta',
  glutenfree: 'Sem Glúten'
};

// ========== SVG ICONS ==========
const starSVG = '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
const heartSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>';
const heartFilledSVG = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>';
const arrowSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
const cartSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>';
const transparentPixel = 'data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=';

// ========== RENDER FUNCTIONS ==========

function renderStars(rating) {
  let html = '<div class="product-card__stars">';
  for (let i = 1; i <= 5; i++) {
    html += i <= Math.round(rating)
      ? starSVG
      : starSVG.replace('fill="currentColor"', 'fill="currentColor" class="empty"');
  }
  html += '</div>';
  return html;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  grid.innerHTML = products.map((p, i) => {
    const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
    return `
    <article class="product-card fade-in fade-in-delay-${Math.min(i % 4 + 1, 6)}" tabindex="0" aria-label="${p.name}">
      <div class="product-card__image">
        <a href="product.html#${p.id}" tabindex="-1" aria-hidden="true">
          <img class="lazy-image" src="${transparentPixel}" data-src="${p.image}" alt="${p.name}" width="300" height="300" loading="lazy">
        </a>
        <div class="product-card__badges">
          ${discount > 0 ? `<span class="badge badge--sale">-${discount}%</span>` : ''}
          ${(p.badges || []).map(b => `<span class="badge badge--${b}">${badgeLabels[b]}</span>`).join('')}
        </div>
        <button class="product-card__wishlist" aria-label="Adicionar ${p.name} aos favoritos">${heartSVG}</button>
      </div>
      <div class="product-card__body">
        <span class="product-card__seller">${p.seller}</span>
        <h3 class="product-card__name"><a href="product.html#${p.id}" class="product-card__name-link">${p.name}</a></h3>
        <div class="product-card__rating">
          ${renderStars(p.rating)}
          <span class="product-card__rating-count">${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-card__pricing">
          <span class="product-card__price">R$ ${p.price.toFixed(2).replace('.', ',')}</span>
          ${p.originalPrice ? `<span class="product-card__price-original">R$ ${p.originalPrice.toFixed(2).replace('.', ',')}</span>` : ''}
        </div>
        ${p.pix ? `<span class="product-card__pix">PIX R$ ${(p.price * 0.95).toFixed(2).replace('.', ',')} (5% off)</span>` : ''}
        <button class="product-card__cart-btn" data-product-id="${p.id}" aria-label="Adicionar ${p.name} ao carrinho">
          ${cartSVG}
          Adicionar
        </button>
      </div>
    </article>
  `}).join('');
}

function renderSellers() {
  const grid = document.getElementById('sellersGrid');
  if (!grid) return;

  const verifiedSVG = '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>';

  grid.innerHTML = sellers.map((s, i) => `
    <div class="seller-card fade-in fade-in-delay-${i + 1}" tabindex="0">
      <div class="seller-card__avatar-wrap">
        <div class="seller-card__avatar" style="background:${s.color}">${s.emoji || s.initial}</div>
        ${s.verified ? '<span class="seller-card__verified" title="Vendedor Verificado">' + verifiedSVG + '</span>' : ''}
      </div>
      <h3 class="seller-card__name">${s.name}</h3>
      <p class="seller-card__specialty">${s.specialty}</p>
      <span class="seller-card__products">${s.products} produtos disponíveis</span>
      <div class="seller-card__rating">
        ${starSVG}
        <span>${s.rating} (${s.reviews} avaliações)</span>
      </div>
      <a href="product.html" class="seller-card__btn" aria-label="Ver loja de ${s.name}">
        Ver Loja ${arrowSVG}
      </a>
    </div>
  `).join('');
}

function renderKits() {
  const grid = document.getElementById('kitsGrid');
  if (!grid) return;

  grid.innerHTML = kits.map((k, i) => `
    <div class="kit-card fade-in fade-in-delay-${i + 1}" tabindex="0">
      <div class="kit-card__image">
        <img class="lazy-image" src="${transparentPixel}" data-src="${k.image}" alt="${k.name}" width="400" height="250" loading="lazy">
      </div>
      <span class="kit-card__tag">${k.tag}</span>
      <div class="kit-card__body">
        <h3 class="kit-card__name">${k.name}</h3>
        <p class="kit-card__items">${k.items}</p>
        <div class="kit-card__pricing">
          <span class="kit-card__price">R$ ${k.price.toFixed(2).replace('.', ',')}</span>
          <span class="kit-card__price-original">R$ ${k.originalPrice.toFixed(2).replace('.', ',')}</span>
          <span class="kit-card__discount">-${k.discount}%</span>
        </div>
        <a href="product.html" class="kit-card__cta-btn" aria-label="Montar kit ${k.name}">
          Montar Meu Kit ${arrowSVG}
        </a>
      </div>
    </div>
  `).join('');
}

function renderTestimonials() {
  const grid = document.getElementById('testimonialGrid');
  if (!grid) return;

  grid.innerHTML = testimonials.map((testimonial, i) => {
    const initials = testimonial.name
      .split(' ')
      .slice(0, 2)
      .map(name => name[0])
      .join('')
      .toUpperCase();

    const stars = Array.from({ length: 5 }, (_, index) => (
      index < testimonial.rating
        ? starSVG
        : starSVG.replace('fill="currentColor"', 'fill="currentColor" class="empty"')
    )).join('');

    return `
      <article class="testimonial-card fade-in fade-in-delay-${(i % 6) + 1}" tabindex="0" aria-label="Depoimento de ${testimonial.name}">
        <div class="testimonial-card__header">
          <div class="testimonial-card__avatar" aria-hidden="true">${initials}</div>
          <div class="testimonial-card__author">
            <strong class="testimonial-card__author-name">${testimonial.name}</strong>
            <span class="testimonial-card__author-meta">${testimonial.location}</span>
          </div>
        </div>
        <div class="testimonial-card__stars" aria-label="${testimonial.rating} de 5 estrelas">
          ${stars}
        </div>
        <p class="testimonial-card__text">"${testimonial.text}"</p>
        <span class="testimonial-card__product">Comprou: ${testimonial.product}</span>
      </article>
    `;
  }).join('');
}

function renderBlogPreview() {
  const grid = document.getElementById('blogGrid');
  if (!grid) return;

  grid.innerHTML = blogPosts.map((post, i) => `
    <article class="blog-card fade-in fade-in-delay-${i + 1}" tabindex="0" aria-label="Artigo: ${post.title}">
      <div class="blog-card__image">
        <img class="lazy-image" src="${transparentPixel}" data-src="${post.image}" alt="${post.title}" width="480" height="300" loading="lazy">
      </div>
      <div class="blog-card__body">
        <div class="blog-card__meta">
          <span class="blog-card__category">${post.category}</span>
          <span class="blog-card__read-time">${post.readTime}</span>
        </div>
        <h3 class="blog-card__title">${post.title}</h3>
        <p class="blog-card__excerpt">${post.excerpt}</p>
        <a href="#blog-preview" class="blog-card__link" data-coming-soon="Artigo completo em breve!" aria-label="Ler artigo: ${post.title}">
          Ler artigo ${arrowSVG}
        </a>
      </div>
    </article>
  `).join('');
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ========== NAVBAR SCROLL EFFECT ==========
function initNavbar() {
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

// ========== FILTER PILLS TOGGLE ==========
const filterMap = {
  'Vegano': 'vegan',
  'Sem Glúten': 'glutenfree',
  'Zero Lactose': 'lactosefree',
  'Orgânico': 'organic',
  'Sem Açúcar': 'sugarfree',
  'Low Carb': 'lowcarb'
};

function initFilterPills() {
  const pills = document.querySelectorAll('.filter-pill');
  const grid = document.getElementById('productsGrid');
  if (pills.length === 0 || !grid) return;

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pill.classList.toggle('active');
      pill.setAttribute('aria-pressed', pill.classList.contains('active') ? 'true' : 'false');
      filterProducts();
    });
  });

  function filterProducts() {
    const activeTags = [];
    pills.forEach(p => {
      if (p.classList.contains('active')) {
        const label = p.textContent.trim();
        const tag = filterMap[label];
        if (tag) activeTags.push(tag);
      }
    });

    const cards = grid.querySelectorAll('.product-card');
    if (cards.length === 0) return;

    let visibleCount = 0;

    cards.forEach((card, index) => {
      const product = products[index];
      if (!product) return;

      const matches = activeTags.length === 0 || activeTags.some(tag => product.tags && product.tags.includes(tag));
      card.style.display = matches ? '' : 'none';
      if (matches) visibleCount++;
    });

    // Show/hide empty state
    let emptyMsg = grid.querySelector('.products__empty');
    if (visibleCount === 0) {
      if (!emptyMsg) {
        emptyMsg = document.createElement('div');
        emptyMsg.className = 'products__empty';
        emptyMsg.innerHTML = '<p>Nenhum produto encontrado para os filtros selecionados.</p>';
        grid.appendChild(emptyMsg);
      }
      emptyMsg.style.display = '';
    } else if (emptyMsg) {
      emptyMsg.style.display = 'none';
    }
  }
  filterProducts(); // apply initial active-pill state on load
}

// ========== FAQ ACCORDION ==========
function initFAQ() {
  const faq = document.getElementById('faq');
  if (!faq || faq.dataset.faqReady === 'true') return;

  faq.dataset.faqReady = 'true';

  const syncFaqOpenClasses = () => {
    faq.querySelectorAll('details').forEach(item => {
      item.classList.toggle('faq__item--open', item.open);
    });
  };

  syncFaqOpenClasses();

  faq.addEventListener('toggle', (e) => {
    const details = e.target;
    if (!details || details.tagName !== 'DETAILS') return;

    if (details.open) {
      faq.querySelectorAll('details').forEach(item => {
        if (item !== details && item.open) {
          item.open = false;
        }
      });
    }

    details.classList.toggle('faq__item--open', details.open);
  }, true);
}

// ========== BACK TO TOP ==========
function initBackToTop() {
  if (document.querySelector('.back-to-top')) return;

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Voltar ao topo');
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20" aria-hidden="true">
      <path d="M12 19V5M5 12l7-7 7 7"/>
    </svg>
  `;

  document.body.appendChild(btn);

  const toggleVisibility = () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  };

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  });

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();
}

// ========== SKELETON LOADING ==========
function initSkeletonLoading() {
  if (document.body.dataset.skeletonLoadingReady === 'true') return;
  document.body.dataset.skeletonLoadingReady = 'true';

  const skeletonCard = `
    <div class="skeleton-card">
      <div class="skeleton-image"></div>
      <div class="skeleton-text"></div>
      <div class="skeleton-text" style="width:60%"></div>
    </div>
  `;

  const injectSkeleton = (gridId, count) => {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = Array.from({ length: count }, () => skeletonCard).join('');
  };

  injectSkeleton('productsGrid', 8);
  injectSkeleton('sellersGrid', 4);
  injectSkeleton('kitsGrid', 3);

  setTimeout(() => {
    renderProducts();
    renderSellers();
    renderKits();
    renderTestimonials();
    renderBlogPreview();
    initLazyImages();
    initScrollAnimations(); // re-run for JS-rendered elements
    initFilterPills();
  }, 900);
}

// ========== TRUST BAR COUNTER ANIMATION ==========
function initCounterAnimation() {
  const trustBar = document.querySelector('.trust-bar, #trustBar');
  if (!trustBar || trustBar.dataset.counterReady === 'true') return;

  trustBar.dataset.counterReady = 'true';

  const rawTargets = Array.from(trustBar.querySelectorAll('.trust-bar__number, .trust-bar__text h3, .trust-bar__text h4, [data-counter]'));
  const items = rawTargets
    .filter(el => /\d/.test(el.textContent || ''))
    .map((el) => {
      const finalText = (el.textContent || '').trim();
      const numberMatch = finalText.match(/\d[\d.,\s]*/);
      if (!numberMatch) return null;

      const numericToken = numberMatch[0];
      const finalValue = Number.parseInt(numericToken.replace(/\D/g, ''), 10);
      if (!Number.isFinite(finalValue)) return null;

      return {
        el,
        finalText,
        finalValue,
        startIndex: numberMatch.index,
        endIndex: (numberMatch.index || 0) + numericToken.length,
        useGrouping: /[.,\s]/.test(numericToken) || finalValue >= 1000
      };
    })
    .filter(Boolean);

  if (items.length === 0) return;

  const toDisplayText = (item, value) => {
    const formatted = item.useGrouping ? value.toLocaleString('pt-BR') : String(value);
    return `${item.finalText.slice(0, item.startIndex || 0)}${formatted}${item.finalText.slice(item.endIndex)}`;
  };

  // Ensure users perceive the counter animation when the trust bar enters viewport.
  items.forEach((item) => {
    item.el.textContent = toDisplayText(item, 0);
  });

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const animateItem = (item) => {
    if (item.el.dataset.counterAnimated === 'true') return;

    item.el.dataset.counterAnimated = 'true';
    const duration = 2000;
    let startTime = null;

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = easeOut(progress);
      const value = Math.round(item.finalValue * eased);
      item.el.textContent = toDisplayText(item, value);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const runAnimation = () => {
    items.forEach(animateItem);
  };

  if (!('IntersectionObserver' in window)) {
    runAnimation();
    return;
  }

  let hasAnimated = false;
  const observer = new IntersectionObserver((entries, io) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || hasAnimated) return;
      hasAnimated = true;
      runAnimation();
      io.unobserve(entry.target);
    });
  }, { threshold: 0.35, rootMargin: '0px 0px -15% 0px' });

  observer.observe(trustBar);
}

// ========== PRODUCT IMAGE ZOOM ==========
function initImageGalleryZoom() {
  if (document.body.dataset.imageGalleryZoomReady === 'true') return;
  document.body.dataset.imageGalleryZoomReady = 'true';

  const getImageParts = (target) => {
    const container = target?.closest?.('.product-card__image');
    if (!container) return null;
    const img = container.querySelector('img');
    if (!img) return null;
    return { container, img };
  };

  document.addEventListener('mouseover', (e) => {
    const parts = getImageParts(e.target);
    if (!parts) return;
    if (e.relatedTarget && parts.container.contains(e.relatedTarget)) return;

    parts.container.style.overflow = 'hidden';
    parts.img.style.transition = parts.img.style.transition || 'transform 180ms ease';
    parts.img.style.willChange = 'transform';
    parts.img.style.transform = 'scale(1.5)';
  });

  document.addEventListener('mousemove', (e) => {
    const parts = getImageParts(e.target);
    if (!parts) return;

    const rect = parts.container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const boundedX = Math.min(100, Math.max(0, x));
    const boundedY = Math.min(100, Math.max(0, y));
    parts.container.style.overflow = 'hidden';
    parts.img.style.transformOrigin = `${boundedX}% ${boundedY}%`;
  });

  document.addEventListener('mouseout', (e) => {
    const parts = getImageParts(e.target);
    if (!parts) return;
    if (e.relatedTarget && parts.container.contains(e.relatedTarget)) return;

    parts.img.style.transform = 'scale(1)';
    parts.img.style.transformOrigin = '50% 50%';
  });
}

// ========== SEARCH SUGGESTIONS ==========
function initSearchSuggestions() {
  const inputs = document.querySelectorAll('.navbar__search input[type="search"], .mobile-menu__search input[type="search"]');
  if (inputs.length === 0) return;

  const rawSuggestions = [
    ...products.map(product => ({ label: product.name, type: 'Produto', sectionId: 'products' })),
    ...sellers.map(seller => ({ label: seller.name, type: 'Vendedor', sectionId: 'sellers' })),
    ...kits.map(kit => ({ label: kit.name, type: 'Kit', sectionId: 'kits' })),
    ...Object.keys(filterMap).map(label => ({ label, type: 'Filtro', sectionId: 'products' }))
  ];

  const suggestions = Array.from(
    new Map(rawSuggestions.map(item => [item.label.toLowerCase(), item])).values()
  );

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  const scrollToSection = (sectionId) => {
    if (!sectionId) return;
    const section = document.getElementById(sectionId);
    if (!section) return;
    const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
    const top = section.getBoundingClientRect().top + window.scrollY - navbarHeight - 12;
    window.scrollTo({ top: Math.max(top, 0), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const setupInput = (input) => {
    if (!input || input.dataset.suggestionsReady === 'true') return;

    const wrapper = input.closest('.navbar__search, .mobile-menu__search');
    if (!wrapper) return;

    input.dataset.suggestionsReady = 'true';
    input.setAttribute('autocomplete', 'off');
    wrapper.style.position = wrapper.style.position || 'relative';

    const dropdown = document.createElement('div');
    dropdown.className = 'search-suggestions';
    dropdown.hidden = true;
    dropdown.setAttribute('role', 'listbox');
    dropdown.setAttribute('aria-label', 'Sugestões de busca');
    wrapper.appendChild(dropdown);

    let results = [];
    let activeIndex = -1;

    const closeSuggestions = () => {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
      activeIndex = -1;
      results = [];
    };

    const renderSuggestions = (query) => {
      const normalizedQuery = query.trim().toLowerCase();

      if (normalizedQuery.length < 2) {
        closeSuggestions();
        return;
      }

      results = suggestions
        .filter(item => item.label.toLowerCase().includes(normalizedQuery))
        .slice(0, 6);

      if (results.length === 0) {
        dropdown.innerHTML = '<div class="search-suggestions__empty">Nenhuma sugestão encontrada.</div>';
        dropdown.hidden = false;
        activeIndex = -1;
        return;
      }

      dropdown.innerHTML = results.map((item, index) => `
        <button
          type="button"
          class="search-suggestions__item ${index === activeIndex ? 'is-active' : ''}"
          role="option"
          aria-selected="${index === activeIndex}"
          data-index="${index}"
        >
          <span class="search-suggestions__item-label">${item.label}</span>
          <span class="search-suggestions__item-type">${item.type}</span>
        </button>
      `).join('');
      dropdown.hidden = false;
    };

    const applySuggestion = (index) => {
      const item = results[index];
      if (!item) return;
      input.value = item.label;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      closeSuggestions();
      scrollToSection(item.sectionId);
    };

    input.addEventListener('input', () => {
      activeIndex = -1;
      renderSuggestions(input.value);
    });

    input.addEventListener('focus', () => {
      if (input.value.trim().length >= 2) {
        renderSuggestions(input.value);
      }
    });

    input.addEventListener('keydown', (e) => {
      if (dropdown.hidden || results.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % results.length;
        renderSuggestions(input.value);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + results.length) % results.length;
        renderSuggestions(input.value);
      } else if (e.key === 'Enter' && activeIndex >= 0) {
        e.preventDefault();
        applySuggestion(activeIndex);
      } else if (e.key === 'Escape') {
        closeSuggestions();
      }
    });

    dropdown.addEventListener('click', (e) => {
      const item = e.target.closest('.search-suggestions__item');
      if (!item) return;
      applySuggestion(Number(item.dataset.index));
    });

    document.addEventListener('click', (e) => {
      if (!wrapper.contains(e.target)) {
        closeSuggestions();
      }
    });
  };

  inputs.forEach(setupInput);
}

// ========== MOBILE SEARCH EXPAND ==========
function initMobileSearch() {
  const searchWrap = document.querySelector('.navbar__search');
  const searchIcon = document.querySelector('.navbar__search-icon');
  if (!searchWrap || !searchIcon) return;

  const isMobile = () => window.innerWidth <= 375;

  searchIcon.style.pointerEvents = 'auto';
  searchIcon.style.cursor = 'pointer';

  searchIcon.addEventListener('click', () => {
    if (!isMobile()) return;
    searchWrap.classList.toggle('expanded');
    if (searchWrap.classList.contains('expanded')) {
      searchWrap.querySelector('input')?.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (isMobile() && !searchWrap.contains(e.target)) {
      searchWrap.classList.remove('expanded');
    }
  });
}

// ========== WISHLIST TOGGLE ==========
function initWishlist() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.product-card__wishlist');
    if (!btn) return;
    e.stopPropagation();
    btn.classList.toggle('active');
    if (btn.classList.contains('active')) {
      btn.innerHTML = heartFilledSVG;
      btn.style.transform = 'scale(1.2)';
      setTimeout(() => btn.style.transform = '', 200);
    } else {
      btn.innerHTML = heartSVG;
    }
  });
}

// ========== GLOBAL CART HELPERS ==========
// These are shared across all pages (index, product, cart)
const CART_STORAGE_KEY = 'ge_naturais_cart_items';

function cartReadItems() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || (parsed.length > 0 && typeof parsed[0] === 'string')) {
      localStorage.removeItem(CART_STORAGE_KEY);
      return [];
    }
    return parsed.filter(item => item && typeof item === 'object' && Number.isFinite(Number(item.id)));
  } catch (e) {
    console.warn('[cartReadItems]', e);
    return [];
  }
}

function cartWriteItems(items) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('[cartWriteItems]', e);
  }
}

function cartUpdateBadge() {
  const badges = document.querySelectorAll('.navbar__cart-count');
  const items = cartReadItems();
  const total = items.reduce((sum, item) => sum + (item.quantity || 1), 0);
  badges.forEach(badge => {
    badge.textContent = total > 0 ? String(total) : '';
    badge.style.display = total > 0 ? '' : 'none';
  });
}

function cartAddItem(product, quantity) {
  const items = cartReadItems();
  const qty = quantity || 1;
  const existing = items.find(i => i.id === product.id);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + qty;
  } else {
    items.push({
      id: product.id,
      name: product.name,
      seller: product.seller,
      price: product.price,
      image: product.image,
      quantity: qty,
      badges: product.badges || []
    });
  }
  cartWriteItems(items);
  cartUpdateBadge();
}

// ========== CART COUNTER ==========
function initCartCounter() {
  const cartBadge = document.querySelector('.navbar__cart-count');
  if (!cartBadge || cartBadge.dataset.cartCounterReady === 'true') return;
  cartBadge.dataset.cartCounterReady = 'true';

  const itemsStorageKey = 'ge_naturais_cart_items';
  const cartButton = cartBadge.closest('.navbar__action-btn');

  const normalizeStoredItem = (item) => {
    if (!item || typeof item !== 'object') return null;

    const id = Number(item.id);
    if (!Number.isFinite(id)) return null;

    const quantityRaw = Number(item.quantity);
    const quantity = Number.isFinite(quantityRaw) && quantityRaw > 0
      ? Math.max(1, Math.floor(quantityRaw))
      : 1;

    const normalizedBadges = Array.isArray(item.badges)
      ? item.badges.filter(Boolean).map((badge) => String(badge))
      : [];

    return {
      ...item,
      id,
      quantity,
      badges: normalizedBadges
    };
  };

  const readStoredItems = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(itemsStorageKey) || '[]');
      if (!Array.isArray(parsed)) return [];
      // Detect old string[] format — wipe it and start fresh
      if (parsed.length > 0 && typeof parsed[0] === 'string') {
        localStorage.removeItem(itemsStorageKey);
        return [];
      }
      return parsed
        .map(normalizeStoredItem)
        .filter(Boolean);
    } catch {
      return [];
    }
  };

  const writeStoredItems = (items) => {
    try {
      localStorage.setItem(itemsStorageKey, JSON.stringify(items));
    } catch {
      // Ignore storage errors (private mode / blocked storage)
    }
  };

  let cartItems = readStoredItems();

  const getTotalCount = () => cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  cartBadge.setAttribute('aria-live', 'polite');

  let flyout = null;
  const ensureFlyout = () => {
    if (!cartButton) return null;
    if (flyout) return flyout;

    flyout = cartButton.querySelector('.cart-flyout') || document.createElement('div');
    flyout.className = 'cart-flyout';
    flyout.hidden = true;
    flyout.setAttribute('aria-label', 'Últimos itens adicionados ao carrinho');

    cartButton.style.position = cartButton.style.position || 'relative';
    Object.assign(flyout.style, {
      position: 'absolute',
      top: 'calc(100% + 10px)',
      right: '0',
      zIndex: '30'
    });

    if (!flyout.parentElement) {
      cartButton.appendChild(flyout);
    }

    return flyout;
  };

  const renderCartFlyout = () => {
    const element = ensureFlyout();
    if (!element) return;

    const latestItems = cartItems.slice(-3).reverse();
    if (latestItems.length === 0) {
      element.innerHTML = '<div class="cart-flyout__empty">Seu carrinho está vazio.</div>';
      return;
    }

    element.innerHTML = `
      <div class="cart-flyout__title">Últimos itens adicionados</div>
      <ul class="cart-flyout__list">
        ${latestItems.map(item => `<li class="cart-flyout__item">${item.name}</li>`).join('')}
      </ul>
    `;
  };

  const updateCartBadge = () => {
    const count = getTotalCount();
    cartBadge.textContent = count > 0 ? String(count) : '';
    cartBadge.style.display = count > 0 ? '' : 'none';
    cartBadge.style.transform = 'scale(1.12)';
    clearTimeout(updateCartBadge.timeoutId);
    updateCartBadge.timeoutId = setTimeout(() => {
      cartBadge.style.transform = '';
    }, 180);
  };
  updateCartBadge.timeoutId = null;

  updateCartBadge();
  renderCartFlyout();

  if (cartButton) {
    const showFlyout = () => {
      renderCartFlyout();
      const element = ensureFlyout();
      if (!element) return;
      element.hidden = false;
      element.classList.add('visible');
    };

    const hideFlyout = () => {
      const element = ensureFlyout();
      if (!element) return;
      element.classList.remove('visible');
      element.hidden = true;
    };

    cartButton.addEventListener('mouseenter', showFlyout);
    cartButton.addEventListener('mouseleave', hideFlyout);
  }

  document.addEventListener('click', (e) => {
    const addToCartButton = e.target.closest('.product-card__cart-btn');
    if (!addToCartButton) return;

    const productId = Number(addToCartButton.dataset.productId);
    const product = typeof products !== 'undefined'
      ? products.find(p => p.id === productId)
      : null;

    if (!product) {
      // Fallback: read name from DOM
      const productCard = addToCartButton.closest('.product-card');
      const name = productCard?.querySelector('.product-card__name')?.textContent?.trim() || 'Produto';
      const existing = cartItems.find(i => i.name === name);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      } else {
        cartItems.push({ id: Date.now(), name, quantity: 1 });
      }
    } else {
      const existing = cartItems.find(i => i.id === product.id);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      } else {
        cartItems.push({
          id: product.id,
          name: product.name,
          seller: product.seller,
          price: product.price,
          image: product.image,
          quantity: 1,
          badges: Array.isArray(product.badges) ? [...product.badges] : []
        });
      }
    }

    writeStoredItems(cartItems);
    updateCartBadge();
    renderCartFlyout();

    addToCartButton.classList.add('is-added');
    clearTimeout(addToCartButton._cartFeedbackTimeout);
    addToCartButton._cartFeedbackTimeout = setTimeout(() => {
      addToCartButton.classList.remove('is-added');
    }, 300);
  });
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href) return;

    if (href === '#') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 12;
    window.scrollTo({
      top: Math.max(targetTop, 0),
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });

    if (history.replaceState) {
      history.replaceState(null, '', href);
    }
  });
}

// ========== HERO SLIDER ==========
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero__slide');
  const dots = document.querySelectorAll('.hero__dot');
  const slider = document.getElementById('heroSlider');
  if (!slider || slides.length <= 1 || dots.length === 0) return;

  let current = 0;
  let interval;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    dots[current].setAttribute('aria-current', 'false');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    dots[current].setAttribute('aria-current', 'true');
  }

  function startAutoPlay() {
    interval = setInterval(() => goTo(current + 1), 5000);
  }

  function stopAutoPlay() {
    clearInterval(interval);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      stopAutoPlay();
      goTo(i);
      startAutoPlay();
    });
  });

  const hero = slider.closest('.hero');
  if (hero && !hero.querySelector('.hero__arrow')) {
    if (!document.getElementById('heroRuntimeControlStyles')) {
      const style = document.createElement('style');
      style.id = 'heroRuntimeControlStyles';
      style.textContent = `
        .hero__arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 44px;
          height: 44px;
          border-radius: var(--radius-full);
          border: 1px solid rgba(255, 255, 255, 0.28);
          background: rgba(0, 0, 0, 0.28);
          color: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 6;
          transition: background var(--transition-fast), transform var(--transition-fast);
        }
        .hero__arrow:hover {
          background: rgba(0, 0, 0, 0.45);
        }
        .hero__arrow:focus-visible {
          outline: 2px solid var(--green-100);
          outline-offset: 2px;
        }
        .hero__arrow--prev {
          left: 16px;
        }
        .hero__arrow--next {
          right: 16px;
        }
        @media (max-width: 768px) {
          .hero__arrow {
            width: 38px;
            height: 38px;
          }
          .hero__arrow--prev {
            left: 8px;
          }
          .hero__arrow--next {
            right: 8px;
          }
        }
      `;
      document.head.appendChild(style);
    }

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'hero__arrow hero__arrow--prev';
    prevBtn.setAttribute('aria-label', 'Slide anterior');
    prevBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20" aria-hidden="true">
        <path d="M15 18l-6-6 6-6"/>
      </svg>
    `;

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'hero__arrow hero__arrow--next';
    nextBtn.setAttribute('aria-label', 'Próximo slide');
    nextBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20" aria-hidden="true">
        <path d="M9 18l6-6-6-6"/>
      </svg>
    `;

    prevBtn.addEventListener('click', () => {
      stopAutoPlay();
      goTo(current - 1);
      startAutoPlay();
    });
    nextBtn.addEventListener('click', () => {
      stopAutoPlay();
      goTo(current + 1);
      startAutoPlay();
    });

    hero.appendChild(prevBtn);
    hero.appendChild(nextBtn);
  }

  slider.addEventListener('mouseenter', stopAutoPlay);
  slider.addEventListener('mouseleave', startAutoPlay);

  // Touch/swipe support
  let touchStartX = 0;
  let touchStartY = 0;

  slider.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  slider.addEventListener('touchend', (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    const deltaY = e.changedTouches[0].clientY - touchStartY;
    // Only trigger if horizontal swipe is dominant (> 40px) and not a vertical scroll
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      stopAutoPlay();
      goTo(deltaX < 0 ? current + 1 : current - 1);
      startAutoPlay();
    }
  }, { passive: true });

  startAutoPlay();
}

const A11Y_FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll(A11Y_FOCUSABLE_SELECTOR))
    .filter((el) => !el.hasAttribute('disabled') && !el.hasAttribute('hidden') && el.getAttribute('aria-hidden') !== 'true');
}

function createFocusTrap(container, options = {}) {
  const onEscape = typeof options.onEscape === 'function' ? options.onEscape : null;
  let isActive = false;

  const handleKeydown = (e) => {
    if (!isActive) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      onEscape?.();
      return;
    }

    if (e.key !== 'Tab') return;

    const focusable = getFocusableElements(container);
    if (focusable.length === 0) {
      e.preventDefault();
      container.focus?.();
      return;
    }

    const active = document.activeElement;
    const activeIndex = focusable.indexOf(active);

    if (activeIndex === -1) {
      e.preventDefault();
      (e.shiftKey ? focusable[focusable.length - 1] : focusable[0]).focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
      return;
    }

    if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return {
    activate(initialFocusElement) {
      if (isActive) return;
      isActive = true;

      if (container && !container.hasAttribute('tabindex')) {
        container.setAttribute('tabindex', '-1');
      }

      document.addEventListener('keydown', handleKeydown);
      const focusable = getFocusableElements(container);
      (initialFocusElement || focusable[0] || container).focus?.();
    },
    deactivate() {
      if (!isActive) return;
      isActive = false;
      document.removeEventListener('keydown', handleKeydown);
    }
  };
}

function escapeHTML(value) {
  return String(value || '').replace(/[&<>"']/g, (char) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      '\'': '&#39;'
    };
    return entities[char] || char;
  });
}

function initAccessibilityLiveRegions() {
  const productsGrid = document.getElementById('productsGrid');
  if (productsGrid) {
    productsGrid.setAttribute('aria-live', 'polite');
    productsGrid.setAttribute('aria-atomic', 'false');
  }

  document.querySelectorAll('.navbar__cart-count').forEach((badge) => {
    badge.setAttribute('aria-live', 'polite');
  });
}

// ========== NEWSLETTER FORM ==========
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form || form.dataset.newsletterReady === 'true') return;
  form.dataset.newsletterReady = 'true';

  if (!document.getElementById('newsletterRuntimeA11yStyles')) {
    const runtimeStyle = document.createElement('style');
    runtimeStyle.id = 'newsletterRuntimeA11yStyles';
    runtimeStyle.textContent = `
      .newsletter__form {
        flex-wrap: wrap;
      }
      .newsletter__consent {
        flex-basis: 100%;
        display: flex;
        align-items: flex-start;
        gap: var(--space-2);
        color: rgba(255, 255, 255, 0.88);
        font-size: 0.82rem;
        line-height: 1.45;
        text-align: left;
      }
      .newsletter__consent-checkbox {
        margin-top: 0.15rem;
        accent-color: var(--green-500);
      }
      .newsletter__consent a {
        color: var(--green-100);
        text-decoration: underline;
      }
      .newsletter__consent a:hover {
        color: var(--white);
      }
      .newsletter__error {
        flex-basis: 100%;
        margin: 0;
        color: var(--terracotta);
        font-size: 0.82rem;
        text-align: left;
      }
    `;
    document.head.appendChild(runtimeStyle);
  }

  const emailInput = form.querySelector('input[type="email"]');
  const submitButton = form.querySelector('button[type="submit"]');
  if (!emailInput || !submitButton) return;

  const consentId = 'newsletterConsent';
  let consentInput = form.querySelector(`#${consentId}`);

  if (!consentInput) {
    const consentLabel = document.createElement('label');
    consentLabel.className = 'newsletter__consent';
    consentLabel.innerHTML = `
      <input class="newsletter__consent-checkbox" type="checkbox" id="${consentId}" name="newsletterConsent" required>
      <span>Li e aceito receber comunicações por e-mail conforme a <a href="privacy.html" target="_blank" rel="noopener">Política de Privacidade</a>.</span>
    `;
    form.insertBefore(consentLabel, submitButton);
    consentInput = consentLabel.querySelector('input');
  }

  let errorMessage = form.querySelector('.newsletter__error');
  if (!errorMessage) {
    errorMessage = document.createElement('p');
    errorMessage.className = 'newsletter__error';
    errorMessage.id = 'newsletterError';
    errorMessage.setAttribute('role', 'alert');
    errorMessage.setAttribute('aria-live', 'polite');
    errorMessage.hidden = true;
    form.appendChild(errorMessage);
  }

  emailInput.setAttribute('aria-describedby', errorMessage.id);
  consentInput?.setAttribute('aria-describedby', errorMessage.id);

  const clearError = () => {
    errorMessage.hidden = true;
    errorMessage.textContent = '';
    emailInput.removeAttribute('aria-invalid');
    consentInput?.removeAttribute('aria-invalid');
  };

  const showError = (message, field) => {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
    field?.setAttribute('aria-invalid', 'true');
    field?.focus();
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearError();

    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailValue)) {
      showError('Digite um e-mail válido para continuar.', emailInput);
      return;
    }

    if (!consentInput?.checked) {
      showError('Você precisa aceitar a Política de Privacidade para se cadastrar.', consentInput);
      return;
    }

    form.innerHTML = `
      <div class="newsletter__success" role="status" aria-live="polite">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="40" height="40" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-5"/>
        </svg>
        <p>Obrigado! Seu cupom de 10% foi enviado para <strong>${escapeHTML(emailValue)}</strong>.</p>
      </div>`;
  });

  emailInput.addEventListener('input', clearError);
  consentInput?.addEventListener('change', clearError);
}


function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const navbar = document.getElementById('navbar');
  if (!toggle || !navbar || toggle.dataset.mobileMenuReady === 'true') return;
  toggle.dataset.mobileMenuReady = 'true';

  // Create mobile menu overlay
  const overlay = document.createElement('div');
  overlay.className = 'mobile-menu-overlay';
  overlay.id = 'mobileMenuOverlay';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `
    <div class="mobile-menu">
      <button class="mobile-menu__close" aria-label="Fechar menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
      <nav class="mobile-menu__nav">
        <a href="#categories" class="mobile-menu__link">Categorias</a>
        <a href="#products" class="mobile-menu__link">Ofertas</a>
        <a href="#sellers" class="mobile-menu__link">Vendedores</a>
        <a href="#kits" class="mobile-menu__link">Kits</a>
      </nav>
      <div class="mobile-menu__search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <input type="search" placeholder="Buscar produtos..." aria-label="Buscar produtos">
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const menu = overlay.querySelector('.mobile-menu');
  const closeBtn = overlay.querySelector('.mobile-menu__close');
  if (!menu || !closeBtn) return;

  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-modal', 'true');
  menu.setAttribute('aria-label', 'Menu principal mobile');
  toggle.setAttribute('aria-controls', overlay.id);
  toggle.setAttribute('aria-expanded', 'false');

  let lastFocusedElement = null;
  const focusTrap = createFocusTrap(menu, {
    onEscape: () => closeMenu()
  });

  function openMenu() {
    if (overlay.classList.contains('active')) return;
    lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    toggle.setAttribute('aria-expanded', 'true');
    setTimeout(() => {
      focusTrap.activate(closeBtn);
    }, 140);
  }

  function closeMenu() {
    if (!overlay.classList.contains('active')) return;
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    toggle.setAttribute('aria-expanded', 'false');
    focusTrap.deactivate();

    if (lastFocusedElement && document.contains(lastFocusedElement)) {
      lastFocusedElement.focus();
      return;
    }

    toggle.focus();
  }

  toggle.addEventListener('click', () => {
    if (overlay.classList.contains('active')) {
      closeMenu();
      return;
    }
    openMenu();
  });

  closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeMenu();
  });

  overlay.querySelectorAll('.mobile-menu__link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// ========== ACTIVE NAV LINK ON SCROLL ==========
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__link');
  if (sections.length === 0 || navLinks.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' });

  sections.forEach(section => observer.observe(section));
}

// ========== LAZY IMAGES ==========
function initLazyImages() {
  const lazyImages = Array.from(document.querySelectorAll('img[data-src], img[data-srcset]'));
  if (lazyImages.length === 0) return;

  const loadImage = (img) => {
    if (!img || img.dataset.lazyLoaded === 'true') return;

    const markLoaded = () => {
      img.dataset.lazyLoaded = 'true';
      img.classList.add('lazy-image--loaded');
    };

    if (img.dataset.src) {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    }

    if (img.dataset.srcset) {
      img.srcset = img.dataset.srcset;
      img.removeAttribute('data-srcset');
    }

    if (img.complete) {
      markLoaded();
      return;
    }

    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', () => {
      img.dataset.lazyLoaded = 'true';
    }, { once: true });
  };

  if (!('IntersectionObserver' in window)) {
    lazyImages.forEach(loadImage);
    return;
  }

  const observer = new IntersectionObserver((entries, io) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      loadImage(entry.target);
      io.unobserve(entry.target);
    });
  }, {
    rootMargin: '200px 0px',
    threshold: 0.01
  });

  lazyImages.forEach(img => observer.observe(img));
}

// ========== CART PAGE ==========

function getShippingInfo(uf) {
  const regions = {
    SP: { rate: 12.90, delivery: '1–2 dias úteis' },
    RJ: { rate: 12.90, delivery: '2–3 dias úteis' },
    MG: { rate: 12.90, delivery: '2–3 dias úteis' },
    ES: { rate: 12.90, delivery: '2–3 dias úteis' },
    PR: { rate: 14.90, delivery: '3–4 dias úteis' },
    SC: { rate: 14.90, delivery: '3–4 dias úteis' },
    RS: { rate: 14.90, delivery: '3–4 dias úteis' },
    GO: { rate: 16.90, delivery: '4–5 dias úteis' },
    MT: { rate: 16.90, delivery: '4–5 dias úteis' },
    MS: { rate: 16.90, delivery: '4–5 dias úteis' },
    DF: { rate: 16.90, delivery: '4–5 dias úteis' },
    BA: { rate: 18.90, delivery: '5–7 dias úteis' },
    SE: { rate: 18.90, delivery: '5–7 dias úteis' },
    AL: { rate: 18.90, delivery: '5–7 dias úteis' },
    PE: { rate: 18.90, delivery: '5–7 dias úteis' },
    PB: { rate: 18.90, delivery: '5–7 dias úteis' },
    RN: { rate: 18.90, delivery: '5–7 dias úteis' },
    CE: { rate: 18.90, delivery: '5–7 dias úteis' },
    PI: { rate: 18.90, delivery: '5–7 dias úteis' },
    MA: { rate: 18.90, delivery: '5–7 dias úteis' },
    AM: { rate: 22.90, delivery: '7–10 dias úteis' },
    PA: { rate: 22.90, delivery: '7–10 dias úteis' },
    AC: { rate: 22.90, delivery: '7–10 dias úteis' },
    RO: { rate: 22.90, delivery: '7–10 dias úteis' },
    RR: { rate: 22.90, delivery: '7–10 dias úteis' },
    AP: { rate: 22.90, delivery: '7–10 dias úteis' },
    TO: { rate: 22.90, delivery: '7–10 dias úteis' },
  };
  return regions[uf] || { rate: 18.90, delivery: '5–8 dias úteis' };
}

function initCartPage() {
  const root = document.getElementById('cartRoot');
  if (!root) return;

  document.body.dataset.page = 'cart';

  const STORAGE_KEY = 'ge_naturais_cart_items';

  if (!document.getElementById('cartRuntimeStyles')) {
    const runtimeStyle = document.createElement('style');
    runtimeStyle.id = 'cartRuntimeStyles';
    runtimeStyle.textContent = `
      @media (max-width: 768px) {
        body[data-page="cart"] .whatsapp-float {
          display: none;
        }

        body[data-page="cart"] .cart-item__remove {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-full);
          color: var(--gray-500);
        }

        body[data-page="cart"] .cart-page__clear-btn {
          font-size: 0.76rem;
          gap: 2px;
          white-space: nowrap;
        }
      }

      @media (max-width: 375px) {
        body[data-page="cart"] .cart-page__items-header {
          padding-right: var(--space-2);
        }

        body[data-page="cart"] .cart-page__clear-btn {
          font-size: 0.72rem;
          width: 28px;
          min-width: 28px;
          margin-right: 2px;
          padding: 0;
          transform: translateX(-2px);
          justify-content: center;
        }

        body[data-page="cart"] .cart-page__clear-btn svg {
          width: 16px;
          height: 16px;
        }
      }
    `;
    document.head.appendChild(runtimeStyle);
  }

  const normalizeStoredItem = (item) => {
    if (!item || typeof item !== 'object') return null;

    const id = Number(item.id);
    if (!Number.isFinite(id)) return null;

    const quantityRaw = Number(item.quantity);
    const quantity = Number.isFinite(quantityRaw) && quantityRaw > 0
      ? Math.max(1, Math.floor(quantityRaw))
      : 1;

    const priceRaw = Number(item.price);
    const price = Number.isFinite(priceRaw) && priceRaw >= 0 ? priceRaw : 0;

    return {
      id,
      name: typeof item.name === 'string' && item.name.trim() ? item.name : 'Produto',
      seller: typeof item.seller === 'string' && item.seller.trim() ? item.seller : 'Marketplace GE Naturais',
      price,
      image: typeof item.image === 'string' && item.image.trim() ? item.image : 'img/product-honey.png',
      quantity,
      badges: Array.isArray(item.badges)
        ? item.badges.filter(Boolean).map((badge) => String(badge))
        : []
    };
  };

  const readStoredItems = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      // Guard against old string[] format
      if (!Array.isArray(parsed) || (parsed.length > 0 && typeof parsed[0] === 'string')) {
        localStorage.removeItem(STORAGE_KEY);
        return [];
      }
      return parsed
        .map(normalizeStoredItem)
        .filter(Boolean);
    } catch (e) {
      console.warn('[initCartPage] Failed to read cart:', e);
      return [];
    }
  };

  const writeStoredItems = (items) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('[initCartPage] Failed to save cart:', e);
    }
  };

  // Badge label map
  const badgeLabels = {
    organic: 'Orgânico',
    vegan: 'Vegano',
    natural: 'Natural',
    glutenfree: 'Sem Glúten',
    lowcarb: 'Low Carb',
    sugarfree: 'Sem Açúcar',
  };

  // STATE
  let cartItems = readStoredItems();
  let shippingInfo = null; // { city, uf, rate, delivery }
  let pixEnabled = false;

  // DOM refs
  const itemsList = document.getElementById('cartItemsList');
  const itemsHeader = document.getElementById('cartItemsHeader');
  const clearBtn = document.getElementById('clearCartBtn');
  const summarySubtotal = document.getElementById('summarySubtotal');
  const summaryShipping = document.getElementById('summaryShipping');
  const summaryPix = document.getElementById('summaryPix');
  const summaryPixRow = document.getElementById('summaryPixRow');
  const summaryTotal = document.getElementById('summaryTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const cepInput = document.getElementById('cepInput');
  const cepBtn = document.getElementById('cepBtn');
  const cepResult = document.getElementById('cepResult');
  const pixToggle = document.getElementById('pixToggle');
  const pixToggleRow = document.getElementById('pixToggleRow');
  const modalOverlay = document.getElementById('cartModalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalWhatsapp = document.getElementById('modalWhatsapp');
  const recommendationsGrid = document.getElementById('cartRecommendationsGrid');
  const cartPageCount = document.getElementById('cartPageCount');

  const fmt = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const getSubtotal = () => cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const syncNavbarCartBadge = () => {
    const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.navbar__cart-count').forEach((el) => {
      el.textContent = totalQty > 0 ? String(totalQty) : '';
      el.style.display = totalQty > 0 ? '' : 'none';
    });
  };

  const updateCartPageCount = () => {
    if (!cartPageCount) return;
    const total = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    cartPageCount.textContent = `${total} ${total === 1 ? 'item' : 'itens'}`;
    cartPageCount.setAttribute('aria-label', `${total} ${total === 1 ? 'item' : 'itens'} no carrinho`);
  };

  const syncClearButtonLabel = () => {
    if (!clearBtn) return;

    const isCompact = window.innerWidth <= 375;
    const labelText = isCompact ? '' : 'Limpar carrinho';
    const textNode = Array.from(clearBtn.childNodes).find(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0
    );

    if (textNode) {
      textNode.textContent = labelText ? ` ${labelText}` : '';
      return;
    }

    let label = clearBtn.querySelector('.cart-page__clear-btn-text');
    if (!label) {
      label = document.createElement('span');
      label.className = 'cart-page__clear-btn-text';
      clearBtn.appendChild(label);
    }

    label.textContent = labelText;
    label.hidden = isCompact;
  };

  syncClearButtonLabel();
  window.addEventListener('resize', syncClearButtonLabel, { passive: true });

  if (pixToggle) {
    pixToggle.setAttribute('aria-pressed', 'false');
  }

  // ---- RENDER ITEMS ----
  const renderCartItems = () => {
    if (!itemsList) return;

    updateCartPageCount();

    if (cartItems.length === 0) {
      if (itemsHeader) itemsHeader.style.display = 'none';
      itemsList.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="64" height="64">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <path d="M3 6h18"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </div>
          <h2 class="cart-empty__title">Seu carrinho está vazio</h2>
          <p class="cart-empty__text">Adicione produtos naturais e orgânicos para começar sua compra saudável.</p>
          <a href="index.html" class="cart-empty__cta">Explorar Produtos</a>
        </div>`;
      if (checkoutBtn) checkoutBtn.disabled = true;
      if (pixToggleRow) pixToggleRow.style.display = 'none';
      return;
    }

    if (itemsHeader) itemsHeader.style.display = '';
    if (checkoutBtn) checkoutBtn.disabled = false;
    if (pixToggleRow) pixToggleRow.style.display = '';

    itemsList.innerHTML = cartItems.map(item => {
      const badgesHtml = (item.badges || []).map(b =>
        `<span class="badge badge--${b}">${badgeLabels[b] || b}</span>`
      ).join('');

      return `
        <article class="cart-item" data-item-id="${item.id}">
          <div class="cart-item__image-wrap">
            <img src="${item.image}" alt="${item.name}" class="cart-item__image" loading="lazy" width="90" height="90">
          </div>
          <div class="cart-item__info">
            <p class="cart-item__seller">${item.seller}</p>
            <h3 class="cart-item__name">${item.name}</h3>
            ${badgesHtml ? `<div class="cart-item__badges">${badgesHtml}</div>` : ''}
            <div class="cart-item__qty-row">
              <div class="cart-qty-stepper" role="group" aria-label="Quantidade de ${item.name}">
                <button class="cart-qty-stepper__btn" data-action="decrease" data-id="${item.id}" aria-label="Diminuir quantidade">−</button>
                <span class="cart-qty-stepper__count" aria-live="polite">${item.quantity}</span>
                <button class="cart-qty-stepper__btn" data-action="increase" data-id="${item.id}" aria-label="Aumentar quantidade">+</button>
              </div>
              <span class="cart-item__unit-price">${fmt(item.price)} / un.</span>
            </div>
          </div>
          <div class="cart-item__price-col">
            <span class="cart-item__subtotal">${fmt(item.price * item.quantity)}</span>
            <button class="cart-item__remove" data-action="remove" data-id="${item.id}" aria-label="Remover ${item.name} do carrinho">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true">
                <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
              </svg>
            </button>
          </div>
        </article>`;
    }).join('');
  };

  // ---- RENDER SUMMARY ----
  const renderSummary = () => {
    const subtotal = getSubtotal();

    if (summarySubtotal) summarySubtotal.textContent = fmt(subtotal);

    // Shipping
    let shippingDisplay = '';
    let shippingVal = 0;
    const qualifiesFreeShipping = subtotal >= 150;

    if (!shippingInfo) {
      shippingDisplay = '<span class="cart-summary__value cart-summary__value--pending">Calcule o frete</span>';
    } else if (qualifiesFreeShipping) {
      shippingDisplay = '<span class="cart-summary__value cart-summary__value--free">Grátis</span>';
      shippingVal = 0;
    } else {
      shippingDisplay = `<span class="cart-summary__value">${fmt(shippingInfo.rate)}</span>`;
      shippingVal = shippingInfo.rate;
    }
    if (summaryShipping) summaryShipping.innerHTML = shippingDisplay;

    // PIX discount
    const pixDiscount = pixEnabled ? subtotal * 0.05 : 0;
    if (summaryPixRow) summaryPixRow.style.display = pixEnabled ? '' : 'none';
    if (summaryPix) summaryPix.textContent = `−${fmt(pixDiscount)}`;

    if (
      shippingInfo &&
      cepResult &&
      !cepResult.classList.contains('cart-cep__result--error') &&
      !cepResult.classList.contains('cart-cep__result--loading')
    ) {
      const frete = qualifiesFreeShipping ? 'Grátis' : fmt(shippingInfo.rate);
      cepResult.innerHTML = `<strong>${frete}</strong> &bull; Estimado: ${shippingInfo.delivery} para ${shippingInfo.city}/${shippingInfo.uf}`;
      cepResult.className = 'cart-cep__result';
    }

    // Total
    const total = subtotal + shippingVal - pixDiscount;
    if (summaryTotal) summaryTotal.textContent = fmt(total);
  };

  // ---- RENDER RECOMMENDATIONS ----
  const renderRecommendations = () => {
    if (!recommendationsGrid) return;
    const recommendationsSection = recommendationsGrid.closest('.cart-recommendations');
    const cartIds = new Set(cartItems.map(i => i.id));
    const pool = products.filter(p => !cartIds.has(p.id));
    // Shuffle and pick up to 4
    const picks = [...pool].sort(() => 0.5 - Math.random()).slice(0, 4);

    if (picks.length === 0) {
      if (recommendationsSection) recommendationsSection.style.display = 'none';
      return;
    }

    if (recommendationsSection) recommendationsSection.style.display = '';

    recommendationsGrid.innerHTML = picks.map(p => {
      const badgesHtml = (p.badges || []).map(b =>
        `<span class="badge badge--${b}">${badgeLabels[b] || b}</span>`
      ).join('');
      const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
      return `
        <article class="product-card">
          <div class="product-card__image-wrap">
            <img src="${p.image}" alt="${p.name}" class="product-card__image" loading="lazy" width="280" height="280">
            <div class="product-card__badges">${badgesHtml}</div>
          </div>
          <div class="product-card__body">
            <p class="product-card__seller">${p.seller}</p>
            <h3 class="product-card__name">${p.name}</h3>
            <div class="product-card__rating">
              <span class="product-card__stars" aria-hidden="true">${stars}</span>
              <span class="product-card__reviews">(${p.reviews})</span>
            </div>
            <div class="product-card__pricing">
              ${p.originalPrice ? `<span class="product-card__original">${fmt(p.originalPrice)}</span>` : ''}
              <span class="product-card__price">${fmt(p.price)}</span>
            </div>
            <button class="product-card__cart-btn" data-product-id="${p.id}" aria-label="Adicionar ${p.name} ao carrinho">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <path d="M3 6h18"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              Adicionar
            </button>
          </div>
        </article>`;
    }).join('');
  };

  // ---- QUANTITY STEPPER & REMOVE (event delegation) ----
  if (itemsList) {
    itemsList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = parseInt(btn.dataset.id, 10);
      const idx = cartItems.findIndex(i => i.id === id);
      if (idx === -1) return;

      if (action === 'increase') {
        cartItems[idx].quantity++;
      } else if (action === 'decrease') {
        if (cartItems[idx].quantity > 1) {
          cartItems[idx].quantity--;
        }
      } else if (action === 'remove') {
        cartItems.splice(idx, 1);
      }

      if (cartItems.length === 0) {
        shippingInfo = null;
        pixEnabled = false;
        if (pixToggle) {
          pixToggle.classList.remove('cart-pix--active');
          pixToggle.setAttribute('aria-pressed', 'false');
        }
        if (cepResult) {
          cepResult.textContent = '';
          cepResult.className = 'cart-cep__result';
        }
      }

      writeStoredItems(cartItems);
      renderCartItems();
      renderSummary();
      renderRecommendations();
      syncNavbarCartBadge();
    });
  }

  if (recommendationsGrid) {
    recommendationsGrid.addEventListener('click', (e) => {
      const addButton = e.target.closest('.product-card__cart-btn');
      if (!addButton) return;

      requestAnimationFrame(() => {
        cartItems = readStoredItems();
        renderCartItems();
        renderSummary();
        renderRecommendations();
        syncNavbarCartBadge();
      });
    });
  }

  // ---- CLEAR CART ----
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (!confirm('Deseja limpar todos os itens do carrinho?')) return;
      cartItems = [];
      writeStoredItems(cartItems);
      shippingInfo = null;
      pixEnabled = false;
      if (pixToggle) {
        pixToggle.classList.remove('cart-pix--active');
        pixToggle.setAttribute('aria-pressed', 'false');
      }
      if (cepResult) { cepResult.textContent = ''; cepResult.className = 'cart-cep__result'; }
      if (cepInput) cepInput.value = '';
      renderCartItems();
      renderSummary();
      renderRecommendations();
      syncNavbarCartBadge();
    });
  }

  // ---- CEP SHIPPING ----
  const calculateShipping = async () => {
    if (!cepInput) return;
    const rawCep = cepInput.value.replace(/\D/g, '');
    if (rawCep.length !== 8) {
      if (cepResult) {
        cepResult.textContent = 'CEP inválido. Informe 8 dígitos.';
        cepResult.className = 'cart-cep__result cart-cep__result--error';
      }
      return;
    }

    if (cepBtn) { cepBtn.disabled = true; cepBtn.textContent = 'Calculando...'; }
    if (cepResult) { cepResult.textContent = ''; cepResult.className = 'cart-cep__result cart-cep__result--loading'; cepResult.textContent = 'Buscando CEP...'; }

    try {
      const res = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
      const data = await res.json();

      if (data.erro) {
        if (cepResult) {
          cepResult.textContent = 'CEP não encontrado. Verifique e tente novamente.';
          cepResult.className = 'cart-cep__result cart-cep__result--error';
        }
        shippingInfo = null;
      } else {
        const region = getShippingInfo(data.uf);
        const subtotal = getSubtotal();
        shippingInfo = {
          city: data.localidade,
          uf: data.uf,
          rate: region.rate,
          delivery: region.delivery
        };
        const frete = subtotal >= 150 ? 'Grátis' : fmt(region.rate);
        if (cepResult) {
          cepResult.innerHTML = `<strong>${frete}</strong> &bull; Estimado: ${region.delivery} para ${data.localidade}/${data.uf}`;
          cepResult.className = 'cart-cep__result';
        }
      }
    } catch (err) {
      console.warn('[initCartPage] CEP lookup failed:', err);
      if (cepResult) {
        cepResult.textContent = 'Erro ao buscar CEP. Tente novamente.';
        cepResult.className = 'cart-cep__result cart-cep__result--error';
      }
      shippingInfo = null;
    } finally {
      if (cepBtn) { cepBtn.disabled = false; cepBtn.textContent = 'Calcular'; }
    }

    renderSummary();
  };

  if (cepBtn) cepBtn.addEventListener('click', calculateShipping);
  if (cepInput) {
    cepInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') calculateShipping(); });
    // Auto-format XXXXX-XXX
    cepInput.addEventListener('input', () => {
      let val = cepInput.value.replace(/\D/g, '').slice(0, 8);
      if (val.length > 5) val = val.slice(0, 5) + '-' + val.slice(5);
      cepInput.value = val;
    });
  }

  // ---- PIX TOGGLE ----
  if (pixToggle) {
    pixToggle.addEventListener('click', () => {
      pixEnabled = !pixEnabled;
      pixToggle.classList.toggle('cart-pix--active', pixEnabled);
      pixToggle.setAttribute('aria-pressed', pixEnabled ? 'true' : 'false');
      renderSummary();
    });
  }

  let lastFocusedElement = null;
  const modalFocusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  const getModalFocusableElements = () => {
    if (!modalOverlay) return [];
    return Array.from(modalOverlay.querySelectorAll(modalFocusableSelector))
      .filter((el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true');
  };

  const closeModal = () => {
    if (!modalOverlay || modalOverlay.hasAttribute('hidden')) return;
    modalOverlay.setAttribute('hidden', '');
    document.removeEventListener('keydown', handleModalKeydown);

    if (lastFocusedElement && document.contains(lastFocusedElement)) {
      lastFocusedElement.focus();
      return;
    }

    checkoutBtn?.focus();
  };

  const handleModalKeydown = (e) => {
    if (!modalOverlay || modalOverlay.hasAttribute('hidden')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }

    if (e.key !== 'Tab') return;

    const focusableElements = getModalFocusableElements();
    if (focusableElements.length === 0) {
      e.preventDefault();
      return;
    }

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
    const active = document.activeElement;

    if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const openModal = () => {
    if (!modalOverlay) return;
    lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalOverlay.removeAttribute('hidden');
    document.addEventListener('keydown', handleModalKeydown);

    const focusableElements = getModalFocusableElements();
    (focusableElements[0] || modalOverlay).focus?.();
  };

  // ---- CHECKOUT ----
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cartItems.length === 0) return;

      const lines = cartItems.map(i =>
        `• ${i.name} (x${i.quantity}) — ${fmt(i.price * i.quantity)}`
      ).join('\n');
      const subtotal = getSubtotal();
      const pixDiscount = pixEnabled ? subtotal * 0.05 : 0;
      const hasCalculatedShipping = Boolean(shippingInfo);
      const shippingIsFree = subtotal >= 150;
      const shippingVal = hasCalculatedShipping && !shippingIsFree ? shippingInfo.rate : 0;
      const total = subtotal + shippingVal - pixDiscount;
      const shippingLabel = hasCalculatedShipping
        ? (shippingIsFree ? 'Grátis' : fmt(shippingInfo.rate))
        : (shippingIsFree ? 'Grátis' : 'A calcular');

      const msg = `Olá! Gostaria de finalizar meu pedido:\n\n${lines}\n\nSubtotal: ${fmt(subtotal)}${pixEnabled ? `\nDesconto PIX: -${fmt(pixDiscount)}` : ''}\nFrete: ${shippingLabel}\n*Total: ${fmt(total)}*`;

      if (modalWhatsapp) {
        modalWhatsapp.href = `https://wa.me/5561982306759?text=${encodeURIComponent(msg)}`;
      }
      openModal();
    });
  }

  // ---- MODAL CLOSE ----
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // ---- INIT ----
  renderCartItems();
  renderSummary();
  renderRecommendations();
  syncNavbarCartBadge();
}

// ========== FAQ / UTILITIES INITS FOR SPRINT 2 ==========

function initWhatsApp() {
  const wrapper = document.getElementById('whatsappFloat');
  const btn = document.getElementById('whatsappBtn');
  const closeBtn = document.getElementById('whatsappClose');
  const popup = document.getElementById('whatsappTooltip');
  if (!wrapper || !btn || !popup || wrapper.dataset.whatsappReady === 'true') return;
  wrapper.dataset.whatsappReady = 'true';

  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-modal', 'true');
  popup.setAttribute('aria-label', 'Atendimento pelo WhatsApp');
  popup.setAttribute('aria-hidden', 'true');
  btn.setAttribute('aria-controls', popup.id);
  btn.setAttribute('aria-expanded', 'false');

  const primaryAction = popup.querySelector('.whatsapp-float__cta');
  let lastFocusedElement = null;

  const focusTrap = createFocusTrap(popup, {
    onEscape: () => closePopup(true)
  });

  const openPopup = () => {
    if (wrapper.classList.contains('active')) return;
    lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    wrapper.classList.add('active');
    popup.setAttribute('aria-hidden', 'false');
    btn.setAttribute('aria-expanded', 'true');
    setTimeout(() => {
      focusTrap.activate(closeBtn || primaryAction || popup);
    }, 140);
  };

  const closePopup = (restoreFocus = false) => {
    if (!wrapper.classList.contains('active')) return;
    wrapper.classList.remove('active');
    popup.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    focusTrap.deactivate();

    if (restoreFocus && lastFocusedElement && document.contains(lastFocusedElement)) {
      lastFocusedElement.focus();
    }
  };

  btn.addEventListener('click', () => {
    if (wrapper.classList.contains('active')) {
      closePopup(true);
      return;
    }
    openPopup();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      closePopup(true);
    });
  }

  primaryAction?.addEventListener('click', () => {
    closePopup(false);
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) {
      closePopup(false);
    }
  });

}

// ========== TOAST NOTIFICATION UTILITY ==========
function showToast(message, icon = '🚧', type = 'warning') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    container.setAttribute('aria-atomic', 'true');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <span class="toast__icon">${icon}</span>
    <span class="toast__message">${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast--removing');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

// ========== COMING SOON LINKS ==========
function initComingSoon() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-coming-soon]');
    if (!link) return;
    e.preventDefault();
    e.stopPropagation();
    const label = link.dataset.comingSoon || 'Página em construção!';
    showToast(label, '🚧', 'warning');
  });
}

// ========== CATEGORY CARDS CLICK ==========
function initCategoryCards() {
  const cards = document.querySelectorAll('.category-card');
  if (cards.length === 0) return;

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

  cards.forEach(card => {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');

    const handleClick = () => {
      const name = card.querySelector('.category-card__name')?.textContent?.trim() || 'Categoria';
      const productsSection = document.getElementById('products');
      if (productsSection) {
        const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
        const top = productsSection.getBoundingClientRect().top + window.scrollY - navbarHeight - 12;
        window.scrollTo({ top: Math.max(top, 0), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      showToast(`Categoria "${name}" — em breve, filtragem por categoria!`, '🏷️', 'warning');
    };

    card.addEventListener('click', handleClick);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleClick();
      }
    });
  });
}

// ========== SELLER "VER LOJA" BUTTONS ==========
function initSellerButtons() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.seller-card__btn');
    if (!btn) return;

    const sellerCard = btn.closest('.seller-card');
    const sellerName = sellerCard?.querySelector('.seller-card__name')?.textContent?.trim() || 'Vendedor';
    showToast(`Página de "${sellerName}" em construção! Em breve você poderá visitar a loja.`, '🏪', 'warning');
  });
}

// ========== KIT "MONTAR MEU KIT" BUTTONS ==========
function initKitButtons() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.kit-card__cta-btn');
    if (!btn) return;

    const kitCard = btn.closest('.kit-card');
    const kitName = kitCard?.querySelector('.kit-card__name')?.textContent?.trim() || 'Kit';

    // Find kit data from the global kits array
    const kitData = typeof kits !== 'undefined'
      ? kits.find(k => k.name === kitName)
      : null;

    if (kitData) {
      // Add kit as a single item to cart
      const storageKey = 'ge_naturais_cart_items';
      let cartItems = [];
      try {
        const raw = localStorage.getItem(storageKey);
        cartItems = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(cartItems) || (cartItems.length > 0 && typeof cartItems[0] === 'string')) {
          cartItems = [];
        }
      } catch { cartItems = []; }

      const existing = cartItems.find(i => i.name === kitData.name);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      } else {
        cartItems.push({
          id: Date.now(),
          name: kitData.name,
          seller: 'GE Naturais Kits',
          price: kitData.price,
          image: kitData.image,
          quantity: 1,
          badges: ['kit']
        });
      }

      try {
        localStorage.setItem(storageKey, JSON.stringify(cartItems));
      } catch { }

      // Update navbar cart badge
      const cartBadge = document.querySelector('.navbar__cart-count');
      if (cartBadge) {
        const totalCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
        cartBadge.textContent = totalCount > 0 ? String(totalCount) : '';
        cartBadge.style.display = totalCount > 0 ? '' : 'none';
        cartBadge.style.transform = 'scale(1.2)';
        setTimeout(() => { cartBadge.style.transform = ''; }, 200);
      }

      // Visual feedback on button
      btn.classList.add('is-added');
      setTimeout(() => btn.classList.remove('is-added'), 400);

      showToast(`"${kitData.name}" adicionado ao carrinho!`, '✅', 'success');
    } else {
      showToast(`Montagem de "${kitName}" em construção! Em breve.`, '🚧', 'warning');
    }
  });
}

// ========== NAVBAR ACTION BUTTONS (Favoritos + Conta) ==========
function initNavbarActions() {
  const actionBtns = document.querySelectorAll('.navbar__action-btn');
  actionBtns.forEach(btn => {
    const label = btn.getAttribute('aria-label') || '';

    if (label.includes('Favoritos')) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Em breve! Sua lista de favoritos está chegando. ♡', '💚', 'warning');
      });
    }

    if (label.includes('conta')) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Em breve! Área do cliente em construção.', '👤', 'warning');
      });
    }
  });
}

// ========== PRODUCT DETAIL PAGE ==========
function initProductPage() {
  const root = document.getElementById('productRoot');
  if (!root) return; // only runs on product.html

  // --- Resolve product from hash or query string ---
  const hashId = parseInt(window.location.hash.slice(1), 10);
  const params = new URLSearchParams(window.location.search);
  const productId = hashId || parseInt(params.get('id'), 10);
  const p = products.find(prod => prod.id === productId);

  if (!p) {
    const notFound = document.getElementById('productNotFound');
    const hero = document.getElementById('productHero');
    if (notFound) notFound.hidden = false;
    if (hero) hero.hidden = true;
    return;
  }

  // --- Update page title & breadcrumb ---
  document.title = `${p.name} — GE Naturais`;
  const breadcrumbProduct = document.getElementById('breadcrumbProduct');
  if (breadcrumbProduct) breadcrumbProduct.textContent = p.name;
  const breadcrumbCategory = document.getElementById('breadcrumbCategory');
  if (breadcrumbCategory) breadcrumbCategory.textContent = p.category || 'Produtos';

  // --- Gallery ---
  const galleryMain = document.getElementById('productGalleryMain');
  const galleryThumbs = document.getElementById('productGalleryThumbs');
  const images = (p.images && p.images.length) ? p.images : [p.image];

  if (galleryMain) {
    galleryMain.innerHTML = `<img id="mainGalleryImg" src="${images[0]}" alt="${p.name}" width="480" height="480" class="product-gallery__main-img">`;
  }

  if (galleryThumbs) {
    galleryThumbs.innerHTML = images.map((src, i) => `
      <button class="product-gallery__thumb${i === 0 ? ' product-gallery__thumb--active' : ''}"
        aria-label="Ver imagem ${i + 1}" data-index="${i}" role="listitem">
        <img src="${src}" alt="${p.name} — imagem ${i + 1}" width="72" height="72">
      </button>`).join('');

    galleryThumbs.addEventListener('click', e => {
      const btn = e.target.closest('.product-gallery__thumb');
      if (!btn) return;
      const idx = parseInt(btn.dataset.index, 10);
      const mainImg = document.getElementById('mainGalleryImg');
      if (mainImg) mainImg.src = images[idx];
      galleryThumbs.querySelectorAll('.product-gallery__thumb').forEach(b => b.classList.remove('product-gallery__thumb--active'));
      btn.classList.add('product-gallery__thumb--active');
    });
  }

  // --- Info panel ---
  const infoPanel = document.getElementById('productInfo');
  if (infoPanel) {
    const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
    const pixPrice = (p.price * 0.95).toFixed(2).replace('.', ',');
    const fmtPrice = p.price.toFixed(2).replace('.', ',');
    const fmtOrig = p.originalPrice ? p.originalPrice.toFixed(2).replace('.', ',') : null;

    infoPanel.innerHTML = `
      <div class="product-info__badges">
        ${(p.badges || []).map(b => `<span class="badge badge--${b}">${badgeLabels[b] || b}</span>`).join('')}
        ${discount > 0 ? `<span class="badge badge--sale">-${discount}%</span>` : ''}
      </div>
      <h1 class="product-info__name">${p.name}</h1>
      <div class="product-info__meta">
        <span class="product-info__seller">por <strong>${p.seller}</strong></span>
        ${p.sku ? `<span class="product-info__sku">SKU: ${p.sku}</span>` : ''}
      </div>
      <div class="product-info__rating">
        ${renderStars(p.rating)}
        <span class="product-info__rating-score">${p.rating}</span>
        <span class="product-info__review-count">(${p.reviews} avaliações)</span>
      </div>
      <p class="product-info__short-desc">${p.shortDescription || ''}</p>
      <div class="product-info__price-block">
        ${fmtOrig ? `<span class="product-info__price-original">R$ ${fmtOrig}</span>` : ''}
        <span class="product-info__price">R$ ${fmtPrice}</span>
        ${p.pix ? `<span class="product-info__pix">R$ ${pixPrice} no PIX <span class="product-info__pix-tag">5% OFF</span></span>` : ''}
      </div>
      <div class="product-info__stock">
        ${p.stock > 0
          ? `<span class="product-info__stock--ok">Em estoque (${p.stock} unidades)</span>`
          : `<span class="product-info__stock--out">Fora de estoque</span>`}
      </div>
      <div class="product-info__actions">
        <button class="product-info__btn-cart btn btn--primary" id="productAddToCart"
          data-product-id="${p.id}" ${p.stock === 0 ? 'disabled' : ''}>
          ${cartSVG} Adicionar ao Carrinho
        </button>
        <button class="product-info__btn-buy btn btn--secondary" id="productBuyNow"
          ${p.stock === 0 ? 'disabled' : ''}>
          Comprar Agora ${arrowSVG}
        </button>
      </div>
      <div class="product-info__trust">
        <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> Compra segura</span>
        <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><rect x="1" y="3" width="15" height="13"/><path d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg> Frete para todo o Brasil</span>
        <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg> Reembolso garantido</span>
      </div>`;
  }

  // --- Tabs ---
  const tabsNav = document.getElementById('productTabsNav');
  const tabsContent = document.getElementById('productTabsContent');
  const tabs = [
    { id: 'descricao', label: 'Descrição' },
    { id: 'ingredientes', label: 'Ingredientes' },
    { id: 'como-usar', label: 'Como Usar' },
    { id: 'especificacoes', label: 'Especificações' },
    { id: 'vendedor', label: 'Vendedor' }
  ];

  if (tabsNav) {
    tabsNav.innerHTML = tabs.map((t, i) => `
      <button class="product-tabs__tab${i === 0 ? ' product-tabs__tab--active' : ''}"
        role="tab" aria-selected="${i === 0 ? 'true' : 'false'}"
        aria-controls="tabpanel-${t.id}" id="tab-${t.id}">${t.label}</button>`).join('');

    tabsNav.addEventListener('click', e => {
      const btn = e.target.closest('.product-tabs__tab');
      if (!btn) return;
      tabsNav.querySelectorAll('.product-tabs__tab').forEach(b => {
        b.classList.remove('product-tabs__tab--active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('product-tabs__tab--active');
      btn.setAttribute('aria-selected', 'true');
      const panelId = btn.getAttribute('aria-controls');
      if (tabsContent) {
        tabsContent.querySelectorAll('.product-tabs__panel').forEach(panel => {
          panel.hidden = panel.id !== panelId;
        });
      }
    });
  }

  if (tabsContent) {
    const specsHtml = p.specifications
      ? `<table class="product-specs-table" aria-label="Especificações do produto">
          ${Object.entries(p.specifications).map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}
        </table>`
      : '<p>Especificações não disponíveis.</p>';

    const ingredientsHtml = p.ingredients && p.ingredients.length
      ? `<ul class="product-ingredients">${p.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>`
      : '<p>Informações de ingredientes não disponíveis.</p>';

    const benefitsHtml = p.benefits && p.benefits.length
      ? `<ul class="product-benefits">${p.benefits.map(b => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg> ${b}</li>`).join('')}</ul>`
      : '';

    const sellerHtml = p.sellerInfo ? `
      <div class="product-seller-card">
        <div class="product-seller-card__avatar">${p.sellerInfo.name.charAt(0)}</div>
        <div class="product-seller-card__info">
          <h3 class="product-seller-card__name">
            ${p.sellerInfo.name}
            ${p.sellerInfo.verified ? '<span class="product-seller-card__verified" aria-label="Vendedor verificado">✓</span>' : ''}
          </h3>
          <p class="product-seller-card__tagline">${p.sellerInfo.tagline}</p>
          <div class="product-seller-card__stats">
            <span>${renderStars(p.sellerInfo.rating)} ${p.sellerInfo.rating} (${p.sellerInfo.totalReviews} avaliações)</span>
            <span>${p.sellerInfo.productsCount} produtos</span>
          </div>
        </div>
      </div>` : '<p>Informações do vendedor não disponíveis.</p>';

    tabsContent.innerHTML = `
      <div class="product-tabs__panel" id="tabpanel-descricao" role="tabpanel" aria-labelledby="tab-descricao">
        <p class="product-tabs__desc">${p.description || p.shortDescription || ''}</p>
        ${benefitsHtml ? `<h4 class="product-tabs__subtitle">Benefícios</h4>${benefitsHtml}` : ''}
      </div>
      <div class="product-tabs__panel" id="tabpanel-ingredientes" role="tabpanel" aria-labelledby="tab-ingredientes" hidden>
        ${ingredientsHtml}
      </div>
      <div class="product-tabs__panel" id="tabpanel-como-usar" role="tabpanel" aria-labelledby="tab-como-usar" hidden>
        <p class="product-tabs__desc">${p.howToUse || 'Modo de uso não disponível.'}</p>
      </div>
      <div class="product-tabs__panel" id="tabpanel-especificacoes" role="tabpanel" aria-labelledby="tab-especificacoes" hidden>
        ${specsHtml}
      </div>
      <div class="product-tabs__panel" id="tabpanel-vendedor" role="tabpanel" aria-labelledby="tab-vendedor" hidden>
        ${sellerHtml}
      </div>`;
  }

  // --- Reviews ---
  const reviewsEl = document.getElementById('productReviews');
  if (reviewsEl && p.reviewsList && p.reviewsList.length) {
    reviewsEl.innerHTML = `
      <h2 class="product-reviews__title">Avaliações dos Clientes</h2>
      <div class="product-reviews__summary">
        <span class="product-reviews__avg">${p.rating}</span>
        ${renderStars(p.rating)}
        <span class="product-reviews__count">${p.reviews} avaliações</span>
      </div>
      <div class="product-reviews__list">
        ${p.reviewsList.map(r => `
          <article class="product-review-card">
            <div class="product-review-card__header">
              <span class="product-review-card__author">${r.author}</span>
              <span class="product-review-card__date">${r.date}</span>
              <div class="product-review-card__stars">${renderStars(r.rating)}</div>
            </div>
            <p class="product-review-card__text">${r.text}</p>
          </article>`).join('')}
      </div>`;
  }

  // --- Related products ---
  const relatedGrid = document.getElementById('relatedProductsGrid');
  if (relatedGrid) {
    const related = products.filter(prod => prod.id !== p.id).slice(0, 4);
    relatedGrid.innerHTML = related.map(rp => {
      const disc = rp.originalPrice ? Math.round((1 - rp.price / rp.originalPrice) * 100) : 0;
      return `
        <a href="product.html#${rp.id}" class="product-related-card">
          <img src="${rp.image}" alt="${rp.name}" width="180" height="180" loading="lazy">
          <div class="product-related-card__body">
            <h4 class="product-related-card__name">${rp.name}</h4>
            <div class="product-related-card__price">
              ${disc > 0 ? `<span class="product-related-card__orig">R$ ${rp.originalPrice.toFixed(2).replace('.', ',')}</span>` : ''}
              <span>R$ ${rp.price.toFixed(2).replace('.', ',')}</span>
            </div>
          </div>
        </a>`;
    }).join('');
  }

  // --- Add to cart button ---
  const cartBtn = document.getElementById('productAddToCart');
  const stickyAdd = document.getElementById('productStickyAdd');
  const stickyBuy = document.getElementById('productStickyBuy');
  const stickyCta = document.getElementById('productStickyCta');

  function addProductToCart() {
    const storageKey = 'ge_naturais_cart_items';
    let cartItems = [];
    try {
      const raw = localStorage.getItem(storageKey);
      cartItems = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(cartItems)) cartItems = [];
    } catch { cartItems = []; }

    const existing = cartItems.find(i => i.id === p.id);
    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      cartItems.push({ id: p.id, name: p.name, seller: p.seller, price: p.price, image: p.image, quantity: 1, badges: p.badges || [] });
    }

    try { localStorage.setItem(storageKey, JSON.stringify(cartItems)); } catch { }

    const badge = document.querySelector('.navbar__cart-count');
    if (badge) {
      const total = cartItems.reduce((s, i) => s + (i.quantity || 1), 0);
      badge.textContent = total > 0 ? String(total) : '';
      badge.style.display = total > 0 ? '' : 'none';
      badge.style.transform = 'scale(1.2)';
      setTimeout(() => { badge.style.transform = ''; }, 200);
    }

    showToast(`"${p.name}" adicionado ao carrinho!`, '✅', 'success');
  }

  if (cartBtn) cartBtn.addEventListener('click', addProductToCart);
  if (stickyAdd) stickyAdd.addEventListener('click', addProductToCart);
  if (stickyBuy) {
    stickyBuy.addEventListener('click', () => {
      addProductToCart();
      window.location.href = 'cart.html';
    });
  }
  const buyNowBtn = document.getElementById('productBuyNow');
  if (buyNowBtn) {
    buyNowBtn.addEventListener('click', () => {
      addProductToCart();
      window.location.href = 'cart.html';
    });
  }

  // --- Sticky CTA: show on scroll past info panel ---
  if (stickyCta && infoPanel) {
    const observer = new IntersectionObserver(([entry]) => {
      stickyCta.setAttribute('aria-hidden', entry.isIntersecting ? 'true' : 'false');
      stickyCta.classList.toggle('product-sticky-cta--visible', !entry.isIntersecting);
    }, { threshold: 0.1 });
    observer.observe(infoPanel);
  }
}

// ========== COOKIE BANNER ==========
function initCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  if (!banner) return;

  if (!localStorage.getItem('cookieConsent')) {
    banner.removeAttribute('hidden');
  }

  document.getElementById('cookieAccept')?.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    banner.setAttribute('hidden', '');
  });

  document.getElementById('cookieReject')?.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'rejected');
    banner.setAttribute('hidden', '');
  });
}

// ========== PRODUCT CARD CLICK NAVIGATION ==========
function initProductCardClicks() {
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    // Skip if clicking interactive child elements
    if (e.target.closest('.product-card__cart-btn') || e.target.closest('.product-card__wishlist')) return;
    // Skip if clicking an existing link inside the card
    if (e.target.closest('a')) return;
    const link = card.querySelector('.product-card__name-link');
    if (link) link.click();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.product-card');
    if (!card || card !== e.target) return;
    e.preventDefault();
    const link = card.querySelector('.product-card__name-link');
    if (link) link.click();
  });
}

// ========== INITIALIZE ==========
document.addEventListener('DOMContentLoaded', () => {
  initSkeletonLoading();
  initAccessibilityLiveRegions();
  initScrollAnimations(); // run immediately for static .fade-in elements
  initNavbar();
  initFAQ();
  initBackToTop();
  initCounterAnimation();
  initMobileMenu();
  initSearchSuggestions();
  initCartCounter();
  initImageGalleryZoom();
  initSmoothScroll();
  initWhatsApp();
  initWishlist();
  initHeroSlider();
  initActiveNavLinks();
  initMobileSearch();
  initNewsletter();
  initCartPage();
  // Sprint 2 — Audit fixes
  initComingSoon();
  initCategoryCards();
  initSellerButtons();
  initKitButtons();
  initNavbarActions();
  initProductPage();
  initCookieBanner();
  initProductCardClicks();
});


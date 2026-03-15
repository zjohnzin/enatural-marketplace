/**
 * Mock data for Yampi SDK (development mode)
 *
 * Realistic Brazilian nutraceutical products focused on:
 * - Emagrecimento (weight loss)
 * - Testosterona e Vitalidade (testosterone/vitality)
 * - Naturais e Bem-estar (natural wellness)
 *
 * Each product has De/Por pricing, multiple SKU options
 * (1 pote, 3 potes, 5 potes), and placeholder images.
 */

import type {
  YampiProduct,
  YampiSku,
  YampiImage,
  YampiCategory,
  YampiPaginatedResponse,
  ListProductsParams,
} from './types'

// ─── Categories ──────────────────────────────────────────────────

const mockCategories: YampiCategory[] = [
  {
    id: 1,
    name: 'Emagrecimento',
    slug: 'emagrecimento',
    parent_id: null,
    order: 1,
    active: true,
  },
  {
    id: 2,
    name: 'Testosterona e Vitalidade',
    slug: 'testosterona-e-vitalidade',
    parent_id: null,
    order: 2,
    active: true,
  },
  {
    id: 3,
    name: 'Naturais e Bem-estar',
    slug: 'naturais-e-bem-estar',
    parent_id: null,
    order: 3,
    active: true,
  },
]

// ─── Helper: Create SKU variants ─────────────────────────────────

function createSkus(
  productId: number,
  baseSkuId: number,
  priceCost: number,
  priceSale: number,
  priceDiscount: number
): YampiSku[] {
  // 3 potes: 15% off per unit
  const threePrice = Math.round(priceDiscount * 3 * 0.85 * 100) / 100
  // 5 potes: 25% off per unit
  const fivePrice = Math.round(priceDiscount * 5 * 0.75 * 100) / 100

  return [
    {
      id: baseSkuId,
      product_id: productId,
      sku: `SKU-${productId}-1`,
      erp_id: null,
      barcode: null,
      price_cost: priceCost,
      price_sale: priceSale,
      price_discount: priceDiscount,
      prices: [
        {
          id: baseSkuId * 10,
          sku_id: baseSkuId,
          price_min: 1,
          price_max: 999,
          price_sale: priceSale,
          price_discount: priceDiscount,
          installments: [
            { quantity: 1, value: priceDiscount, total: priceDiscount },
            {
              quantity: 3,
              value: Math.round((priceDiscount / 3) * 100) / 100,
              total: priceDiscount,
            },
            {
              quantity: 6,
              value: Math.round((priceDiscount / 6) * 100) / 100,
              total: priceDiscount,
            },
            {
              quantity: 12,
              value: Math.round((priceDiscount / 12) * 100) / 100,
              total: priceDiscount,
            },
          ],
        },
      ],
    },
    {
      id: baseSkuId + 1,
      product_id: productId,
      sku: `SKU-${productId}-3`,
      erp_id: null,
      barcode: null,
      price_cost: priceCost * 3,
      price_sale: priceSale * 3,
      price_discount: threePrice,
      prices: [
        {
          id: (baseSkuId + 1) * 10,
          sku_id: baseSkuId + 1,
          price_min: 1,
          price_max: 999,
          price_sale: priceSale * 3,
          price_discount: threePrice,
          installments: [
            { quantity: 1, value: threePrice, total: threePrice },
            {
              quantity: 3,
              value: Math.round((threePrice / 3) * 100) / 100,
              total: threePrice,
            },
            {
              quantity: 6,
              value: Math.round((threePrice / 6) * 100) / 100,
              total: threePrice,
            },
            {
              quantity: 12,
              value: Math.round((threePrice / 12) * 100) / 100,
              total: threePrice,
            },
          ],
        },
      ],
    },
    {
      id: baseSkuId + 2,
      product_id: productId,
      sku: `SKU-${productId}-5`,
      erp_id: null,
      barcode: null,
      price_cost: priceCost * 5,
      price_sale: priceSale * 5,
      price_discount: fivePrice,
      prices: [
        {
          id: (baseSkuId + 2) * 10,
          sku_id: baseSkuId + 2,
          price_min: 1,
          price_max: 999,
          price_sale: priceSale * 5,
          price_discount: fivePrice,
          installments: [
            { quantity: 1, value: fivePrice, total: fivePrice },
            {
              quantity: 3,
              value: Math.round((fivePrice / 3) * 100) / 100,
              total: fivePrice,
            },
            {
              quantity: 6,
              value: Math.round((fivePrice / 6) * 100) / 100,
              total: fivePrice,
            },
            {
              quantity: 12,
              value: Math.round((fivePrice / 12) * 100) / 100,
              total: fivePrice,
            },
          ],
        },
      ],
    },
  ]
}

function createImage(
  productId: number,
  slug: string,
  imageId: number
): YampiImage {
  return {
    id: imageId,
    product_id: productId,
    url: `/images/products/product-${slug}.webp`,
    order: 1,
    is_default: true,
  }
}

// ─── Mock Products ───────────────────────────────────────────────

const mockProducts: YampiProduct[] = [
  // === Emagrecimento (category_id: 1) ===
  {
    id: 1,
    name: 'Morosil Laranja Moro 500mg',
    slug: 'morosil-laranja-moro-500mg',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Extrato seco de Laranja Moro (Citrus sinensis) com 500mg por capsula. Rico em antocianinas, flavonoides e acido ascorbico. Auxiliar no gerenciamento de peso corporal quando associado a dieta equilibrada e pratica de atividade fisica. 60 capsulas por pote.',
    specifications:
      'Ingredientes: Extrato seco de Citrus sinensis (Laranja Moro) 500mg, celulose microcristalina, estearato de magnesio. Capsula de gelatina. Contem gluten: nao. Contem lactose: nao.',
    video: null,
    seo_title: 'Morosil Laranja Moro 500mg - 60 Capsulas | GE Naturais',
    seo_description:
      'Morosil com extrato de Laranja Moro 500mg. Rico em antocianinas. 60 capsulas vegetais. Frete gratis para todo o Brasil.',
    seo_keywords: 'morosil, laranja moro, emagrecimento, antocianinas',
    canonical_url: null,
    rating: 4.8,
    badge: 'mais-vendido',
    skus: createSkus(1, 100, 45, 197, 147),
    images: [createImage(1, 'morosil-laranja-moro', 1001)],
    categories: [mockCategories[0]],
  },
  {
    id: 2,
    name: 'Ozempic Natural Berberina 500mg',
    slug: 'ozempic-natural-berberina-500mg',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Berberina HCL 500mg extraida da raiz de Berberis aristata. Composto bioativo com potencial para auxiliar no metabolismo de carboidratos e lipideos. 90 capsulas vegetais por pote. Uso recomendado: 1 capsula antes das principais refeicoes.',
    specifications:
      'Ingredientes: Cloridrato de Berberina (Berberis aristata) 500mg, celulose microcristalina, dioxido de silicio. Capsula vegetal (HPMC). Sem gluten. Sem lactose. Vegano.',
    video: null,
    seo_title:
      'Berberina 500mg - Ozempic Natural - 90 Capsulas | GE Naturais',
    seo_description:
      'Berberina HCL 500mg de alta pureza. 90 capsulas vegetais. Auxilia no metabolismo. Entrega rapida.',
    seo_keywords: 'berberina, ozempic natural, metabolismo, emagrecimento',
    canonical_url: null,
    rating: 4.7,
    badge: 'mais-vendido',
    skus: createSkus(2, 200, 55, 247, 187),
    images: [createImage(2, 'berberina-500mg', 1002)],
    categories: [mockCategories[0]],
  },
  {
    id: 3,
    name: 'Seca Barriga Composto Termogenico',
    slug: 'seca-barriga-composto-termogenico',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Composto termogenico com Cha Verde, Gengibre, Canela, Spirulina e Picolinato de Cromo. Formula exclusiva para auxiliar na termogenese e no gerenciamento de peso. 120 capsulas por pote. Uso recomendado: 2 capsulas 30 minutos antes do treino.',
    specifications:
      'Ingredientes: Extrato de Cha Verde (Camellia sinensis) 300mg, Gengibre (Zingiber officinale) 150mg, Canela (Cinnamomum cassia) 100mg, Spirulina 100mg, Picolinato de Cromo 35mcg. Sem gluten. Sem lactose.',
    video: null,
    seo_title:
      'Seca Barriga Termogenico Natural - 120 Capsulas | GE Naturais',
    seo_description:
      'Composto termogenico natural com Cha Verde, Gengibre e Spirulina. 120 capsulas. Queima de gordura natural.',
    seo_keywords: 'termogenico, seca barriga, cha verde, gengibre, spirulina',
    canonical_url: null,
    rating: 4.6,
    badge: 'novo',
    skus: createSkus(3, 300, 35, 167, 127),
    images: [createImage(3, 'seca-barriga-termogenico', 1003)],
    categories: [mockCategories[0]],
  },

  // === Testosterona e Vitalidade (category_id: 2) ===
  {
    id: 4,
    name: 'Tribulus Terrestris 1000mg',
    slug: 'tribulus-terrestris-1000mg',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Extrato concentrado de Tribulus Terrestris com 1000mg por capsula e 40% de saponinas. Planta utilizada ha seculos na medicina ayurvedica para auxiliar na vitalidade e disposicao masculina. 120 capsulas por pote.',
    specifications:
      'Ingredientes: Extrato seco de Tribulus Terrestris (fruto) 1000mg padronizado em 40% saponinas esteroidais, celulose microcristalina. Capsula de gelatina. Sem gluten. Sem lactose.',
    video: null,
    seo_title:
      'Tribulus Terrestris 1000mg - 40% Saponinas - 120 Cap | GE Naturais',
    seo_description:
      'Tribulus Terrestris 1000mg com 40% de saponinas. 120 capsulas. Auxilia na vitalidade masculina.',
    seo_keywords:
      'tribulus terrestris, testosterona, vitalidade, saponinas, disposicao masculina',
    canonical_url: null,
    rating: 4.9,
    badge: 'mais-vendido',
    skus: createSkus(4, 400, 40, 197, 157),
    images: [createImage(4, 'tribulus-terrestris', 1004)],
    categories: [mockCategories[1]],
  },
  {
    id: 5,
    name: 'Maca Peruana Negra Premium 1200mg',
    slug: 'maca-peruana-negra-premium-1200mg',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Maca Peruana Negra (Lepidium meyenii) de alta concentracao com 1200mg por dose. A variedade negra e a mais rara e potente, contendo maior concentracao de macamidas e macaenos. Auxilia na energia, disposicao e vitalidade. 90 capsulas vegetais.',
    specifications:
      'Ingredientes: Extrato seco de Maca Peruana Negra (Lepidium meyenii) 1200mg, celulose microcristalina, estearato de magnesio. Capsula vegetal (HPMC). Sem gluten. Sem lactose. Vegano.',
    video: null,
    seo_title:
      'Maca Peruana Negra Premium 1200mg - 90 Capsulas | GE Naturais',
    seo_description:
      'Maca Peruana Negra Premium com 1200mg por dose. Variedade mais potente. 90 capsulas vegetais.',
    seo_keywords:
      'maca peruana, maca peruana negra, vitalidade, energia, disposicao',
    canonical_url: null,
    rating: 4.8,
    badge: null,
    skus: createSkus(5, 500, 50, 217, 167),
    images: [createImage(5, 'maca-peruana-negra', 1005)],
    categories: [mockCategories[1]],
  },
  {
    id: 6,
    name: 'Testomax Complexo Masculino',
    slug: 'testomax-complexo-masculino',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Complexo masculino com Tribulus Terrestris, Maca Peruana, Zinco Quelato, Vitamina B6 e Boro. Formula desenvolvida para auxiliar na vitalidade, disposicao e bem-estar masculino. 60 capsulas por pote. Uso recomendado: 2 capsulas ao dia.',
    specifications:
      'Ingredientes: Tribulus Terrestris 500mg, Maca Peruana 300mg, Zinco Quelato 15mg, Vitamina B6 2mg, Boro 3mg. Capsula de gelatina. Sem gluten. Sem lactose.',
    video: null,
    seo_title:
      'Testomax Complexo Masculino - 60 Capsulas | GE Naturais',
    seo_description:
      'Complexo masculino com Tribulus, Maca Peruana e Zinco. 60 capsulas. Vitalidade e disposicao.',
    seo_keywords:
      'testomax, complexo masculino, tribulus, maca peruana, zinco, vitalidade',
    canonical_url: null,
    rating: 4.7,
    badge: null,
    skus: createSkus(6, 600, 60, 267, 197),
    images: [createImage(6, 'testomax-complexo', 1006)],
    categories: [mockCategories[1]],
  },

  // === Naturais e Bem-estar (category_id: 3) ===
  {
    id: 7,
    name: 'Ashwagandha KSM-66 600mg',
    slug: 'ashwagandha-ksm-66-600mg',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Ashwagandha (Withania somnifera) na forma patenteada KSM-66, o extrato mais estudado do mundo. 600mg por dose com padronizacao em 5% withanolidos. Auxilia na adaptacao ao estresse, qualidade do sono e bem-estar geral. 60 capsulas vegetais.',
    specifications:
      'Ingredientes: Extrato padronizado de Ashwagandha KSM-66 (Withania somnifera, raiz) 600mg - 5% withanolidos, celulose microcristalina. Capsula vegetal (HPMC). Sem gluten. Sem lactose. Vegano.',
    video: null,
    seo_title: 'Ashwagandha KSM-66 600mg - 60 Capsulas | GE Naturais',
    seo_description:
      'Ashwagandha KSM-66 600mg com 5% withanolidos. Auxilia no estresse e sono. 60 capsulas vegetais.',
    seo_keywords:
      'ashwagandha, ksm-66, adaptogeno, estresse, sono, bem-estar',
    canonical_url: null,
    rating: 4.9,
    badge: 'escolha-1',
    skus: createSkus(7, 700, 55, 227, 177),
    images: [createImage(7, 'ashwagandha-ksm66', 1007)],
    categories: [mockCategories[2]],
  },
  {
    id: 8,
    name: 'Colageno Verisol + Acido Hialuronico',
    slug: 'colageno-verisol-acido-hialuronico',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Colageno Hidrolisado Verisol 2500mg + Acido Hialuronico 50mg + Vitamina C 45mg + Biotina 30mcg. Peptideos biotoativos especificos para pele, unhas e cabelos. Absorcao otimizada. 60 capsulas. Resultados visiveis em 4 a 8 semanas de uso continuo.',
    specifications:
      'Ingredientes: Peptideos Bitoativos de Colageno Verisol 2500mg, Acido Hialuronico 50mg, Acido Ascorbico (Vitamina C) 45mg, Biotina 30mcg, celulose microcristalina. Capsula de gelatina. Sem gluten. Sem lactose.',
    video: null,
    seo_title:
      'Colageno Verisol + Acido Hialuronico - 60 Cap | GE Naturais',
    seo_description:
      'Colageno Verisol 2500mg com Acido Hialuronico e Vitamina C. Pele, unhas e cabelos. 60 capsulas.',
    seo_keywords:
      'colageno verisol, acido hialuronico, pele, unhas, cabelos, biotina',
    canonical_url: null,
    rating: 4.8,
    badge: 'escolha-1',
    skus: createSkus(8, 800, 45, 197, 147),
    images: [createImage(8, 'colageno-verisol', 1008)],
    categories: [mockCategories[2]],
  },
  {
    id: 9,
    name: 'Vitamina D3 10.000 UI + K2 MK-7',
    slug: 'vitamina-d3-10000-ui-k2-mk7',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Vitamina D3 (Colecalciferol) 10.000 UI em combinacao com Vitamina K2 na forma MK-7 100mcg. A vitamina K2 direciona o calcio absorvido pela D3 para os ossos e dentes, evitando deposito nas arterias. 120 capsulas softgel com oleo de oliva.',
    specifications:
      'Ingredientes: Vitamina D3 (Colecalciferol) 10.000 UI, Vitamina K2 (Menaquinona-7) 100mcg, oleo de oliva extra virgem. Capsula softgel de gelatina. Sem gluten. Sem lactose.',
    video: null,
    seo_title: 'Vitamina D3 10.000 UI + K2 MK-7 - 120 Capsulas | GE Naturais',
    seo_description:
      'Vitamina D3 10.000 UI + K2 MK-7 100mcg. Saude ossea e imunidade. 120 capsulas softgel.',
    seo_keywords: 'vitamina d3, vitamina k2, mk-7, imunidade, ossos, saude',
    canonical_url: null,
    rating: 4.9,
    badge: null,
    skus: createSkus(9, 900, 30, 147, 97),
    images: [createImage(9, 'vitamina-d3-k2', 1009)],
    categories: [mockCategories[2]],
  },
  {
    id: 10,
    name: 'Oleo de Cartamo + Oleo de Coco 1000mg',
    slug: 'oleo-de-cartamo-oleo-de-coco-1000mg',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Combinacao sinergica de Oleo de Cartamo (CLA - Acido Linoleico Conjugado) com Oleo de Coco (TCM - Triglicerideos de Cadeia Media). 1000mg por capsula softgel. Auxilia no metabolismo lipidico e fornece energia de absorcao rapida. 120 capsulas.',
    specifications:
      'Ingredientes: Oleo de Cartamo (Carthamus tinctorius) 500mg rico em CLA, Oleo de Coco (Cocos nucifera) 500mg rico em TCM, vitamina E (tocoferol). Capsula softgel de gelatina. Sem gluten. Sem lactose.',
    video: null,
    seo_title:
      'Oleo de Cartamo + Coco 1000mg - 120 Capsulas | GE Naturais',
    seo_description:
      'Oleo de Cartamo CLA + Oleo de Coco TCM. 1000mg, 120 capsulas softgel. Metabolismo e energia.',
    seo_keywords:
      'oleo de cartamo, oleo de coco, cla, tcm, metabolismo, emagrecimento',
    canonical_url: null,
    rating: 4.5,
    badge: 'oferta',
    skus: createSkus(10, 1000, 25, 127, 87),
    images: [createImage(10, 'oleo-cartamo-coco', 1010)],
    categories: [mockCategories[0]],
  },
]

// ─── Mock data accessor functions ────────────────────────────────

function paginate<T>(
  items: T[],
  page: number = 1,
  perPage: number = 20
): YampiPaginatedResponse<T> {
  const start = (page - 1) * perPage
  const end = start + perPage
  const paginatedItems = items.slice(start, end)
  const totalPages = Math.ceil(items.length / perPage)

  return {
    data: paginatedItems,
    meta: {
      pagination: {
        total: items.length,
        count: paginatedItems.length,
        per_page: perPage,
        current_page: page,
        total_pages: totalPages,
        links: {
          previous: page > 1 ? `?page=${page - 1}` : undefined,
          next: page < totalPages ? `?page=${page + 1}` : undefined,
        },
      },
    },
  }
}

export function getMockProducts(
  params?: ListProductsParams
): YampiPaginatedResponse<YampiProduct> {
  let filtered = [...mockProducts]

  // Filter by search term
  if (params?.search) {
    const term = params.search.toLowerCase()
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.seo_keywords.toLowerCase().includes(term)
    )
  }

  // Filter by category
  if (params?.category_id) {
    filtered = filtered.filter((p) =>
      p.categories?.some((c) => c.id === params.category_id)
    )
  }

  return paginate(filtered, params?.page || 1, params?.limit || 20)
}

export function getMockProduct(
  idOrSlug: string | number
): { data: YampiProduct } | null {
  const product = mockProducts.find(
    (p) =>
      p.id === Number(idOrSlug) || p.slug === String(idOrSlug)
  )

  if (!product) return null

  return { data: product }
}

export function getMockCategories(): YampiPaginatedResponse<YampiCategory> {
  return paginate(mockCategories, 1, 20)
}

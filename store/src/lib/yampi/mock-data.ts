/**
 * Mock data for Yampi SDK (development mode)
 *
 * Realistic Portuguese nutraceutical products focused on:
 * - Emagrecimento (weight loss)
 * - Testosterona e Vitalidade (testosterone/vitality)
 * - Naturais e Bem-estar (natural wellness)
 *
 * Each product has De/Por pricing, multiple SKU options
 * (1 frasco, 3 frascos, 5 frascos), and placeholder images.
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
      'Extrato seco de Laranja Moro (Citrus sinensis) com 500mg por cápsula. Rico em antocianinas, flavonoides e ácido ascórbico. Auxiliar na gestão de peso corporal quando associado a uma dieta equilibrada e à prática de atividade física. 60 cápsulas por frasco.',
    specifications:
      'Ingredientes: Extrato seco de Citrus sinensis (Laranja Moro) 500mg, celulose microcristalina, estearato de magnésio. Cápsula de gelatina. Contém glúten: não. Contém lactose: não.',
    video: null,
    seo_title: 'Morosil Laranja Moro 500mg - 60 Cápsulas | GE Naturais',
    seo_description:
      'Morosil com extrato de Laranja Moro 500mg. Rico em antocianinas. 60 cápsulas vegetais. Portes grátis para todo o país.',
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
      'Berberina HCL 500mg extraída da raiz de Berberis aristata. Composto bioativo com potencial para auxiliar no metabolismo de hidratos de carbono e lípidos. 90 cápsulas vegetais por frasco. Uso recomendado: 1 cápsula antes das principais refeições.',
    specifications:
      'Ingredientes: Cloridrato de Berberina (Berberis aristata) 500mg, celulose microcristalina, dióxido de silício. Cápsula vegetal (HPMC). Sem glúten. Sem lactose. Vegano.',
    video: null,
    seo_title:
      'Berberina 500mg - Ozempic Natural - 90 Cápsulas | GE Naturais',
    seo_description:
      'Berberina HCL 500mg de alta pureza. 90 cápsulas vegetais. Auxilia no metabolismo. Entrega rápida.',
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
    name: 'Seca Barriga Composto Termogénico',
    slug: 'seca-barriga-composto-termogenico',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Composto termogénico com Chá Verde, Gengibre, Canela, Spirulina e Picolinato de Crómio. Fórmula exclusiva para auxiliar na termogénese e na gestão de peso. 120 cápsulas por frasco. Uso recomendado: 2 cápsulas 30 minutos antes do treino.',
    specifications:
      'Ingredientes: Extrato de Chá Verde (Camellia sinensis) 300mg, Gengibre (Zingiber officinale) 150mg, Canela (Cinnamomum cassia) 100mg, Spirulina 100mg, Picolinato de Crómio 35mcg. Sem glúten. Sem lactose.',
    video: null,
    seo_title:
      'Seca Barriga Termogénico Natural - 120 Cápsulas | GE Naturais',
    seo_description:
      'Composto termogénico natural com Chá Verde, Gengibre e Spirulina. 120 cápsulas. Queima de gordura natural.',
    seo_keywords: 'termogénico, seca barriga, chá verde, gengibre, spirulina',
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
      'Extrato concentrado de Tribulus Terrestris com 1000mg por cápsula e 40% de saponinas. Planta utilizada há séculos na medicina ayurvédica para auxiliar na vitalidade e disposição masculina. 120 cápsulas por frasco.',
    specifications:
      'Ingredientes: Extrato seco de Tribulus Terrestris (fruto) 1000mg padronizado em 40% saponinas esteroidais, celulose microcristalina. Cápsula de gelatina. Sem glúten. Sem lactose.',
    video: null,
    seo_title:
      'Tribulus Terrestris 1000mg - 40% Saponinas - 120 Cáp | GE Naturais',
    seo_description:
      'Tribulus Terrestris 1000mg com 40% de saponinas. 120 cápsulas. Auxilia na vitalidade masculina.',
    seo_keywords:
      'tribulus terrestris, testosterona, vitalidade, saponinas, disposição masculina',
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
      'Maca Peruana Negra (Lepidium meyenii) de alta concentração com 1200mg por dose. A variedade negra é a mais rara e potente, contendo maior concentração de macamidas e macaenos. Auxilia na energia, disposição e vitalidade. 90 cápsulas vegetais.',
    specifications:
      'Ingredientes: Extrato seco de Maca Peruana Negra (Lepidium meyenii) 1200mg, celulose microcristalina, estearato de magnésio. Cápsula vegetal (HPMC). Sem glúten. Sem lactose. Vegano.',
    video: null,
    seo_title:
      'Maca Peruana Negra Premium 1200mg - 90 Cápsulas | GE Naturais',
    seo_description:
      'Maca Peruana Negra Premium com 1200mg por dose. Variedade mais potente. 90 cápsulas vegetais.',
    seo_keywords:
      'maca peruana, maca peruana negra, vitalidade, energia, disposição',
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
      'Complexo masculino com Tribulus Terrestris, Maca Peruana, Zinco Quelato, Vitamina B6 e Boro. Fórmula desenvolvida para auxiliar na vitalidade, disposição e bem-estar masculino. 60 cápsulas por frasco. Uso recomendado: 2 cápsulas ao dia.',
    specifications:
      'Ingredientes: Tribulus Terrestris 500mg, Maca Peruana 300mg, Zinco Quelato 15mg, Vitamina B6 2mg, Boro 3mg. Cápsula de gelatina. Sem glúten. Sem lactose.',
    video: null,
    seo_title:
      'Testomax Complexo Masculino - 60 Cápsulas | GE Naturais',
    seo_description:
      'Complexo masculino com Tribulus, Maca Peruana e Zinco. 60 cápsulas. Vitalidade e disposição.',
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
      'Ashwagandha (Withania somnifera) na forma patenteada KSM-66, o extrato mais estudado do mundo. 600mg por dose com padronização em 5% withanólidos. Auxilia na adaptação ao stress, qualidade do sono e bem-estar geral. 60 cápsulas vegetais.',
    specifications:
      'Ingredientes: Extrato padronizado de Ashwagandha KSM-66 (Withania somnifera, raiz) 600mg - 5% withanólidos, celulose microcristalina. Cápsula vegetal (HPMC). Sem glúten. Sem lactose. Vegano.',
    video: null,
    seo_title: 'Ashwagandha KSM-66 600mg - 60 Cápsulas | GE Naturais',
    seo_description:
      'Ashwagandha KSM-66 600mg com 5% withanólidos. Auxilia no stress e sono. 60 cápsulas vegetais.',
    seo_keywords:
      'ashwagandha, ksm-66, adaptogéneo, stress, sono, bem-estar',
    canonical_url: null,
    rating: 4.9,
    badge: 'escolha-1',
    skus: createSkus(7, 700, 55, 227, 177),
    images: [createImage(7, 'ashwagandha-ksm66', 1007)],
    categories: [mockCategories[2]],
  },
  {
    id: 8,
    name: 'Colagénio Verisol + Ácido Hialurónico',
    slug: 'colageno-verisol-acido-hialuronico',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Colagénio Hidrolisado Verisol 2500mg + Ácido Hialurónico 50mg + Vitamina C 45mg + Biotina 30mcg. Péptidos bioativos específicos para pele, unhas e cabelos. Absorção otimizada. 60 cápsulas. Resultados visíveis em 4 a 8 semanas de uso contínuo.',
    specifications:
      'Ingredientes: Péptidos Bioativos de Colagénio Verisol 2500mg, Ácido Hialurónico 50mg, Ácido Ascórbico (Vitamina C) 45mg, Biotina 30mcg, celulose microcristalina. Cápsula de gelatina. Sem glúten. Sem lactose.',
    video: null,
    seo_title:
      'Colagénio Verisol + Ácido Hialurónico - 60 Cáp | GE Naturais',
    seo_description:
      'Colagénio Verisol 2500mg com Ácido Hialurónico e Vitamina C. Pele, unhas e cabelos. 60 cápsulas.',
    seo_keywords:
      'colagénio verisol, ácido hialurónico, pele, unhas, cabelos, biotina',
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
      'Vitamina D3 (Colecalciferol) 10.000 UI em combinação com Vitamina K2 na forma MK-7 100mcg. A vitamina K2 direciona o cálcio absorvido pela D3 para os ossos e dentes, evitando depósito nas artérias. 120 cápsulas softgel com azeite.',
    specifications:
      'Ingredientes: Vitamina D3 (Colecalciferol) 10.000 UI, Vitamina K2 (Menaquinona-7) 100mcg, azeite extra virgem. Cápsula softgel de gelatina. Sem glúten. Sem lactose.',
    video: null,
    seo_title: 'Vitamina D3 10.000 UI + K2 MK-7 - 120 Cápsulas | GE Naturais',
    seo_description:
      'Vitamina D3 10.000 UI + K2 MK-7 100mcg. Saúde óssea e imunidade. 120 cápsulas softgel.',
    seo_keywords: 'vitamina d3, vitamina k2, mk-7, imunidade, ossos, saúde',
    canonical_url: null,
    rating: 4.9,
    badge: null,
    skus: createSkus(9, 900, 30, 147, 97),
    images: [createImage(9, 'vitamina-d3-k2', 1009)],
    categories: [mockCategories[2]],
  },
  {
    id: 10,
    name: 'Óleo de Cártamo + Óleo de Coco 1000mg',
    slug: 'oleo-de-cartamo-oleo-de-coco-1000mg',
    active: true,
    searchable: true,
    brand_id: null,
    description:
      'Combinação sinérgica de Óleo de Cártamo (CLA - Ácido Linoleico Conjugado) com Óleo de Coco (TCM - Triglicéridos de Cadeia Média). 1000mg por cápsula softgel. Auxilia no metabolismo lipídico e fornece energia de absorção rápida. 120 cápsulas.',
    specifications:
      'Ingredientes: Óleo de Cártamo (Carthamus tinctorius) 500mg rico em CLA, Óleo de Coco (Cocos nucifera) 500mg rico em TCM, vitamina E (tocoferol). Cápsula softgel de gelatina. Sem glúten. Sem lactose.',
    video: null,
    seo_title:
      'Óleo de Cártamo + Coco 1000mg - 120 Cápsulas | GE Naturais',
    seo_description:
      'Óleo de Cártamo CLA + Óleo de Coco TCM. 1000mg, 120 cápsulas softgel. Metabolismo e energia.',
    seo_keywords:
      'óleo de cártamo, óleo de coco, cla, tcm, metabolismo, emagrecimento',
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

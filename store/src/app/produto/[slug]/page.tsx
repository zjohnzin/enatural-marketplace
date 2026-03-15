import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProduct, getProducts, type YampiProduct } from '@/lib/yampi'
import { getProductDetails } from '@/data/product-details'
import { getProductReviews } from '@/data/reviews'
import { formatBRL } from '@/lib/utils'
import { ProductGallery } from '@/components/product/product-gallery'
import { ProductPurchaseArea } from '@/components/product/product-purchase-area'
import { TrustBadges } from '@/components/product/trust-badges'
import { ProductBenefits } from '@/components/product/product-benefits'
import { ProductReviews } from '@/components/product/product-reviews'
import { RelatedProducts } from '@/components/product/related-products'
import { ProductFAQSection } from '@/components/product/product-faq'
import { Tabs } from '@/components/ui/tabs'

// ─── Static Params ─────────────────────────────────────────────

export async function generateStaticParams() {
  const products = await getProducts()
  return products.data.map((p) => ({ slug: p.slug }))
}

// ─── Metadata ──────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const result = await getProduct(slug)
  if (!result) {
    return { title: 'Produto nao encontrado | GE Naturais' }
  }
  const product = result.data
  return {
    title: `${product.name} | GE Naturais`,
    description: product.seo_description,
  }
}

// ─── Page Component ────────────────────────────────────────────

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const result = await getProduct(slug)
  if (!result) notFound()

  const product = result.data
  const details = getProductDetails(product.id)
  const reviews = getProductReviews(product.id)

  // Related products: same category, excluding current
  const categoryId = product.categories?.[0]?.id
  let relatedProducts: YampiProduct[] = []
  if (categoryId) {
    const related = await getProducts({ category_id: categoryId })
    relatedProducts = related.data
      .filter((p) => p.id !== product.id)
      .slice(0, 4)
  }
  // If not enough related from category, fill with others
  if (relatedProducts.length < 4) {
    const all = await getProducts()
    const extras = all.data
      .filter(
        (p) =>
          p.id !== product.id &&
          !relatedProducts.some((rp) => rp.id === p.id)
      )
      .slice(0, 4 - relatedProducts.length)
    relatedProducts = [...relatedProducts, ...extras]
  }

  // Average rating
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : product.rating

  // Gallery images
  const galleryImages = (product.images ?? []).map((img) => ({
    url: img.url,
    alt: product.name,
  }))
  // Duplicate to simulate multiple angles if only 1 image
  if (galleryImages.length === 1) {
    galleryImages.push(
      { ...galleryImages[0], alt: `${product.name} - vista lateral` },
      { ...galleryImages[0], alt: `${product.name} - detalhe` }
    )
  }

  // Price info
  const firstSku = product.skus?.[0]
  const priceSale = firstSku?.price_sale ?? 0
  const priceDiscount = firstSku?.price_discount ?? 0
  const discountPercent =
    priceSale > 0 && priceDiscount > 0 && priceDiscount < priceSale
      ? Math.round((1 - priceDiscount / priceSale) * 100)
      : 0

  // Free shipping check
  const threeKitPrice = product.skus?.[1]?.price_discount ?? 0
  const freeShippingThreshold = Number(
    process.env.NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD ?? 200
  )
  const showFreeShipping = threeKitPrice >= freeShippingThreshold

  // Tab items for ingredients/modo de uso/tabela
  const tabItems = details
    ? [
        { label: 'Ingredientes', content: details.ingredients },
        { label: 'Modo de Uso', content: `<p>${details.modoDeUso}</p>` },
        { label: 'Tabela Nutricional', content: details.tabelaNutricional },
      ]
    : []

  return (
    <article className="py-6 lg:py-10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* ═══ Two-Column Layout (Desktop) ═══ */}
        <div className="lg:grid lg:grid-cols-2 lg:gap-10 xl:gap-14">
          {/* Left Column: Gallery */}
          <div className="mb-6 lg:mb-0">
            <ProductGallery images={galleryImages} />
          </div>

          {/* Right Column: Purchase Area (sticky on desktop) */}
          <div className="lg:sticky lg:top-[140px] lg:self-start">
            {/* Section 2: Product Name + Price */}
            <div className="mb-5">
              {product.categories?.[0] && (
                <span className="inline-block text-xs font-medium uppercase tracking-wider text-terracotta mb-2">
                  {product.categories[0].name}
                </span>
              )}
              <h1 className="font-display text-2xl sm:text-3xl lg:text-[2rem] text-green-900 tracking-tight mb-3">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.round(averageRating)
                          ? 'text-earth-500'
                          : 'text-green-100'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-green-700/60">
                  {averageRating.toFixed(1)} ({reviews.length}{' '}
                  {reviews.length === 1 ? 'avaliacao' : 'avaliacoes'})
                </span>
              </div>

              {/* Price De/Por */}
              <div className="space-y-1">
                {discountPercent > 0 && (
                  <p className="text-sm text-green-700/40 line-through">
                    De {formatBRL(priceSale)}
                  </p>
                )}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-green-700 font-body tracking-tight">
                    {formatBRL(priceDiscount > 0 ? priceDiscount : priceSale)}
                  </span>
                  {discountPercent > 0 && (
                    <span className="text-sm font-semibold text-white bg-terracotta px-2 py-0.5 rounded-full">
                      {discountPercent}% OFF
                    </span>
                  )}
                </div>
                <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <path d="M2 10h20" />
                  </svg>
                  5% OFF no PIX
                </p>
              </div>
            </div>

            {/* Section 3+4: Kit Selector + CTA + Sticky CTA */}
            {product.skus && product.skus.length >= 3 && (
              <div className="mb-4">
                <ProductPurchaseArea
                  skus={product.skus}
                  productName={product.name}
                  productSlug={product.slug}
                  productImage={product.images?.[0]?.url ?? ''}
                  productId={product.id}
                />
              </div>
            )}

            {/* Section 5: Trust Badges */}
            <TrustBadges showFreeShipping={showFreeShipping} />

            {/* WhatsApp Contextual Button */}
            <a
              href={`https://wa.me/5561982306759?text=Ola! Tenho uma duvida sobre o produto ${encodeURIComponent(product.name)}. Pode me ajudar?`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full flex items-center justify-center gap-2 py-3 min-h-[44px] border border-[#25D366]/30 text-[#128C7E] rounded-[--radius-md] text-sm font-medium hover:bg-[#25D366]/5 transition-colors duration-200"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
              </svg>
              Duvida sobre {product.name}? Fale conosco
            </a>
          </div>
        </div>

        {/* ═══ Full-Width Sections Below ═══ */}
        <div className="mt-12 lg:mt-16 space-y-12 lg:space-y-16">
          {/* Section 6: Benefits */}
          {details && (
            <section aria-label="Beneficios">
              <div className="text-center mb-8">
                <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-2">
                  Por Que Escolher
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-green-900 tracking-tight">
                  Beneficios de {product.name}
                </h2>
              </div>
              <ProductBenefits
                benefits={details.benefits}
                disclaimer={details.disclaimer}
              />
            </section>
          )}

          {/* Section 7: Tabs (Ingredientes / Modo de Uso / Tabela) */}
          {tabItems.length > 0 && (
            <section aria-label="Informacoes do produto">
              <div className="max-w-3xl mx-auto">
                <Tabs items={tabItems} />
              </div>
            </section>
          )}

          {/* Section 8: Reviews */}
          {reviews.length > 0 && (
            <section aria-label="Avaliacoes">
              <div className="text-center mb-8">
                <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-2">
                  Avaliacao dos Clientes
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-green-900 tracking-tight">
                  O que nossos clientes dizem
                </h2>
              </div>
              <div className="max-w-3xl mx-auto">
                <ProductReviews
                  reviews={reviews}
                  averageRating={averageRating}
                />
              </div>
            </section>
          )}

          {/* Section 9: FAQ */}
          {details && details.faq.length > 0 && (
            <section className="bg-cream py-12 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:rounded-[--radius-xl]" aria-label="FAQ do produto">
              <ProductFAQSection
                faqs={details.faq}
                productName={product.name}
              />
            </section>
          )}

          {/* Section 10: Related Products */}
          {relatedProducts.length > 0 && (
            <section aria-label="Produtos relacionados">
              <RelatedProducts products={relatedProducts} />
            </section>
          )}
        </div>
      </div>
    </article>
  )
}

import { getProducts } from '@/lib/yampi'
import { ProductGrid } from '@/components/product/product-grid'
import { buttonVariants } from '@/components/ui/button'

export default async function Home() {
  const products = await getProducts()

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-cream to-cream-dark">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-green-900 leading-tight mb-4">
              Suplementos Naturais de Alta Qualidade
            </h1>
            <p className="font-body text-base sm:text-lg text-green-800/80 leading-relaxed mb-8 max-w-lg">
              Descubra os melhores suplementos naturais para emagrecimento,
              vitalidade e bem-estar. Produtos com procedencia e eficacia
              comprovada.
            </p>
            <div className="flex flex-col xs:flex-row gap-3">
              <a
                href="#produtos"
                className={buttonVariants({ size: 'lg' })}
              >
                Ver Produtos
              </a>
              <a
                href="#categorias"
                className={buttonVariants({ variant: 'outline', size: 'lg' })}
              >
                Categorias
              </a>
            </div>
          </div>
        </div>
        {/* Decorative Element */}
        <div
          className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-green-200/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute right-1/4 -top-10 w-48 h-48 rounded-full bg-earth-100/30 blur-2xl"
          aria-hidden="true"
        />
      </section>

      {/* Product Grid */}
      <ProductGrid products={products.data} />
    </>
  )
}

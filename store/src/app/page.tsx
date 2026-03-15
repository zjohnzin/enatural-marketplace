import { getProducts } from '@/lib/yampi'
import { ProductGrid } from '@/components/product/product-grid'
import { HeroCarousel } from '@/components/sections/hero-carousel'
import { TrustBar } from '@/components/sections/trust-bar'
import { PurchasePath } from '@/components/sections/purchase-path'
import { Testimonials } from '@/components/sections/testimonials'
import { HowItWorks } from '@/components/sections/how-it-works'
import { Newsletter } from '@/components/sections/newsletter'
import { FAQSection } from '@/components/sections/faq-section'
import { WhatsAppFloat } from '@/components/sections/whatsapp-float'

export default async function Home() {
  const products = await getProducts()

  return (
    <>
      <HeroCarousel />
      <TrustBar />
      <PurchasePath />
      <ProductGrid products={products.data} />
      <Testimonials />
      <HowItWorks />
      <Newsletter />
      <FAQSection />
      <WhatsAppFloat />
    </>
  )
}

import Header from "@/src/components/layout/Header/Header"
import Footer from "@/src/components/layout/Footer/Footer"
import CategoryHero from "@/src/components/blocks/CategoryHero/CategoryHero"
import ProductGrid from "@/src/components/blocks/ProductGrid/ProductGrid"
import { getProductsByCategory } from "@/src/lib/products"

export default function ShoesPage() {
  const shoesProducts = getProductsByCategory("shoes")

  return (
    <>
      <Header />
      <main>
        <CategoryHero
          title="Обувь"
          description="Изысканная обувь ручной работы из натуральной кожи для комфорта и стиля на каждый день"
        />
        <ProductGrid products={shoesProducts} />
      </main>
      <Footer />
    </>
  )
}

import Header from "@/src/components/layout/Header/Header"
import Footer from "@/src/components/layout/Footer/Footer"
import CategoryHero from "@/src/components/blocks/CategoryHero/CategoryHero"
import ProductGrid from "@/src/components/blocks/ProductGrid/ProductGrid"
import { getProductsByCategory } from "@/src/lib/products"

export default function ClothingPage() {
  const clothingProducts = getProductsByCategory("clothing")

  return (
    <>
      <Header />
      <main>
        <CategoryHero
          title="Одежда"
          description="Утонченные базовые вещи, созданные из премиальных материалов для элегантного повседневного стиля"
        />
        <ProductGrid products={clothingProducts} />
      </main>
      <Footer />
    </>
  )
}

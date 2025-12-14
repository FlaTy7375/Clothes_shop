import Header from "@/src/components/layout/Header/Header"
import Footer from "@/src/components/layout/Footer/Footer"
import CategoryHero from "@/src/components/blocks/CategoryHero/CategoryHero"
import ProductGrid from "@/src/components/blocks/ProductGrid/ProductGrid"
import { getProductsByCategory } from "@/src/lib/products"

export default function AccessoriesPage() {
  const accessoriesProducts = getProductsByCategory("accessories")

  return (
    <>
      <Header />
      <main>
        <CategoryHero
          title="Аксессуары"
          description="Завершающие штрихи для вашего образа — тщательно подобранные аксессуары из премиальных материалов"
        />
        <ProductGrid products={accessoriesProducts} />
      </main>
      <Footer />
    </>
  )
}

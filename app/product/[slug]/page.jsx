import Header from "@/src/components/layout/Header/Header"
import Footer from "@/src/components/layout/Footer/Footer"
import ProductDetail from "@/src/components/blocks/ProductDetail/ProductDetail"
import { getProductBySlug } from "@/src/lib/products"

export default async function ProductPage({ params }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    return (
      <>
        <Header />
        <main style={{ padding: "100px 20px", textAlign: "center" }}>
          <h1>Товар не найден</h1>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main>
        <ProductDetail product={product} />
      </main>
      <Footer />
    </>
  )
}

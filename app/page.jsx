import Header from "@/src/components/layout/Header/Header"
import Footer from "@/src/components/layout/Footer/Footer"
import Hero from "@/src/components/blocks/Hero/Hero"
import CategoryGrid from "@/src/components/blocks/CategoryGrid/CategoryGrid"
import FeaturedProducts from "@/src/components/blocks/FeaturedProducts/FeaturedProducts"
import About from "@/src/components/blocks/About/About"
import Newsletter from "@/src/components/blocks/Newsletter/Newsletter"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CategoryGrid />
        <FeaturedProducts />
        <About />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}

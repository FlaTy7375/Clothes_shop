import Header from "@/src/components/layout/Header/Header"
import Footer from "@/src/components/layout/Footer/Footer"
import Favorites from "@/src/components/blocks/Favorites/Favorites"

export default function FavoritesPage() {
  return (
    <>
      <Header />
      <main>
        <Favorites />
      </main>
      <Footer />
    </>
  )
}

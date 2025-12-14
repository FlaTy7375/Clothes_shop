import Header from "@/src/components/layout/Header/Header"
import Footer from "@/src/components/layout/Footer/Footer"
import Auth from "@/src/components/blocks/Auth/Auth"

export default function AuthPage() {
  return (
    <>
      <Header />
      <main>
        <Auth />
      </main>
      <Footer />
    </>
  )
}

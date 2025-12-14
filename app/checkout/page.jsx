import Checkout from "@/src/components/blocks/Checkout/Checkout"
import Header from "../../src/components/layout/Header/Header"
import Footer from "@/src/components/layout/Footer/Footer"

export const metadata = {
  title: "Оформление заказа - ATELIER",
  description: "Оформите заказ в нашем интернет-магазине",
}

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main>
      <Checkout />
      </main>
      <Footer></Footer>
    </>
  )
}

import { Cormorant_Garamond } from "next/font/google"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
})

export const metadata = {
  title: "ATELIER - Современный магазин одежды",
  description: "Премиальная одежда, обувь и аксессуары",
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
      <link rel="icon" href="/clothes.ico" sizes="any" />
      <link rel="icon" type="image/png" sizes="32x32" href="/clothes.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/clothes.ico" />
      </head>
      <body className={`font-sans antialiased ${cormorant.variable}`}>
        {children}
      </body>
    </html>
  )
}

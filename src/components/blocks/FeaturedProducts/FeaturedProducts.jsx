import Link from "next/link"
import Image from "next/image"
import styles from "./FeaturedProducts.module.css"

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "Белое пальто оверсайз",
      price: "24 990 ₽",
      image: "/minimalist-white-coat.jpg",
      slug: "white-oversized-coat",
    },
    {
      id: 2,
      name: "Черное платье миди",
      price: "18 990 ₽",
      image: "/black-midi-dress.jpg",
      slug: "black-midi-dress",
    },
    {
      id: 3,
      name: "Бежевый кашемировый свитер",
      price: "15 990 ₽",
      image: "/beige-cashmere-sweater.jpg",
      slug: "beige-cashmere-sweater",
    },
    {
      id: 4,
      name: "Белая рубашка классическая",
      price: "9 990 ₽",
      image: "/white-classic-shirt.jpg",
      slug: "white-classic-shirt",
    },
  ]

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Избранные товары</h2>
        <p className={styles.subtitle}>Наши самые популярные позиции этого сезона</p>

        <div className={styles.grid}>
          {products.map((product) => (
            <Link key={product.id} href={`/product/${product.slug}`} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={400}
                  height={500}
                  className={styles.image}
                />
              </div>
              <div className={styles.info}>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.price}>{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

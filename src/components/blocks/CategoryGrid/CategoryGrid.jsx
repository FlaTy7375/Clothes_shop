import Link from "next/link"
import Image from "next/image"
import styles from "./CategoryGrid.module.css"

const categories = [
  {
    name: "Одежда",
    href: "/clothing",
    image: "/minimalist-fashion-clothing-collection.jpg",
  },
  {
    name: "Обувь",
    href: "/shoes",
    image: "/minimalist-elegant-shoes.jpg",
  },
  {
    name: "Аксессуары",
    href: "/accessories",
    image: "/minimalist-fashion-accessories.png",
  },
]

export default function CategoryGrid() {
  return (
    <section className={styles.wrapper}>
      <h2 className={styles.gridTitle}>Исследуйте коллекции</h2>
      <div className={styles.grid}>
        {categories.map((category) => (
          <Link key={category.name} href={category.href} className={styles.card}>
            <Image
              src={category.image || "/placeholder.svg"}
              alt={category.name}
              width={500}
              height={600}
              className={styles.image}
            />
            <div className={styles.name}>{category.name}</div>
          </Link>
        ))}
      </div>
    </section>
  )
}

"use client"
import Link from "next/link"
import Image from "next/image"
import styles from "./ProductCard.module.css"

export default function ProductCard({ product }) {
  return (
    <Link href={`/product/${product.slug}`} className={styles.card}>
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
  )
}

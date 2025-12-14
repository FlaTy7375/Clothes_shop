"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { X } from "lucide-react"
import styles from "./Favorites.module.css"

export default function Favorites() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadFavorites()
  }, [])

  const loadFavorites = () => {
    const savedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]")
    setFavorites(savedFavorites)
    setLoading(false)
  }

  const removeFromFavorites = (productId) => {
    const updatedFavorites = favorites.filter((item) => item.id !== productId)
    setFavorites(updatedFavorites)
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites))
    window.dispatchEvent(new Event("favoritesUpdated"))
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Загрузка...</div>
      </div>
    )
  }

  if (favorites.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>
          <h1 className={styles.emptyTitle}>Избранное пусто</h1>
          <p className={styles.emptyText}>Добавляйте товары, которые вам понравились</p>
          <Link href="/clothing" className={styles.emptyButton}>
            Перейти в каталог
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Избранное</h1>

      <div className={styles.grid}>
        {favorites.map((product) => (
          <div key={product.id} className={styles.card}>
            <button
              onClick={() => removeFromFavorites(product.id)}
              className={styles.removeButton}
              aria-label="Удалить из избранного"
            >
              <X size={20} />
            </button>

            <Link href={`/product/${product.slug}`} className={styles.imageWrapper}>
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                width={400}
                height={500}
                className={styles.image}
              />
            </Link>

            <div className={styles.info}>
              <Link href={`/product/${product.slug}`} className={styles.productName}>
                {product.name}
              </Link>
              <p className={styles.price}>{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

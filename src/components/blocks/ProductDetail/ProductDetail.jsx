"use client"
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, ChevronLeft, ChevronRight } from "lucide-react"
import Modal from "@/src/components/ui/Modal/Modal"
import styles from "./ProductDetail.module.css"

export default function ProductDetail({ product }) {
  const [selectedSize, setSelectedSize] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const [showSizeModal, setShowSizeModal] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const images = [product.image, product.image, product.image]

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")
    setIsFavorite(favorites.some((item) => item.id === product.id))
  }, [product.id])

  const handleAddToCart = () => {
    if (!selectedSize) {
      setShowSizeModal(true)
      return
    }

    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    const existingItem = cart.find((item) => item.id === product.id && item.size === selectedSize)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        quantity: quantity,
        slug: product.slug,
      })
    }

    localStorage.setItem("cart", JSON.stringify(cart))
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)

    window.dispatchEvent(new Event("cartUpdated"))
  }

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")
    const isInFavorites = favorites.some((item) => item.id === product.id)

    if (isInFavorites) {
      const updatedFavorites = favorites.filter((item) => item.id !== product.id)
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites))
      setIsFavorite(false)
    } else {
      favorites.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        slug: product.slug,
      })
      localStorage.setItem("favorites", JSON.stringify(favorites))
      setIsFavorite(true)
    }

    window.dispatchEvent(new Event("favoritesUpdated"))
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.breadcrumbs}>
          <Link href="/">Главная</Link>
          <span>/</span>
          <Link href={`/${product.category}`}>
            {product.category === "clothing" ? "Одежда" : product.category === "shoes" ? "Обувь" : "Аксессуары"}
          </Link>
          <span>/</span>
          <span>{product.name}</span>
        </div>

        <div className={styles.grid}>
          <div className={styles.imageSection}>
            <div className={styles.mainImageContainer}>
              <div className={styles.mainImage}>
                <Image
                  src={images[currentImageIndex] || "/placeholder.svg"}
                  alt={`${product.name} - изображение ${currentImageIndex + 1}`}
                  width={600}
                  height={750}
                  className={styles.image}
                />
              </div>

              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className={`${styles.sliderButton} ${styles.sliderButtonPrev}`}
                    aria-label="Предыдущее фото"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextImage}
                    className={`${styles.sliderButton} ${styles.sliderButtonNext}`}
                    aria-label="Следующее фото"
                  >
                    <ChevronRight size={24} />
                  </button>

                  <div className={styles.sliderDots}>
                    {images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`${styles.sliderDot} ${index === currentImageIndex ? styles.sliderDotActive : ""}`}
                        aria-label={`Перейти к фото ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className={styles.thumbnails}>
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`${styles.thumbnail} ${index === currentImageIndex ? styles.thumbnailActive : ""}`}
                >
                  <Image
                    src={img || "/placeholder.svg"}
                    alt={`${product.name} миниатюра ${index + 1}`}
                    width={100}
                    height={125}
                    className={styles.thumbnailImage}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className={styles.infoSection}>
            <div className={styles.titleRow}>
              <h1 className={styles.title}>{product.name}</h1>
              <button
                onClick={toggleFavorite}
                className={`${styles.favoriteButton} ${isFavorite ? styles.favoriteActive : ""}`}
                aria-label={isFavorite ? "Удалить из избранного" : "Добавить в избранное"}
              >
                <Heart size={24} fill={isFavorite ? "currentColor" : "none"} />
              </button>
            </div>
            <p className={styles.price}>{product.price}</p>

            <div className={styles.description}>
              <h3 className={styles.sectionTitle}>Описание</h3>
              <p className={styles.text}>{product.description}</p>
            </div>

            <div className={styles.details}>
              <h3 className={styles.sectionTitle}>Детали</h3>
              <ul className={styles.detailsList}>
                {product.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>

            <div className={styles.sizeSelector}>
              <h3 className={styles.sectionTitle}>Выберите размер</h3>
              <div className={styles.sizes}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`${styles.sizeButton} ${selectedSize === size ? styles.active : ""}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.quantitySelector}>
              <h3 className={styles.sectionTitle}>Количество</h3>
              <div className={styles.quantityControls}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className={styles.quantityButton}>
                  -
                </button>
                <span className={styles.quantityValue}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className={styles.quantityButton}>
                  +
                </button>
              </div>
            </div>

            <button onClick={handleAddToCart} className={styles.addToCartButton}>
              {addedToCart ? "Добавлено в корзину!" : "Добавить в корзину"}
            </button>
          </div>
        </div>
      </div>

      <Modal isOpen={showSizeModal} onClose={() => setShowSizeModal(false)} title="Выберите размер" size="small">
        <p className={styles.modalText}>Пожалуйста, выберите размер перед добавлением товара в корзину.</p>
        <button onClick={() => setShowSizeModal(false)} className={styles.modalButton}>
          Понятно
        </button>
      </Modal>
    </section>
  )
}

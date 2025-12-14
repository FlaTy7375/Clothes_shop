"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { X, Plus, Minus } from "lucide-react"
import styles from "./Cart.module.css"

export default function Cart() {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    loadCart()
  }, [])

  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    setCartItems(cart)
    setLoading(false)
  }

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return

    const updatedCart = [...cartItems]
    updatedCart[index].quantity = newQuantity
    setCartItems(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))
    window.dispatchEvent(new Event("cartUpdated"))
  }

  const removeItem = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index)
    setCartItems(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))
    window.dispatchEvent(new Event("cartUpdated"))
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const price = Number.parseInt(item.price.replace(/[^\d]/g, ""))
      return total + price * item.quantity
    }, 0)
  }

  const handleCheckout = () => {
    router.push("/checkout")
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Загрузка...</div>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>
          <h1 className={styles.emptyTitle}>Корзина пуста</h1>
          <p className={styles.emptyText}>Добавьте товары из каталога</p>
          <Link href="/clothing" className={styles.emptyButton}>
            Перейти в каталог
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Корзина</h1>

      <div className={styles.content}>
        <div className={styles.items}>
          {cartItems.map((item, index) => (
            <div key={index} className={styles.item}>
              <Link href={`/product/${item.slug}`} className={styles.itemImage}>
                <Image src={item.image || "/placeholder.svg"} alt={item.name} width={120} height={150} />
              </Link>

              <div className={styles.itemInfo}>
                <Link href={`/product/${item.slug}`} className={styles.itemName}>
                  {item.name}
                </Link>
                <div className={styles.itemDetails}>
                  <span>Размер: {item.size}</span>
                </div>
                <div className={styles.itemPrice}>{item.price}</div>
              </div>

              <div className={styles.itemActions}>
                <div className={styles.quantityControls}>
                  <button
                    onClick={() => updateQuantity(index, item.quantity - 1)}
                    className={styles.quantityButton}
                    aria-label="Уменьшить количество"
                  >
                    <Minus size={16} />
                  </button>
                  <span className={styles.quantity}>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(index, item.quantity + 1)}
                    className={styles.quantityButton}
                    aria-label="Увеличить количество"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button onClick={() => removeItem(index)} className={styles.removeButton} aria-label="Удалить товар">
                  <X size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.summary}>
          <h2 className={styles.summaryTitle}>Итого</h2>

          <div className={styles.summaryRow}>
            <span>Товары ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</span>
            <span>{getTotalPrice().toLocaleString("ru-RU")} ₽</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Доставка</span>
            <span>Бесплатно</span>
          </div>

          <div className={styles.summaryTotal}>
            <span>Всего</span>
            <span>{getTotalPrice().toLocaleString("ru-RU")} ₽</span>
          </div>

          <button onClick={handleCheckout} className={styles.checkoutButton}>
            Оформить заказ
          </button>

          <Link href="/clothing" className={styles.continueButton}>
            Продолжить покупки
          </Link>
        </div>
      </div>
    </div>
  )
}

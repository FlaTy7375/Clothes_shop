"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Modal from "@/src/components/ui/Modal/Modal"
import styles from "./Checkout.module.css"

export default function Checkout() {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const router = useRouter()

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    comment: "",
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    setCartItems(cart)
    setLoading(false)

    if (cart.length === 0) {
      router.push("/cart")
    }
  }, [router])

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const price = Number.parseInt(item.price.replace(/[^\d]/g, ""))
      return total + price * item.quantity
    }, 0)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.firstName.trim()) newErrors.firstName = "Введите имя"
    if (!formData.lastName.trim()) newErrors.lastName = "Введите фамилию"
    if (!formData.email.trim()) {
      newErrors.email = "Введите email"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Некорректный email"
    }
    if (!formData.phone.trim()) newErrors.phone = "Введите телефон"
    if (!formData.address.trim()) newErrors.address = "Введите адрес"
    if (!formData.city.trim()) newErrors.city = "Введите город"
    if (!formData.postalCode.trim()) newErrors.postalCode = "Введите индекс"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validateForm()) {
      setShowSuccessModal(true)
      localStorage.setItem("cart", JSON.stringify([]))
      window.dispatchEvent(new Event("cartUpdated"))
    }
  }

  const handleModalClose = () => {
    setShowSuccessModal(false)
    router.push("/")
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Загрузка...</div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Оформление заказа</h1>

      <div className={styles.content}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Контактная информация</h2>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="firstName" className={styles.label}>
                  Имя *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.firstName ? styles.inputError : ""}`}
                />
                {errors.firstName && <span className={styles.error}>{errors.firstName}</span>}
              </div>

              <div className={styles.field}>
                <label htmlFor="lastName" className={styles.label}>
                  Фамилия *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.lastName ? styles.inputError : ""}`}
                />
                {errors.lastName && <span className={styles.error}>{errors.lastName}</span>}
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="email" className={styles.label}>
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                />
                {errors.email && <span className={styles.error}>{errors.email}</span>}
              </div>

              <div className={styles.field}>
                <label htmlFor="phone" className={styles.label}>
                  Телефон *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
                />
                {errors.phone && <span className={styles.error}>{errors.phone}</span>}
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Адрес доставки</h2>

            <div className={styles.field}>
              <label htmlFor="address" className={styles.label}>
                Адрес *
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className={`${styles.input} ${errors.address ? styles.inputError : ""}`}
                placeholder="Улица, дом, квартира"
              />
              {errors.address && <span className={styles.error}>{errors.address}</span>}
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="city" className={styles.label}>
                  Город *
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.city ? styles.inputError : ""}`}
                />
                {errors.city && <span className={styles.error}>{errors.city}</span>}
              </div>

              <div className={styles.field}>
                <label htmlFor="postalCode" className={styles.label}>
                  Почтовый индекс *
                </label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.postalCode ? styles.inputError : ""}`}
                />
                {errors.postalCode && <span className={styles.error}>{errors.postalCode}</span>}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="comment" className={styles.label}>
                Комментарий к заказу
              </label>
              <textarea
                id="comment"
                name="comment"
                value={formData.comment}
                onChange={handleInputChange}
                className={styles.textarea}
                rows={4}
                placeholder="Пожелания по доставке или другие комментарии"
              />
            </div>
          </div>

          <button type="submit" className={styles.submitButton}>
            Подтвердить заказ
          </button>
        </form>

        <div className={styles.summary}>
          <h2 className={styles.summaryTitle}>Ваш заказ</h2>

          <div className={styles.items}>
            {cartItems.map((item, index) => (
              <div key={index} className={styles.item}>
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  width={80}
                  height={100}
                  className={styles.itemImage}
                />
                <div className={styles.itemInfo}>
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemDetails}>
                    Размер: {item.size} | Кол-во: {item.quantity}
                  </div>
                  <div className={styles.itemPrice}>{item.price}</div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.totals}>
            <div className={styles.totalRow}>
              <span>Товары ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</span>
              <span>{getTotalPrice().toLocaleString("ru-RU")} ₽</span>
            </div>
            <div className={styles.totalRow}>
              <span>Доставка</span>
              <span>Бесплатно</span>
            </div>
            <div className={styles.totalRowFinal}>
              <span>Итого</span>
              <span>{getTotalPrice().toLocaleString("ru-RU")} ₽</span>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={showSuccessModal} onClose={handleModalClose} title="Заказ оформлен" size="medium">
        <div className={styles.successContent}>
          <p className={styles.successText}>
            Спасибо за ваш заказ! Мы свяжемся с вами в ближайшее время для подтверждения деталей доставки.
          </p>
          <p className={styles.successText}>
            Информация о заказе отправлена на email: <strong>{formData.email}</strong>
          </p>
          <button onClick={handleModalClose} className={styles.successButton}>
            Вернуться на главную
          </button>
        </div>
      </Modal>
    </div>
  )
}

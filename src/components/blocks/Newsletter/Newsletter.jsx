"use client"
import { useState } from "react"
import styles from "./Newsletter.module.css"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Подпишитесь на рассылку</h2>
        <p className={styles.subtitle}>Получайте информацию о новых коллекциях и эксклюзивных предложениях</p>

        {subscribed ? (
          <div className={styles.success}>Спасибо за подписку!</div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
            <input
              type="email"
              placeholder="Введите ваш email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              required
            />
            <button type="submit" className={styles.button}>
              Подписаться
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

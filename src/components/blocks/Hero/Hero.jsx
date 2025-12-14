import Link from "next/link"
import Image from "next/image"
import styles from "./Hero.module.css"

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>Минимализм встречается с элегантностью</h1>
        <p className={styles.subtitle}>
          Откройте для себя коллекцию премиальной одежды, созданной для современного образа жизни
        </p>
        <Link href="/clothing" className={styles.button}>
          Смотреть коллекцию
        </Link>
      </div>
      <Image src="/minimalist-white-fashion.png" alt="Hero" width={1200} height={800} className={styles.image} />
    </section>
  )
}

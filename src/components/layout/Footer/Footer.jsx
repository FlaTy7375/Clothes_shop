import Link from "next/link"
import { Instagram, Facebook, Youtube } from "lucide-react"
import styles from "./Footer.module.css"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.section}>
          <h3 className={styles.title}>ATELIER</h3>
          <p>Премиальная одежда и аксессуары для создания уникального стиля</p>
        </div>

        <div className={styles.section}>
          <h3 className={styles.title}>Каталог</h3>
          <Link href="/clothing" className={styles.link}>
            Одежда
          </Link>
          <Link href="/shoes" className={styles.link}>
            Обувь
          </Link>
          <Link href="/accessories" className={styles.link}>
            Аксессуары
          </Link>
        </div>

        <div className={styles.section}>
          <h3 className={styles.title}>Информация</h3>
          <Link href="/about" className={styles.link}>
            О нас
          </Link>
          <Link href="/delivery" className={styles.link}>
            Доставка и оплата
          </Link>
          <Link href="/contacts" className={styles.link}>
            Контакты
          </Link>
        </div>

        <div className={styles.section}>
          <h3 className={styles.title}>Следите за нами</h3>
          <div className={styles.social}>
            <a href="#" className={styles.socialIcon} aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href="#" className={styles.socialIcon} aria-label="Facebook">
              <Facebook size={20} />
            </a>
            <a href="#" className={styles.socialIcon} aria-label="Youtube">
              <Youtube size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2025 ATELIER. Все права защищены.</p>
        <p>Разработал: flaty7375@gmail.com</p>
      </div>
    </footer>
  )
}

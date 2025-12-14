import styles from "./About.module.css"

export default function About() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>О нашем бренде</h2>
          <p className={styles.text}>
            Мы создаем одежду для тех, кто ценит качество, минимализм и вневременной стиль. Каждая вещь тщательно
            продумана и создана из лучших материалов, чтобы служить вам долгие годы.
          </p>
          <p className={styles.text}>
            Наша философия проста: меньше значит больше. Мы верим в силу простых линий, безупречного кроя и нейтральных
            оттенков, которые легко комбинируются между собой.
          </p>
        </div>
      </div>
    </section>
  )
}

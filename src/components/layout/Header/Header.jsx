"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ShoppingBag, Search, Heart, User } from "lucide-react"
import { searchProducts } from "@/src/lib/products"
import Modal from "@/src/components/ui/Modal/Modal"
import styles from "./Header.module.css"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [favoritesCount, setFavoritesCount] = useState(0)

  useEffect(() => {
    const updateCounts = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]")
      const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")
      setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0))
      setFavoritesCount(favorites.length)
    }

    updateCounts()
    window.addEventListener("cartUpdated", updateCounts)
    window.addEventListener("favoritesUpdated", updateCounts)

    return () => {
      window.removeEventListener("cartUpdated", updateCounts)
      window.removeEventListener("favoritesUpdated", updateCounts)
    }
  }, [])

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        ATELIER
      </Link>

      <nav className={styles.nav}>
        <Link href="/clothing" className={styles.navLink}>
          Одежда
        </Link>
        <Link href="/shoes" className={styles.navLink}>
          Обувь
        </Link>
        <Link href="/accessories" className={styles.navLink}>
          Аксессуары
        </Link>
        <Link href="/contacts" className={styles.navLink}>
          Контакты
        </Link>
      </nav>

      <div className={styles.icons}>
        <button className={styles.iconButton} onClick={() => setSearchOpen(true)} aria-label="Поиск">
          <Search size={20} />
        </button>
        <Link href="/favorites" className={styles.iconButton} aria-label="Избранное">
          <Heart size={20} />
          {favoritesCount > 0 && <span className={styles.badge}>{favoritesCount}</span>}
        </Link>
        <Link href="/cart" className={styles.iconButton} aria-label="Корзина">
          <ShoppingBag size={20} />
          {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
        </Link>
        <Link href="/auth" className={styles.iconButton} aria-label="Профиль">
          <User size={20} />
        </Link>
        <button className={styles.mobileMenuButton} onClick={() => setMobileMenuOpen(true)} aria-label="Меню">
          <Menu size={24} />
        </button>
      </div>

      {/* ИСПРАВЛЕНО: добавлен isOpen для мобильного меню */}
      <Modal 
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      >
        <div className={styles.mobileMenuModal}>
          <div className={styles.mobileMenuHeader}>
            <span className={styles.mobileMenuTitle}>Меню</span>
            <button onClick={() => setMobileMenuOpen(false)} className={styles.mobileCloseButton}>
              <X size={24} />
            </button>
          </div>

          <nav className={styles.mobileNav}>
            <Link href="/clothing" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
              Одежда
            </Link>
            <Link href="/shoes" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
              Обувь
            </Link>
            <Link href="/accessories" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
              Аксессуары
            </Link>
            <Link href="/contacts" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
              Контакты
            </Link>
          </nav>

          <div className={styles.mobileMenuActions}>
            <Link href="/favorites" className={styles.mobileMenuAction} onClick={() => setMobileMenuOpen(false)}>
              <Heart size={20} />
              <span>Избранное</span>
              {favoritesCount > 0 && <span className={styles.actionBadge}>{favoritesCount}</span>}
            </Link>
            <Link href="/cart" className={styles.mobileMenuAction} onClick={() => setMobileMenuOpen(false)}>
              <ShoppingBag size={20} />
              <span>Корзина</span>
              {cartCount > 0 && <span className={styles.actionBadge}>{cartCount}</span>}
            </Link>
            <Link href="/auth" className={styles.mobileMenuAction} onClick={() => setMobileMenuOpen(false)}>
              <User size={20} />
              <span>Профиль</span>
            </Link>
          </div>
        </div>
      </Modal>

      {searchOpen && (
        <Modal 
          isOpen={searchOpen} 
          onClose={() => setSearchOpen(false)}
        >
          <SearchModal onClose={() => setSearchOpen(false)} />
        </Modal>
      )}
    </header>
  )
}

function SearchModal({ onClose }) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState([])

  useEffect(() => {
    if (query.trim()) {
      const searchResults = searchProducts(query)
      setResults(searchResults)
    } else {
      setResults([])
    }
  }, [query])

  return (
    <div className={styles.searchModal}>
      <div className={styles.searchHeader}>
        <input
          type="text"
          placeholder="Поиск товаров..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={styles.searchInput}
          autoFocus
        />
        <button onClick={onClose} className={styles.closeButton}>
          <X size={24} />
        </button>
      </div>

      <div className={styles.searchResults}>
        {query.trim() && results.length === 0 && <div className={styles.noResults}>Товары не найдены</div>}

        {results.map((product) => (
          <Link
            key={product.id}
            href={`/product/${product.slug}`}
            className={styles.searchResultItem}
            onClick={onClose}
          >
            <img src={product.image || "/placeholder.svg"} alt={product.name} className={styles.searchResultImage} />
            <div className={styles.searchResultInfo}>
              <div className={styles.searchResultName}>{product.name}</div>
              <div className={styles.searchResultPrice}>{product.price}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

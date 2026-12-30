import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import type { Product, ProductsResponse } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasLoadError, setHasLoadError] = useState(false)

  useEffect(() => {
    let isActive = true

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL)
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const data: ProductsResponse = await response.json()

        if (isActive) {
          setProducts(data.products)
        }
      } catch {
        if (isActive) {
          setHasLoadError(true)
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    void loadProducts()

    return () => {
      isActive = false
    }
  }, [])

  function toggleFavorite(productId: number) {
    setFavoriteIds((currentIds) =>
      currentIds.includes(productId)
        ? currentIds.filter((id) => id !== productId)
        : [...currentIds, productId],
    )
  }

  return (
    <div className="min-h-screen bg-[#fcf8ef] text-[#171717]">
      <Navigation favoritesCount={favoriteIds.length} />
      <Routes>
        <Route
          path="/"
          element={
            <CatalogPage
              products={products}
              isLoading={isLoading}
              hasLoadError={hasLoadError}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <FavoritesPage
              products={products}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/products/:id"
          element={
            <ProductPage
              products={products}
              isLoading={isLoading}
              hasLoadError={hasLoadError}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <footer className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <p className="border-t border-[#171717] pt-5 font-mono text-sm text-[#525355]">
          DummyJSON · 30 товаров · без изображений
        </p>
      </footer>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import type { Product, ProductsResponse } from './types'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [hasError, setHasError] = useState<boolean>(false)
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  useEffect(() => {
    let ignore = false
    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30')
        if (!response.ok) {
          throw new Error('HTTP ' + response.status)
        }
        const data: ProductsResponse = await response.json()
        if (!ignore) {
          setProducts(data.products)
        }
      } catch {
        if (!ignore) {
          setHasError(true)
        }
      } finally {
        if (!ignore) {
          setIsLoading(false)
        }
      }
    }
    loadProducts()
    return () => {
      ignore = true
    }
  }, [])

  function toggleFavorite(id: number) {
    setFavoriteIds((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    )
  }

  return (
    <main className="mx-auto w-full max-w-5xl overflow-x-hidden p-4 sm:p-6">
      <Navigation favoritesCount={favoriteIds.length} />
      <Routes>
        <Route
          path="/"
          element={
            <CatalogPage
              products={products}
              isLoading={isLoading}
              hasError={hasError}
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
              isLoading={isLoading}
              hasError={hasError}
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
              hasError={hasError}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  )
}

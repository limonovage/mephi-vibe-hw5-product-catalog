import { useEffect, useState } from 'react'
import type { Product, ProductsResponse } from './types'
import RequestState from './components/RequestState'
import SearchForm from './components/SearchForm'
import ProductList from './components/ProductList'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [hasError, setHasError] = useState<boolean>(false)
  const [query, setQuery] = useState<string>('')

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

  const needle = query.toLowerCase()
  const visible = products.filter((p) => p.title.toLowerCase().includes(needle))

  return (
    <main className="mx-auto w-full max-w-5xl overflow-x-hidden p-4 sm:p-6">
      <h1 className="mb-4 text-2xl font-bold break-words">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} onReset={() => setQuery('')} />
      <RequestState isLoading={isLoading} hasError={hasError} />
      {!isLoading && !hasError && visible.length === 0 ? (
        <p className="break-words">Ничего не найдено</p>
      ) : null}
      {!isLoading && !hasError && visible.length > 0 ? <ProductList products={visible} /> : null}
    </main>
  )
}

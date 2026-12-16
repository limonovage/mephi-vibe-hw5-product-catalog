import { useState } from 'react'
import type { Product } from '../types'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'

interface CatalogPageProps {
  products: Product[]
  isLoading: boolean
  hasError: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({
  products,
  isLoading,
  hasError,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [query, setQuery] = useState<string>('')

  const needle = query.toLowerCase()
  const visible = products.filter((p) => p.title.toLowerCase().includes(needle))

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold break-words">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} onReset={() => setQuery('')} />
      <RequestState isLoading={isLoading} hasError={hasError} />
      {!isLoading && !hasError && visible.length === 0 ? (
        <p className="break-words">Ничего не найдено</p>
      ) : null}
      {!isLoading && !hasError && visible.length > 0 ? (
        <ProductList products={visible} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      ) : null}
    </section>
  )
}

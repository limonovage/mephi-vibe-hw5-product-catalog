import type { Product } from '../types'
import RequestState from '../components/RequestState'
import ProductList from '../components/ProductList'

interface FavoritesPageProps {
  products: Product[]
  isLoading: boolean
  hasError: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({
  products,
  isLoading,
  hasError,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favorites = products.filter((p) => favoriteIds.includes(p.id))

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold break-words">Избранное</h1>
      <RequestState isLoading={isLoading} hasError={hasError} />
      {!isLoading && !hasError && favorites.length === 0 ? (
        <p className="break-words">В избранном пока ничего нет</p>
      ) : null}
      {!isLoading && !hasError && favorites.length > 0 ? (
        <ProductList products={favorites} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      ) : null}
    </section>
  )
}

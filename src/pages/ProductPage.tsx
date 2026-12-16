import { Link, useParams } from 'react-router-dom'
import type { Product } from '../types'
import RequestState from '../components/RequestState'

interface ProductPageProps {
  products: Product[]
  isLoading: boolean
  hasError: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({
  products,
  isLoading,
  hasError,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams()

  if (isLoading || hasError) {
    return <RequestState isLoading={isLoading} hasError={hasError} />
  }

  const product =
    id !== undefined && /^\d+$/.test(id) ? products.find((p) => p.id === Number(id)) : undefined

  if (product === undefined) {
    return (
      <section>
        <p className="mb-4 text-xl font-semibold break-words">Товар не найден</p>
        <Link to="/" className="text-blue-700 hover:underline">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <section className="min-w-0">
      <h1 className="mb-2 text-2xl font-bold break-words">{product.title}</h1>
      <p className="text-slate-600 break-words">Категория: {product.category}</p>
      <p className="mt-1 font-medium">Цена: {product.price}</p>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        className={
          isFavorite
            ? 'mt-4 rounded-lg border border-red-300 px-3 py-1 text-red-700 hover:bg-red-50'
            : 'mt-4 rounded-lg border border-blue-300 px-3 py-1 text-blue-700 hover:bg-blue-50'
        }
      >
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
      <p className="mt-6">
        <Link to="/" className="text-blue-700 hover:underline">
          Назад в каталог
        </Link>
      </p>
    </section>
  )
}

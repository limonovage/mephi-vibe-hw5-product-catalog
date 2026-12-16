import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <li className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold break-words">
        <Link to={`/products/${product.id}`} className="text-blue-700 hover:underline">
          {product.title}
        </Link>
      </h2>
      <p className="mt-1 text-sm text-slate-600 break-words">Категория: {product.category}</p>
      <p className="mt-1 font-medium">Цена: {product.price}</p>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        className={
          isFavorite
            ? 'mt-3 rounded-lg border border-red-300 px-3 py-1 text-red-700 hover:bg-red-50'
            : 'mt-3 rounded-lg border border-blue-300 px-3 py-1 text-blue-700 hover:bg-blue-50'
        }
      >
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </li>
  )
}

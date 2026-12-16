import { Link } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <nav className="mb-6 flex flex-wrap gap-x-6 gap-y-2 border-b border-slate-200 pb-3">
      <Link to="/" className="font-medium text-blue-700 hover:underline">
        Каталог
      </Link>
      <Link to="/favorites" className="font-medium text-blue-700 hover:underline">
        Избранное ({favoritesCount})
      </Link>
    </nav>
  )
}

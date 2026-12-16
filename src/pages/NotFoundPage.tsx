import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-md px-2 py-8 text-center sm:py-12">
      <h1 className="mb-3 text-2xl font-bold break-words sm:text-3xl">Маршрут не найден</h1>
      <p className="mb-6 text-slate-600 break-words">
        Такой страницы нет. Проверьте адрес или вернитесь в каталог товаров.
      </p>
      <Link to="/" className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
        Перейти в каталог
      </Link>
    </section>
  )
}

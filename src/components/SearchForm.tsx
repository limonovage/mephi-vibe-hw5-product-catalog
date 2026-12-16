import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
  onReset: () => void
}

export default function SearchForm({ onSearch, onReset }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const query = value.trim()
    if (query.length === 0) {
      setError('Введите название товара')
      return
    }
    if (query.length === 1) {
      setError('Введите минимум 2 символа')
      return
    }
    setError('')
    onSearch(query)
  }

  function handleReset() {
    setValue('')
    setError('')
    onReset()
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 w-full" noValidate>
      <label htmlFor="search" className="mb-1 block text-sm font-medium text-slate-700">
        Поиск по названию
      </label>
      <div className="flex flex-wrap gap-2">
        <input
          id="search"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Например, mascara"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2"
        />
        <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
          Найти
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-100"
        >
          Сбросить
        </button>
      </div>
      {error !== '' ? (
        <p className="mt-2 text-sm text-red-600 break-words" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  )
}

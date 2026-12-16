interface RequestStateProps {
  isLoading: boolean
  hasError: boolean
}

export default function RequestState({ isLoading, hasError }: RequestStateProps) {
  if (isLoading) {
    return (
      <p className="rounded-lg bg-slate-100 p-4 text-slate-700 break-words" role="status">
        Загрузка товаров…
      </p>
    )
  }
  if (hasError) {
    return (
      <p className="rounded-lg bg-red-50 p-4 text-red-700 break-words" role="alert">
        Не удалось загрузить товары
      </p>
    )
  }
  return null
}

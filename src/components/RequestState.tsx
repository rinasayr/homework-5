interface RequestStateProps {
  type: 'loading' | 'error'
}

export default function RequestState({ type }: RequestStateProps) {
  const isLoading = type === 'loading'

  return (
    <div
      className="border border-dashed border-[#525355] bg-[#fffdf8] p-8 text-center"
      role={isLoading ? 'status' : 'alert'}
    >
      <p className="text-lg font-medium">
        {isLoading ? 'Загрузка товаров…' : 'Не удалось загрузить товары'}
      </p>
    </div>
  )
}

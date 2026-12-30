import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface ProductPageProps {
  products: Product[]
  isLoading: boolean
  hasLoadError: boolean
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function ProductPage({
  products,
  isLoading,
  hasLoadError,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id))

  if (isLoading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <RequestState type="loading" />
      </main>
    )
  }

  if (hasLoadError) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <RequestState type="error" />
      </main>
    )
  }

  if (!product) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#525355]">
          Проверка адреса
        </p>
        <h1 className="mt-4 text-4xl font-black tracking-tighter">Товар не найден</h1>
        <p className="mt-5 text-lg text-[#525355]">
          В загруженном каталоге нет товара с таким идентификатором.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block border border-[#171717] bg-[#171717] px-5 py-3 font-bold text-[#fffdf8] hover:bg-[#16ac7a] hover:text-[#171717]"
        >
          Вернуться в каталог
        </Link>
      </main>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <Link
        to="/"
        className="font-bold underline decoration-2 underline-offset-4 hover:text-[#0c7654]"
      >
        ← Назад в каталог
      </Link>

      <article className="mt-8 border border-[#171717] bg-[#fffdf8] p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#525355]">
            {product.category}
          </p>
          <span className="font-mono text-sm text-[#525355]">Товар № {product.id}</span>
        </div>
        <h1 className="mt-8 break-words text-4xl font-black tracking-tighter sm:text-6xl">
          {product.title}
        </h1>
        <p className="mt-8 text-3xl font-bold tabular-nums">{product.price}</p>
        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
          className={`mt-10 min-h-11 w-full cursor-pointer border border-[#171717] px-6 py-3 font-bold transition-colors sm:w-auto ${
            isFavorite
              ? 'bg-[#16ac7a] text-[#171717] hover:bg-[#fffdf8]'
              : 'bg-[#171717] text-[#fffdf8] hover:bg-[#16ac7a] hover:text-[#171717]'
          }`}
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
      </article>
    </main>
  )
}

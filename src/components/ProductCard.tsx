import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (productId: number) => void
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col border border-[#171717] bg-[#fffdf8] p-5 transition-colors hover:bg-[#d9f2e8]">
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#525355]">
          {product.category}
        </p>
        <span className="font-mono text-xs text-[#525355]">№ {product.id}</span>
      </div>

      <h2 className="mt-5 break-words text-xl font-bold leading-snug">
        {product.title}
      </h2>
      <p className="mt-4 text-2xl font-bold tabular-nums">{product.price}</p>

      <div className="mt-auto flex flex-col gap-2 pt-6">
        <Link
          to={`/products/${product.id}`}
          className="border border-[#171717] px-4 py-2 text-center font-bold transition-colors hover:bg-[#171717] hover:text-[#fffdf8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        >
          Подробнее
        </Link>
        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
          className={`min-h-11 cursor-pointer border px-4 py-2 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
            isFavorite
              ? 'border-[#171717] bg-[#16ac7a] text-[#171717] hover:bg-[#fffdf8]'
              : 'border-[#525355] bg-transparent text-[#171717] hover:border-[#171717] hover:bg-[#fffdf8]'
          }`}
        >
          {isFavorite ? 'Удалить из избранного' : 'В избранное'}
        </button>
      </div>
    </article>
  )
}

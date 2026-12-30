import type { Product } from '../types'
import ProductCard from './ProductCard'

interface ProductListProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function ProductList({
  products,
  favoriteIds,
  onToggleFavorite,
}: ProductListProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}

import ProductList from '../components/ProductList'
import type { Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function FavoritesPage({
  products,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id),
  )

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <p className="mb-3 font-mono text-sm font-bold uppercase tracking-widest text-[#525355]">
        Личная подборка
      </p>
      <h1 className="text-4xl font-black tracking-tighter sm:text-6xl">Избранное</h1>
      <p className="mt-4 text-lg text-[#525355]">
        Список хранится только до обновления страницы.
      </p>

      <section className="mt-10" aria-label="Избранные товары">
        {favoriteProducts.length === 0 ? (
          <p className="border border-dashed border-[#525355] bg-[#fffdf8] p-8 text-center text-lg">
            В избранном пока ничего нет
          </p>
        ) : (
          <ProductList
            products={favoriteProducts}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </section>
    </main>
  )
}

import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  isLoading: boolean
  hasLoadError: boolean
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function CatalogPage({
  products,
  isLoading,
  hasLoadError,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const visibleProducts = searchQuery
    ? products.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : products

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <section className="mb-10 grid gap-8 border-b border-[#171717] pb-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <div>
          <p className="mb-3 font-mono text-sm font-bold uppercase tracking-widest text-[#525355]">
            30 вещей в одном каталоге
          </p>
          <h1 className="text-5xl font-black tracking-tighter sm:text-7xl">Найди свою вещь</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#525355]">
            Каталог без фотографий: только название, категория и цена. Поиск работает
            по уже загруженным товарам.
          </p>
        </div>
        <SearchForm onSearch={setSearchQuery} />
      </section>

      <section aria-label="Товары">
        {!isLoading && !hasLoadError && (
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-bold">Товары</h2>
            <p className="font-mono text-sm text-[#525355]">
              Показано: {visibleProducts.length} из {products.length}
            </p>
          </div>
        )}

        {isLoading && <RequestState type="loading" />}
        {hasLoadError && <RequestState type="error" />}

        {!isLoading && !hasLoadError && visibleProducts.length === 0 && (
          <p className="border border-dashed border-[#525355] bg-[#fffdf8] p-8 text-center text-lg">
            Ничего не найдено
          </p>
        )}

        {!isLoading && !hasLoadError && visibleProducts.length > 0 && (
          <ProductList
            products={visibleProducts}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </section>
    </main>
  )
}

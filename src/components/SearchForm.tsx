import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()

    if (!query) {
      setError('Введите название товара')
      return
    }

    if (query.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }

  return (
    <form className="w-full" onSubmit={handleSubmit} noValidate>
      <label htmlFor="product-search" className="mb-2 block text-sm font-bold">
        Поиск по названию
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="product-search"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Например, mascara"
          className="min-h-11 min-w-0 flex-1 border border-[#171717] bg-[#fffdf8] px-4 py-2 text-base outline-none placeholder:text-[#6d6e70] focus-visible:ring-2 focus-visible:ring-[#16ac7a]"
        />
        <button
          type="submit"
          className="min-h-11 cursor-pointer border border-[#171717] bg-[#171717] px-6 py-2 font-bold text-[#fffdf8] transition-colors hover:bg-[#16ac7a] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        >
          Найти
        </button>
      </div>
      {error && (
        <p className="mt-2 text-sm font-medium text-[#a62b20]" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}

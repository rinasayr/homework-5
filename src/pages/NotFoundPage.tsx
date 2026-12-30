import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#525355]">
        Ошибка 404
      </p>
      <h1 className="mt-4 text-5xl font-black tracking-tighter sm:text-7xl">
        Маршрут не найден
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#525355]">
        Такой страницы в приложении нет. Можно вернуться к товарам и продолжить поиск.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block border border-[#171717] bg-[#171717] px-5 py-3 font-bold text-[#fffdf8] hover:bg-[#16ac7a] hover:text-[#171717]"
      >
        Перейти в каталог
      </Link>
    </main>
  )
}

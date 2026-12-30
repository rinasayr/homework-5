import { Link, NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-[#171717]">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <Link
          to="/"
          className="w-fit text-3xl font-black tracking-tighter focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
        >
          Вещи<span className="text-[#16ac7a]">.</span>
        </Link>

        <nav className="flex flex-wrap gap-2" aria-label="Основная навигация">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `border px-4 py-2 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                isActive
                  ? 'border-[#171717] bg-[#171717] text-[#fffdf8]'
                  : 'border-[#525355] hover:border-[#171717] hover:bg-[#d9f2e8]'
              }`
            }
          >
            Каталог
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `border px-4 py-2 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                isActive
                  ? 'border-[#171717] bg-[#171717] text-[#fffdf8]'
                  : 'border-[#525355] hover:border-[#171717] hover:bg-[#d9f2e8]'
              }`
            }
          >
            Избранное: {favoritesCount}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

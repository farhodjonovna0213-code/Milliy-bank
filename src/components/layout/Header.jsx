import { HiOutlineBell, HiOutlineMagnifyingGlass, HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";
import { useTheme } from "../../context/ThemeContext";
import Avatar from "../ui/Avatar";
import { user } from "../../data/mockData";

export default function Header({ onMenuClick, title, subtitle }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 bg-white/80 px-4 py-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Menyuni ochish"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white sm:text-xl">{title}</h2>
          {subtitle && (
            <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
        <div className="hidden max-w-xs flex-1 sm:block lg:max-w-sm">
          <div className="relative">
            <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="Qidirish..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:scale-105 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label={isDark ? "Yorug' rejim" : "Qorong'u rejim"}
        >
          {isDark ? <HiOutlineSun className="h-5 w-5" /> : <HiOutlineMoon className="h-5 w-5" />}
        </button>

        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:scale-105 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Bildirishnomalar"
        >
          <HiOutlineBell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-950" />
        </button>

        <div className="hidden items-center gap-3 rounded-xl border border-slate-200/80 px-3 py-1.5 sm:flex dark:border-slate-700">
          <Avatar name={user.name} size="sm" />
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-slate-800 dark:text-white">{user.name}</p>
            <p className="text-xs text-slate-500">{user.accountType}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

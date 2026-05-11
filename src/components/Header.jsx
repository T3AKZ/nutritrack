import { Leaf, Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function Header() {
  const { isDark, toggleTheme } = useTheme()

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <header className="flex items-center justify-between pt-2">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 bg-accent rounded-2xl flex items-center justify-center shadow-sm">
          <Leaf size={17} className="text-white" strokeWidth={2.5} />
        </div>
        <span className="font-serif text-2xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">
          NutriTrack
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-400 dark:text-gray-500 font-medium capitalize hidden sm:block">
          {today}
        </span>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
          className="w-9 h-9 rounded-2xl bg-cream dark:bg-gray-800 border border-border dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
        >
          {isDark ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
        </button>
      </div>
    </header>
  )
}

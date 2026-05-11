import { X, UtensilsCrossed } from 'lucide-react'

const MEAL_CONFIG = [
  { key: 'Petit-déjeuner', emoji: '🌅' },
  { key: 'Déjeuner',       emoji: '🍽️' },
  { key: 'Collation',      emoji: '🍎' },
  { key: 'Dîner',          emoji: '🌙' },
]

export default function FoodLog({ todayLog = [], onRemove }) {
  if (todayLog.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-border dark:border-gray-700 shadow-card">
        <h2 className="font-serif text-xl font-bold text-gray-900 dark:text-gray-100 mb-5">Journal du jour</h2>
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="w-14 h-14 bg-cream dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-3 border border-border dark:border-gray-700">
            <UtensilsCrossed size={22} className="text-gray-300 dark:text-gray-600" strokeWidth={1.5} />
          </div>
          <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">Aucun aliment ajouté aujourd'hui</p>
          <p className="text-gray-300 dark:text-gray-600 text-xs mt-1">Commencez par rechercher un aliment</p>
        </div>
      </div>
    )
  }

  const grandTotal = todayLog.reduce((sum, f) => sum + f.calories, 0)

  return (
    <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-border dark:border-gray-700 shadow-card">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-serif text-xl font-bold text-gray-900 dark:text-gray-100">Journal du jour</h2>
        <span className="text-sm font-semibold text-gray-400 dark:text-gray-500">
          {grandTotal} <span className="font-normal">kcal</span>
        </span>
      </div>

      <div className="space-y-5">
        {MEAL_CONFIG.map(({ key, emoji }) => {
          const items = todayLog.filter(f => f.meal === key)
          if (items.length === 0) return null
          const mealTotal = items.reduce((sum, f) => sum + f.calories, 0)

          return (
            <div key={key}>
              <div className="flex items-center justify-between mb-2 px-1">
                <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                  {emoji} {key}
                </span>
                <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">{mealTotal} kcal</span>
              </div>

              <div className="space-y-1.5">
                {items.map(entry => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between py-2.5 px-3.5 rounded-2xl bg-cream dark:bg-gray-800 border border-border dark:border-gray-700"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{entry.name}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        {entry.quantity_g}g · P {entry.protein}g · G {entry.carbs}g · L {entry.fat}g
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 ml-3 shrink-0">
                      <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                        {entry.calories}
                        <span className="text-xs font-normal text-gray-400 dark:text-gray-500"> kcal</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemove(entry.id)}
                        className="w-6 h-6 rounded-lg bg-white dark:bg-gray-700 border border-border dark:border-gray-600 flex items-center justify-center text-gray-300 dark:text-gray-500 hover:text-red-500 hover:border-red-200 dark:hover:border-red-800 transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

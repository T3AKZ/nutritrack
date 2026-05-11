export default function StatsHero({ totals = {}, goals = {} }) {
  const { calories = 0, protein = 0, carbs = 0, fat = 0 } = totals
  const {
    daily_calories = 2000,
    daily_protein  = 125,
    daily_carbs    = 250,
    daily_fat      = 55,
  } = goals

  const remaining = Math.max(daily_calories - calories, 0)
  const progress  = Math.min((calories / daily_calories) * 100, 100)

  const macros = [
    { label: 'Protéines', value: protein, goal: daily_protein, color: 'bg-blue-400',   bar: 'bg-blue-400' },
    { label: 'Glucides',  value: carbs,   goal: daily_carbs,   color: 'bg-amber-400',  bar: 'bg-amber-400' },
    { label: 'Lipides',   value: fat,     goal: daily_fat,     color: 'bg-orange-400', bar: 'bg-orange-400' },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">

      {/* Carte calories */}
      <div className="stat-card bg-green-dark rounded-3xl p-5 shadow-card">
        <p className="text-green-300 text-xs font-semibold uppercase tracking-widest mb-3">
          Calories aujourd'hui
        </p>
        <div className="flex items-baseline gap-2 mb-4">
          <span className="font-serif text-[42px] lg:text-[48px] font-bold text-white leading-none">
            {calories}
          </span>
          <span className="text-green-400 text-sm font-medium">/ {daily_calories} kcal</span>
        </div>
        <div className="w-full bg-green-mid/40 rounded-full h-2 mb-2">
          <div
            className="bg-accent h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-green-400 text-sm">
          <span className="text-white font-semibold">{remaining}</span> kcal restantes
        </p>
      </div>

      {/* Cartes macros */}
      {macros.map(({ label, value, goal, color, bar }) => (
        <div
          key={label}
          className="stat-card bg-white dark:bg-gray-900 rounded-3xl p-4 lg:p-5 border border-border dark:border-gray-700 shadow-card"
        >
          <div className="flex items-center gap-1.5 mb-3">
            <span className={`w-2 h-2 rounded-full ${color}`} />
            <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">{label}</span>
          </div>
          <p className="font-serif text-3xl font-bold text-gray-900 dark:text-gray-100 leading-none">
            {value}
            <span className="text-sm font-sans font-normal text-gray-300 dark:text-gray-600">g</span>
          </p>
          <p className="text-xs text-gray-300 dark:text-gray-600 mt-1">/ {goal}g</p>
          <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1 mt-3">
            <div
              className={`${bar} h-1 rounded-full transition-all duration-500`}
              style={{ width: `${Math.min((value / goal) * 100, 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

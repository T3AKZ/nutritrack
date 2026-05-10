const consumed = 0
const goal = 2000
const remaining = goal - consumed
const progress = Math.min((consumed / goal) * 100, 100)

const macros = [
  { label: 'Protéines', value: 0, goal: 125, color: 'bg-blue-400',   bar: 'bg-blue-400' },
  { label: 'Glucides',  value: 0, goal: 250, color: 'bg-amber-400',  bar: 'bg-amber-400' },
  { label: 'Lipides',   value: 0, goal: 55,  color: 'bg-orange-400', bar: 'bg-orange-400' },
]

export default function StatsHero() {
  return (
    // Mobile: 1 col | Tablette: 2 cols | Desktop: 4 cols égales
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">

      {/* Carte calories */}
      <div className="bg-green-dark rounded-3xl p-5 shadow-card">
        <p className="text-green-300 text-xs font-semibold uppercase tracking-widest mb-3">
          Calories aujourd'hui
        </p>
        <div className="flex items-baseline gap-2 mb-4">
          {/* Mobile: 42px | Desktop: 48px */}
          <span className="font-serif text-[42px] lg:text-[48px] font-bold text-white leading-none">
            {consumed}
          </span>
          <span className="text-green-400 text-sm font-medium">/ {goal} kcal</span>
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
      {macros.map(({ label, value, goal: macroGoal, color, bar }) => (
        <div
          key={label}
          className="bg-white rounded-3xl p-4 lg:p-5 border border-border shadow-card"
        >
          <div className="flex items-center gap-1.5 mb-3">
            <span className={`w-2 h-2 rounded-full ${color}`} />
            <span className="text-xs text-gray-400 font-medium">{label}</span>
          </div>
          <p className="font-serif text-3xl font-bold text-gray-900 leading-none">
            {value}
            <span className="text-sm font-sans font-normal text-gray-300">g</span>
          </p>
          <p className="text-xs text-gray-300 mt-1">/ {macroGoal}g</p>
          <div className="w-full bg-gray-100 rounded-full h-1 mt-3">
            <div
              className={`${bar} h-1 rounded-full`}
              style={{ width: `${Math.min((value / macroGoal) * 100, 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

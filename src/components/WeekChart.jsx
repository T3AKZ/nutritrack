import { useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { useWeekHistory } from '../hooks/useWeekHistory'
import { useFoodLog } from '../hooks/useFoodLog'
import { useGoals } from '../hooks/useGoals'
import { useTheme } from '../hooks/useTheme'
import { Flame, TrendingUp, CalendarCheck } from 'lucide-react'

const STATUS_COLORS = {
  good:  '#2d5a3d',
  under: '#94a3b8',
  over:  '#ff5722',
  empty: '#e8e0d4',
}

const STATUS_COLORS_DARK = {
  good:  '#3d7a52',
  under: '#64748b',
  over:  '#ff5722',
  empty: '#374151',
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  if (!d.hasData) return null

  return (
    <div className="bg-white dark:bg-gray-800 border border-border dark:border-gray-700 rounded-2xl shadow-card p-3 text-xs">
      <p className="font-bold text-gray-800 dark:text-gray-200 mb-1">{d.date}</p>
      <p className="text-gray-500 dark:text-gray-400">{d.totalCalories} kcal</p>
      <p className="text-gray-400 dark:text-gray-500">{d.itemCount} aliment{d.itemCount > 1 ? 's' : ''}</p>
    </div>
  )
}

function StatPill({ icon: Icon, label, value, color }) {
  return (
    <div className="flex flex-col items-center gap-1 flex-1">
      <Icon size={15} className={color} strokeWidth={2.5} />
      <p className="font-serif font-bold text-gray-900 dark:text-gray-100 text-lg leading-none">{value}</p>
      <p className="text-[10px] text-gray-400 dark:text-gray-500 text-center leading-tight">{label}</p>
    </div>
  )
}

export default function WeekChart() {
  const { foodLog } = useFoodLog()
  const { goals }   = useGoals()
  const { isDark }  = useTheme()

  const { days, avgCalories, streak, trackedDaysCount } = useWeekHistory(foodLog, goals.calories)

  const colors = isDark ? STATUS_COLORS_DARK : STATUS_COLORS

  const chartData = useMemo(() => days.map(d => ({
    ...d,
    displayCalories: d.hasData ? d.totalCalories : 0,
    goal: goals.calories,
  })), [days, goals.calories])

  const isEmpty = trackedDaysCount === 0

  const gridColor    = isDark ? '#374151' : '#e8e0d4'
  const tickColor    = isDark ? '#6b7280' : '#9ca3af'
  const tickColorY   = isDark ? '#4b5563' : '#d1d5db'
  const cursorColor  = isDark ? '#1f2937' : '#faf7f2'

  return (
    <div className="bg-white dark:bg-gray-900 rounded-3xl border border-border dark:border-gray-700 shadow-card p-5 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-0.5">
            Cette semaine
          </p>
          <h2 className="font-serif text-xl font-bold text-gray-900 dark:text-gray-100">Historique</h2>
        </div>
        {!isEmpty && (
          <div className="flex items-center gap-1.5 bg-cream dark:bg-gray-800 border border-border dark:border-gray-700 rounded-xl px-3 py-1.5">
            <span className="text-xs font-semibold text-green-dark dark:text-green-light">{goals.calories} kcal</span>
            <span className="text-[10px] text-gray-400 dark:text-gray-500">objectif</span>
          </div>
        )}
      </div>

      {isEmpty ? (
        <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
          <div className="w-14 h-14 rounded-3xl bg-cream dark:bg-gray-800 border border-border dark:border-gray-700 flex items-center justify-center">
            <CalendarCheck size={24} className="text-gray-300 dark:text-gray-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-600 dark:text-gray-400 text-sm">Aucune donnée cette semaine</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Ajoutez vos repas pour voir votre historique</p>
          </div>
        </div>
      ) : (
        <>
          <div style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barSize={28} margin={{ top: 8, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke={gridColor} strokeDasharray="3 3" />
                <XAxis
                  dataKey="dayLabel"
                  tick={{ fontSize: 11, fontWeight: 600, fill: tickColor }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: tickColorY }}
                  axisLine={false}
                  tickLine={false}
                  tickCount={4}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: cursorColor, radius: 8 }} />
                <Bar dataKey="displayCalories" radius={[6, 6, 4, 4]}>
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.date}
                      fill={colors[entry.status]}
                      opacity={entry.isToday ? 1 : 0.75}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center gap-3 text-[10px] text-gray-400 dark:text-gray-500 font-medium flex-wrap">
            {Object.entries({ good: 'Objectif atteint', under: 'En dessous', over: 'Dépassé' }).map(([key, label]) => (
              <span key={key} className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full inline-block" style={{ background: colors[key] }} />
                {label}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 bg-cream dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 p-4">
            <StatPill
              icon={Flame}
              label="Moy. kcal"
              value={avgCalories > 0 ? avgCalories : '–'}
              color="text-accent"
            />
            <StatPill
              icon={TrendingUp}
              label="Série en cours"
              value={streak > 0 ? `${streak}j` : '–'}
              color="text-green-dark dark:text-green-light"
            />
            <StatPill
              icon={CalendarCheck}
              label="Jours tracés"
              value={`${trackedDaysCount}/7`}
              color="text-blue-500"
            />
          </div>
        </>
      )}
    </div>
  )
}

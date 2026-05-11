import { useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { useWeekHistory } from '../hooks/useWeekHistory'
import { useFoodLog } from '../hooks/useFoodLog'
import { useGoals } from '../hooks/useGoals'
import { Flame, TrendingUp, CalendarCheck } from 'lucide-react'

const STATUS_COLORS = {
  good:  '#2d5a3d',
  under: '#94a3b8',
  over:  '#ff5722',
  empty: '#e8e0d4',
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  if (!d.hasData) return null

  return (
    <div className="bg-white border border-border rounded-2xl shadow-card p-3 text-xs">
      <p className="font-bold text-gray-800 mb-1">{d.date}</p>
      <p className="text-gray-500">{d.totalCalories} kcal</p>
      <p className="text-gray-400">{d.itemCount} aliment{d.itemCount > 1 ? 's' : ''}</p>
    </div>
  )
}

function StatPill({ icon: Icon, label, value, color }) {
  return (
    <div className="flex flex-col items-center gap-1 flex-1">
      <Icon size={15} className={color} strokeWidth={2.5} />
      <p className="font-serif font-bold text-gray-900 text-lg leading-none">{value}</p>
      <p className="text-[10px] text-gray-400 text-center leading-tight">{label}</p>
    </div>
  )
}

export default function WeekChart() {
  const { foodLog } = useFoodLog()
  const { goals }   = useGoals()

  const { days, avgCalories, streak, trackedDaysCount } = useWeekHistory(foodLog, goals.calories)

  const chartData = useMemo(() => days.map(d => ({
    ...d,
    displayCalories: d.hasData ? d.totalCalories : 0,
    goal: goals.calories,
  })), [days, goals.calories])

  const isEmpty = trackedDaysCount === 0

  return (
    <div className="bg-white rounded-3xl border border-border shadow-card p-5 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-0.5">
            Cette semaine
          </p>
          <h2 className="font-serif text-xl font-bold text-gray-900">Historique</h2>
        </div>
        {!isEmpty && (
          <div className="flex items-center gap-1.5 bg-cream border border-border rounded-xl px-3 py-1.5">
            <span className="text-xs font-semibold text-green-dark">{goals.calories} kcal</span>
            <span className="text-[10px] text-gray-400">objectif</span>
          </div>
        )}
      </div>

      {isEmpty ? (
        <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
          <div className="w-14 h-14 rounded-3xl bg-cream border border-border flex items-center justify-center">
            <CalendarCheck size={24} className="text-gray-300" />
          </div>
          <div>
            <p className="font-semibold text-gray-600 text-sm">Aucune donnée cette semaine</p>
            <p className="text-xs text-gray-400 mt-0.5">Ajoutez vos repas pour voir votre historique</p>
          </div>
        </div>
      ) : (
        <>
          <div style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barSize={28} margin={{ top: 8, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#e8e0d4" strokeDasharray="3 3" />
                <XAxis
                  dataKey="dayLabel"
                  tick={{ fontSize: 11, fontWeight: 600, fill: '#9ca3af' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: '#d1d5db' }}
                  axisLine={false}
                  tickLine={false}
                  tickCount={4}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#faf7f2', radius: 8 }} />
                <Bar dataKey="displayCalories" radius={[6, 6, 4, 4]}>
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.date}
                      fill={STATUS_COLORS[entry.status]}
                      opacity={entry.isToday ? 1 : 0.75}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center gap-3 text-[10px] text-gray-400 font-medium flex-wrap">
            {Object.entries({ good: 'Objectif atteint', under: 'En dessous', over: 'Dépassé' }).map(([key, label]) => (
              <span key={key} className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full inline-block" style={{ background: STATUS_COLORS[key] }} />
                {label}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 bg-cream rounded-2xl border border-border p-4">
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
              color="text-green-dark"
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

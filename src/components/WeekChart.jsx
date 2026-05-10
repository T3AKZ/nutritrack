import { BarChart2 } from 'lucide-react'

export default function WeekChart() {
  return (
    <div className="bg-white rounded-3xl p-6 border border-border shadow-card">
      <h2 className="font-serif text-xl font-bold text-gray-900 mb-5">7 derniers jours</h2>

      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center mb-3 border border-border">
          <BarChart2 size={22} className="text-gray-300" strokeWidth={1.5} />
        </div>
        <p className="text-gray-500 font-medium text-sm">Pas encore d'historique</p>
        <p className="text-gray-300 text-xs mt-1">
          Les données apparaîtront après votre premier repas
        </p>
      </div>
    </div>
  )
}

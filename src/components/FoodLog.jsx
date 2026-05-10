import { UtensilsCrossed } from 'lucide-react'

export default function FoodLog() {
  return (
    <div className="bg-white rounded-3xl p-6 border border-border shadow-card">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-serif text-xl font-bold text-gray-900">Journal du jour</h2>
      </div>

      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center mb-3 border border-border">
          <UtensilsCrossed size={22} className="text-gray-300" strokeWidth={1.5} />
        </div>
        <p className="text-gray-500 font-medium text-sm">Aucun aliment ajouté aujourd'hui</p>
        <p className="text-gray-300 text-xs mt-1">Commencez par rechercher un aliment</p>
      </div>
    </div>
  )
}

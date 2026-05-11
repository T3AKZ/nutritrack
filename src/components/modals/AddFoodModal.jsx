import { useState, useEffect } from 'react'
import { X, Minus, Plus } from 'lucide-react'

const MEALS = ['Petit-déjeuner', 'Déjeuner', 'Collation', 'Dîner']

const calculateNutrition = (food, quantity) => {
  const ratio = (Number(quantity) || 0) / 100
  return {
    calories: Math.round(food.calories_per_100g * ratio),
    protein:  Math.round(food.protein_per_100g  * ratio),
    carbs:    Math.round(food.carbs_per_100g    * ratio),
    fat:      Math.round(food.fat_per_100g      * ratio),
  }
}

export default function AddFoodModal({ isOpen, onClose, food, onAdd, defaultQuantity }) {
  const [quantity, setQuantity] = useState(defaultQuantity || 100)
  const [meal, setMeal] = useState('Déjeuner')

  useEffect(() => {
    if (isOpen) { setQuantity(defaultQuantity || 100); setMeal('Déjeuner') }
  }, [isOpen, defaultQuantity])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!isOpen || !food) return null

  const nutrition = calculateNutrition(food, quantity)
  const canAdd = Number(quantity) > 0

  const handleAdd = () => {
    if (!canAdd) return
    onAdd(food, Number(quantity), meal)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="modal-slide relative z-10 bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-md shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="flex items-start justify-between p-5 pb-4 border-b border-border">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
              Ajouter au journal
            </p>
            <h2 className="font-serif text-xl font-bold text-gray-900 leading-tight">
              {food.name}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {food.calories_per_100g} kcal · {food.protein_per_100g}g prot · {food.carbs_per_100g}g gluc · {food.fat_per_100g}g lip — pour 100g
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="w-9 h-9 rounded-xl bg-cream flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors shrink-0"
          >
            <X size={17} />
          </button>
        </div>

        <div className="p-5 space-y-5">

          {/* Quantité */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest block mb-3">
              Quantité
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity(q => Math.max(5, (Number(q) || 0) - 10))}
                className="w-10 h-10 rounded-2xl bg-cream border border-border flex items-center justify-center text-gray-600 hover:bg-border transition-colors shrink-0"
              >
                <Minus size={16} />
              </button>
              <div className="flex-1 flex items-center gap-2 bg-cream rounded-2xl border border-border px-4 py-2.5">
                <input
                  type="number"
                  value={quantity}
                  onChange={e => setQuantity(e.target.value === '' ? '' : Math.max(0, Number(e.target.value)))}
                  className="flex-1 bg-transparent text-center text-lg font-bold text-gray-900 outline-none"
                  min="1"
                />
                <span className="text-sm text-gray-400 font-medium shrink-0">g</span>
              </div>
              <button
                type="button"
                onClick={() => setQuantity(q => (Number(q) || 0) + 10)}
                className="w-10 h-10 rounded-2xl bg-cream border border-border flex items-center justify-center text-gray-600 hover:bg-border transition-colors shrink-0"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Sélecteur repas */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest block mb-3">
              Repas
            </label>
            <div className="grid grid-cols-2 gap-2">
              {MEALS.map(m => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMeal(m)}
                  className={`py-2.5 px-3 rounded-2xl text-sm font-semibold transition-all ${
                    meal === m
                      ? 'bg-green-dark text-white'
                      : 'bg-cream border border-border text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Aperçu nutritionnel */}
          <div className="bg-cream rounded-2xl border border-border p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
              Aperçu pour {Number(quantity) || 0}g
            </p>
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { label: 'Calories', value: nutrition.calories, unit: 'kcal', color: 'text-accent' },
                { label: 'Protéines', value: nutrition.protein, unit: 'g', color: 'text-blue-500' },
                { label: 'Glucides', value: nutrition.carbs, unit: 'g', color: 'text-amber-500' },
                { label: 'Lipides', value: nutrition.fat, unit: 'g', color: 'text-orange-500' },
              ].map(({ label, value, unit, color }) => (
                <div key={label}>
                  <p className={`font-serif text-xl font-bold ${color}`}>{value}</p>
                  <p className="text-[10px] text-gray-400 font-medium">{unit}</p>
                  <p className="text-[10px] text-gray-300 leading-tight mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bouton ajouter */}
          <button
            type="button"
            onClick={handleAdd}
            disabled={!canAdd}
            className="w-full bg-green-dark text-white rounded-2xl py-4 font-semibold text-sm hover:bg-green-mid active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Ajouter au journal
          </button>
        </div>
      </div>
    </div>
  )
}

import { useState, useEffect, useRef } from 'react'
import { Search, X, Loader2, Salad } from 'lucide-react'
import { useSearch } from '../../hooks/useSearch'

export default function SearchModal({ isOpen, onClose, onSelectFood }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const { results, loading, error } = useSearch(query)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 80)
    }
  }, [isOpen])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!isOpen) return null

  const hasLocal = results.local.length > 0
  const hasApi = results.api.length > 0
  const isEmpty = query.length >= 2 && !loading && !hasLocal && !hasApi

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="modal-slide relative z-10 bg-white dark:bg-gray-900 rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg flex flex-col shadow-2xl overflow-hidden max-h-[88vh] sm:max-h-[600px]">

        <div className="flex items-center gap-3 p-4 border-b border-border dark:border-gray-700">
          <div className="flex-1 flex items-center gap-2.5 bg-cream dark:bg-gray-800 rounded-2xl px-4 py-3">
            <Search size={17} className="text-gray-400 dark:text-gray-500 shrink-0" strokeWidth={2} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Rechercher un aliment..."
              className="flex-1 bg-transparent text-sm font-medium text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none"
            />
            {loading && (
              <Loader2 size={16} className="text-accent animate-spin shrink-0" />
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="w-10 h-10 rounded-2xl bg-cream dark:bg-gray-800 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-200 transition-colors shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-3">

          {error && (
            <p className="text-center text-xs text-gray-300 dark:text-gray-600 py-2 mb-1">
              {error} — résultats locaux uniquement
            </p>
          )}

          {hasLocal && (
            <section>
              <SectionLabel>Aliments classiques</SectionLabel>
              {results.local.map(food => (
                <FoodRow
                  key={food.id}
                  food={food}
                  badge="Classique"
                  badgeColor="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400"
                  onClick={() => { onSelectFood(food); onClose() }}
                />
              ))}
            </section>
          )}

          {hasApi && (
            <section className={hasLocal ? 'mt-4' : ''}>
              <SectionLabel>Produits emballés</SectionLabel>
              {results.api.map(food => (
                <FoodRow
                  key={food.id}
                  food={food}
                  badge="Emballé"
                  badgeColor="bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400"
                  onClick={() => { onSelectFood(food); onClose() }}
                />
              ))}
            </section>
          )}

          {isEmpty && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-12 h-12 bg-cream dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-3 border border-border dark:border-gray-700">
                <Salad size={20} className="text-gray-300 dark:text-gray-600" strokeWidth={1.5} />
              </div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Aucun aliment trouvé pour « {query} »
              </p>
              <p className="text-xs text-gray-300 dark:text-gray-600 mt-1">Essayez un autre terme</p>
            </div>
          )}

          {query.length < 2 && !loading && (
            <p className="text-center text-sm text-gray-300 dark:text-gray-600 py-12">
              Tapez au moins 2 caractères pour rechercher
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function SectionLabel({ children }) {
  return (
    <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest px-3 mb-2">
      {children}
    </p>
  )
}

function FoodRow({ food, badge, badgeColor, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl hover:bg-cream dark:hover:bg-gray-800 active:scale-[0.98] transition-all text-left"
    >
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{food.name}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 truncate">
          {food.brand || food.category}
        </p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-lg ${badgeColor}`}>
          {badge}
        </span>
        <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
          {food.calories_per_100g}
          <span className="text-xs font-normal text-gray-400 dark:text-gray-500"> kcal</span>
        </span>
      </div>
    </button>
  )
}

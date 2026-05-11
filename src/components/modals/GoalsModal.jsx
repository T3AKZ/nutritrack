import { useState, useEffect } from 'react'
import { X, Flame, Beef, Wheat, Droplets } from 'lucide-react'
import { calculateGoals } from '../../utils/calculations'

const ACTIVITY_LEVELS = [
  { value: 1.2,   label: 'Sédentaire' },
  { value: 1.375, label: 'Léger — 1 à 3x / semaine' },
  { value: 1.55,  label: 'Modéré — 3 à 5x / semaine' },
  { value: 1.725, label: 'Intense — 6 à 7x / semaine' },
]

const GOAL_TYPES = [
  { value: 'lose',     label: 'Perdre du poids' },
  { value: 'maintain', label: 'Maintenir' },
  { value: 'gain',     label: 'Prendre du muscle' },
]

const DEFAULT_FORM = {
  sex: 'male', age: 25, weight_kg: 70, height_cm: 175,
  activity: 1.375, goal_type: 'maintain',
}

export default function GoalsModal({ isOpen, onClose, currentGoals, onSave, isOnboarding }) {
  const [form, setForm] = useState(DEFAULT_FORM)

  useEffect(() => {
    if (isOpen) {
      setForm(currentGoals?.profile || DEFAULT_FORM)
    }
  }, [isOpen, currentGoals])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape' && !isOnboarding) onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose, isOnboarding])

  if (!isOpen) return null

  const set = (key, value) => setForm(f => ({ ...f, [key]: value }))

  const preview = calculateGoals(form)

  const handleSave = () => {
    onSave(form)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {!isOnboarding && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      )}
      {isOnboarding && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      )}

      <div className="modal-slide relative z-10 bg-white dark:bg-gray-900 rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg shadow-2xl flex flex-col max-h-[92vh] sm:max-h-[680px]">

        <div className="flex items-center justify-between p-5 pb-4 border-b border-border dark:border-gray-700 shrink-0">
          <div>
            {isOnboarding && (
              <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-1">
                Bienvenue !
              </p>
            )}
            <h2 className="font-serif text-xl font-bold text-gray-900 dark:text-gray-100">
              {isOnboarding ? 'Configure tes objectifs pour commencer' : 'Mes objectifs'}
            </h2>
          </div>
          {!isOnboarding && (
            <button
              onClick={onClose}
              aria-label="Fermer"
              className="w-9 h-9 rounded-xl bg-cream dark:bg-gray-800 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="overflow-y-auto flex-1 p-5 space-y-5">

          <div>
            <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest block mb-3">
              Sexe
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[{ value: 'male', label: 'Homme' }, { value: 'female', label: 'Femme' }].map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => set('sex', opt.value)}
                  className={`py-2.5 rounded-2xl text-sm font-semibold transition-all ${
                    form.sex === opt.value
                      ? 'bg-green-dark text-white'
                      : 'bg-cream dark:bg-gray-800 border border-border dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { key: 'age',       label: 'Âge',     unit: 'ans', min: 10, max: 100 },
              { key: 'weight_kg', label: 'Poids',   unit: 'kg',  min: 30, max: 250 },
              { key: 'height_cm', label: 'Taille',  unit: 'cm',  min: 100, max: 250 },
            ].map(({ key, label, unit, min, max }) => (
              <div key={key}>
                <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest block mb-2">
                  {label}
                </label>
                <div className="bg-cream dark:bg-gray-800 border border-border dark:border-gray-700 rounded-2xl px-3 py-2.5 flex items-center gap-1.5">
                  <input
                    type="number"
                    value={form[key]}
                    onChange={e => set(key, Math.min(max, Math.max(min, Number(e.target.value))))}
                    className="flex-1 bg-transparent text-sm font-bold text-gray-900 dark:text-gray-100 outline-none w-full text-center"
                    min={min}
                    max={max}
                  />
                  <span className="text-xs text-gray-400 dark:text-gray-500 shrink-0">{unit}</span>
                </div>
              </div>
            ))}
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest block mb-2">
              Niveau d'activité
            </label>
            <select
              value={form.activity}
              onChange={e => set('activity', Number(e.target.value))}
              className="w-full bg-cream dark:bg-gray-800 border border-border dark:border-gray-700 rounded-2xl px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 outline-none appearance-none"
            >
              {ACTIVITY_LEVELS.map(l => (
                <option key={l.value} value={l.value}>{l.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest block mb-3">
              Objectif
            </label>
            <div className="grid grid-cols-3 gap-2">
              {GOAL_TYPES.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => set('goal_type', opt.value)}
                  className={`py-2.5 px-2 rounded-2xl text-xs font-semibold transition-all leading-tight ${
                    form.goal_type === opt.value
                      ? 'bg-accent text-white'
                      : 'bg-cream dark:bg-gray-800 border border-border dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-cream dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 p-4">
            <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
              Tes objectifs calculés
            </p>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Flame size={20} className="text-accent" />
                <span className="font-serif text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {preview.daily_calories}
                </span>
                <span className="text-sm text-gray-400 dark:text-gray-500">kcal / jour</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { label: 'Protéines', value: preview.daily_protein, unit: 'g', icon: Beef, color: 'text-blue-500' },
                { label: 'Glucides',  value: preview.daily_carbs,   unit: 'g', icon: Wheat, color: 'text-amber-500' },
                { label: 'Lipides',   value: preview.daily_fat,     unit: 'g', icon: Droplets, color: 'text-orange-500' },
              ].map(({ label, value, unit, icon: Icon, color }) => (
                <div key={label} className="bg-white dark:bg-gray-700 rounded-xl p-2.5">
                  <Icon size={14} className={`${color} mx-auto mb-1`} />
                  <p className={`font-serif text-lg font-bold ${color}`}>
                    {value}<span className="text-xs font-sans font-normal text-gray-400 dark:text-gray-500">{unit}</span>
                  </p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="w-full bg-green-dark text-white rounded-2xl py-4 font-semibold text-sm hover:bg-green-mid active:scale-[0.98] transition-all"
          >
            {isOnboarding ? 'Commencer — Enregistrer mes objectifs' : 'Enregistrer mes objectifs'}
          </button>
        </div>
      </div>
    </div>
  )
}

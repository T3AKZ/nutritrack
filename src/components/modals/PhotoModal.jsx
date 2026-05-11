import { useState, useRef } from 'react'
import { X, Camera, Sparkles, Loader2, RotateCcw, AlertTriangle } from 'lucide-react'
import { analyzeFood } from '../../services/claudeAPI'
import { canCallAI, recordAICall, getRemainingCalls } from '../../utils/rateLimit'

async function compressImage(file, maxWidth = 1024) {
  return new Promise(resolve => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const ratio = Math.min(maxWidth / img.width, 1)
        const canvas = document.createElement('canvas')
        canvas.width  = img.width  * ratio
        canvas.height = img.height * ratio
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.8))
      }
      img.src = e.target.result
    }
    reader.readAsDataURL(file)
  })
}

const CONFIDENCE_CONFIG = {
  high:   { label: 'Élevée',  color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
  medium: { label: 'Moyenne', color: 'text-amber-600 bg-amber-50 border-amber-200' },
  low:    { label: 'Faible',  color: 'text-red-600 bg-red-50 border-red-200' },
}

export default function PhotoModal({ isOpen, onClose, onAnalyze }) {
  const [photo, setPhoto]     = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult]   = useState(null)
  const [error, setError]     = useState(null)
  const fileRef = useRef(null)

  const handleReset = () => {
    setPhoto(null); setResult(null); setError(null); setLoading(false)
    onClose()
  }

  const handleFileChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const compressed = await compressImage(file)
    setPhoto(compressed)
    setResult(null)
    setError(null)
  }

  const handleAnalyze = async () => {
    if (!photo) return

    if (!canCallAI()) {
      setError('Limite de 10 analyses atteinte aujourd\'hui. Reviens demain.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const base64 = photo.split(',')[1]
      const analysis = await analyzeFood(base64)
      recordAICall()
      setResult(analysis)
    } catch (err) {
      setError("Erreur lors de l'analyse. Vérifie ta connexion et réessaie.")
    } finally {
      setLoading(false)
    }
  }

  const handleConfirm = () => {
    const food = {
      id: `ai-${Date.now()}`,
      name: result.foods_detected.join(' + '),
      calories_per_100g: Math.round((result.calories_total / result.estimated_portion_g) * 100),
      protein_per_100g:  Math.round((result.protein_g     / result.estimated_portion_g) * 100),
      carbs_per_100g:    Math.round((result.carbs_g       / result.estimated_portion_g) * 100),
      fat_per_100g:      Math.round((result.fat_g         / result.estimated_portion_g) * 100),
      source: 'ai-analysis',
    }
    onAnalyze(food, result.estimated_portion_g)
    handleReset()
  }

  if (!isOpen) return null

  const remaining = getRemainingCalls()
  const conf = CONFIDENCE_CONFIG[result?.confidence] || CONFIDENCE_CONFIG.medium

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={!loading ? handleReset : undefined} />

      <div className="modal-slide relative z-10 bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-md shadow-2xl flex flex-col max-h-[92vh] sm:max-h-[680px] overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between p-5 pb-4 border-b border-border shrink-0">
          <div>
            <h2 className="font-serif text-xl font-bold text-gray-900">Analyse par photo</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {remaining} analyse{remaining > 1 ? 's' : ''} restante{remaining > 1 ? 's' : ''} aujourd'hui
            </p>
          </div>
          {!loading && (
            <button onClick={handleReset} className="w-9 h-9 rounded-xl bg-cream flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors">
              <X size={17} />
            </button>
          )}
        </div>

        <div className="overflow-y-auto flex-1 p-5 space-y-4">

          {/* ── État 1 : Pas de photo ── */}
          {!photo && (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-20 h-20 bg-cream rounded-3xl border border-border flex items-center justify-center mb-4">
                <Camera size={32} className="text-gray-300" strokeWidth={1.5} />
              </div>
              <p className="text-gray-500 font-medium mb-1">Prends une photo de ton plat</p>
              <p className="text-xs text-gray-300 mb-6">L'IA identifie les aliments et estime les calories</p>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={handleFileChange}
              />
              <button
                onClick={() => fileRef.current?.click()}
                className="flex items-center gap-2 bg-accent text-white rounded-2xl py-3.5 px-6 font-semibold text-sm hover:brightness-95 active:scale-95 transition-all"
              >
                <Camera size={18} />
                Choisir une photo
              </button>
              <p className="text-xs text-gray-300 mt-4">Coût estimé : ~0.01€ par analyse</p>
            </div>
          )}

          {/* ── État 2 : Photo chargée, pas encore analysée ── */}
          {photo && !result && (
            <>
              <div className="relative rounded-2xl overflow-hidden">
                <img src={photo} alt="Plat à analyser" className="w-full max-h-64 object-cover" />
                {loading && (
                  <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3">
                    <Loader2 size={32} className="text-white animate-spin" />
                    <p className="text-white font-semibold text-sm">Analyse en cours…</p>
                    <p className="text-white/60 text-xs">Claude analyse ton plat</p>
                  </div>
                )}
              </div>

              {!loading && (
                <div className="flex flex-col gap-2">
                  <button
                    onClick={handleAnalyze}
                    className="w-full flex items-center justify-center gap-2 bg-accent text-white rounded-2xl py-4 font-semibold text-sm hover:brightness-95 active:scale-[0.98] transition-all"
                  >
                    <Sparkles size={18} />
                    Analyser ce plat
                  </button>
                  <button
                    onClick={() => { setPhoto(null); fileRef.current && (fileRef.current.value = '') }}
                    className="w-full flex items-center justify-center gap-2 bg-cream border border-border text-gray-600 rounded-2xl py-3 font-medium text-sm hover:border-gray-300 transition-colors"
                  >
                    <RotateCcw size={15} />
                    Reprendre une photo
                  </button>
                </div>
              )}
            </>
          )}

          {/* ── État 3 : Résultat ── */}
          {result && (
            <>
              {/* Photo miniature */}
              <img src={photo} alt="Plat analysé" className="w-full h-36 object-cover rounded-2xl" />

              {/* Aliments détectés */}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                  Aliments détectés
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {result.foods_detected.map((food, i) => (
                    <span key={i} className="text-xs font-medium bg-cream border border-border text-gray-700 px-2.5 py-1 rounded-xl">
                      {food}
                    </span>
                  ))}
                </div>
              </div>

              {/* Macros */}
              <div className="bg-cream rounded-2xl border border-border p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                    Pour ~{result.estimated_portion_g}g estimés
                  </p>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-lg border ${conf.color}`}>
                    Confiance {conf.label}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { label: 'Calories', value: result.calories_total, unit: 'kcal', color: 'text-accent' },
                    { label: 'Protéines', value: result.protein_g, unit: 'g', color: 'text-blue-500' },
                    { label: 'Glucides', value: result.carbs_g, unit: 'g', color: 'text-amber-500' },
                    { label: 'Lipides', value: result.fat_g, unit: 'g', color: 'text-orange-500' },
                  ].map(({ label, value, unit, color }) => (
                    <div key={label}>
                      <p className={`font-serif text-xl font-bold ${color}`}>{value}</p>
                      <p className="text-[10px] text-gray-400">{unit}</p>
                      <p className="text-[10px] text-gray-300 mt-0.5">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Note IA */}
              {result.notes && (
                <p className="text-xs text-gray-400 italic px-1">{result.notes}</p>
              )}

              {/* Avertissement si faible confiance */}
              {result.confidence === 'low' && (
                <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-2xl p-3">
                  <AlertTriangle size={15} className="text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700">
                    Estimation peu précise — ajuste la quantité dans l'étape suivante si nécessaire.
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleConfirm}
                  className="w-full bg-green-dark text-white rounded-2xl py-4 font-semibold text-sm hover:bg-green-mid active:scale-[0.98] transition-all"
                >
                  Ajouter au journal
                </button>
                <button
                  onClick={() => { setPhoto(null); setResult(null) }}
                  className="w-full bg-cream border border-border text-gray-600 rounded-2xl py-3 font-medium text-sm hover:border-gray-300 transition-colors"
                >
                  Reprendre
                </button>
              </div>
            </>
          )}

          {/* ── Erreur ── */}
          {error && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-2xl p-3">
              <AlertTriangle size={15} className="text-red-500 shrink-0 mt-0.5" />
              <p className="text-xs text-red-700">{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

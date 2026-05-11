import { useEffect, useRef, useState } from 'react'
import { X, Camera, Loader2, ScanBarcode, RefreshCw } from 'lucide-react'
import { fetchProductByBarcode } from '../../services/openFoodFacts'

export default function ScanModal({ isOpen, onClose, onScan }) {
  const [status, setStatus] = useState('idle')   // idle | scanning | loading | error
  const [errorMsg, setErrorMsg] = useState('')
  const [errorType, setErrorType] = useState('') // camera | product | network
  const html5QrCode = useRef(null)
  const isMounted = useRef(false)

  useEffect(() => {
    isMounted.current = true
    return () => { isMounted.current = false }
  }, [])

  useEffect(() => {
    if (!isOpen) return

    setStatus('idle')
    setErrorMsg('')

    const startScanner = async () => {
      try {
        const { Html5Qrcode } = await import('html5-qrcode')
        html5QrCode.current = new Html5Qrcode('scanner-region')
        await html5QrCode.current.start(
          { facingMode: 'environment' },
          { fps: 10, qrbox: { width: 240, height: 240 }, aspectRatio: 1.0 },
          handleScanSuccess,
          () => {}
        )
        if (isMounted.current) setStatus('scanning')
      } catch {
        if (isMounted.current) {
          setErrorType('camera')
          setErrorMsg("Impossible d'accéder à la caméra. Vérifie les permissions.")
          setStatus('error')
        }
      }
    }

    startScanner()

    return () => {
      html5QrCode.current?.stop().catch(() => {})
    }
  }, [isOpen])

  const handleScanSuccess = async (barcode) => {
    html5QrCode.current?.stop().catch(() => {})
    if (!isMounted.current) return
    setStatus('loading')

    try {
      const product = await fetchProductByBarcode(barcode)
      if (!isMounted.current) return

      if (product) {
        onScan(product)
        onClose()
      } else {
        setErrorType('product')
        setErrorMsg(`Produit non trouvé pour le code ${barcode}`)
        setStatus('error')
      }
    } catch {
      if (!isMounted.current) return
      setErrorType('network')
      setErrorMsg('Erreur réseau. Vérifie ta connexion internet.')
      setStatus('error')
    }
  }

  const handleRetry = async () => {
    setStatus('idle')
    setErrorMsg('')
    try {
      const { Html5Qrcode } = await import('html5-qrcode')
      html5QrCode.current = new Html5Qrcode('scanner-region')
      await html5QrCode.current.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 240, height: 240 }, aspectRatio: 1.0 },
        handleScanSuccess,
        () => {}
      )
      if (isMounted.current) setStatus('scanning')
    } catch {
      if (isMounted.current) {
        setErrorType('camera')
        setErrorMsg("Impossible d'accéder à la caméra.")
        setStatus('error')
      }
    }
  }

  if (!isOpen) return null

  const showCamera = status === 'idle' || status === 'scanning'

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden">

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 px-5 pt-12 pb-4 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-white font-serif text-xl font-bold">Scanner un produit</h2>
            <p className="text-white/50 text-sm mt-0.5">Pointe la caméra vers le code-barres</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center text-white hover:bg-white/25 transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Zone caméra */}
      {showCamera && (
        <div
          id="scanner-region"
          className="w-full h-full"
          style={{ minHeight: '100dvh' }}
        />
      )}

      {/* Viseur décoratif par-dessus la caméra */}
      {showCamera && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-60 h-60">
            {/* Coins du viseur */}
            {[
              'top-0 left-0 border-t-4 border-l-4 rounded-tl-xl',
              'top-0 right-0 border-t-4 border-r-4 rounded-tr-xl',
              'bottom-0 left-0 border-b-4 border-l-4 rounded-bl-xl',
              'bottom-0 right-0 border-b-4 border-r-4 rounded-br-xl',
            ].map((cls, i) => (
              <span key={i} className={`absolute w-8 h-8 border-white/90 ${cls}`} />
            ))}
            {/* Ligne de scan animée */}
            <div className="absolute left-2 right-2 h-0.5 bg-accent/90 scan-line" />
          </div>
        </div>
      )}

      {/* Loading overlay */}
      {status === 'loading' && (
        <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center">
          <Loader2 size={36} className="text-white animate-spin mb-4" />
          <p className="text-white font-semibold text-lg">Recherche du produit…</p>
          <p className="text-white/50 text-sm mt-1">Consultation Open Food Facts</p>
        </div>
      )}

      {/* Error state */}
      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
          <div className="w-20 h-20 rounded-3xl bg-white/10 flex items-center justify-center mb-5">
            {errorType === 'camera'
              ? <Camera size={32} className="text-white/60" />
              : <ScanBarcode size={32} className="text-white/60" />
            }
          </div>
          <p className="text-white font-semibold text-base mb-2">{errorMsg}</p>

          <div className="flex flex-col gap-2 w-full max-w-xs mt-5">
            {errorType !== 'camera' && (
              <button
                onClick={handleRetry}
                className="flex items-center justify-center gap-2 w-full bg-white/20 text-white rounded-2xl py-3.5 font-semibold text-sm hover:bg-white/30 transition-colors"
              >
                <RefreshCw size={16} />
                Réessayer
              </button>
            )}
            <button
              onClick={onClose}
              className="w-full bg-white text-gray-900 rounded-2xl py-3.5 font-semibold text-sm hover:bg-white/90 transition-colors"
            >
              {errorType === 'camera' ? 'Recherche manuelle' : 'Fermer'}
            </button>
          </div>
        </div>
      )}

      {/* Barre bas — codes de test + annuler */}
      {showCamera && (
        <div className="absolute bottom-0 left-0 right-0 px-5 pb-10 pt-4 bg-gradient-to-t from-black/80 to-transparent flex flex-col items-center gap-3">
          <p className="text-white/40 text-xs text-center">
            Test : 3017620422003 (Nutella) · 5449000000996 (Coca-Cola)
          </p>
          <button
            onClick={onClose}
            className="w-full max-w-sm bg-white/15 text-white rounded-2xl py-4 font-semibold text-sm hover:bg-white/25 transition-colors"
          >
            Annuler
          </button>
        </div>
      )}
    </div>
  )
}

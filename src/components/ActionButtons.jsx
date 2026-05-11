import { Search, ScanBarcode, Sparkles, Target } from 'lucide-react'

const buttons = [
  {
    icon: Search,
    label: 'Rechercher',
    className: 'bg-accent text-white shadow-md shadow-orange-200',
  },
  {
    icon: ScanBarcode,
    label: 'Scanner',
    className: 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-border dark:border-gray-700 shadow-card',
  },
  {
    icon: Sparkles,
    label: 'Photo IA',
    className: 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-border dark:border-gray-700 shadow-card',
  },
  {
    icon: Target,
    label: 'Objectifs',
    className: 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-border dark:border-gray-700 shadow-card',
  },
]

export default function ActionButtons({ onSearchOpen, onScanOpen, onPhotoOpen, onGoalsOpen }) {
  const handlers = {
    'Rechercher': onSearchOpen,
    'Scanner':    onScanOpen,
    'Photo IA':   onPhotoOpen,
    'Objectifs':  onGoalsOpen,
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
      {buttons.map(({ icon: Icon, label, className }) => (
        <button
          key={label}
          type="button"
          onClick={handlers[label]}
          aria-label={label}
          className={`${className} rounded-2xl py-3.5 px-2 flex flex-col items-center gap-2 transition-all duration-150 active:scale-95 hover:brightness-95`}
        >
          <Icon size={20} strokeWidth={2} />
          <span className="text-xs font-semibold leading-tight text-center">{label}</span>
        </button>
      ))}
    </div>
  )
}

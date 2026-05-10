import { Leaf } from 'lucide-react'

export default function Header() {
  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <header className="flex items-center justify-between pt-2">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 bg-accent rounded-2xl flex items-center justify-center shadow-sm">
          <Leaf size={17} className="text-white" strokeWidth={2.5} />
        </div>
        <span className="font-serif text-2xl font-bold text-gray-900 tracking-tight">
          NutriTrack
        </span>
      </div>
      <span className="text-sm text-gray-400 font-medium capitalize">{today}</span>
    </header>
  )
}

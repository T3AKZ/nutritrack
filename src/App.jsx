import { useState } from 'react'
import Header from './components/Header'
import StatsHero from './components/StatsHero'
import ActionButtons from './components/ActionButtons'
import FoodLog from './components/FoodLog'
import WeekChart from './components/WeekChart'
import SearchModal from './components/modals/SearchModal'

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)
  // selectedFood sera utilisé au Sprint 3 pour ouvrir AddFoodModal
  const [selectedFood, setSelectedFood] = useState(null)

  const handleSelectFood = (food) => {
    setSelectedFood(food)
    // Sprint 3 : ouvrir AddFoodModal ici
    console.log('Aliment sélectionné :', food)
  }

  return (
    <div className="min-h-screen bg-cream font-sans">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 py-6 lg:py-8">
        <div className="space-y-5 lg:space-y-6">
          <Header />
          <StatsHero />
          <ActionButtons onSearchOpen={() => setSearchOpen(true)} />
          {/* 2 colonnes sur desktop : journal (2fr) | sidebar (380px) */}
          <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[2fr_380px] lg:gap-6">
            <FoodLog />
            <WeekChart />
          </div>
        </div>
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectFood={handleSelectFood}
      />
    </div>
  )
}

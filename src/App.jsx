import { useState, useCallback, useEffect } from 'react'
import { useTheme } from './hooks/useTheme'
import Header from './components/Header'
import StatsHero from './components/StatsHero'
import ActionButtons from './components/ActionButtons'
import FoodLog from './components/FoodLog'
import WeekChart from './components/WeekChart'
import SearchModal from './components/modals/SearchModal'
import AddFoodModal from './components/modals/AddFoodModal'
import ScanModal from './components/modals/ScanModal'
import PhotoModal from './components/modals/PhotoModal'
import GoalsModal from './components/modals/GoalsModal'
import Toast from './components/Toast'
import OfflineBanner from './components/OfflineBanner'
import { useFoodLog } from './hooks/useFoodLog'
import { useGoals } from './hooks/useGoals'

export default function App() {
  const { isDark } = useTheme()
  const [searchOpen, setSearchOpen]       = useState(false)
  const [addFoodOpen, setAddFoodOpen]     = useState(false)
  const [scanOpen, setScanOpen]           = useState(false)
  const [photoOpen, setPhotoOpen]         = useState(false)
  const [goalsOpen, setGoalsOpen]         = useState(false)
  const [isOnboarding, setIsOnboarding]   = useState(false)
  const [selectedFood, setSelectedFood]   = useState(null)
  const [defaultQuantity, setDefaultQty]  = useState(null)
  const [toasts, setToasts]               = useState([])

  const { todayLog, totals, addFood, removeFood } = useFoodLog()
  const { goals, updateProfile }                  = useGoals()

  useEffect(() => {
    if (!localStorage.getItem('goals')) {
      setIsOnboarding(true)
      setGoalsOpen(true)
    }
  }, [])

  const showToast = useCallback((message) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 2500)
  }, [])

  // Recherche → AddFoodModal
  const handleSelectFood = (food) => {
    setSelectedFood(food)
    setDefaultQty(null)
    setAddFoodOpen(true)
  }

  // Scanner → AddFoodModal
  const handleScan = (product) => {
    setScanOpen(false)
    setSelectedFood(product)
    setDefaultQty(null)
    setAddFoodOpen(true)
  }

  // Photo IA → AddFoodModal avec quantité pré-remplie
  const handlePhotoAnalyze = (food, estimatedPortionG) => {
    setSelectedFood(food)
    setDefaultQty(estimatedPortionG)
    setAddFoodOpen(true)
  }

  const handleAddFood = (food, quantity, meal) => {
    addFood(food, quantity, meal)
    setAddFoodOpen(false)
    showToast('Aliment ajouté ✓')
  }

  const handleRemoveFood = (id) => {
    removeFood(id)
    showToast('Aliment supprimé')
  }

  const handleSaveGoals = (profile) => {
    updateProfile(profile)
    setIsOnboarding(false)
    showToast('Objectifs enregistrés ✓')
  }

  return (
    <div className={`min-h-screen font-sans transition-colors duration-200 ${isDark ? 'dark bg-gray-950 text-gray-100' : 'bg-cream text-gray-900'}`}>
      <OfflineBanner />
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 py-6 lg:py-8">
        <div className="space-y-5 lg:space-y-6">
          <Header />
          <StatsHero totals={totals} goals={goals} />
          <ActionButtons
            onSearchOpen={() => setSearchOpen(true)}
            onScanOpen={() => setScanOpen(true)}
            onPhotoOpen={() => setPhotoOpen(true)}
            onGoalsOpen={() => setGoalsOpen(true)}
          />
          <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[2fr_380px] lg:gap-6">
            <FoodLog todayLog={todayLog} onRemove={handleRemoveFood} />
            <WeekChart />
          </div>
        </div>
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectFood={handleSelectFood}
      />
      <AddFoodModal
        isOpen={addFoodOpen}
        onClose={() => setAddFoodOpen(false)}
        food={selectedFood}
        onAdd={handleAddFood}
        defaultQuantity={defaultQuantity}
      />
      <ScanModal
        isOpen={scanOpen}
        onClose={() => setScanOpen(false)}
        onScan={handleScan}
      />
      <PhotoModal
        isOpen={photoOpen}
        onClose={() => setPhotoOpen(false)}
        onAnalyze={handlePhotoAnalyze}
      />
      <GoalsModal
        isOpen={goalsOpen}
        onClose={() => setGoalsOpen(false)}
        currentGoals={goals}
        onSave={handleSaveGoals}
        isOnboarding={isOnboarding}
      />
      <Toast toasts={toasts} />
    </div>
  )
}

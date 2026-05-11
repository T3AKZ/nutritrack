import { useState, useEffect } from 'react'

const STORAGE_KEY = 'foodLog'

export function useFoodLog() {
  const [foodLog, setFoodLog] = useState([])

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) setFoodLog(JSON.parse(stored))
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(foodLog))
  }, [foodLog])

  const addFood = (food, quantity, meal) => {
    const ratio = quantity / 100
    const entry = {
      id: crypto.randomUUID(),
      name: food.name,
      quantity_g: quantity,
      calories: Math.round(food.calories_per_100g * ratio),
      protein: Math.round(food.protein_per_100g * ratio),
      carbs: Math.round(food.carbs_per_100g * ratio),
      fat: Math.round(food.fat_per_100g * ratio),
      meal,
      timestamp: new Date().toISOString(),
    }
    setFoodLog(prev => [...prev, entry])
  }

  const removeFood = (id) => {
    setFoodLog(prev => prev.filter(f => f.id !== id))
  }

  const today = new Date().toDateString()
  const todayLog = foodLog.filter(
    f => new Date(f.timestamp).toDateString() === today
  )

  const totals = todayLog.reduce(
    (acc, f) => ({
      calories: acc.calories + f.calories,
      protein: acc.protein + f.protein,
      carbs: acc.carbs + f.carbs,
      fat: acc.fat + f.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  )

  return { foodLog, todayLog, totals, addFood, removeFood }
}

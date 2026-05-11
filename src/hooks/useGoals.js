import { useState, useEffect } from 'react'
import { calculateGoals } from '../utils/calculations'

const STORAGE_KEY = 'goals'

const DEFAULT_GOALS = {
  daily_calories: 2000,
  daily_protein: 100,
  daily_carbs: 250,
  daily_fat: 70,
  profile: {
    sex: 'male',
    age: 25,
    weight_kg: 70,
    height_cm: 175,
    activity: 1.375,
    goal_type: 'maintain',
  },
}

export function useGoals() {
  const [goals, setGoals] = useState(DEFAULT_GOALS)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) setGoals(JSON.parse(stored))
  }, [])

  const updateProfile = (profile) => {
    const newGoals = calculateGoals(profile)
    setGoals(newGoals)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newGoals))
  }

  return { goals, updateProfile }
}

export function calculateBMR({ sex, age, weight_kg, height_cm }) {
  const base = 10 * weight_kg + 6.25 * height_cm - 5 * age
  return sex === 'male' ? base + 5 : base - 161
}

export function calculateTDEE(bmr, activityLevel) {
  return Math.round(bmr * activityLevel)
}

export function applyGoalAdjustment(tdee, goalType) {
  const adjustments = { lose: -500, maintain: 0, gain: +300 }
  return tdee + (adjustments[goalType] || 0)
}

export function calculateMacros(targetCalories) {
  return {
    protein: Math.round((targetCalories * 0.25) / 4),
    carbs:   Math.round((targetCalories * 0.50) / 4),
    fat:     Math.round((targetCalories * 0.25) / 9),
  }
}

export function calculateGoals(profile) {
  const bmr            = calculateBMR(profile)
  const tdee           = calculateTDEE(bmr, profile.activity)
  const targetCalories = applyGoalAdjustment(tdee, profile.goal_type)
  const macros         = calculateMacros(targetCalories)

  return {
    daily_calories: Math.round(targetCalories),
    daily_protein:  macros.protein,
    daily_carbs:    macros.carbs,
    daily_fat:      macros.fat,
    profile,
  }
}

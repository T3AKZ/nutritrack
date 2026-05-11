import { useMemo } from 'react'

function getStatus(calories, goal) {
  if (calories === 0) return 'empty'
  const ratio = calories / goal
  if (ratio < 0.9) return 'under'
  if (ratio > 1.1) return 'over'
  return 'good'
}

export function useWeekHistory(foodLog, dailyGoal) {
  return useMemo(() => {
    const days = []
    const now = new Date()

    for (let i = 6; i >= 0; i--) {
      const date = new Date(now)
      date.setDate(date.getDate() - i)
      const dateStr = date.toDateString()
      const isToday = i === 0

      const dayLog = foodLog.filter(
        f => new Date(f.timestamp).toDateString() === dateStr
      )
      const totalCalories = dayLog.reduce((sum, f) => sum + f.calories, 0)
      const dayLabel = isToday
        ? 'Auj.'
        : date.toLocaleDateString('fr-FR', { weekday: 'short' })

      days.push({
        date: dateStr,
        dayLabel,
        totalCalories,
        hasData: dayLog.length > 0,
        itemCount: dayLog.length,
        isToday,
        status: getStatus(totalCalories, dailyGoal),
      })
    }

    const trackedDays = days.filter(d => d.hasData)
    const avgCalories = trackedDays.length > 0
      ? Math.round(trackedDays.reduce((sum, d) => sum + d.totalCalories, 0) / trackedDays.length)
      : 0

    let streak = 0
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].hasData) streak++
      else break
    }

    return { days, avgCalories, streak, trackedDaysCount: trackedDays.length }
  }, [foodLog, dailyGoal])
}

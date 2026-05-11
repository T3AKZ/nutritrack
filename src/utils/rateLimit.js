const MAX_DAILY_CALLS = 10
const STORAGE_KEY = 'ai_calls_today'

function getStored() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }
  catch { return {} }
}

export function canCallAI() {
  const today = new Date().toDateString()
  const stored = getStored()
  if (stored.date !== today) return true
  return (stored.count || 0) < MAX_DAILY_CALLS
}

export function recordAICall() {
  const today = new Date().toDateString()
  const stored = getStored()
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    date: today,
    count: stored.date === today ? (stored.count || 0) + 1 : 1,
  }))
}

export function getRemainingCalls() {
  const today = new Date().toDateString()
  const stored = getStored()
  if (stored.date !== today) return MAX_DAILY_CALLS
  return Math.max(0, MAX_DAILY_CALLS - (stored.count || 0))
}

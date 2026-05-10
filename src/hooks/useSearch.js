import { useState, useEffect } from 'react'
import foodsDB from '../data/foodsDatabase.json'
import { searchOpenFoodFacts } from '../services/openFoodFacts'

const normalize = s =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export function useSearch(query) {
  const [results, setResults] = useState({ local: [], api: [] })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (query.length < 2) {
      setResults({ local: [], api: [] })
      setError(null)
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)
      setError(null)

      const q = normalize(query)
      const local = foodsDB.filter(f => normalize(f.name).includes(q))

      let api = []
      if (local.length < 5) {
        try {
          api = await searchOpenFoodFacts(query)
        } catch (e) {
          setError('Open Food Facts indisponible')
        }
      }

      setResults({ local, api })
      setLoading(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [query])

  return { results, loading, error }
}

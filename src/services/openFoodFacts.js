export async function searchOpenFoodFacts(query) {
  const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=8`

  const response = await fetch(url)
  const data = await response.json()

  return (data.products || [])
    .filter(p => p.nutriments && p.nutriments['energy-kcal_100g'])
    .slice(0, 8)
    .map(p => ({
      id: p.code,
      name: p.product_name || p.product_name_fr || 'Produit',
      brand: p.brands || '',
      calories_per_100g: Math.round(p.nutriments['energy-kcal_100g'] || 0),
      protein_per_100g: Math.round(p.nutriments.proteins_100g || 0),
      carbs_per_100g: Math.round(p.nutriments.carbohydrates_100g || 0),
      fat_per_100g: Math.round(p.nutriments.fat_100g || 0),
      source: 'openfoodfacts',
    }))
}

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`

export async function analyzeFood(imageBase64) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: imageBase64,
            },
          },
          {
            text: `Tu es un nutritionniste expert. Analyse cette photo de plat et retourne UNIQUEMENT un JSON valide (pas de markdown, pas de backticks) avec cette structure exacte :
{
  "foods_detected": ["aliment 1", "aliment 2"],
  "estimated_portion_g": nombre,
  "calories_total": nombre,
  "protein_g": nombre,
  "carbs_g": nombre,
  "fat_g": nombre,
  "confidence": "low" ou "medium" ou "high",
  "notes": "explication courte en français"
}

Sois précis sur les portions et estimations caloriques.`,
          },
        ],
      }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 1024 },
    }),
  })

  if (!response.ok) throw new Error(`API error: ${response.status}`)

  const data = await response.json()
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text

  if (!text) throw new Error('Réponse IA invalide')

  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('Réponse IA invalide')

  return JSON.parse(jsonMatch[0])
}

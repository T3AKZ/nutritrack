const API_URL = 'https://api.anthropic.com/v1/messages'
const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

export async function analyzeFood(imageBase64) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: { type: 'base64', media_type: 'image/jpeg', data: imageBase64 },
            },
            {
              type: 'text',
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
        },
      ],
    }),
  })

  if (!response.ok) throw new Error(`API error: ${response.status}`)

  const data = await response.json()
  const text = data.content[0].text

  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('Réponse IA invalide')

  return JSON.parse(jsonMatch[0])
}

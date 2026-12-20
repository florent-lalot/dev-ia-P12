import { Mistral } from '@mistralai/mistralai';

const MODEL = 'mistral-small-latest';
const MAX_CHARS = 1500;

// Les 10 catégories utilisées dans l'évaluation de la Mission 1.
// Elles doivent toutes exister dans ALLOWED_TAGS (src/constants/tags.js).
export const LLM_LABELS = [
  'Checking or savings account',
  'Consumer Loan',
  'Credit card or prepaid card',
  'Credit reporting, credit repair services, or other personal consumer reports',
  'Debt collection',
  'Money transfer, virtual currency, or money service',
  'Mortgage',
  'Payday loan, title loan, or personal loan',
  'Student loan',
  'Vehicle loan or lease',
];

// Prompt de la Mission 1 (version v1) : modifier ce texte change le comportement du LLM.
const SYSTEM_PROMPT = `Tu es un assistant qui classe des réclamations de clients de services financiers.
Choisis UNE seule catégorie parmi la liste suivante :
${LLM_LABELS.map((label) => `- ${label}`).join('\n')}

Règles :
- Réponds uniquement avec le nom exact de la catégorie, sans phrase ni ponctuation.
- Ne crée jamais de nouvelle catégorie.`;

/**
 * Demande à Mistral la catégorie d'une réclamation.
 * Retourne l'une des catégories de LLM_LABELS, ou null si la réponse n'est pas valide.
 */
export async function classifyClaim(content) {
  const apiKey = process.env.MISTRAL_API_KEY;

  if (!apiKey) {
    throw new Error('MISTRAL_API_KEY is not set');
  }

  const client = new Mistral({ apiKey });

  const response = await client.chat.complete({
    model: MODEL,
    temperature: 0,
    maxTokens: 40,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: `Réclamation :\n${content.slice(0, MAX_CHARS)}` },
    ],
  });

  const answer = response.choices?.[0]?.message?.content;

  if (typeof answer !== 'string') {
    return null;
  }

  const label = answer.trim();

  return LLM_LABELS.includes(label) ? label : null;
}
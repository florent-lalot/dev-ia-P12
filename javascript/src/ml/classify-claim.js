import { ALLOWED_TAGS } from '@/constants/tags.js';

const ML_API_URL = process.env.ML_API_URL ?? 'http://127.0.0.1:8000';

/**
 * Asks the Python API (ML model) for the category of a claim.
 * Returns the category, or null if it is not one of ALLOWED_TAGS.
 */
export async function classifyClaim(content) {
  const response = await fetch(`${ML_API_URL}/tags`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_claim: content }),
  });

  if (!response.ok) {
    throw new Error(`ML API error: ${response.status}`);
  }

  const { tag } = await response.json();

  return ALLOWED_TAGS.includes(tag) ? tag : null;
}
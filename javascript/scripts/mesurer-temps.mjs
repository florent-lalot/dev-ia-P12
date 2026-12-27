// Mesure le temps d'un auto-étiquetage, du clic à la réponse (route Next.js + base + modèle).
// Usage : node scripts/mesurer-temps.mjs (l'application doit tourner)
const URL_APP = 'http://localhost:3000';
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // les 10 réclamations d'exemple
const PASSAGES = 3;
const PAUSE_MS = 500; // évite la limite de débit de Mistral, non comptée dans la mesure

async function mesurer(id) {
  const debut = performance.now();
  const reponse = await fetch(`${URL_APP}/api/claims/${id}/auto-tag`, { method: 'POST' });
  await reponse.json();
  const duree = performance.now() - debut;

  if (!reponse.ok) {
    throw new Error(`Réclamation ${id} : erreur ${reponse.status}`);
  }

  return duree;
}

await mesurer(IDS[0]); // premier appel non compté : Next.js compile la route

const durees = [];
for (let passage = 0; passage < PASSAGES; passage++) {
  for (const id of IDS) {
    durees.push(await mesurer(id));
    await new Promise((resolve) => setTimeout(resolve, PAUSE_MS));
  }
}

durees.sort((a, b) => a - b);
const mediane = (durees[durees.length / 2 - 1] + durees[durees.length / 2]) / 2;

console.log(`${durees.length} mesures`);
console.log(`Médiane : ${mediane.toFixed(0)} ms`);
console.log(`Min : ${durees[0].toFixed(0)} ms | Max : ${durees.at(-1).toFixed(0)} ms`);
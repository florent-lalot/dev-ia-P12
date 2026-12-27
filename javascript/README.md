# Système de gestion des réclamations

## 🏗️ Stack technique

- **Front-end** : Next.js 15.4.5 avec React 19
- **Back-end** : routes d'API Next.js
- **Base de données** : PostgreSQL avec Docker
- **Étiquetage automatique** : API Python de Machine Learning (FastAPI, scikit-learn)
- **Langage** : JavaScript
- **Styles** : CSS Modules

## 🚀 Démarrage rapide

### Prérequis

- Node.js
- Docker et Docker Compose
- Python 3.13 (pour lancer l'API de ML)

### 1. Installer les dépendances

```bash
npm install
```

### 2. Base de données

```bash
# Démarrer PostgreSQL dans Docker
npm run db:start

# Charger les réclamations d'exemple
npm run db:reset
```

### 3. Démarrer l'API de ML

Le modèle est servi par une API Python, dont le code se trouve dans le dossier `ml-service/` de ce dépôt (voir [ml-service/README.md](../ml-service/README.md)).

```bash
cd ../ml-service
pip install -r requirements.txt
```

Télécharge `modele.pkl` depuis la [dernière release](https://github.com/florent-lalot/dev-ia-P12/releases/latest) et place-le dans le dossier `ml-service`, puis lance :

```bash
uvicorn api:app
```

L'API tourne sur `http://127.0.0.1:8000` (documentation interactive sur `/docs`).

### 4. Configurer l'adresse de l'API (facultatif)

Par défaut, l'application appelle `http://127.0.0.1:8000`. Pour la changer, crée un fichier `.env.local` dans ce dossier (ignoré par git) :

```
ML_API_URL=http://127.0.0.1:8000
```

### 5. Lancer en développement

```bash
npm run dev
```

## 🤖 Étiquetage automatique avec le modèle de ML

Chaque réclamation sans étiquette a un bouton **Auto-tag with AI** (`Claim.jsx`). Pendant la requête, le bouton est désactivé et affiche un état de chargement.

Fonctionnement :

1. `Claim.jsx` appelle `autoTagClaim` (`src/api-client.js`)
2. `POST /api/claims/[id]/auto-tag` lit la réclamation dans la base de données
3. `classifyClaim` (`src/ml/classify-claim.js`) l'envoie à l'API Python avec `POST /tags`, corps `{"user_claim": "..."}`, réponse `{"tag": "..."}`
4. La réponse est vérifiée avec `ALLOWED_TAGS` (`src/constants/tags.js`), puis enregistrée avec `setClaimTag`

Si l'API Python est injoignable, la route renvoie une erreur 500 et le bouton affiche un message d'erreur. Si le modèle renvoie une catégorie absente de `ALLOWED_TAGS`, rien n'est enregistré et la route renvoie une erreur 422.

La première version de la fonctionnalité, basée sur un LLM (Mistral), est disponible dans le tag git `mission-2-llm`.

## ⏱️ Temps de réponse

Temps d'un auto-étiquetage, du clic à la réponse (route, base de données et modèle compris), mesuré avec `node scripts/mesurer-temps.mjs` : 10 réclamations d'exemple, 3 passages, même PC, application en mode développement.

| Version                 | Médiane  | Min    | Max      |
| ----------------------- | -------- | ------ | -------- |
| LLM (`mission-2-llm`)   | 1 067 ms | 555 ms | 3 142 ms |
| ML (`main`)             | 118 ms   | 109 ms | 184 ms   |

Limite : l'API de ML tournait en local. Hébergée sur un serveur, elle aurait un délai réseau en plus.

## 📁 Structure du projet

```
src/
├── app/                   # Next.js App Router
│   └── api/               # Routes d'API (claims, tag, auto-tag)
├── components/            # Composants d'interface
├── constants/             # Étiquettes autorisées
├── ml/                    # Appel à l'API Python de ML
│   └── classify-claim.js
└── database/              # Code lié à la base de données
    ├── client.js          # Connexion PostgreSQL
    ├── queries.js         # Requêtes
    ├── seed.js            # Chargement des données
    └── seed-data.json     # Données d'exemple
```

## 🛠️ Scripts disponibles

| Commande           | Description                                  |
| ------------------ | -------------------------------------------- |
| `npm run dev`      | Lancer le serveur de développement (Turbopack) |
| `npm run lint`     | Lancer ESLint                                |
| `npm run db:start` | Démarrer le conteneur PostgreSQL             |
| `npm run db:stop`  | Arrêter le conteneur PostgreSQL              |
| `npm run db:reset` | Réinitialiser et recharger la base           |
# Claims Management System

## 🏗️ Tech Stack

- **Frontend**: Next.js 15.4.5 with React 19
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Docker
- **Auto-tagging**: Python ML API (FastAPI, scikit-learn)
- **Language**: JavaScript
- **Styling**: CSS Modules

## 🚀 Quick Start

### Prerequisites

- Node.js
- Docker and Docker Compose
- Python 3.13 (to run the ML API)

### 1. Clone and Install

```bash
npm install
```

### 2. Database Setup

```bash
# Start PostgreSQL in Docker
npm run db:start

# Seed with sample data
npm run db:reset
```

### 3. Start the ML API

The model is served by a Python API, in a separate repository: [classification-reclamations-ml-vs-llm](https://github.com/florent-lalot/classification-reclamations-ml-vs-llm).

```bash
git clone https://github.com/florent-lalot/classification-reclamations-ml-vs-llm.git
cd classification-reclamations-ml-vs-llm
pip install -r requirements.txt
```

Download `modele.pkl` from the [latest release](https://github.com/florent-lalot/classification-reclamations-ml-vs-llm/releases/latest) and put it in this folder, then:

```bash
uvicorn api:app
```

The API runs on `http://127.0.0.1:8000` (interactive documentation on `/docs`).

### 4. Configure the API address (optional)

By default the app calls `http://127.0.0.1:8000`. To change it, create a `.env.local` file in this folder (ignored by git):

```
ML_API_URL=http://127.0.0.1:8000
```

### 5. Start Development

```bash
npm run dev
```

## 🤖 Auto-tagging with the ML model

Each untagged claim has an **Auto-tag with AI** button (`Claim.jsx`). While the request is running, the button is disabled and shows a loading state.

Flow:

1. `Claim.jsx` calls `autoTagClaim` (`src/api-client.js`)
2. `POST /api/claims/[id]/auto-tag` reads the claim from the database
3. `classifyClaim` (`src/ml/classify-claim.js`) sends it to the Python API with `POST /tags`, body `{"user_claim": "..."}`, answer `{"tag": "..."}`
4. The answer is checked against `ALLOWED_TAGS` (`src/constants/tags.js`), then saved with `setClaimTag`

If the Python API is not reachable, the route returns a 500 error and the button shows an error message. If the model returns a category that is not in `ALLOWED_TAGS`, nothing is saved and the route returns a 422 error.

The first version of the feature, based on an LLM (Mistral), is available in the git tag `mission-2-llm`.

## 📁 Project Structure

```
src/
├── app/                   # Next.js App Router
│   └── api/               # API endpoints (claims, tag, auto-tag)
├── components/            # UI components
├── constants/             # Allowed tags
├── ml/                    # Call to the Python ML API
│   └── classify-claim.js
└── database/              # Database related code
    ├── client.js          # PostgreSQL connection
    ├── queries.js         # Database queries
    ├── seed.js            # Database seeding
    └── seed-data.json     # Sample data
```

## 🛠️ Available Scripts

| Command            | Description                             |
| ------------------ | --------------------------------------- |
| `npm run dev`      | Start development server with Turbopack |
| `npm run lint`     | Run ESLint                              |
| `npm run db:start` | Start PostgreSQL container              |
| `npm run db:stop`  | Stop PostgreSQL container               |
| `npm run db:reset` | Reset and seed database                 |

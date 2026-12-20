# Claims Management System

## 🏗️ Tech Stack

- **Frontend**: Next.js 15.4.5 with React 19
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Docker
- **LLM**: Mistral (`@mistralai/mistralai`)
- **Language**: JavaScript
- **Styling**: CSS Modules

## 🚀 Quick Start

### Prerequisites

- Node.js
- Docker and Docker Compose
- A Mistral API key (for the auto-tagging feature)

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

### 3. Configure the LLM

Create a `.env.local` file in this folder:

```
MISTRAL_API_KEY=your_mistral_api_key
```

This file is ignored by git. The key is only used on the server side (API route) and never sent to the browser.

### 4. Start Development

```bash
npm run dev
```

## 🤖 Auto-tagging with the LLM

Each untagged claim has an **Auto-tag with AI** button (`Claim.jsx`). While the LLM is working, the button is disabled and shows a loading state.

Flow:

1. `Claim.jsx` calls `autoTagClaim` (`src/api-client.js`)
2. `POST /api/claims/[id]/auto-tag` reads the claim from the database
3. `classifyClaim` (`src/llm/classify-claim.js`) asks Mistral for a category
4. The answer is validated, then saved with `setClaimTag`

To change the labelling algorithm, edit `src/llm/classify-claim.js`:

- `SYSTEM_PROMPT`: the prompt sent to the model
- `LLM_LABELS`: the categories the model can choose from (each one must exist in `ALLOWED_TAGS`, see `src/constants/tags.js`)

If the model answers with something that is not one of the categories, nothing is saved and the API returns a 422 error.

## 📁 Project Structure

```
src/
├── app/                   # Next.js App Router
│   └── api/               # API endpoints (claims, tag, auto-tag)
├── components/            # UI components
├── constants/             # Allowed tags
├── llm/                   # LLM labelling (prompt, Mistral call)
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

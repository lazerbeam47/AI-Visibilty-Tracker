# AI Visibility Tracker - Backend

Backend API server for tracking brand visibility in AI-generated responses.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory with your API keys:
```env
# LLM Provider (gemini or groq)
LLM_PROVIDER=gemini

# Gemini Configuration
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash

# Groq Configuration (optional, used as fallback)
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant

# Frontend Origin (for CORS)
FRONTEND_ORIGIN=http://localhost:5173
```

3. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The server will run on port 3001 by default.

## API Endpoints

### POST `/scan`

Scans AI visibility for brands in a given category.

**Request Body:**
```json
{
  "category": "AI writing tools",
  "trackedBrands": ["Notion", "Asana", "Trello"],
  "userBrand": "Notion",
  "mode": "organic"
}
```

**Response:**
```json
{
  "category": "AI writing tools",
  "trackedBrands": ["Notion", "Asana", "Trello"],
  "userBrand": "Notion",
  "mode": "organic",
  "promptsTracked": 6,
  "leaderboard": [...],
  "topCitedPages": [...],
  "results": [...]
}
```

### GET `/health`

Health check endpoint.

## Environment Variables

- `LLM_PROVIDER`: Primary LLM provider (`gemini` or `groq`)
- `GEMINI_API_KEY`: Google Gemini API key
- `GEMINI_MODEL`: Gemini model to use (default: `gemini-2.5-flash`)
- `GROQ_API_KEY`: Groq API key (optional, used as fallback)
- `GROQ_MODEL`: Groq model to use (default: `llama-3.1-8b-instant`)
- `FRONTEND_ORIGIN`: Frontend URL for CORS (default: `http://localhost:5173`)


# AI Visibility Tracker

[![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/lazerbeam47/AI-Visibilty-Tracker.git)

Track how often your brand appears in AI-generated responses across different types of queries. Measure your brand's visibility in AI models like Gemini and Groq.

## 🎯 Overview

AI Visibility Tracker measures brand visibility in AI responses by:
1. Querying LLMs (Gemini or Groq) with various prompts about a category
2. Extracting brand mentions and citations from responses
3. Calculating visibility metrics and generating a leaderboard
4. Tracking which pages are most frequently cited

Perfect for marketers, product managers, and brand managers who want to understand how AI models perceive and mention their brand.

## ✨ Features

- 🎯 **Organic Mode**: Queries AI without mentioning brands for unbiased results
- 📊 **6 Prompt Types**: Discovery, use cases, comparisons, AI focus, recommendations, and citations
- 📈 **Visibility Metrics**: AI visibility percentage and mention share
- 🔗 **Citation Tracking**: Identifies and counts URLs from AI responses
- 🔄 **Multi-LLM Support**: Gemini/Groq with automatic fallback on rate limits
- 🎨 **Modern UI**: Beautiful, responsive interface built with React and Tailwind CSS
- 🛡️ **Smart Normalization**: Automatically handles comma-separated brand names

## 🏗️ Project Structure

```
AI Visibility Tracker/
├── backend/          # Express.js API server
│   ├── ai/          # LLM integration (Gemini/Groq)
│   ├── logic/       # Business logic (prompts, parsing, metrics)
│   ├── routes/      # API routes
│   └── server.js    # Main server file
└── frontend/        # React + Vite application
    └── src/
        ├── components/  # UI components
        ├── pages/       # Page components
        ├── hooks/       # Custom React hooks
        └── api/         # API client
```

## 🚀 Quick Start

### Prerequisites

- **Node.js**: v18.0.0 or higher (assumed for ES modules support)
- **npm**: v9.0.0 or higher
- **API Keys**: 
  - Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))
  - (Optional) Groq API key ([Get one here](https://console.groq.com/))

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `backend` directory:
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

4. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Create a `.env` file for custom API URL:
```env
VITE_API_URL=http://localhost:3001
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📖 Usage

1. Enter a category (e.g., "AI writing tools")
2. Add tracked brands:
   - **Option 1**: Separate array items: `["Writesonic", "Grammarly", "QuillBot"]`
   - **Option 2**: Comma-separated strings: `["Writesonic,Grammarly,QuillBot"]` (automatically normalized)
3. Optionally specify your brand to highlight it in results
4. Click "Run Scan" to analyze AI visibility

The app will query the AI with 6 different types of prompts and show:
- Overall metrics (prompts tracked, brands tracked, average visibility)
- Brand leaderboard with visibility scores
- Detailed results for each prompt
- Top cited pages
- Your brand's mention breakdown (if specified)

## 🔧 Assumptions & Design Decisions

### Brand Normalization
- **Assumption**: Users may send brands as comma-separated strings in array format
- **Behavior**: The backend automatically normalizes `trackedBrands` by:
  - Splitting comma-separated strings: `["Brand1,Brand2"]` → `["Brand1", "Brand2"]`
  - Trimming whitespace from brand names
  - Removing empty values
  - Deduplicating brands
- **Example**: `["Writesonic, Grammarly", "QuillBot"]` becomes `["Writesonic", "Grammarly", "QuillBot"]`

### Rate Limiting & Fallback
- **Assumption**: API rate limits may occur during high usage
- **Behavior**: 
  - Primary provider (set via `LLM_PROVIDER`) is tried first
  - On rate limit (429) or `RESOURCE_EXHAUSTED` errors, automatically falls back to secondary provider
  - Error messages are logged for debugging
  - Both providers must be configured for fallback to work

### Port Configuration
- **Backend**: Defaults to port `3001` (assumed standard for API servers)
- **Frontend**: Defaults to port `5173` (Vite default)
- Both can be changed via environment variables

### API Key Handling
- **Assumption**: API keys are stored in `.env` files (not committed to git)
- **Security**: `.env` files should be in `.gitignore`
- **Validation**: Invalid or missing API keys will show clear error messages

### Case Sensitivity
- **Assumption**: Brand mentions should be case-insensitive for matching
- **Behavior**: Brand matching uses case-insensitive comparison
- **Example**: "Grammarly" matches "grammarly", "GRAMMARLY", etc.

### Prompt Design
- **Assumption**: Organic queries (without brand bias) provide more accurate visibility metrics
- **Behavior**: Prompts never mention tracked brands directly
- **Mode (Current)**: Only **organic** mode is implemented today

### Future: Paid / Sponsored Mode (Planned)
- **Goal**: Allow simulation of **paid / sponsored visibility**, where your brand is explicitly included in prompts to see \"best case\" AI visibility if you invest in demand gen, SEO, or sponsorships.
- **Planned Behavior** (high level design, not implemented yet):
  - New mode value: `\"paid\"` in the request body (`mode: \"paid\"`)
  - Prompts will **explicitly mention the user's brand** alongside competitors
  - The system will compare:
    - Organic visibility (current unbiased prompts)
    - Paid / boosted visibility (future experimental prompts)
  - UI will show **side‑by‑side charts**: Organic vs Paid visibility and mention share
- **Backend Design Idea**:
  - Add a second prompt generator (e.g. `createPaidPrompts`) that:
    - Injects the user's brand into the context or question
    - Uses stricter guidelines to avoid over-claiming performance
  - Reuse the same parsing + metrics logic, but tag results with `mode: \"paid\"`
- **Timeline**: This is a **future enhancement** and not active in the current build. The README documents it so the roadmap is clear when others view the repo on GitHub.

## 📡 API Documentation

### POST `/scan`

Scans AI visibility for brands in a given category.

**Request:**
```json
{
  "category": "AI writing tools",
  "trackedBrands": ["Writesonic", "Grammarly", "QuillBot"],
  "userBrand": "Writesonic",
  "mode": "organic"
}
```

**Note**: `trackedBrands` can also accept comma-separated strings:
```json
{
  "trackedBrands": ["Writesonic,Grammarly,QuillBot"]
}
```

**Response:**
```json
{
  "category": "AI writing tools",
  "trackedBrands": ["Writesonic", "Grammarly", "QuillBot"],
  "userBrand": "Writesonic",
  "mode": "organic",
  "promptsTracked": 6,
  "leaderboard": [
    {
      "brand": "Grammarly",
      "aiVisibility": 83.3,
      "mentionShare": 60.0
    },
    {
      "brand": "Writesonic",
      "aiVisibility": 50.0,
      "mentionShare": 30.0
    }
  ],
  "topCitedPages": [
    {
      "brand": "Grammarly",
      "url": "https://www.grammarly.com/",
      "count": 3
    }
  ],
  "results": [
    {
      "promptId": "discovery",
      "prompt": "...",
      "answer": "...",
      "mentions": [...],
      "citations": [...]
    }
  ]
}
```

### GET `/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok"
}
```

## 🔐 Environment Variables

### Backend

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `LLM_PROVIDER` | Primary LLM provider (`gemini` or `groq`) | No | `gemini` |
| `GEMINI_API_KEY` | Google Gemini API key | Yes* | - |
| `GOOGLE_API_KEY` | Alternative name for Gemini API key | Yes* | - |
| `GEMINI_MODEL` | Gemini model to use | No | `gemini-2.5-flash` |
| `GROQ_API_KEY` | Groq API key (for fallback) | No | - |
| `GROQ_MODEL` | Groq model to use | No | `llama-3.1-8b-instant` |
| `FRONTEND_ORIGIN` | Frontend URL for CORS | No | `http://localhost:5173` |

*At least one LLM provider must be configured

### Frontend

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `VITE_API_URL` | Backend API URL | No | `http://localhost:3001` |

## 🛠️ Technologies

- **Backend**: 
  - Node.js (ES Modules)
  - Express.js
  - Google Generative AI SDK
  - Groq API
  - dotenv for environment variables

- **Frontend**: 
  - React 19
  - Vite
  - Tailwind CSS v4
  - Modern React Hooks

- **LLM Providers**: 
  - Google Gemini (Primary)
  - Groq (Fallback)

## 🐛 Troubleshooting

### "Primary rate-limited. Falling back..."

**Cause**: Your primary LLM provider hit rate limits.

**Solutions**:
1. Wait a few minutes and try again
2. Configure the secondary provider (Groq) for automatic fallback
3. Check your API key quotas
4. Restart the server after updating API keys

### "Invalid input. trackedBrands must contain at least one valid brand name."

**Cause**: All brand names were empty or invalid after normalization.

**Solutions**:
1. Ensure `trackedBrands` is a non-empty array
2. Check for typos in brand names
3. Remove empty strings from the array

### Brands not being detected

**Cause**: Brand names might not match exactly (case-insensitive matching is used).

**Solutions**:
1. Check the AI response in the detailed results
2. Ensure brand names are spelled correctly
3. Try variations of brand names (e.g., "Grammarly" vs "Grammarly Premium")

### CORS errors

**Cause**: Frontend origin doesn't match `FRONTEND_ORIGIN` in backend `.env`.

**Solutions**:
1. Update `FRONTEND_ORIGIN` in backend `.env` to match your frontend URL
2. Restart the backend server

## 📝 Development

### Running in Development Mode

**Backend**:
```bash
cd backend
npm run dev  # Auto-reloads on file changes
```

**Frontend**:
```bash
cd frontend
npm run dev  # Hot module replacement enabled
```

### Building for Production

**Frontend**:
```bash
cd frontend
npm run build
```

The built files will be in the `dist` directory.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Google Gemini API
- Groq API
- React Team
- Tailwind CSS Team

## 📧 Support

For issues and questions, please open an issue on [GitHub](https://github.com/lazerbeam47/AI-Visibilty-Tracker.git).

---

**Made with ❤️ for measuring AI brand visibility**

# CineFlow AI

An AI-powered pre-production assistant that transforms a simple film idea into a complete pre-production package: screenplay → shot list → storyboard prompts.

## Pipeline

```
Idea → Screenplay Agent → Shot Planning Agent → Storyboard Agent → (later) Image Agent → Production Package
```

## Tech Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB (Atlas)
- Auth: JWT + bcrypt
- AI: Google Gemini API

## Project Structure

```
cineflow-ai/
├── client/   # React frontend
└── server/   # Express backend + AI agents
```

## Local Setup

### 1. Backend

```bash
cd server
npm install
cp .env.example .env   # then fill in MONGO_URI, JWT_SECRET, GEMINI_API_KEY
npm run dev
```
Backend runs on http://localhost:5000

### 2. Frontend

```bash
cd client
npm install
cp .env.example .env   # confirm VITE_API_BASE_URL matches your backend
npm run dev
```
Frontend runs on http://localhost:5173

### 3. Required accounts/keys

- MongoDB Atlas free cluster → connection string for `MONGO_URI`
- Google AI Studio → API key for `GEMINI_API_KEY` (https://aistudio.google.com/app/apikey)

## Core API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login, returns JWT |
| POST | `/api/projects` | Create a project |
| GET | `/api/projects` | List user's projects |
| GET | `/api/projects/:id` | Get one project |
| POST | `/api/projects/:id/generate-screenplay` | Run screenplay agent |
| POST | `/api/projects/:id/generate-shotlist` | Run shot list agent |
| POST | `/api/projects/:id/generate-storyboard-prompts` | Run storyboard agent |
| POST | `/api/projects/:id/generate-full-pipeline` | Run all three agents in sequence |

## Roadmap

- [ ] Image generation agent (storyboard prompts → actual images)
- [ ] Production schedule agent
- [ ] Budget estimation agent
- [ ] PDF export of full production package

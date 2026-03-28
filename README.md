# Pokemon AI (Doodle -> Almon)

Turn a hand-drawn doodle into a polished creature image using a React canvas frontend and an Express + Gemini backend.

## Tech Stack

- Frontend: React, Vite, React Router
- Backend: Node.js, Express, Google GenAI SDK

## Project Structure

```text
pokemon-AI/
  client/                 # React + Vite app (UI, doodle canvas, gallery)
  server/                 # Express API for image generation
  .gitignore
  README.md
```

## Prerequisites

- Node.js 20+
- npm 10+
- A Gemini API key

## Environment Variables

Create a file named `.env` inside `server/` with:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

## Installation

Install frontend dependencies:

```bash
cd client
npm install
```

Install backend dependencies:

```bash
cd server
npm install
```

## Run Locally

Start backend (port 3000):

```bash
cd server
npm run dev
```

Start frontend (Vite dev server):

```bash
cd client
npm run dev
```

Open the frontend URL shown by Vite (usually `http://localhost:5173`).

## API

### POST /generate-pokemon

- Request body:

```json
{
  "doodle": "data:image/png;base64,..."
}
```

- Response:

```json
{
  "image": "<base64 PNG string>"
}
```

## Scripts

Frontend (`client/package.json`):

- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run preview` - preview production build
- `npm run lint` - run ESLint

Backend (`server/package.json`):

- `npm run dev` - start server with watch mode
- `npm start` - start server once

## Notes

- The backend writes temporary/generated image files (`output.png`, `aimon-image.png`, `gemini-aimon-image.png`) during generation.
# Todo-App

Todo-App mit Projekten, Prioritäten und Fälligkeitsdaten.

- **Frontend** (`frontend/`): React 19, TypeScript, Vite, React Router, Tailwind CSS
- **Backend** (`backend/`): Node.js, Express, SQLite (better-sqlite3), JWT-Authentifizierung

## Lokal starten

Voraussetzung: Node.js 22.18 oder neuer.

```bash
# Backend (http://localhost:3000)
cd backend
npm install
npm run dev

# Frontend (http://localhost:5173)
cd frontend
npm install
npm run dev
```

Der Vite-Dev-Server leitet alle `/api`-Anfragen an das Backend weiter (`frontend/vite.config.ts`).

Das Backend liest `JWT_SECRET` und optional `PORT` aus der Umgebung. Die Datenbank wird beim ersten Start unter `backend/data/database.db` angelegt.

## Backend mit Docker

```bash
cd backend
docker compose up -d --build
```

Die Datenbank liegt im Named Volume `data` (gemountet auf `/app/data`) und bleibt bei Rebuilds erhalten.

## Deployment

- **Frontend**: Netlify; `/api/*` wird per Proxy an das Backend weitergeleitet (`netlify.toml`).
- **Backend**: Docker-Container auf einem VPS.

# spiritech-week1-siddhartha

Week 1 internship project by **Siddhartha Mishra** for Spiritech Solutions
(remote internship 2026–27). Submit by Saturday, 9 January 2027, 6:00 PM IST.

## What is in this repo

| Folder | What it contains |
|---|---|
| `backend/` | Node.js + Express API with `/health` and `/api/tasks` |
| `frontend/` | Plain HTML/CSS/JS page that fetches tasks from the API |
| `docs/networking-lab.md` | DNS, HTTP, SSL, DevTools and Lighthouse findings for spiritech.in |
| `docs/audit.md` | Five real issues found auditing spiritech.in (desktop + mobile) |
| `screenshots/` | Evidence screenshots for the lab and audit |

## Architecture

```
Browser ──► Frontend (static HTML/CSS/JS, Vercel)
                │  fetch(`${API_URL}/api/tasks`)
                ▼
            Backend (Node/Express, Render)
                ├── GET /health     → { "status": "ok" }
                └── GET /api/tasks  → [ { id, title, done }, ... ]
```

- The frontend is static; all data comes from the backend API.
- CORS: the backend only allows origins listed in `FRONTEND_URL`
  (comma-separated), so the deployed frontend must be added there.
- No database yet — tasks are a fixed demo list in `backend/server.js`.

## Run locally

Backend:

```bash
cd backend
npm install
cp .env.example .env   # optional, edit values if needed
npm start              # or: node --env-file=.env server.js
```

Then open http://localhost:3000/health and http://localhost:3000/api/tasks

Frontend: open `frontend/index.html` in a browser, or serve the folder:

```bash
cd frontend
npx serve .            # then open the printed URL
```

`frontend/config.js` holds `window.API_URL`. Locally it points to
`http://localhost:3000`. Note: if the frontend is served from a different
origin than `http://localhost:5173`, add that origin to `FRONTEND_URL`
in `backend/.env` so CORS allows it.

## Deploy

Backend on Render:

1. New → Web Service → connect this public repo.
2. Root Directory: `backend`, Runtime: Node.
3. Build Command: `npm install`, Start Command: `npm start`.
4. Free plan; health check path `/health`.
5. After deploy, open `https://<your-api>.onrender.com/health`.

Frontend on Vercel:

1. Add New → Project → import this repo.
2. Root Directory: `frontend`, framework preset: Other.
3. Before deploying, set `window.API_URL` in `frontend/config.js` to the
   Render API URL (no trailing slash).
4. Deploy and copy the live URL.

Finish CORS: in Render → Environment, set
`FRONTEND_URL=http://localhost:5173,https://<your-app>.vercel.app`
(no trailing slash), save and redeploy. Open the live frontend and confirm
tasks load. A free Render service may take about a minute to wake up.

## Live URLs

- Frontend: https://spiritech-week1-siddhartha-smoky.vercel.app
- API health: https://spiritech-week1-api-siddhartha.onrender.com/health
- API tasks: https://spiritech-week1-api-siddhartha.onrender.com/api/tasks

## Git workflow used

- Initial commit on `main`: README + .gitignore only.
- After that, one branch + Pull Request per task:
  `feature/networking-lab`, `feature/backend-api`, `feature/frontend`,
  `docs/audit`. No direct pushes to `main`.
- Commit messages: `type: short description` (feat/fix/docs/test/chore).

## Security notes

- `.env` is git-ignored; only `.env.example` (dummy values) is committed.
- No API keys, passwords or tokens in this repo.
- The public API URL in frontend code is safe; secrets would not be.

## AI assistance acknowledgement

I used an AI assistant (Muse) to help prepare this project: drafting the
backend/frontend code, the networking lab write-up from real `dig`/`curl`
output, and the audit document. I reviewed the code and findings, ran the
commands, and can explain how each part works. DevTools/Lighthouse numbers
and screenshots are recorded by me in Chrome.

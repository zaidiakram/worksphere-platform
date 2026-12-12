# WorkSphere Platform

**Live demo:** https://zaidi-worksphere-web.vercel.app
**API health:** https://zaidi-worksphere-api.vercel.app/health

Multi-tenant project management and workflow automation platform.
This repository currently covers **Assessment 01: Frontend architecture** (with the AI-assisted UX extension).

## Structure
- `frontend/`: Next.js (App Router, TypeScript, Tailwind)
- `backend/`: Express API (TypeScript)
- `docs/`: design notes (`assessment-01.md`)

## Prerequisites
- Node.js 22 or newer, npm, Git

## Local setup
1. Install dependencies:
   ```
   cd backend && npm install
   cd ../frontend && npm install
   ```
2. Create `frontend/.env.local`:
   ```
   API_URL=http://localhost:4000
   NEXT_PUBLIC_AI_ENABLED=true
   ```
   See `.env.example` for all variables. Never commit real secrets.
3. Run the backend: `cd backend && npm run dev` (port 4000)
4. Run the frontend: `cd frontend && npm run dev` (port 3000)
5. Open http://localhost:3000/login

## Demo accounts (password `Password@123`)
| Role | Email |
|---|---|
| Platform Admin | admin@worksphere.test |
| Organization Owner | owner@acme.test |
| Project Manager | pm@acme.test |
| Team Member | member@acme.test |
| Owner of another org (Globex) | owner@globex.test |

These are synthetic demo users. Do not use real personal data.

## Tests
- Backend: `cd backend && npm test` (11 tests, Vitest + Supertest)
- Frontend: `cd frontend && npm test` (6 tests, Vitest + React Testing Library)

| Category | Covered by |
|---|---|
| Success path | login, own dashboard, AI answer with sources, login redirect |
| Invalid input | bad email, empty AI question, form validation without API call |
| Authorization / boundary | 401 without login, 403 wrong role, AI tenant isolation, wrong credentials |
| Failure path | wrong password, safe 404, server unreachable, AI provider down, AI disabled |

## Features (Assessment 01)
- Role-specific layouts for Platform Admin, Organization Owner, Project Manager and Team Member
- Protected pages in three layers: `proxy.ts` (cookie check), role layout (`requireRole` asks the backend), Express `requireAuth` / `requireRole` (real enforcement, 401/403)
- Server components for layouts and dashboards; client components for `LoginForm`, `LogoutButton`, `AiDrawer`
- Reusable, accessible `FormField` with Zod + react-hook-form validation
- Accessible navigation: skip link, labelled nav, semantic landmarks, `role="alert"` errors
- Responsive layout: navigation on top for small screens, sidebar from `md`
- Safe errors: generic messages with `requestId`, no stack traces
- AI assistant drawer (mocked): streaming answers, loading/error states, cancel, history, source references, thumbs up/down, disable flag

## Mocked vs real
| Item | Status |
|---|---|
| Login, JWT httpOnly cookie, role checks (401/403) | Real |
| Users | **Mocked** (in-memory list, no database) |
| Dashboard numbers | **Mocked** (hard-coded) |
| AI assistant | **Mocked** (fixed answers from fake records, no LLM) |
| Deployment | Vercel (frontend + API) as a demo for Assessment 01 |
| Database, refresh tokens, CI/CD pipeline | Not implemented (later assessments) |

## Deployment
- **Frontend:** Vercel project with root directory `frontend`. Environment variables: `API_URL` (the API URL, no trailing slash) and `NEXT_PUBLIC_AI_ENABLED`.
- **API:** Vercel project with root directory `backend`. The Vercel Express runtime uses the default export of `src/app.ts`. Environment variable: `JWT_SECRET` (long random value, never committed).
- The frontend calls `/api/*` on its own domain; Next.js rewrites forward these to the API, so the login cookie stays same-origin.
- This is a demo deployment for Assessment 01. Full production hosting (domain, reverse proxy, backups, monitoring) is covered in Assessment 14.

## Disable the AI assistant
- Frontend: set `NEXT_PUBLIC_AI_ENABLED=false` and rebuild. The drawer disappears and the rest of the app works normally.
- Backend: set `AI_ENABLED=false`. The AI endpoint returns `503 AI_UNAVAILABLE`.

## Known limitations
- No database; users and AI records are in memory.
- No refresh tokens or revocation yet (Assessment 04).
- AI feedback and chat history are not stored.
- Users can rate an AI answer (thumbs up/down) but cannot correct it yet.
- AI is not connected to a real model, so there are no prompt templates.
- Auditor role has no layout in this assessment.

See `docs/assessment-01.md` for design decisions.
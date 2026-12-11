# WorkSphere Platform

Multi-tenant project management and workflow automation platform.
This repository currently covers **Assessment 01: Frontend architecture** (with the AI-assisted UX extension).

## Structure
- `frontend/`: Next.js (App Router, TypeScript, Tailwind)
- `backend/`: Express API (TypeScript)
- `docs/`: documentation (`assessment-01.md`)

## Prerequisites
- Node.js 22 or newer, npm, Git

## Setup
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
   See `.env.example` for all variables.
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

## Tests
- Backend: `cd backend && npm test` (11 tests)
- Frontend: `cd frontend && npm test` (6 tests)

## Mocked vs real
| Item | Status |
|---|---|
| Login, JWT httpOnly cookie, role checks (401/403) | Real |
| Users | **Mocked** (in-memory list, no database) |
| Dashboard numbers | **Mocked** (hard-coded) |
| AI assistant | **Mocked** (fixed answers from fake records, no LLM) |
| Database, refresh tokens, deployment pipeline | Not implemented (later assessments) |

See `docs/assessment-01.md` for design decisions.
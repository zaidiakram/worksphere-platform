# Assessment 01: Frontend Architecture

**Live demo:** https://zaidi-worksphere-web.vercel.app
**API health:** https://zaidi-worksphere-api.vercel.app/health

## Goal
Responsive Next.js App Router app with role-specific layouts, protected pages,
reusable forms, accessible navigation, and an AI-assisted UX extension.

## Design decisions
1. **Three layers of route protection**
   - `proxy.ts`: fast check; no cookie means redirect to `/login`.
   - Role layout (`requireRole`): asks the backend who the user is; wrong role goes to `/forbidden`.
   - Express `requireAuth` / `requireRole`: the real enforcement (401/403). Hiding UI is only UX.
2. **Server vs client components**
   - Server: layouts, dashboard pages, login page (data fetching, role checks).
   - Client: `LoginForm`, `LogoutButton`, `AiDrawer` (typing, clicks, state, streaming).
3. **JWT in httpOnly cookie**: JavaScript cannot read it, which limits token theft via XSS.
4. **Next.js rewrites proxy** (`/api/*` to Express): same-origin requests, no CORS problems.
5. **Zod + react-hook-form**: one schema gives validation and TypeScript types.
6. **Safe errors**: central error handler returns a generic message plus `requestId`; details only in server logs.
7. **Accessibility**: skip link, labelled `nav`, semantic landmarks, labelled inputs, `role="alert"` errors.
8. **Responsive layout**: navigation on top for small screens, sidebar from `md`.

## AI assistant (mocked)
- `POST /api/v1/ai/ask` streams tokens as server-sent events, then sources, then `done`.
- Requires login. The org comes from the JWT, never from the request body, so users only get records from their own org (tested).
- Drawer: streaming, loading and error states, cancel (`AbortController`), in-memory history, source references, thumbs up/down.
- If the AI fails, only an error message shows; the normal app keeps working.
- `NEXT_PUBLIC_AI_ENABLED=false` hides the drawer. Backend `AI_ENABLED=false` returns 503.
- The "model" is a fixed fixture (`aiFixtures.ts`), so tests are deterministic. Answers are labelled mocked and not verified.

## Tests
| Category | Backend | Frontend |
|---|---|---|
| Success | login, own dashboard, AI answer | login redirect |
| Invalid input | bad email, empty AI question | validation error, no API call |
| Authorization / boundary | 401, 403, AI 401, tenant isolation | wrong credentials |
| Failure path | wrong password, safe 404 | server down, AI provider down, AI disabled |

Backend: 11 tests. Frontend: 6 tests. All passing.

## Deployment (demo)
- Two Vercel projects from one repo: `backend` (Express) and `frontend` (Next.js).
- The frontend uses `API_URL` to reach the API. `JWT_SECRET` is set only in Vercel, never committed.
- This is a demo deployment for Assessment 01. Full production hosting is covered in Assessment 14.

## Known limitations
- No database; users and records are in memory.
- No refresh tokens or revocation (Assessment 04).
- Feedback and chat history are not persisted.
- Users can rate an AI answer (thumbs up/down) but cannot correct it yet.
- AI is not connected to a real model.
- Auditor role is not part of Assessment 01 layouts.
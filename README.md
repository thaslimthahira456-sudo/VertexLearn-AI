# VertexLearn AI — LMS MVP

A portfolio MVP with a React + TypeScript frontend, Express API, local JSON persistence, and a separate FastAPI tutor-service foundation.

## Run locally

### Backend
```bash
cd backend
npm install
copy .env.example .env
npm run dev
```
API: http://localhost:5000. The local JSON database is created at `backend/data/db.json` on first run. The first account registered in a fresh local database receives the admin role; later accounts receive student role.

### Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173.

### Backend tests
```bash
cd backend
npm test
```

## Included MVP features
- Student registration/login and signed bearer tokens
- Role checks for instructor/admin API operations
- Course catalog, course details, search, enrollment and progress tracking
- Lesson completion and quizzes with answer explanations
- Course-note keyword retrieval tutor (not an LLM)
- Basic instructor course submission and admin approval/role APIs

## Scope and limitations
This is an MVP/demo, not the full PRD implementation. The primary API uses local JSON storage, not PostgreSQL/pgvector. The tutor uses keyword matching against seeded lesson notes; it is not production RAG and does not call a hosted LLM. Video hosting, file uploads, certificates, notifications, forums, chat/collaboration, Redis, S3, production-grade admin screens, and full instructor authoring/analytics are not implemented. The separate `ai-service` is only a FastAPI foundation and is not wired into the frontend/API.

## Security notes
- Use a strong unique `JWT_SECRET` in any deployment.
- The first-user-admin rule is only suitable for a local demo; production needs controlled admin provisioning.
- Do not commit `.env` files or live user database data.

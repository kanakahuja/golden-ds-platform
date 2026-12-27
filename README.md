# Golden Dataset Platform

A modular platform for managing Foundation and UPSC Golden Dataset workflows: discovery, allotment, SME evaluation, review, approval, repository management and DS benchmarking.

## Architecture

- `apps/web`: React + TypeScript + Vite frontend (Vercel project 1)
- `apps/api`: TypeScript + Hono API using Vercel Functions (Vercel project 2)
- `packages/shared`: shared types and constants
- `docs`: product, design, architecture, API, QA and deployment documentation

The frontend and API live in one Git repository but are deployed as separate Vercel projects. MongoDB Atlas is the database. No credentials belong in source control.

## Requirements

- Node.js 20+
- npm 10+

## Local setup

```bash
npm install
cp .env.example apps/api/.env
npm run dev:api
```

In another terminal:

```bash
npm run dev:web
```

Frontend: http://localhost:5173  
API health check: http://localhost:4000/api/health

## Build and typecheck

```bash
npm run typecheck
npm run build
```

## Vercel deployment

Create two Vercel projects from this repository:

1. **Web project**: Root Directory `apps/web`; framework preset Vite. Set `VITE_API_BASE_URL` to the deployed API URL.
2. **API project**: Root Directory `apps/api`; framework preset Other. Add the API environment variables in Vercel. The function entrypoint is `api/index.ts`.

Both projects should use the same Git repository and production branch. Configure preview and production environment variables separately. Do not expose MongoDB credentials to the web project.

## Current status

This is the initial project foundation. Authentication, database models, Google integrations, Red Pen integration and business workflows are intentionally not implemented yet; they will be added as tested vertical slices.

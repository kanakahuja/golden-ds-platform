# System architecture

## Deployment topology
One Git monorepo, two Vercel projects:
- Web: Vite React application rooted at `apps/web`.
- API: Hono application exposed through Vercel Functions rooted at `apps/api`.

MongoDB Atlas is accessed only by the API. The browser must never receive database credentials.

## Integration boundaries
Google Sheets, Google Drive, Red Pen, SKOT/Claude and DS integrations will be implemented behind backend modules/adapters. Secrets remain server-side.

## Initial architecture decisions
- TypeScript across frontend, backend and shared package.
- npm workspaces for monorepo management.
- Hono for lightweight API routing compatible with local Node and Vercel Functions.
- MongoDB driver; schema and indexes to be designed before business collections are created.

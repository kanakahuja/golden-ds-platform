# Vercel setup

Use two Vercel projects connected to the same repository:

- Web project root: `apps/web` (Vite).
- API project root: `apps/api` (Vercel Functions).

Set `VITE_API_BASE_URL` in the web project to the API deployment origin. Set `WEB_ORIGIN`, `MONGODB_URI` and other secrets only in the API project. Configure preview and production values independently.

Before first production deployment, verify the API function routing and CORS behaviour using a preview deployment. Do not add credentials to Git.

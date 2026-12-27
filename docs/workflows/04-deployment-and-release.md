# Deployment and release workflow

- Use Vercel preview deployments for pull requests.
- Maintain separate development/preview and production environment variables.
- Verify API health, CORS, authentication and database connectivity before release.
- Promote a tested commit to production.
- Keep a rollback path to the last known-good deployment.
- Document migrations and backup/restore procedures before production data changes.

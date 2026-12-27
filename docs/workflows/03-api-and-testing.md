# API and testing workflow

- Validate inputs at the API boundary.
- Keep secrets and privileged integrations server-side.
- Test success, validation, unauthorised, not-found, conflict and integration-failure paths.
- Use unit tests for business rules and integration tests for database/API adapters.
- Add end-to-end coverage for critical user journeys before production release.

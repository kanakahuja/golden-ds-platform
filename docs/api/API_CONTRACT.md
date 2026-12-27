# API contract

Base path: `/api`

## Health
`GET /api/health`

Response:
```json
{
  "status": "ok",
  "service": "golden-ds-api",
  "timestamp": "2026-12-24T00:00:00.000Z"
}
```

Business endpoints, authentication, request validation, error envelope, pagination and idempotency conventions will be defined before each module is implemented.

# Development workflow

1. Agree on the module's user story and acceptance criteria.
2. Update the relevant PRD/workflow/edge-case documentation.
3. Define data model and API contract before UI integration.
4. Implement a small vertical slice behind a feature branch.
5. Run typecheck, build and relevant tests.
6. Review security, permissions, failure states and auditability.
7. Merge only after acceptance criteria pass.
8. Deploy to preview, verify, then promote to production.

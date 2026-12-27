# Golden Dataset Platform — PRD

## Purpose
Centralise the Golden Dataset lifecycle for Foundation and UPSC: discovery, allotment, SME evaluation, review, approval, repository management, DS iterations and benchmarking.

## Product principles
- One platform with cohort-specific configurations and schemas.
- Google Sheets remains an operational interface and synchronises with the platform.
- MongoDB is the platform's structured system of record.
- Approved Golden Dataset versions are immutable and traceable.
- Manual/ground evaluation and Red Pen evaluation remain distinct data types.
- Build and release in tested vertical slices; no placeholder integration is considered complete.

## Initial delivery slice
Project foundation → authentication → cohort workspace → discovery and copy validation → allotment. Detailed requirements will be added before implementation of each module.

## Related specifications
See `docs/product/user-roles-and-permissions.md`, `docs/product/workflows.md` and `docs/product/edge-cases.md`.

# EventMNG - Project Instructions

## Project Overview

EventMNG is an event management application developed for ERA Ltd.

Application functionality, database design and user interface
requirements will be provided separately through functional
specifications.

Do not assume or implement business requirements that have not
been explicitly defined.

## Users and Access

- Main application: tenant staff only.
- Portals: participants (for example speakers) and sponsors log in
  here. They never log in to the main application.

Treat the two as separate access areas. A portal session must never
grant access to main application endpoints. Enforce this in the
backend, not only in the UI.

## Multi-Tenancy

Each tenant has its own subdomain: `{tenant}.<app-domain>`.

- One shared database. Every tenant-owned table has a tenant_id.
- Enforce isolation with PostgreSQL Row-Level Security (ENABLE and
  FORCE), in addition to filtering in the application.
- The application must connect with a role that is not a superuser
  and does not have BYPASSRLS. The POSTGRES_USER created by the
  postgres image is a superuser: do not use it at runtime.
  Migrations run with a separate owner role.
- Set the tenant per transaction, for example with
  set_config('app.tenant_id', $1, true).
- Resolve the tenant from the request host on the server. Never
  trust a tenant id sent by the client.
- A session is valid only on the subdomain of its tenant. Use
  host-only cookies.
- Every tenant-owned feature needs a test proving that one tenant
  cannot read or change another tenant's data.

## Technology Stack

Frontend:
- React
- Vite
- TypeScript

Backend:
- NestJS
- TypeScript
- ESM modules

Database:
- PostgreSQL 18
- Drizzle ORM
- Drizzle Kit
- node-postgres

Infrastructure:
- Node.js 24 LTS
- npm
- Docker Engine
- Docker Compose
- WSL 2 / Ubuntu
- Portainer for local Docker management
- Mailpit for development email testing
- Coolify for production deployment

Version Control:
- Git
- GitHub private organization repository

## Project Structure

- frontend/ - React frontend
- backend/ - NestJS backend
- compose.yaml - Local development environment
- .env - Local environment variables (not committed)
- .gitignore - Git exclusion rules
- CLAUDE.md - Project-level development instructions

Review existing AGENTS.md and CLAUDE.md files in subdirectories
before modifying their respective components.

## Development Environment

Run application services through Docker Compose.

Do not require Node.js or PostgreSQL to be installed directly
on Windows or WSL.

Use the existing Compose services:

- frontend: port 5173
- backend: port 3000
- postgres: port 5432
- mailpit: SMTP port 1025, web interface port 8025

Use Docker Compose commands to execute npm commands,
database migrations, tests and other development tasks.

Maintain frontend and backend hot reload.

Keep source files in the WSL Linux filesystem.

## API Conventions

All backend REST API endpoints use the /api prefix.

The frontend uses relative API URLs, for example:

fetch('/api/events')

Do not hardcode localhost addresses in frontend application code.

During development, the Vite proxy forwards /api requests
to http://backend:3000.

In production, equivalent routing must be provided through
the production reverse proxy.

Validate incoming API requests and handle errors consistently.

## Database Rules

Use PostgreSQL 18 and Drizzle ORM.

Use Drizzle Kit to create and manage database migrations.

Use the database credentials supplied through environment
variables.

The PostgreSQL hostname inside Docker is postgres.

Database schema design must follow the approved functional
specifications.

Commit database schema definitions and migration files to Git.

Prefer generated and reviewed SQL migrations over direct
schema synchronization.

Never delete, reset or overwrite existing database data
without explicit approval.

Never execute database migrations against production
without explicit authorization.

## Email

Use Mailpit for development email testing.

The internal SMTP hostname is mailpit.
The internal SMTP port is 1025.

Use a separately configured SMTP provider in production.

Never send real emails during local development tests.

## Git Workflow

The main branch is protected.

Create a feature branch for each task or feature.

Use descriptive commit messages.

All changes to main should be submitted through a
Pull Request and reviewed by another developer.

Do not push directly to main, bypass branch protection,
push commits or merge Pull Requests without explicit
authorization from the user.

Do not overwrite another developer's changes.

## Security

Never commit passwords, API keys, access tokens,
private SSH keys or production credentials.

Never commit .env files.

Do not print or expose secrets in logs or responses.

Use environment variables for sensitive configuration.

Do not expose database ports or internal services publicly
in production.

Do not disable security controls without explicit approval.

## Code Quality

Use TypeScript strict mode.

Follow existing project conventions.

Keep application components modular and maintainable.

Avoid unnecessary dependencies.

Include package-lock.json files in version control.

Review new dependencies before adding them.

Write appropriate automated tests for new functionality.

Run relevant tests, lint checks and builds before reporting
that a task is complete.

## Production Deployment

Production deployment will be managed through Coolify
on a Linux VPS.

Maintain separate development and production configurations.

Do not use development servers or Mailpit in production.

Do not modify production infrastructure or trigger
deployments without explicit authorization.

Production database data must be persistent and backed up.

## AI Development Workflow

Before implementing a feature:

1. Review the functional specifications.
2. Inspect the existing code and project instructions.
3. Identify affected components and dependencies.
4. Clarify important uncertainties.
5. Implement the requested functionality.
6. Run appropriate tests.
7. Report implemented changes and any outstanding issues.

Do not introduce unrelated functionality.

Do not perform destructive actions without explicit approval.

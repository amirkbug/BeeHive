# BeeHive — Backend

The BeeHive backend is a Django REST API responsible for authentication, user settings, data-source management, provider communication, analytics, and dashboard data.

For the product overview and full project context, see the [root README](../README.md).

## Technology stack

- **Python 3.12**
- **Django**
- **Django REST Framework**
- **SimpleJWT** — JWT-based authentication.
- **PostgreSQL** — relational database.
- **Redis** — caching.
- **Fernet / `cryptography`** — encryption of data-source provider configuration.
- **drf-yasg** — Swagger and ReDoc API documentation.
- **Gunicorn** — WSGI application server.
- **Nginx** — reverse proxy and static/media serving.
- **Docker and Docker Compose** — containerized services.

## Application modules

The backend is divided into Django apps by responsibility:

| App | Responsibility |
|---|---|
| `accounts` | Custom user model, authentication, and account-related flows |
| `data` | Data-source records, provider configuration, and provider integrations |
| `analytics` | Selected data-source analytics and period-based data retrieval |
| `dashboard` | Dashboard-related KPI functionality |
| `user_settings` | General, notification, and customization preferences |
| `core` | Project configuration, URL routing, and shared infrastructure |

## Core functionality

### Authentication and account security

- Custom email-based user model; email is used as the login identifier.
- Signup, login, logout, and refresh-token flows.
- Password change and account recovery/verification endpoints.
- JWT authentication using SimpleJWT.
- Refresh tokens are delivered through an HttpOnly cookie.
- CSRF protection is applied to relevant authentication endpoints.

The frontend receives the access token in the API response and keeps it in memory. The refresh token is not exposed to frontend JavaScript because it is stored in an HttpOnly cookie.

### Data-source management

The data layer supports creating and managing user-owned data-source records. A data source stores its display name, provider type, icon, and provider configuration.

Provider configuration is encrypted before being saved to the database using Fernet-based encryption. The encryption key is supplied through the `DATA_SOURCE_ENCRYPTION_KEY` environment variable.

### Provider integrations

Provider adapters currently exist for:

- Shopify
- PostgreSQL
- HubSpot
- Google Analytics
- Salesforce
- Custom API

Salesforce is implemented in the backend provider-dispatch flow, but it has not yet been verified by the project owner. The other integrations are reported as working, although provider credentials, permissions, API changes, and account-specific configuration can affect results.

### Analytics

The analytics API retrieves data for a selected data source owned by the authenticated user. It supports period-based retrieval and provides current-period and previous-period data for dashboard comparison.

The supported period values include:

- `daily`
- `weekly`
- `monthly`
- `yearly`

The default period is weekly when no period is supplied to the relevant endpoint.

### KPI and dashboard data

KPI records are associated with users and can optionally be associated with a data source. KPI configuration includes presentation and interpretation fields such as title, icon, trend direction, number format, caption, and target configuration.

### User settings

The user-settings module provides:

- General profile and appearance preferences.
- Notification preference flags.
- KPI color customization.
- Chart color customization.
- Synchronization preference.
- Language preference storage.

The language preference is persisted, but the application does not yet implement full localization.

## Repository structure

A simplified view of the backend structure:

```text
backend/
├── accounts/
├── analytics/
├── dashboard/
├── data/
│   └── providers/
├── user_settings/
├── core/
├── Dockerfile
├── docker-compose.yaml
├── docker-compose-production.yaml
├── .env.example
└── requirements.txt
```

The exact internal file layout may evolve as development continues.

## Requirements

For the Docker-based setup:

- Docker Engine or Docker Desktop.
- Docker Compose plugin.
- Git.

For running Django commands outside the container, install Python 3.12 and the dependencies listed in `requirements.txt`.

## Environment configuration

An example environment file is already included at:

```text
backend/.env.example
```

Create your local environment file:

```bash
cp .env.example .env
```

Review every value and replace placeholders before starting the application. Never commit `.env` or real provider credentials.

The configuration includes values for the database, Django security, allowed hosts/origins, and data-source encryption. Common settings include:

```dotenv
SECRET_KEY=replace-with-a-strong-secret
DEBUG=False

DB_NAME=beehive
DB_USER=beehive
DB_PASSWORD=replace-with-a-strong-password
DB_HOST=db
DB_PORT=5432

DATA_SOURCE_ENCRYPTION_KEY=replace-with-a-valid-fernet-key
```

Use the complete `.env.example` as the source of truth for the variables required by the current checkout. Do not remove variables simply because they are not shown in this abbreviated example.

### Generate a Fernet encryption key

The `DATA_SOURCE_ENCRYPTION_KEY` must be a valid Fernet key. Generate one with:

```bash
python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
```

Keep this key secure and persistent. If it is lost or changed, previously encrypted provider configurations may no longer be decryptable.

## Run with Docker Compose

The production Compose configuration is:

```text
docker-compose-production.yaml
```

From the backend directory, build and start the services:

```bash
docker compose -f docker-compose-production.yaml up -d --build
```

Apply database migrations:

```bash
docker compose -f docker-compose-production.yaml exec backend python manage.py migrate
```

Check service status:

```bash
docker compose -f docker-compose-production.yaml ps
```

View backend logs:

```bash
docker compose -f docker-compose-production.yaml logs -f backend
```

The production Compose stack is configured around the backend application, PostgreSQL, Redis, and Nginx. Use the actual service names in the Compose file if they differ in your checkout.

### Stop the stack

```bash
docker compose -f docker-compose-production.yaml down
```

To remove persistent database volumes as well, Docker Compose supports `-v`; use it only if you intentionally want to delete the stored database data.

## Development Compose configuration

The repository also includes a development Compose file:

```text
docker-compose.yaml
```

Inspect this file before using it. Its service configuration and networking assumptions may differ from the production Compose stack. In particular, a development setup may use an externally running PostgreSQL instance rather than the PostgreSQL service defined in the production stack.

## API documentation

The project exposes API documentation through `drf-yasg`:

- Swagger UI: `/swagger/`
- ReDoc: `/redoc/`

With the local Nginx service listening on port 80, the default URLs are:

```text
http://localhost/swagger/
http://localhost/redoc/
```

If you expose the backend through another host or port, use that base URL instead.

## Caching and synchronization

Redis is used for caching data-source results. Cached data is associated with the user and data-source identity so that one user's cached results are not treated as another user's data.

Synchronization preferences are stored in user settings and are used by the data-source synchronization flow. Exact refresh behavior depends on the configured frequency and the current implementation.

## Security considerations

- Use a strong, unique Django `SECRET_KEY`.
- Keep `DEBUG=False` in production.
- Set `ALLOWED_HOSTS` to the hosts that should serve the application.
- Configure CORS and CSRF trusted origins for the actual deployment domains.
- Never commit `.env`, provider credentials, or encryption keys.
- Keep `DATA_SOURCE_ENCRYPTION_KEY` stable and backed up securely.
- Use HTTPS for public deployments.
- Review database backups, access control, and secret rotation before production use.

Encrypting provider configuration at rest does not imply that every database field is encrypted. Apply transport security and infrastructure-level protections separately.

## Troubleshooting

### Database connection errors

- Confirm that the PostgreSQL service is running.
- Check `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`.
- When running inside Docker Compose, use the database service name as the hostname where appropriate (for example, `db`), not `localhost`.

### Provider connection errors

- Verify provider credentials and API permissions.
- Confirm that the provider configuration matches the expected format.
- Check backend logs for provider-specific errors.
- Remember that third-party API behavior and access scopes can change.

### Encrypted configuration cannot be read

Confirm that `DATA_SOURCE_ENCRYPTION_KEY` is the same key used to encrypt the stored configuration. Do not generate a new key as a troubleshooting shortcut against an existing database.

## Current status

BeeHive is actively being developed. The backend and provider integrations may receive changes, and some edge cases may not yet be covered. Salesforce is implemented but has not yet been verified by the project owner.

---

**Copyright © 2026 NONETOAST. All rights reserved.**  
This backend source is not released under an open-source license. See the repository's [`COPYRIGHT.md`](../COPYRIGHT.md).


<div align="center">

<img src="https://github.com/user-attachments/assets/f47fc894-9b40-4c4c-8f96-9d7dd6bc31d2" alt="BeeHive logo" width="180" />


# BeeHive

### A unified analytics dashboard for your business data.

Connect your data sources, monitor key performance indicators, and explore your business performance through a customizable dashboard.

<img width="980" height="293" alt="logo-BeeHive-croped" src="https://github.com/user-attachments/assets/f15fab26-52d4-49c1-b5ee-7324d2f119b8" />

[![Frontend](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react&logoColor=black)](frontend/)
[![Backend](https://img.shields.io/badge/Backend-Django-092E20?logo=django)](backend/)
[![Database](https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Cache](https://img.shields.io/badge/Cache-Redis-DC382D?logo=redis&logoColor=white)](https://redis.io/)
[![Containerized](https://img.shields.io/badge/Deployment-Docker-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)

</div>

---



## Overview


BeeHive is a business analytics dashboard designed to bring information from multiple data sources into one workspace. It provides configurable KPI cards, data visualizations, and account-level settings so users can monitor important metrics without switching between several provider dashboards.

The project is under active development. Features, integrations, and interface details may change, and some bugs or incomplete areas are expected.

> **Development status:** BeeHive is not yet a finished production product. There is currently no hosted live instance; run it locally to explore the application.

## Preview

### Product thumbnail

<img width="1280" height="720" alt="BeeHive product thumbnail" src="https://github.com/user-attachments/assets/8f20e12e-e56c-47f0-9ea9-4a5702308354" />

### First-time experience


<img width="2559" height="1269" alt="BeeHive first look" src="https://github.com/user-attachments/assets/e3a7a7bd-15c9-442c-bd5d-8408d5821413" />

### Application screenshots

The screenshots below are intended to show the actual application interface and implemented interactions.

<details>
<summary><strong>Authentication</strong></summary>

#### Login — Dark Mode

<img width="2559" height="1269" alt="Login screen" src="https://github.com/user-attachments/assets/62fad40b-141f-42b4-ad81-c5eaae14c673" />

#### Sign up — Dark Mode

<img width="2559" height="1268" alt="Sign up screen" src="https://github.com/user-attachments/assets/0a5de245-4be3-4087-8bae-7fe6d8801bbe" />


#### Change password — Light Mode

<img width="2559" height="1270" alt="Change password screen" src="https://github.com/user-attachments/assets/aa8d4c1d-cf56-41fb-8331-643807c365c5" />


</details>

<details>
<summary><strong>Dashboard and analytics</strong></summary>

#### Dashboard — Light Mode

<img width="2559" height="1269" alt="Dashboard in light mode" src="https://github.com/user-attachments/assets/5542c2b0-bd89-4b49-a670-632d3e3cf57a" />


#### Dashboard — Dark Mode

<img width="2559" height="1269" alt="Dashboard in dark mode" src="https://github.com/user-attachments/assets/71219dfd-e27f-4fab-8b50-03c5474c6866" />



#### Charts

<img width="2559" height="1268" alt="Analytics charts" src="https://github.com/user-attachments/assets/649837bd-d4ca-4802-9dbc-8326b0682104" />

</details>

<details>
<summary><strong>Data sources</strong></summary>

#### Data sources overview

<img width="2559" height="1268" alt="Data sources and selected data source" src="https://github.com/user-attachments/assets/deebda37-90eb-4654-be57-1dcfe25d0e9b" />

</details>

<details>
<summary><strong>User settings</strong></summary>

#### General settings

<img width="2559" height="1269" alt="General settings" src="https://github.com/user-attachments/assets/f82280b4-50cb-45cb-adc5-fed13707a99a" />


#### Notification settings

<img width="2559" height="1270" alt="Notification settings" src="https://github.com/user-attachments/assets/98b0460e-0cfc-49a2-9bfb-4ecc51339edd" />


#### Customization settings

<img width="2559" height="1268" alt="Customization settings" src="https://github.com/user-attachments/assets/5cf14325-054c-4740-a044-e9574ceee477" />


</details>

## Features

### Dashboard and KPI management

- A central dashboard for business metrics.
- Configurable KPI cards with user-defined titles, icons, number formats, captions, and targets.
- KPI status presentation using success, warning, and destructive states.
- Dashboard visualizations for different data presentation needs.
- Light and dark dashboard themes.

### Analytics and charts

- Analytics based on a selected data source.
- Current-period and previous-period data comparison.
- Support for daily, weekly, monthly, and yearly reporting periods where supported by the analytics flow.
- Multiple chart formats, including bar, line, area, pie, doughnut, and scatter charts.
- Customizable chart and KPI colors.

### Data source management

- Create, view, update, and delete data source connections.
- Select a data source to drive the dashboard's analytics.
- Search and sort data sources.
- Configure data synchronization preferences.
- Provider configuration is encrypted before it is stored in the database.

### Account and user settings

- Email-based account authentication.
- Signup, login, logout, password change, and account recovery/verification flows implemented by the backend.
- General profile and appearance settings.
- Notification preferences.
- Customization presets and color settings.
- Language preference storage. The interface is currently English-only; selecting another language does not yet translate the application.

### Interface and experience

- Desktop and tablet layouts are the primary supported experience.
- Some mobile layouts adapt to smaller screens, but mobile responsiveness is not yet complete and visual or layout issues may occur.
- Authentication screens use a dark appearance, the change-password screen uses a light appearance, the dashboard supports both themes, and several analytics/data-source areas use a dark appearance.

## Data source integrations

The backend currently contains provider adapters for the following integrations:

| Provider | Implementation status |
|---|---|
| Shopify | Implemented; reported working |
| PostgreSQL | Implemented; reported working |
| HubSpot | Implemented; reported working |
| Google Analytics | Implemented; reported working |
| Custom API | Implemented; reported working |
| Salesforce | Implemented; not yet verified by the project owner |

Integration availability can depend on provider credentials, API permissions, account configuration, and provider-side changes. The presence of an adapter does not guarantee that every account configuration will work without adjustment.

## Frontend-only demo

A standalone frontend demo is available at a specific repository commit. It does not require the Django backend.

**Demo commit:** [`58e2af2c5557bdb47034eb6c269ee56425d42743`](https://github.com/amirkbug/BeeHive/commit/58e2af2c5557bdb47034eb6c269ee56425d42743)

```bash
git clone https://github.com/amirkbug/BeeHive.git
cd BeeHive
git checkout 58e2af2c5557bdb47034eb6c269ee56425d42743
cd frontend
npm install
npm run dev
```

This demo uses demonstration data. You can explore the available frontend interactions, including adding and deleting demo items, but it does not connect to real provider accounts or persist real business data.

The checkout places Git in detached `HEAD` state. To return to your previous branch:

```bash
git switch -
```

For the full application, use the repository's current default branch and follow the frontend and backend setup instructions below.

## Technology stack

### Frontend

- React 19
- Vite
- React Router
- Tailwind CSS v4
- TanStack Query v5
- Redux Toolkit
- Axios
- Recharts
- Motion
- `react-hot-toast`
- Solar icon set

### Backend and infrastructure

- Python 3.12
- Django
- Django REST Framework
- SimpleJWT
- PostgreSQL
- Redis
- Fernet-based encryption for data source configuration
- Docker and Docker Compose
- Nginx
- Gunicorn

See the dedicated documentation for implementation details:

- [Frontend documentation](frontend/README.md)
- [Backend documentation](backend/README.md)

## Getting started

### Requirements

For the full application, install:

- Git
- Node.js and npm
- Docker Engine or Docker Desktop with the Compose plugin

The backend is containerized. PostgreSQL and Redis are provided by the production Compose configuration. Provider integrations require credentials from the relevant services.

### 1. Clone the repository

```bash
git clone https://github.com/amirkbug/BeeHive.git
cd BeeHive
```

### 2. Configure and start the backend

Read the [backend setup guide](backend/README.md). In summary:

1. Configure `backend/.env` using the existing `backend/.env.example`.
2. Review the environment values, allowed hosts, and trusted origins for your local environment.
3. Start the production Compose stack from the backend directory.
4. Apply database migrations.

```bash
cd backend
cp .env.example .env
```

Edit `.env` before starting the services. Do not commit this file.

```bash
docker compose -f docker-compose-production.yaml up -d --build
docker compose -f docker-compose-production.yaml exec backend python manage.py migrate
```

If the Compose configuration or service names have changed in your checkout, use the names defined in that file. The backend guide contains further configuration notes.

### 3. Configure and start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend development proxy currently contains a project-specific backend target. Before local integration testing, check `vite.config.js` and update the `/api` proxy target to the address where your backend is reachable.

### 4. API documentation

When the backend is running, the API documentation is available at:

- Swagger UI: `http://localhost/swagger/`
- ReDoc: `http://localhost/redoc/`

The actual host and port depend on your local deployment configuration.

## Project structure

```text
BeeHive/
├── frontend/
│   ├── src/
│   └── README.md
├── backend/
│   ├── accounts/
│   ├── analytics/
│   ├── dashboard/
│   ├── data/
│   ├── user_settings/
│   ├── core/
│   └── README.md
└── README.md
```

The frontend is organized around feature-oriented modules. The backend separates authentication, analytics, dashboard, data-source, and user-settings responsibilities into Django apps.

## Security notes

- Keep `.env` files and provider credentials out of version control.
- Use a unique Django `SECRET_KEY` and a valid `DATA_SOURCE_ENCRYPTION_KEY`.
- Configure `ALLOWED_HOSTS`, CORS origins, and CSRF trusted origins for the environment in which you run the application.
- Provider configuration is encrypted before database storage. This does not mean every database field or all application traffic is automatically encrypted.
- Use HTTPS and production-grade secrets management before exposing an instance to the public internet.

## Current limitations and roadmap

BeeHive is evolving. Known limitations and planned areas of work include:

- Completing and refining mobile layouts.
- Implementing actual interface localization and translations.
- Further testing and hardening provider integrations, including Salesforce.
- Improving dashboard customization and analytics capabilities.
- Refining user experience, accessibility, and performance.
- Adding further data integrations and product features.

The language preference is currently stored as a user setting, but full internationalization has not been implemented. The current interface is English-only.

## Feedback

Feedback and bug reports are welcome through the repository's GitHub Issues. Please include clear reproduction steps, the affected area, and relevant environment details.

This repository is maintained as a project showcase. Pull requests and external code contributions are not being accepted.

## License and copyright

**Copyright © 2026 NONETOAST. All rights reserved.**

This repository is publicly viewable on GitHub, but it is not released under an open-source license. No permission is granted to copy, modify, distribute, sublicense, or create derivative works from this code, except where applicable law or GitHub's platform terms provide otherwise. See [`COPYRIGHT.md`](COPYRIGHT.md) for the full notice.

---

<div align="center">

**BeeHive** — Built under the **NONETOAST** brand.

</div>

# BeeHive — Frontend

The BeeHive frontend is a React-based analytics dashboard. It provides the application interface for account access, dashboard metrics, data-source management, analytics visualizations, and user preferences.

For the product overview, screenshots, integration list, and project status, see the [root README](../README.md).

## Technology stack

- **React 19** — component-based UI.
- **Vite** — development server and build tooling.
- **React Router** — client-side routing.
- **Tailwind CSS v4** — utility-first styling.
- **TanStack Query v5** — server-state fetching, caching, and mutations.
- **Redux Toolkit** — client-side application state.
- **Axios** — HTTP client and API communication.
- **Recharts** — dashboard and analytics charts.
- **Motion** — interface animation.
- **react-hot-toast** — toast notifications.
- **Solar icons** — interface iconography.

## Features

### Authentication

- Login and signup interfaces.
- Email-based authentication flow.
- Access-token handling in the frontend.
- Refresh flow coordinated through the backend's HttpOnly refresh-token cookie.
- Logout and password-management interfaces.

The frontend does not persist the access token in `localStorage`. The application keeps it in its in-memory token store, while the refresh token is managed by the backend through an HttpOnly cookie.

### Dashboard

- KPI cards with configurable presentation.
- Charts driven by the selected data source.
- Current-period and previous-period comparisons.
- Light and dark dashboard modes.
- Empty and error states for missing or unavailable data.

### KPI management

KPI cards support configurable presentation, including titles, icons, number formats, captions, targets, and status colors. The available data and status depend on the backend response and the selected data source.

### Data sources

- Create, update, view, and delete data sources.
- Select a source for dashboard analytics.
- Search and sort the source list.
- Configure synchronization preferences.
- Display provider-specific status and error feedback.

### User settings

- General profile and appearance preferences.
- Notification preferences.
- KPI and chart color customization.
- Password management.
- Language preference storage.

The language selector currently stores a preference; actual translated interface content has not yet been implemented. The current UI is English-only.

## Screenshots

Replace the image placeholders with the corresponding image paths when organizing the repository's documentation assets.

### Authentication

<img width="2559" height="1269" alt="Login screen" src="https://github.com/user-attachments/assets/62fad40b-141f-42b4-ad81-c5eaae14c673" />

<img width="2559" height="1268" alt="Sign up screen" src="https://github.com/user-attachments/assets/0a5de245-4be3-4087-8bae-7fe6d8801bbe" />

<img width="2559" height="1270" alt="Change password screen" src="https://github.com/user-attachments/assets/aa8d4c1d-cf56-41fb-8331-643807c365c5" />

### Dashboard and analytics

<img width="2559" height="1269" alt="Dashboard in light mode" src="https://github.com/user-attachments/assets/5542c2b0-bd89-4b49-a670-632d3e3cf57a" />

<img width="2559" height="1269" alt="Dashboard in dark mode" src="https://github.com/user-attachments/assets/71219dfd-e27f-4fab-8b50-03c5474c6866" />

<img width="2559" height="1268" alt="Analytics charts" src="https://github.com/user-attachments/assets/649837bd-d4ca-4802-9dbc-8326b0682104" />

### Data sources

<img width="2559" height="1268" alt="Data sources and selected data source" src="https://github.com/user-attachments/assets/deebda37-90eb-4654-be57-1dcfe25d0e9b" />

### Settings

<img width="2559" height="1269" alt="General settings" src="https://github.com/user-attachments/assets/f82280b4-50cb-45cb-adc5-fed13707a99a" />

<img width="2559" height="1270" alt="Notification settings" src="https://github.com/user-attachments/assets/98b0460e-0cfc-49a2-9bfb-4ecc51339edd" />

<img width="2559" height="1268" alt="Customization settings" src="https://github.com/user-attachments/assets/5cf14325-054c-4740-a044-e9574ceee477" />

## Requirements

- Node.js (use a current LTS release).
- npm.
- A running BeeHive backend for live API functionality.

## Installation

From the repository root:

```bash
cd frontend
npm install
```

## Development

```bash
npm run dev
```

Vite prints the local development URL in the terminal after startup.

### Backend API proxy

The current `vite.config.js` contains a project-specific target for the `/api` development proxy. Before connecting this frontend to a backend running on your own machine, inspect the proxy configuration and change its target to the reachable backend address.

Do not assume that the default proxy target will match your network or local Docker setup.

## Frontend-only demo

You can run the frontend demo without starting the backend by checking out the dedicated demo commit:

```bash
git checkout 58e2af2c5557bdb47034eb6c269ee56425d42743
cd frontend
npm install
npm run dev
```

The demo uses mock/demo data. It is intended for exploring the frontend and its available interactions, not for connecting real provider accounts or storing real business data.

To return to the branch you were previously using:

```bash
git switch -
```

## State and data flow

The frontend uses two complementary state-management approaches:

- **TanStack Query** manages server state: API requests, caching, mutations, and query invalidation.
- **Redux Toolkit** manages client-side state that needs to be shared across application features, such as selected data-source and UI settings.

Axios is used for API requests. Authentication refresh requests are coordinated so concurrent unauthorized requests do not independently trigger multiple refresh operations.

## Responsive behavior and themes

Desktop and tablet layouts are the primary supported layouts. Some components adapt to mobile screens, but mobile support is incomplete and visual or layout issues may occur.

Theme usage is not uniform across every page:

- Login and signup use a dark appearance.
- Change password uses a light appearance.
- The dashboard supports light and dark modes.
- Analytics and data-source areas use a dark appearance.
- Most other settings pages use a light appearance.

## Production build

```bash
npm run build
```

Preview the generated production build locally:

```bash
npm run preview
```

Refer to `package.json` for the exact scripts available in the checked-out version.

## Known limitations

- The application interface is currently English-only.
- The language preference is stored, but full localization is not implemented.
- Mobile responsiveness is still being refined.
- The frontend requires a correctly configured backend for live account, data-source, and analytics functionality.
- The standalone demo uses demonstration data and is not connected to provider services.

## Related documentation

- [Main project README](../README.md)
- [Backend README](../backend/README.md)

---

**Copyright © 2026 NONETOAST. All rights reserved.**  
This frontend source is not released under an open-source license. See the repository's [`COPYRIGHT.md`](../COPYRIGHT.md).

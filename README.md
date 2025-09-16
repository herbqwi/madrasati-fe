## Madrasati

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=000&labelColor=fff)](https://react.dev) [![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=fff)](https://vitejs.dev) [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=fff)](https://www.typescriptlang.org/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=fff)](https://tailwindcss.com) [![TanStack Router](https://img.shields.io/badge/TanStack%20Router-v1-FF6A00)](https://tanstack.com/router) [![Zustand](https://img.shields.io/badge/Zustand-Store-0A0A0A)](https://github.com/pmndrs/zustand)

A modern, fast, and fully-typed React application for managing students, classes, grades, attendance, assignments, and more. Built with Vite, TanStack Router and Query, Tailwind CSS v4, shadcn/ui, i18next, and Zustand.

### Quickstart

1. Install dependencies

```bash
bun install
```

2. Configure environment variables in a new `.env` at the project root

```bash
VITE_TRPC_API_BASE_URL=http://localhost:4000
```

3. Start the dev server

```bash
bun run dev
```

Open `http://localhost:3000` in your browser.

### Testing, Linting, Formatting

- **Run tests**: `npm run test`
- **Lint**: `npm run lint` and auto-fix with `npm run lint:fix`
- **Format**: `npm run prettier:check` or `npm run prettier:fix`


### Internationalization (i18n)

- Configured in `src/i18n.ts` with `i18next`, `i18next-browser-languagedetector`, and `i18next-http-backend`.
- Default language is Arabic (`ar`); English (`en`) is also supported.
- Translations are loaded from `/public/locales/{lng}/{ns}.json`.
- Detection order: querystring → cookie → localStorage → navigator.

### UI & Theming

- Tailwind CSS v4 with a theme provider (`src/components/ui/theme-provider.tsx`).
- Add new shadcn/ui components using the latest CLI:

```bash
pnpx shadcn@latest add button
```

### Project Structure

```txt
src/
  api/                # Axios instances and API requests
  components/
    core/             # App shell (header, sidebar, layout, providers)
    common/           # Reusable UI (buttons, inputs, icons, form, etc.)
    pages/            # Page-specific components organized by route
  constants/          # Route-scoped constants mirroring components/hooks
  hooks/              # Route-scoped hooks mirroring components
  pages/              # Additional page exports (if any)
  routes/             # File-based routes (TanStack Router)
  schemas/            # Zod schemas
  stores/             # Zustand stores
  utils/              # Utilities and helpers
  i18n.ts             # i18next configuration
  main.tsx            # App entry
```
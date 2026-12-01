# Repository Guidelines

## Project Structure & Module Organization

This repository is a single-page React application built with Vite and TypeScript. `src/main.tsx` mounts the app, and `src/App.tsx` coordinates the page sections and shared state. Reusable page sections and dialogs live in `src/components/`; service and lead seed data lives in `src/data/servicesData.ts`; shared TypeScript interfaces are in `src/types/index.ts`. Global styles are in `src/index.css`, and local image assets are under `src/assets/images/`. Root files contain the Vite, TypeScript, and HTML configuration. There is no dedicated test directory currently.

## Build, Test, and Development Commands

- `pnpm install` installs dependencies and updates `pnpm-lock.yaml` when the manifest changes.
- `pnpm run dev` starts the Vite development server on port 3000.
- `pnpm run build` creates the production bundle in `dist/`.
- `pnpm run preview` serves the production bundle locally for review.
- `pnpm run lint` runs TypeScript type checking with `tsc --noEmit`; it does not modify files.

No test runner or test script is configured yet. Run `pnpm run lint` and `pnpm run build` to check changes before submitting.

## Coding Style & Naming Conventions

Use the existing TypeScript/TSX style: two-space indentation, single-quoted imports and strings, semicolons, and trailing commas in multiline structures. Name React components and component files in `PascalCase` (for example, `ContactForm.tsx`); use `camelCase` for functions and variables, and descriptive `camelCase` names for data fields. Keep shared domain types in `src/types/` and static service content in `src/data/`. Use the `@/` alias for root-relative imports where it improves clarity; existing relative imports are also common.

## Testing Guidelines

There is no automated test framework or coverage requirement in this repository. For changes, run the type check and production build. Manually review affected flows in `pnpm run dev`, especially quote calculation, contact submission, scheduling, and responsive page sections when those areas change.

## Commit & Pull Request Guidelines

The Git history uses short Conventional Commit-style subjects, such as `feat: initialize project structure and base app`. Continue with prefixes like `feat:`, `fix:`, or `docs:` and keep the subject focused. Pull requests should explain the user-visible change, list validation commands and results, link a related issue when available, and include screenshots for visual changes.

## Security & Configuration

Use `.env.example` as the reference for `GEMINI_API_KEY` and `APP_URL`. Put local values in an ignored `.env` file, never commit secrets, and do not expose private API keys in browser-delivered code.

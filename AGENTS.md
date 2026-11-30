<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Layout
- Single npm package. App Router lives in `src/app` (not root `app/`), with `src/components/` and `src/lib/`; `@/*` maps to `./src/*` via `jsconfig.json`. README's `app/page.js` is stale — edit `src/app/page.js`.
- JavaScript/JSX only (no `tsconfig.json`); `components.json` sets `tsx: false`, so shadcn components are `.jsx`.

## Commands
- Use npm: `package-lock.json` is the only lockfile; the README's yarn/pnpm/bun alternatives would create new locks.
- `npm run dev`, `npm run build`, `npm run start`, `npm run lint`. No test/typecheck scripts and no CI workflows; verify with `npm run lint` then `npm run build`.
- `npm run lint` runs bare ESLint 9 with the flat `eslint.config.mjs` (`next/core-web-vitals`); for one file use `npx eslint <path>`.

## Next.js 16 config that changes how you write code (`next.config.mjs`)
- `cacheComponents: true` + `partialPrefetching: true`: data is dynamic by default, so opt into caching with `'use cache'`; request-dependent reads (`cookies()`, `searchParams`, `useSearchParams`, etc.) need `Suspense` boundaries. Do not add `runtime` segment exports (even `'nodejs'`) or `experimental.ppr` (removed). Details: `node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js/cacheComponents.md`.
- `reactCompiler: true`: skip manual `useMemo`/`useCallback` memoization.
- `experimental.agentFeedback: true`: `next dev` may add/repair a separate `<!-- BEGIN:nextjs-agent-feedback -->` managed block in this file; never hand-edit managed blocks.

## Styling and UI
- Tailwind v4 is CSS-first: tokens and the `.dark` class variant live in `src/app/globals.css` (`tailwindcss`, `shadcn/tailwind.css`, `tw-animate-css` imports); there is no `tailwind.config.*`, and dark mode is not `prefers-color-scheme`. CSS is processed by the `@tailwindcss/turbopack` loader set in `next.config.mjs`.
- shadcn v4 (`components.json`, style `base-nova`): add with `npx shadcn add <component>`; components land in `src/components/ui/` as `.jsx`, use `@base-ui/react` primitives (not Radix), and get `cn` from the `cn` npm package (re-exported by `src/lib/utils.js`). The CLI requires Node >= 20.18.1.

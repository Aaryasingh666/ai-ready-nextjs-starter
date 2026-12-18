@AGENTS.md

## Claude-specific notes

- **Wide searches** (`src/app/`, `src/data/`, `src/services/`): use `Explore` subagent — faster, doesn't pollute main context
- **Before writing Next.js code**: read `node_modules/next/dist/docs/` — version-matched, more reliable than training data (see `nextjs-agent-rules` block in `AGENTS.md`)
- **Adding a page**: `npm run gen:page <Name>` — creates `src/app/<name>/page.tsx` (no route registration — file-based routing)
- **Adding CRUD**: `npm run gen:crud <name>` — 9 files: page + types + service + DAL + actions + Tabs/List/CreateForm/EditForm
- **Adding a hook**: `npm run gen:hook <Name>` — creates `src/hooks/use<Name>.ts` with `"use client"`
- **Server/Client boundary questions**: read `docs/conventions.md` → "Server vs Client" section before adding `"use client"`
- **Compiler questions**: read `docs/decisions/002-react-compiler.md` before touching `next.config.ts`
- **API architecture questions**: read `docs/decisions/004-fake-api.md` + `docs/conventions.md` → "API pattern" before modifying `services/`, `data/`, or `actions/`
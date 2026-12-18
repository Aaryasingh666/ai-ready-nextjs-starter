
---

## `docs/decisions/005-plop.md`

**Fixed:** No `App.tsx` route registration (Next.js uses file-based routing), CRUD file count 5 → 9, removed append action, updated generator table.

```markdown
# ADR 005: Plop for code scaffolding

## Status
Accepted

## Context
Hand-writing boilerplate for pages, components, services, and full CRUD modules is
repetitive. More importantly, AI agents benefit from a convention-enforcing
generator: instead of inventing file structure, an agent runs `npm run gen:crud product`
and gets the correct 9-file module.

## Decision
Use [Plop.js](https://plopjs.com) — industry-standard micro-generator — for 5
generators:

| Generator | Command | Creates |
|---|---|---|
| Page | `npm run gen:page <Name>` | `src/app/<kebab-name>/page.tsx` (static metadata + heading) |
| Component | `npm run gen:component` | `src/components/<folder>/<Name>.tsx` (prompts: folder, name, `"use client"` toggle) |
| Service | `npm run gen:service <name>` | `src/services/<plural>.ts` + `src/types/<name>.ts` |
| Hook | `npm run gen:hook <Name>` | `src/hooks/use<Name>.ts` (with `"use client"`) |
| CRUD | `npm run gen:crud <name>` | 9 files: page + types + service + DAL + actions + Tabs + List + CreateForm + EditForm |

Templates live in `generators/templates/`, config in `plopfile.js`.

## Why Plop (not custom scripts)
- Interactive prompts with validation
- Handlebars templates — easy to customize per project
- Multi-file generators (CRUD = 9 files in one command)
- Actively maintained, widely adopted in the React/Next.js ecosystem

## Why NO route auto-registration
Next.js uses **file-based routing** — a page file at `src/app/about/page.tsx`
automatically becomes `/about`. No central route file to update (unlike React
Router's `App.tsx`). This simplifies `gen:page` — one action, one file.

## Special pages blocked
`gen:page` blocks `Home` and `NotFound` — those are special files:
- `src/app/page.tsx` (root route)
- `src/app/not-found.tsx` (404 fallback)

Create them manually.

## Consequences
- **AI agents should prefer `npm run gen:*`** over manual file creation
- Users can edit `generators/templates/*.hbs` to match their preferences
- Not opinionated about folder structure beyond defaults — easy to fork
- If users rename folders, they update `plopfile.js` paths (documented)
- Running `gen:page <Name>` twice adds the file twice — delete before regenerating

## Customization
- **Edit a template**: change `generators/templates/<name>.hbs`
- **Add a generator**: add a `plop.setGenerator(...)` block in `plopfile.js`
- **Change output path**: edit `actions[].path` for that generator

## References
- https://plopjs.com
- Pattern reference: `src/services/users.ts` + `src/data/users.ts` + `src/actions/users.ts`
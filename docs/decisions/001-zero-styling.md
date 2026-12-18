# ADR 001: Zero styling by design

## Status
Accepted

## Context
Starter kits that bundle Tailwind / styled-components force a choice on users who
prefer Bootstrap, CSS Modules, vanilla-extract, or nothing at all. Removing a
pre-bundled styling library costs more time than adding one.

## Decision
Ship no styling library. Users add what they want, documented in README.

## Consequences
- AI agents must **not** add a styling library unless the user explicitly asks.
- Demo pages look bare — that's intentional and documented.
- A minimal CSS reset exists at `src/app/globals.css` — no framework, no design system.
- README "Styling" section links to Tailwind / Bootstrap / CSS Modules official docs.
- If a user adds a styling library, you need to update your `docs/decision/001zero-styling.md` to `docs/decisions/001-styling.md`.
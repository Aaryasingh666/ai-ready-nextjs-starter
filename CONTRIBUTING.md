# Contributing

Thanks for considering a contribution.

## Reporting bugs

Open an issue with:
- What you expected vs what happened
- Steps to reproduce
- Your OS, Node version (`node -v`), and `npm -v`

## Suggesting features

Open an issue with a **use case**, not just a feature request. "I want X because Y" beats "add X".

## Submitting changes

1. Fork and clone
2. Follow **Local setup** below
3. Create a branch: `git checkout -b feat/short-description`
4. Make changes — keep commits focused
5. Run `npm run typecheck && npm run lint && npm run format:check`
6. Open PR with a clear description

## Local setup

```bash
nvm use          # reads .nvmrc (Node 22.13.0)
npm ci
cp .env.example .env
npm run dev
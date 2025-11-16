# Mini Discussion Web App

This is web app version for mini discussion. on this app we can create threads, replies, login, and register.

## Prequisities

- NextJS >= 16
- Tanstack Query >= 5
- Zustand >= 5
- Zod >= 4

## Installation

1. run installation script

```bash
pnpm install
```

2. move env.example to .env

```bash
mv .env.example .env
```

4. set env

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8787
```

5. run project at `http://localhost:3000`

## Deployment Setup

1. setup .env.production

```bash
mv env.example .env.production
```

2. populate the api base url with live version

3. run deployment script

```bash
pnpm run deploy
```

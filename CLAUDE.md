# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Development mode with file watching (tsx watch src/index.ts)
pnpm build        # Compile TypeScript to dist/
pnpm start        # Run compiled output (dist/src/index.js) — requires pnpm build first
```

No tests are configured yet.

## Architecture

This is a TypeScript Node.js project for experimenting with the XRP Ledger (XRPL) via the `xrpl` npm library, connected to the Altnet test network.

**Path aliases** (configured in tsconfig.json and package.json `imports`):
- `#env` → `env.ts` (environment loader & Zod validator)
- `#logger` → `src/logger.ts` (Pino structured logger)
- `#clients/*` → `src/clients/*.client.ts`
- `#schemas/*` → `src/schemas/*.schema.ts`

Note: path aliases drop the `.client` / `.schema` suffix at the call site — e.g., `import XRPLClient from '#clients/xrpl'`.

**Key patterns:**
- `env.ts` (root-level, not inside `src/`) uses Zod to validate `.env` at startup. Process exits on missing/invalid vars. Add new env vars to both `.env` and `src/schemas/env.schema.ts`.
- `src/clients/xrpl.client.ts` exports `await new XRPLClient()` at the module level (top-level await), which constructs the client but does **not** connect. The caller must invoke `.init()` to open the WebSocket connection. See `src/index.ts` for the usage pattern.
- `SERVER_URL` in `.env` points to the Altnet test network WebSocket endpoint.

**Runtime:** `tsx` is used to run TypeScript directly in `dev` mode — no compile step needed. `pnpm start` runs compiled JS and requires `pnpm build` first.

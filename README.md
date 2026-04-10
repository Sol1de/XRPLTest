# Getting Started

TypeScript project for interacting with the **XRP Ledger** blockchain on the **Altnet** test network. It provides a structured base to connect to an XRPL node, validate configuration at startup, and build on top of the ledger whether for transactions, account management, or any other on-chain operation.

## Stack

- **Runtime**: Node.js 20+ with [tsx](https://github.com/privatenumber/tsx)
- **Blockchain**: [xrpl v4](https://js.xrpl.org/) official XRP Ledger JavaScript library
- **Validation**: [Zod](https://zod.dev/) for environment variable schemas
- **Logs**: [Pino](https://getpino.io/) with pretty-print

## Prerequisites

- Node.js 20+
- pnpm

## Installation

```bash
pnpm install
cp .env.example .env
```

Then fill in the values in `.env`.

## Running

```bash
# Development
pnpm dev

# Production
pnpm build && pnpm start
```

## Structure

```
src/
├── clients/    # External service clients
├── schemas/    # Zod validation schemas
└── index.ts    # Entry point
env.ts          # Loads and validates .env at startup
```

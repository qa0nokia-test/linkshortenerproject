# Agent Instructions — Link Shortener Project

This file is the entry point for LLM agent instructions. It defines the coding standards and conventions that all AI agents must follow when working on this codebase.

Detailed instructions are split across focused documents in the `/docs` directory. **Read all relevant docs before making changes.**

## Documentation Index

- [Authentication](docs/auth.md) — Clerk-only auth, protected routes, redirects, modal sign-in/sign-up.
- [UI Components](docs/ui.md) — shadcn/ui only, no custom components, Tailwind for styling.

## Core Principles

1. **Read before writing.** Always read existing files before modifying them.
2. **Minimal changes.** Only change what is necessary. Do not refactor unrelated code.
3. **Follow existing patterns.** Match the conventions already present in the codebase.
4. **No undocumented dependencies.** Do not add packages without a clear reason.
5. **Security first.** Never expose secrets, never trust unvalidated user input.
6. **Consult documentation first.** Always refer to the relevant `.md` files before generating any code.

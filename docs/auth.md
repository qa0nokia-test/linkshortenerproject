# Authentication — Clerk

## Rules

- **Clerk is the only authentication provider.** Do not implement any other auth method (JWT, NextAuth, sessions, etc.).
- Never roll custom auth logic for sign-in, sign-up, session management, or token handling.

## Protected Routes

- `/dashboard` is a protected route. Users **must** be authenticated to access it.
- Use Clerk middleware (`clerkMiddleware` / `authMiddleware`) to enforce this at the edge — do not rely solely on client-side checks.

## Redirects

- If an authenticated user visits `/` (homepage), redirect them to `/dashboard`.
- If an unauthenticated user visits `/dashboard`, redirect them to the sign-in modal.

## Sign In / Sign Up UI

- Always use Clerk's `<SignInButton mode="modal">` and `<SignUpButton mode="modal">`.
- **Never** navigate to a dedicated `/sign-in` or `/sign-up` page — modals only.

## Environment Variables

- Store all Clerk keys in `.env.local` (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`).
- Never commit secret keys to version control.

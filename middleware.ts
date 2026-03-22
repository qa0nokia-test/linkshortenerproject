import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();

  // Unauthenticated user visiting /dashboard → redirect to homepage (sign-in modal)
  if (req.nextUrl.pathname.startsWith("/dashboard") && !userId) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Authenticated user visiting / → redirect to /dashboard
  if (req.nextUrl.pathname === "/" && userId) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }
});

// Run on all routes so Clerk can initialise the session context everywhere.
// Excludes static assets and Next.js internals.
export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};

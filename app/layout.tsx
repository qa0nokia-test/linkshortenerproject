import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ClerkProvider, SignInButton, SignUpButton, Show, UserButton } from "@clerk/nextjs";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LinkShort — Shorten, Share & Track Your Links",
  description:
    "Transform long URLs into clean, shareable short links. Track every click from your personal dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ClerkProvider>
          <header className="flex justify-end items-center p-4">
            <Show when="signed-out">
              <div className="flex items-center space-x-2">
                <SignInButton mode="modal">
                  <button className="h-10 px-3 flex items-center justify-center bg-primary text-primary-foreground rounded-sm whitespace-nowrap hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-ring">
                    Sign in
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button className="h-10 px-3 flex items-center justify-center bg-primary text-primary-foreground rounded-sm whitespace-nowrap hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-ring">
                    Sign up
                  </button>
                </SignUpButton>
              </div>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}

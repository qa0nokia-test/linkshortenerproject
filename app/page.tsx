import { Link2, BarChart2, LayoutDashboard, Zap, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SignUpButton } from "@clerk/nextjs";

const features = [
  {
    icon: Link2,
    title: "Shorten Any URL",
    description:
      "Paste any long, unwieldy URL and instantly get a clean, shareable short link that's easy to remember and share.",
  },
  {
    icon: BarChart2,
    title: "Track Every Click",
    description:
      "Get real-time analytics on every link. See how many times your links are clicked and monitor their performance.",
  },
  {
    icon: LayoutDashboard,
    title: "Manage Your Links",
    description:
      "Your personal dashboard gives you a full view of all your shortened links in one place — edit, delete, or copy them anytime.",
  },
];

const steps = [
  {
    step: "1",
    title: "Create an account",
    description: "Sign up for free in seconds using your email.",
  },
  {
    step: "2",
    title: "Paste your long URL",
    description: "Drop your long link into the dashboard and shorten it instantly.",
  },
  {
    step: "3",
    title: "Share & track",
    description: "Copy your short link, share it anywhere, and watch the clicks roll in.",
  },
];

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      {/* Hero */}
      <section className="flex flex-col items-center gap-6 px-4 pt-24 pb-20 text-center max-w-2xl mx-auto">
        <div className="flex items-center gap-2 rounded-full border bg-muted px-4 py-1.5 text-sm text-muted-foreground">
          <Zap className="size-3.5 text-primary" />
          Fast, free, and secure link shortening
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Shorten links.{" "}
          <span className="text-primary">Track results.</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-lg">
          Transform long, messy URLs into clean, trackable short links in seconds. Share them anywhere and monitor every click from your dashboard.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <SignUpButton mode="modal">
            <Button size="lg" className="gap-2">
              Get started for free <ArrowRight className="size-4" />
            </Button>
          </SignUpButton>
        </div>
      </section>

      {/* Features */}
      <section className="w-full max-w-5xl px-4 pb-20">
        <h2 className="text-center text-2xl font-semibold tracking-tight mb-10">
          Everything you need to manage your links
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardHeader>
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 mb-2">
                  <Icon className="size-5 text-primary" />
                </div>
                <CardTitle>{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="w-full max-w-3xl px-4 pb-24">
        <h2 className="text-center text-2xl font-semibold tracking-tight mb-10">
          How it works
        </h2>
        <div className="flex flex-col sm:flex-row gap-8">
          {steps.map(({ step, title, description }) => (
            <div key={step} className="flex flex-1 flex-col items-center gap-3 text-center">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                {step}
              </div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full max-w-2xl px-4 pb-24 text-center">
        <div className="rounded-2xl border bg-muted/40 px-8 py-12 flex flex-col items-center gap-4">
          <Shield className="size-8 text-primary" />
          <h2 className="text-2xl font-semibold tracking-tight">
            Ready to get started?
          </h2>
          <p className="text-muted-foreground text-sm max-w-md">
            Join thousands of users who trust our platform to shorten, share, and track their links every day.
          </p>
          <SignUpButton mode="modal">
            <Button size="lg" className="mt-2 gap-2">
              Create your free account <ArrowRight className="size-4" />
            </Button>
          </SignUpButton>
        </div>
      </section>
    </main>
  );
}

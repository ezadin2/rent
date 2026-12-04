import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function PageShell({ children, footerVariant = "default" }: { children: ReactNode; footerVariant?: "default" | "home" }) {
  return (
    <div className="flex min-h-dvh min-w-0 flex-col bg-background text-foreground selection:bg-accent/20">
      <SiteHeader compactAtTablet={footerVariant === "home"} />
      <main className="min-w-0 flex-1 break-words">{children}</main>
      <SiteFooter variant={footerVariant} />
    </div>
  );
}

export function PageHeading({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="relative isolate overflow-hidden border-b border-border/80 bg-card">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(110deg,oklch(0.95_0.025_157/0.42),transparent_52%)]"
      />
      <div className="container-page py-11 sm:py-14">
        {eyebrow && (
          <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">{eyebrow}</p>
        )}
        <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}

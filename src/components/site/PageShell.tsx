import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh min-w-0 flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="min-w-0 flex-1 break-words">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHeading({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="relative isolate overflow-hidden border-b border-border/80 bg-card">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(48%_100%_at_92%_0%,oklch(0.535_0.132_168/0.08),transparent_68%),radial-gradient(36%_90%_at_8%_100%,oklch(0.24_0.048_258/0.05),transparent_70%)]"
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

import { Link } from "@tanstack/react-router";
import { LayoutDashboard, LogOut, Menu, ShieldCheck, X } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", en: "Home", am: "መነሻ" },
  { to: "/rentals", en: "Find Rentals", am: "ኪራዮችን ፈልግ" },
  { to: "/categories", en: "Categories", am: "ምድቦች" },
  { to: "/how-it-works", en: "How It Works", am: "አሰራሩ" },
  { to: "/verify", en: "Verify Identity", am: "ማንነት ያረጋግጡ" },
  { to: "/safety", en: "Safety", am: "ደህንነት" },
] as const;

export function LanguageSwitchButton({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useI18n();
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center rounded-xl border border-border/80 bg-muted/60 p-0.5 text-xs font-semibold backdrop-blur-sm",
        compact ? "h-8" : "h-9",
      )}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={cn(
          "rounded-lg px-2.5 py-1 transition-all duration-150",
          lang === "en" ? "bg-card text-accent shadow-xs" : "text-muted-foreground hover:text-foreground",
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("am")}
        aria-pressed={lang === "am"}
        className={cn(
          "rounded-lg px-2.5 py-1 transition-all duration-150",
          lang === "am" ? "bg-card text-accent shadow-xs" : "text-muted-foreground hover:text-foreground",
        )}
      >
        አማ
      </button>
    </div>
  );
}

export function Logo({ inverse = false }: { inverse?: boolean }) {
  const { tr } = useI18n();
  return (
    <Link
      to="/"
      className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl transition-opacity duration-150 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={tr("FaydaRent home", "ፋይዳሬንት መነሻ")}
      title={tr("Go to homepage", "ወደ መነሻ ገጽ ይሂዱ")}
    >
      <span className={cn("grid h-8.5 w-8.5 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm ring-1 ring-inset ring-white/10", inverse && "bg-primary-foreground text-primary")}>
        <ShieldCheck className={cn("h-[18px] w-[18px]", inverse ? "text-primary" : "text-accent")} strokeWidth={1.85} />
      </span>
      <span className={cn("font-display text-lg font-bold tracking-tight whitespace-nowrap", inverse ? "text-primary-foreground" : "text-foreground")}>
        Fayda<span className={inverse ? "text-warning" : "text-accent"}>Rent</span>
      </span>
    </Link>
  );
}

export function SiteHeader({ compactAtTablet = false }: { compactAtTablet?: boolean }) {
  const [open, setOpen] = useState(false);
  const { session, name, role, signOut } = useAuth();
  const { lang, tr } = useI18n();
  const canList = !role || role === "owner";

  return (
    <header className="sticky top-0 z-40 border-b border-border/75 bg-card/80 backdrop-blur-xl supports-[backdrop-filter]:bg-card/72 shadow-[var(--shadow-header)]">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:gap-8">
        <Logo />

        <nav className={cn("hidden items-center gap-1 xl:gap-1.5", compactAtTablet ? "xl:flex" : "lg:flex")} aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted/70 hover:text-foreground"
              activeProps={{ className: "bg-accent-soft/80 text-accent font-semibold" }}
            >
              {lang === "am" ? n.am : n.en}
            </Link>
          ))}
        </nav>

        <div className={cn("hidden shrink-0 items-center gap-2.5", compactAtTablet ? "xl:flex" : "lg:flex")}>
          <LanguageSwitchButton />
          {session ? (
            <>
              <Link
                to="/dashboard"
                className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-border/80 bg-background/85 px-3.5 text-sm font-medium text-foreground shadow-2xs transition-colors duration-150 hover:border-accent/40 hover:bg-card"
              >
                <LayoutDashboard className="h-[18px] w-[18px] text-accent" strokeWidth={1.75} />
                <span>{name ? name.split(" ")[0] : tr("Dashboard", "ዳሽቦርድ")}</span>
                {role && (
                  <span className="text-xs text-muted-foreground capitalize">
                    · {role === "owner" ? tr("owner", "ባለቤት") : role === "renter" ? tr("renter", "ተከራይ") : tr("admin", "አስተዳዳሪ")}
                  </span>
                )}
              </Link>
              {canList && (
                <Button asChild variant="accent" size="sm">
                  <Link to={role === "owner" ? "/owner" : "/list-property"} search={role === "owner" ? { tab: "new" } : {}}>
                    {tr("List an item", "ያከራዩ")}
                  </Link>
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-muted-foreground hover:text-foreground"
                onClick={() => void signOut()}
                aria-label={tr("Sign out", "ውጣ")}
                title={tr("Sign out", "ውጣ")}
              >
                <LogOut className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </Button>
            </>
          ) : (
            <>
              <Link
                to="/signin"
                className="whitespace-nowrap shrink-0 px-2 py-1.5 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
              >
                {tr("Sign in", "ግባ")}
              </Link>
              <Button asChild variant="accent" size="sm">
                <Link to="/list-property">{tr("List an item", "ያከራዩ")}</Link>
              </Button>
            </>
          )}
        </div>

        <div className={cn("flex items-center gap-2", compactAtTablet ? "xl:hidden" : "lg:hidden")}>
          <LanguageSwitchButton compact />
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-secondary"
            onClick={() => setOpen(!open)}
            aria-label={tr("Toggle menu", "ምናሌ ክፈት")}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open && (
        <div className={cn("max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border bg-card", compactAtTablet ? "xl:hidden" : "lg:hidden")}>
          <nav className="container-page flex flex-col py-4" aria-label="Mobile">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-3 text-sm font-medium text-foreground last:border-b-0"
              >
                {lang === "am" ? n.am : n.en}
              </Link>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {session ? (
                <>
                  <Button asChild variant="outline" className="col-span-1">
                    <Link to="/dashboard" onClick={() => setOpen(false)}>
                      <LayoutDashboard className="h-4 w-4" strokeWidth={1.75} />
                      {tr("Dashboard", "ዳሽቦርድ")}
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      void signOut();
                      setOpen(false);
                    }}
                  >
                    <LogOut className="h-4 w-4" strokeWidth={1.75} />
                    {tr("Sign out", "ውጣ")}
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild variant="outline">
                    <Link to="/signin" onClick={() => setOpen(false)}>
                      {tr("Sign in", "ግባ")}
                    </Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <Link to="/signin" search={{ mode: "signup" }} onClick={() => setOpen(false)}>
                      {tr("Create account", "መለያ ይፍጠሩ")}
                    </Link>
                  </Button>
                </>
              )}
              {canList && (
                <Button asChild variant="accent" className="col-span-2">
                  <Link
                    to={role === "owner" ? "/owner" : "/list-property"}
                    search={role === "owner" ? { tab: "new" } : {}}
                    onClick={() => setOpen(false)}
                  >
                    {tr("List an item", "ያከራዩ")}
                  </Link>
                </Button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

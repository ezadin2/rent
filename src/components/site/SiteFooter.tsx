import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";
import { Logo } from "./SiteHeader";

export function SiteFooter({ variant = "default" }: { variant?: "default" | "home" }) {
  const { tr } = useI18n();
  const home = variant === "home";
  return (
    <footer className={cn("mt-20", home ? "border-t-2 border-warning/60 bg-primary text-primary-foreground" : "border-t border-border/80 bg-card/90")}>
      <div className="container-page grid gap-10 py-12 sm:py-14 md:grid-cols-[minmax(0,1.4fr)_1fr_1fr_1fr]">
        <div className="space-y-3.5">
          <Logo inverse={home} />
          <p className={cn("max-w-xs text-sm leading-relaxed", home ? "text-primary-foreground/75" : "text-muted-foreground")}>
            {tr(
              "A trust-first rental marketplace for Ethiopia. Independent platform; not affiliated with or endorsed by the National ID Program.",
              "ለኢትዮጵያ እምነትን ያስቀደመ የኪራይ ገበያ። ገለልተኛ መድረክ ሲሆን ከብሔራዊ መታወቂያ ፕሮግራም ጋር የተቆራኘ አይደለም።",
            )}
          </p>
        </div>
        <FooterCol
          inverse={home}
          title={tr("Explore", "ያስሱ")}
          links={[
            ["/rentals", tr("Find rentals", "ኪራዮችን ፈልግ")],
            ["/categories", tr("Categories", "ምድቦች")],
            ["/list-property", tr("List your property", "ንብረትዎን ያከራዩ")],
          ]}
        />
        <FooterCol
          inverse={home}
          title={tr("Trust", "እምነት እና ደህንነት")}
          links={[
            ["/safety", tr("Safety & verification", "ደህንነት እና ማረጋገጫ")],
            ["/verify", tr("Identity verification", "የማንነት ማረጋገጫ")],
            ["/how-it-works", tr("How it works", "አሰራሩ")],
          ]}
        />
        <FooterCol
          inverse={home}
          title={tr("Company", "ድርጅት")}
          links={[
            ["/legal", tr("Privacy & terms", "ግላዊነት እና ደንቦች")],
            ["/legal", tr("Help & contact", "እገዛ እና መገናኛ")],
          ]}
        />
      </div>
      <div className={cn("border-t", home ? "border-primary-foreground/15 bg-primary/95" : "border-border/80 bg-muted/45")}>
        <div className={cn("container-page flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between", home ? "text-primary-foreground/65" : "text-muted-foreground")}>
          <span>{tr("© 2026 FaydaRent · Addis Ababa, Ethiopia", "© 2026 ፋይዳሬንት · አዲስ አበባ፣ ኢትዮጵያ")}</span>
          <span>
            {tr(
              "Clear terms and identity-checked listings across Ethiopia.",
              "በመላው ኢትዮጵያ ግልጽ ውሎች እና ማንነታቸው የተረጋገጡ ዝርዝሮች።",
            )}
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, inverse = false }: { title: string; links: [string, string][]; inverse?: boolean }) {
  return (
    <div>
      <h4 className={cn("font-mono text-xs font-semibold tracking-wider uppercase", inverse ? "text-warning" : "text-foreground")}>{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map(([to, label]) => (
          <li key={label}>
            <Link
              to={to}
              className={cn("text-sm transition-colors duration-150 hover:underline underline-offset-4", inverse ? "text-primary-foreground/75 hover:text-primary-foreground" : "text-muted-foreground hover:text-accent")}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

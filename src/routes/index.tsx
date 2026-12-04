import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Building2,
  Car,
  CheckCircle2,
  QrCode,
  Search,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import propImg from "@/assets/p2.jpg";
import suvImg from "@/assets/v-suv.jpg";
import vanImg from "@/assets/v-van.jpg";
import excavatorImg from "@/assets/e-excavator.jpg";
import generatorImg from "@/assets/e-generator.jpg";
import { PageShell } from "@/components/site/PageShell";
import { ListingCard } from "@/components/site/ListingCard";
import { ListingCardSkeletonGrid } from "@/components/site/ListingCardSkeleton";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useQuery } from "@tanstack/react-query";
import {
  CATEGORIES,
  NEIGHBORHOODS,
  categoriesFor,
  fallbackImage,
  formatETB,
  listingImages,
  unitLabel,
  type Kind,
} from "@/lib/listings";
import { publicListingsQuery } from "@/lib/queries";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FaydaRent — Find your next rental in Ethiopia: houses, rooms, cars & equipment" },
      {
        name: "description",
        content:
          "Discover houses, apartments, rooms, vehicles and equipment for rent across Ethiopia with identity-verified owners and transparent rental terms.",
      },
      { property: "og:title", content: "FaydaRent — Rent anything in Ethiopia" },
      { property: "og:description", content: "Houses, rooms, vehicles and equipment with verified owners and transparent terms." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { tr, kindLabel, categoryLabelLoc, neighborhoodLoc, unitLabelLoc } = useI18n();
  const { data = [], isPending } = useQuery(publicListingsQuery);
  const [activeKind, setActiveKind] = useState<"all" | Kind>("all");

  const countsByKind = useMemo(
    () => ({
      property: data.filter((l) => l.kind === "property").length,
      vehicle: data.filter((l) => l.kind === "vehicle").length,
      equipment: data.filter((l) => l.kind === "equipment").length,
    }),
    [data],
  );

  const featured = useMemo(() => {
    const pool = activeKind === "all" ? data : data.filter((l) => l.kind === activeKind);
    return [...pool].sort((a, b) => Number(b.premium) - Number(a.premium)).slice(0, 6);
  }, [data, activeKind]);

  const recent = useMemo(
    () =>
      [...data]
        .sort((a, b) =>
          String((b as { created_at?: string }).created_at ?? "").localeCompare(
            String((a as { created_at?: string }).created_at ?? ""),
          ),
        )
        .slice(0, 4),
    [data],
  );

  const neighborhoodCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const l of data) map.set(l.neighborhood, (map.get(l.neighborhood) ?? 0) + 1);
    return map;
  }, [data]);

  const verticals: {
    kind: Kind;
    img: string;
    icon: typeof Building2;
    title: string;
    sub: string;
    count: number;
  }[] = [
    {
      kind: "property",
      img: propImg,
      icon: Building2,
      title: kindLabel("property"),
      sub: tr("Apartments, villas, rooms & commercial spaces", "አፓርታማዎች፣ ቪላዎች፣ ክፍሎች እና የንግድ ቦታዎች"),
      count: countsByKind.property,
    },
    {
      kind: "vehicle",
      img: vanImg,
      icon: Car,
      title: kindLabel("vehicle"),
      sub: tr("Sedans, SUVs, vans & commercial trucks", "ሴዳኖች፣ SUVs፣ ቫኖች እና የጭነት መኪኖች"),
      count: countsByKind.vehicle,
    },
    {
      kind: "equipment",
      img: generatorImg,
      icon: Wrench,
      title: kindLabel("equipment"),
      sub: tr("Machinery, generators, camera & event gear", "ማሽነሪዎች፣ ጀነሬተሮች፣ ካሜራ እና የዝግጅት ዕቃዎች"),
      count: countsByKind.equipment,
    },
  ];

  return (
    <PageShell footerVariant="home">
      <Hero counts={countsByKind} />

      {/* Featured & Filterable Rentals */}
      <section className="container-page mt-12 sm:mt-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
              {tr("Live marketplace", "ቀጥታ ገበያ")}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {tr("Featured rentals", "ተለይተው የቀረቡ ኪራዮች")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {tr("Identity-checked listings with upfront ETB pricing", "ማንነታቸው የተረጋገጠ ዝርዝሮች ግልጽ በሆነ የብር ዋጋ")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex rounded-xl border border-border/80 bg-muted/60 p-1 text-xs font-semibold"
              role="group"
              aria-label={tr("Filter featured rentals by type", "ተለይተው የቀረቡ ኪራዮችን በዓይነት ያጣሩ")}
            >
              {(
                [
                  ["all", tr("All", "ሁሉም")],
                  ["property", tr("Homes", "ቤቶች")],
                  ["vehicle", tr("Vehicles", "ተሽከርካሪዎች")],
                  ["equipment", tr("Equipment", "መሳሪያዎች")],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveKind(key)}
                  aria-pressed={activeKind === key}
                  className={cn(
                    "rounded-lg px-3 py-1.5 transition-all duration-150",
                    activeKind === key
                      ? "bg-card text-accent shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <Link
              to="/rentals"
              search={activeKind === "all" ? {} : { kind: activeKind }}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              <span>{tr("View all", "ሁሉንም ይመልከቱ")}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {isPending ? (
          <ListingCardSkeletonGrid count={6} />
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((l) => (
              <ListingCard key={l.id} l={l} variant="home" />
            ))}
          </div>
        )}
      </section>

      {/* Photo-Anchored Category Portals */}
      <section className="container-page mt-16 sm:mt-20">
        <SectionHead
          title={tr("Explore by category", "በምድብ ያስሱ")}
          sub={tr(
            "Jump straight into homes, fleet vehicles, or commercial gear across Addis Ababa",
            "በአዲስ አበባ ዙሪያ ወደ ቤቶች፣ ተሽከርካሪዎች ወይም የንግድ መሳሪያዎች በቀጥታ ይግቡ",
          )}
          link={{ to: "/categories", label: tr("All categories", "ሁሉም ምድቦች") }}
        />

        <div className="mt-7 grid gap-6 lg:grid-cols-3">
          {verticals.map((v) => {
            const Icon = v.icon;
            const cats = categoriesFor(v.kind);
            return (
              <div
                key={v.kind}
                className="bento-card group flex flex-col overflow-hidden hover:border-accent/45 hover:shadow-lift"
              >
                <Link
                  to="/rentals"
                  search={{ kind: v.kind }}
                  className="relative aspect-[16/10] overflow-hidden bg-muted"
                >
                  <img
                    src={v.img}
                    alt={v.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                        <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                        {v.count} {tr(v.count === 1 ? "listing" : "listings", "ዝርዝሮች")}
                      </span>
                      <h3 className="mt-0.5 font-display text-xl font-bold text-white">{v.title}</h3>
                    </div>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 bg-slate-950/45 text-white backdrop-blur-md transition-transform duration-150 group-hover:translate-x-0.5 group-hover:bg-accent group-hover:border-accent">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-xs leading-relaxed text-muted-foreground">{v.sub}</p>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-border/70 pt-4">
                    {cats.map((c) => (
                      <Link
                        key={c.id}
                        to="/rentals"
                        search={{ kind: v.kind, category: c.id }}
                        className="rounded-lg border border-border/80 bg-background px-2.5 py-1 text-xs font-medium text-foreground/85 transition-colors hover:border-accent/50 hover:bg-accent-soft/60 hover:text-accent"
                      >
                        {categoryLabelLoc(c.id, c.label)}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Unified Obsidian Trust & Rental Process Showcase */}
      <TrustAndProcessSection />

      {/* Neighborhoods & Recent Activity Split */}
      <section className="container-page mt-16 sm:mt-20 grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.35fr)] [&>*]:min-w-0">
        <div>
          <SectionHead
            title={tr("Popular neighborhoods", "ታዋቂ ሰፈሮች")}
            sub={tr("Explore verified listings across key Addis Ababa districts", "በዋና ዋና የአዲስ አበባ አካባቢዎች ያሉ ዝርዝሮችን ያስሱ")}
          />
          <div className="mt-6 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
            {NEIGHBORHOODS.map((n) => {
              const count = neighborhoodCounts.get(n) ?? 0;
              return (
                <Link
                  key={n}
                  to="/rentals"
                  search={{ neighborhood: n }}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-border/80 bg-card px-4 py-3 text-sm font-medium text-foreground shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-card"
                >
                  <span className="truncate">{neighborhoodLoc(n)}</span>
                  <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground tabular-price">
                    {count > 0 && <span className="font-mono">{count}</span>}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <SectionHead
              title={tr("Recently added", "በቅርብ የታከሉ")}
              sub={tr("Latest approved listings", "አዳዲስ የጸደቁ ዝርዝሮች")}
              link={{ to: "/rentals", label: tr("Browse all", "ሁሉንም ይመልከቱ") }}
            />
            <div className="bento-card mt-6 divide-y divide-border/80 overflow-hidden">
              {recent.map((l) => (
                <Link
                  key={l.id}
                  to="/rentals/$id"
                  params={{ id: l.id }}
                  className="group flex items-center gap-4 p-4 transition-colors duration-150 hover:bg-muted/45"
                >
                  <img
                    src={listingImages(l)[0]}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const fb = fallbackImage(l.kind);
                      if (e.currentTarget.src !== new URL(fb, window.location.href).href) e.currentTarget.src = fb;
                    }}
                    alt={l.title}
                    loading="lazy"
                    className="h-14 w-18 shrink-0 rounded-xl bg-muted object-cover ring-1 ring-border/60 sm:h-16 sm:w-22"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate font-display text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                        {l.title}
                      </p>
                      {l.owner_verified && (
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-label={tr("Identity Verified", "ማንነት የተረጋገጠ")}
                        />
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground tabular-price">
                      <span>{neighborhoodLoc(l.neighborhood)}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-semibold text-foreground">{formatETB(l.price)}</span>
                      <span> / {unitLabelLoc(unitLabel(l.price_unit))}</span>
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent" />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-accent/25 bg-gradient-to-br from-accent-soft/80 via-card to-card p-6 shadow-card sm:flex-row sm:items-center sm:p-7">
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                {tr("For property & fleet owners", "ለንብረት እና ለተሽከርካሪ ባለቤቶች")}
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-foreground sm:text-xl">
                {tr("Have something to rent out?", "የሚከራይ ነገር አለዎት?")}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {tr(
                  "Publish homes, vehicles, or equipment for free and manage agreements in one workspace.",
                  "ቤቶችን፣ ተሽከርካሪዎችን ወይም መሳሪያዎችን በነጻ ያውጡ እና ውሎችን በአንድ ቦታ ያስተዳድሩ።",
                )}
              </p>
            </div>
            <Button asChild variant="accent" size="lg" className="shrink-0 shadow-sm">
              <Link to="/list-property">
                {tr("Start listing", "ዝርዝር ይጀምሩ")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Compact FAQ */}
      <section className="container-page mt-16 sm:mt-20 max-w-3xl">
        <h2 className="text-2xl font-bold">{tr("Frequently asked questions", "በተደጋግሞ የሚጠየቁ ጥያቄዎች")}</h2>
        <Accordion type="single" collapsible className="bento-card mt-6 px-6 py-1">
          {[
            [
              "faq-1",
              tr("Is FaydaRent free for renters?", "FaydaRent ለተከራዮች ነጻ ነው?"),
              tr(
                "Yes. Browsing, saving properties and contacting owners is free for renters.",
                "አዎ። ለተከራዮች ዝርዝሮችን ማየት፣ ማስቀመጥ እና ባለቤቶችን ማግኘት ነጻ ነው።",
              ),
            ],
            [
              "faq-2",
              tr("What does “Identity Verified” mean?", "“ማንነት የተረጋገጠ” ማለት ምን ማለት ነው?"),
              tr(
                "It means the person behind the account confirmed their identity through an authorized Fayda verification. It does not prove property ownership or guarantee a listing is genuine — always view a property before paying.",
                "የመለያው ባለቤት ማንነታቸውን በተፈቀደ የፋይዳ ማረጋገጫ ማረጋገጣቸውን ያሳያል። ይህ የንብረት ባለቤትነትን ወይም የዝርዝሩን ትክክለኛነት አያረጋግጥም — ከመክፈልዎ በፊት ሁልጊዜ ንብረቱን በአካል ይመልከቱ።",
              ),
            ],
            [
              "faq-3",
              tr("Is Fayda verification live?", "የፋይዳ ማረጋገጫ በቀጥታ እየሰራ ነው?"),
              tr(
                "Not yet. The verification flow is ready but runs in a clearly labelled demo state until an authorized integration is approved.",
                "ገና ነው። የማረጋገጫ ሂደቱ ዝግጁ ቢሆንም የተፈቀደ ውህደት እስኪጸድቅ ድረስ በግልጽ በተሰየመ የሙከራ ሁኔታ ላይ ይሰራል።",
              ),
            ],
            [
              "faq-4",
              tr("Are digital agreements legally binding?", "ዲጂታል ውሎች በሕግ የሚያስገድዱ ናቸው?"),
              tr(
                "Generated agreements help both parties document terms. Legal validity depends on applicable Ethiopian law and should be reviewed by a legal professional.",
                "የሚመነጩ ውሎች ሁለቱም ወገኖች ስምምነቱን እንዲመዘግቡ ይረዳሉ። ሕጋዊ ተቀባይነቱ በኢትዮጵያ ሕግ ላይ የተመሰረተ ሲሆን በሕግ ባለሙያ መገምገም አለበት።",
              ),
            ],
            [
              "faq-5",
              tr("Should I pay a deposit before viewing?", "ንብረቱን ከማየቴ በፊት ተቀማጭ ገንዘብ መክፈል አለብኝ?"),
              tr(
                "No. Never send money before viewing the property in person and confirming the other party's details.",
                "በፍጹም። ንብረቱን በአካል ሳያዩ እና የሌላውን ወገን ዝርዝር ሳያረጋግጡ ገንዘብ አይላኩ።",
              ),
            ],
          ].map(([val, q, a]) => (
            <AccordionItem key={val} value={val ?? ""}>
              <AccordionTrigger className="text-left font-display text-sm font-semibold sm:text-base">{q}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </PageShell>
  );
}

function SectionHead({ title, sub, link }: { title: string; sub?: string; link?: { to: string; label: string } }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
      <div className="min-w-0">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
        {sub && <p className="mt-1.5 text-sm text-muted-foreground">{sub}</p>}
      </div>
      {link && (
        <Link
          to={link.to}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          <span>{link.label}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

function Hero({ counts }: { counts: Record<Kind, number> }) {
  const { tr, kindLabel, categoryLabelLoc, neighborhoodLoc } = useI18n();
  const navigate = useNavigate();
  const [selectedKind, setSelectedKind] = useState<"all" | Kind>("all");
  const [neighborhood, setN] = useState("");
  const [category, setC] = useState("");
  const [maxPrice, setMax] = useState("");
  const [bedrooms, setB] = useState("");

  const availableCategories = useMemo(
    () => (selectedKind === "all" ? CATEGORIES : CATEGORIES.filter((c) => c.kind === selectedKind)),
    [selectedKind],
  );

  const showBedrooms =
    selectedKind === "property" ||
    (selectedKind === "all" && (!category || CATEGORIES.find((c) => c.id === category)?.kind === "property"));

  const field =
    "h-10 min-w-0 w-full rounded-xl border border-border/80 bg-background px-3 text-sm text-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/30";

  return (
    <section className="relative isolate overflow-hidden border-b border-border/80 bg-card">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_70%_at_90%_12%,oklch(0.535_0.132_168/0.1),transparent_70%),radial-gradient(40%_65%_at_5%_90%,oklch(0.24_0.048_258/0.06),transparent_70%)]"
      />

      <div className="container-page grid items-center gap-10 py-12 sm:py-16 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] xl:gap-12 lg:py-16">
        {/* Left: Editorial Proposition + Interactive Search Dock */}
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 border-l-2 border-warning/70 pl-3 font-mono text-xs font-semibold tracking-wider text-accent uppercase">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{tr("Addis Ababa · Verified Rental Marketplace", "አዲስ አበባ · የተረጋገጠ የኪራይ ገበያ")}</span>
          </p>

          <h1 className="mt-5 max-w-[12ch] text-[clamp(2.7rem,5.6vw,5rem)] font-extrabold leading-[0.99] tracking-[-0.055em] text-foreground">
            {tr("Find your next ", "የሚቀጥለውን ")}
            <span className="text-accent">{tr("move.", "እርምጃ ያግኙ።")}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {tr(
              "Find homes, vehicles, and equipment across Addis Ababa—with verified owners and clear rental terms from the start.",
              "በአዲስ አበባ ዙሪያ ቤቶችን፣ መኪናዎችን እና መሳሪያዎችን ያግኙ፤ ባለቤቶቻቸው ተረጋግጠዋል፣ የኪራይ ውሎችም ከመጀመሪያው ግልጽ ናቸው።",
            )}
          </p>

          {/* Search Dock */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const resolvedKind: Kind | undefined =
                selectedKind !== "all"
                  ? selectedKind
                  : category
                    ? CATEGORIES.find((c) => c.id === category)?.kind
                    : undefined;
              navigate({
                to: "/rentals",
                search: {
                  neighborhood: neighborhood || undefined,
                  kind: resolvedKind,
                  category: category || undefined,
                  maxPrice: maxPrice ? Number(maxPrice) : undefined,
                  bedrooms: bedrooms && showBedrooms ? Number(bedrooms) : undefined,
                },
              });
            }}
            aria-label={tr("Find a rental", "ኪራይ ይፈልጉ")}
            className="bento-card mt-7 rounded-2xl border-border/80 p-4 shadow-card sm:p-5"
          >
            {/* Quick vertical tabs */}
            <div className="mb-3.5 flex flex-wrap items-center gap-1.5 border-b border-border/70 pb-3">
              {(
                [
                  ["all", tr("All types", "ሁሉም")],
                  ["property", kindLabel("property")],
                  ["vehicle", kindLabel("vehicle")],
                  ["equipment", kindLabel("equipment")],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setSelectedKind(k);
                    setC("");
                    if (k !== "property" && k !== "all") setB("");
                  }}
                  aria-pressed={selectedKind === k}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                    selectedKind === k
                      ? "bg-primary text-primary-foreground shadow-2xs"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <div
              className={cn(
                "grid min-w-0 grid-cols-2 gap-3 [&>label]:min-w-0",
                showBedrooms
                  ? "sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,0.65fr)_auto]"
                  : "sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1.1fr)_minmax(0,0.85fr)_auto]",
                "xl:grid-cols-3",
              )}
            >
              <label className="col-span-2 text-xs font-semibold text-muted-foreground sm:col-span-1">
                {tr("Neighborhood", "ሰፈር")}
                <select value={neighborhood} onChange={(e) => setN(e.target.value)} className={field + " mt-1"}>
                  <option value="">{tr("Any district", "ማንኛውም ሰፈር")}</option>
                  {NEIGHBORHOODS.map((n) => (
                    <option key={n} value={n}>
                      {neighborhoodLoc(n)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="col-span-2 text-xs font-semibold text-muted-foreground sm:col-span-1">
                {tr("Category", "ምድብ")}
                <select value={category} onChange={(e) => setC(e.target.value)} className={field + " mt-1"}>
                  <option value="">{tr("All categories", "ሁሉም ምድቦች")}</option>
                  {availableCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {categoryLabelLoc(c.id, c.label)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs font-semibold text-muted-foreground">
                {tr("Max ETB", "ከፍተኛ ብር")}
                <input
                  inputMode="numeric"
                  value={maxPrice}
                  onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))}
                  placeholder={tr("Any budget", "ማንኛውም")}
                  className={field + " mt-1 tabular-price"}
                />
              </label>

              {showBedrooms && (
                <label className="text-xs font-semibold text-muted-foreground">
                  {tr("Beds", "መኝታ")}
                  <select value={bedrooms} onChange={(e) => setB(e.target.value)} className={field + " mt-1"}>
                    <option value="">{tr("Any", "ሁሉም")}</option>
                    {[1, 2, 3, 4].map((b) => (
                      <option key={b} value={b}>
                        {b}+
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <Button type="submit" variant="accent" className="col-span-2 h-10 self-end rounded-xl px-5 sm:col-span-1">
                <Search className="h-4 w-4" />
                <span>{tr("Find rentals", "ኪራዮችን ፈልግ")}</span>
              </Button>
            </div>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              {tr("Identity Verified owners", "ማንነታቸው የተረጋገጠ ባለቤቶች")}
            </span>
            <span aria-hidden="true">·</span>
            <span>{tr("Upfront ETB terms", "ግልጽ የብር ዋጋ")}</span>
            <span aria-hidden="true">·</span>
            <span>{tr("QR digital agreements", "በQR የሚረጋገጡ ውሎች")}</span>
          </div>
        </div>

        {/* Right: Asymmetric Photo Bento Collage */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
          <Link
            to="/rentals"
            search={{ kind: "property" }}
            className="group relative col-span-1 row-span-2 min-h-[19rem] overflow-hidden rounded-3xl border border-border/80 bg-muted shadow-lift sm:min-h-[28rem]"
          >
            <img
              src={heroImg}
              alt={tr("Apartments and homes in Addis Ababa", "በአዲስ አበባ የሚገኙ አፓርታማዎች እና ቤቶች")}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
            <div className="glass-tile absolute inset-x-3 bottom-3 rounded-2xl p-3.5 text-white">
              <p className="font-mono text-[10px] font-semibold tracking-wider text-emerald-300 uppercase tabular-price">
                {counts.property} {tr("listings", "ዝርዝሮች")}
              </p>
              <div className="mt-0.5 flex items-center justify-between gap-2">
                <p className="font-display text-sm font-bold sm:text-base">{kindLabel("property")}</p>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </Link>

          <Link
            to="/rentals"
            search={{ kind: "vehicle" }}
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/80 bg-muted shadow-card"
          >
            <img
              src={suvImg}
              alt={tr("SUVs and vehicles for rent", "ለኪራይ የቀረቡ ተሽከርካሪዎች")}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
            <div className="glass-tile absolute inset-x-3 bottom-3 rounded-2xl p-3 text-white">
              <p className="font-mono text-[10px] font-semibold tracking-wider text-emerald-300 uppercase tabular-price">
                {counts.vehicle} {tr("listings", "ዝርዝሮች")}
              </p>
              <div className="mt-0.5 flex items-center justify-between gap-2">
                <p className="font-display text-sm font-bold">{kindLabel("vehicle")}</p>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/80" />
              </div>
            </div>
          </Link>

          <Link
            to="/rentals"
            search={{ kind: "equipment" }}
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/80 bg-muted shadow-card"
          >
            <img
              src={excavatorImg}
              alt={tr("Construction and commercial equipment", "የግንባታ እና የንግድ መሳሪያዎች")}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
            <div className="glass-tile absolute inset-x-3 bottom-3 rounded-2xl p-3 text-white">
              <p className="font-mono text-[10px] font-semibold tracking-wider text-emerald-300 uppercase tabular-price">
                {counts.equipment} {tr("listings", "ዝርዝሮች")}
              </p>
              <div className="mt-0.5 flex items-center justify-between gap-2">
                <p className="font-display text-sm font-bold">{kindLabel("equipment")}</p>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/80" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

function TrustAndProcessSection() {
  const { tr } = useI18n();
  const guarantees = [
    {
      icon: CheckCircle2,
      title: tr("Identity Verified owners", "ማንነታቸው የተረጋገጠ ባለቤቶች"),
      desc: tr(
        "Look for the Identity Verified badge next to owner profiles before requesting a viewing or paying.",
        "የጉብኝት ጥያቄ ከማቅረብዎ ወይም ከመክፈልዎ በፊት ከባለቤቱ መገለጫ ቀጥሎ ያለውን 'ማንነት የተረጋገጠ' ባጅ ይመልከቱ።",
      ),
    },
    {
      icon: Banknote,
      title: tr("Upfront ETB pricing", "ግልጽ የብር ዋጋ"),
      desc: tr(
        "Monthly rent or daily rate, refundable deposit, and minimum term are stated before you commit.",
        "ወርሃዊ ኪራይ ወይም ዕለታዊ ዋጋ፣ ተመላሽ ተቀማጭ ገንዘብ እና ዝቅተኛ ጊዜ ከመስማማትዎ በፊት በግልጽ ይቀመጣሉ።",
      ),
    },
    {
      icon: QrCode,
      title: tr("QR digital agreements", "በQR የሚረጋገጡ ዲጂታል ውሎች"),
      desc: tr(
        "Both parties confirm handover passcodes and generate a scannable agreement record.",
        "ሁለቱም ወገኖች የርክክብ ኮዶችን አረጋግጠው በQR ሊረጋገጥ የሚችል የውል ሰነድ ያመነጫሉ።",
      ),
    },
    {
      icon: ShieldCheck,
      title: tr("Private until requested", "ጥያቄ እስኪቀርብ ሚስጥራዊ"),
      desc: tr(
        "National ID numbers stay private and phone details remain shielded until a booking moves forward.",
        "የብሔራዊ መታወቂያ ቁጥሮች ሚስጥራዊ ሆነው ይቆያሉ፤ የስልክ ዝርዝሮችም ቦታ ማስያዝ እስኪጸድቅ ይጠበቃሉ።",
      ),
    },
  ];

  const steps = [
    tr("Search by district, asset category & ETB budget", "በሰፈር፣ በምድብ እና በብር በጀት ይፈልጉ"),
    tr("Confirm the owner's Identity Verified status & terms", "የባለቤቱን የተረጋገጠ ማንነት እና ውሎች ያረጋግጡ"),
    tr("Inspect in person, exchange passcode & sign QR contract", "በአካል ይመልከቱ፣ ኮድ ይለዋወጡ እና በQR ውል ይፈርሙ"),
  ];

  return (
    <section className="container-page mt-16 sm:mt-20">
      <div className="relative isolate grid min-w-0 gap-10 overflow-hidden rounded-3xl border border-border/80 bg-card p-6 shadow-card sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:p-12 [&>*]:min-w-0">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_92%_6%,oklch(0.535_0.132_168/0.08),transparent_65%),radial-gradient(45%_70%_at_6%_94%,oklch(0.24_0.048_258/0.04),transparent_70%)]"
        />

        <div className="flex flex-col justify-between gap-8">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
              {tr("Trust & safety", "እምነት እና ደህንነት")}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-foreground">
              {tr("Built for confident renting", "ለእርግጠኛ ኪራይ የተገነባ")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tr(
                "Identity verification confirms who you are dealing with, not property ownership. Always inspect an asset in person before sending money.",
                "የማንነት ማረጋገጫ የሚያረጋግጠው ከማን ጋር እንደሚገበያዩ እንጂ የንብረት ባለቤትነትን አይደለም። ገንዘብ ከመላክዎ በፊት ሁልጊዜ ንብረቱን በአካል ይመልከቱ።",
              )}
            </p>

            <ol className="mt-6 space-y-3.5 border-t border-border/75 pt-5">
              {steps.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground/90">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent/25 bg-accent-soft font-mono text-[11px] font-bold text-accent tabular-price">
                    0{i + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button asChild variant="accent">
              <Link to="/safety">
                {tr("Safety guide", "የደህንነት መመሪያ")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/how-it-works">{tr("How it works", "እንዴት እንደሚሰራ")}</Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {guarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-border/80 bg-background/85 p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/45 hover:bg-card hover:shadow-card sm:p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" strokeWidth={1.85} />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

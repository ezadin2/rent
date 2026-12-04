import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Bath, BedDouble, Calendar, Fuel, Heart, MapPin, Ruler, Settings2, UserCog, Users } from "lucide-react";
import { categoryLabel, fallbackImage, formatETB, listingImages, type Listing } from "@/lib/listings";
import { useFavorites } from "@/lib/favorites";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { IdentityVerifiedBadge } from "./IdentityVerifiedBadge";

export function ListingCard({ l, layout = "grid", variant = "default" }: { l: Listing; layout?: "grid" | "list"; variant?: "default" | "home" }) {
  const fav = useFavorites();
  const { tr, categoryLabelLoc } = useI18n();
  const saved = fav.has(l.id);
  const img = listingImages(l)[0];

  return (
    <article
      className={cn(
        "group bento-card flex min-w-0 flex-col overflow-hidden rounded-2xl hover:-translate-y-0.5 hover:border-accent/45 hover:shadow-lift",
        variant === "home" && "rounded-3xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
        layout === "list" && "sm:grid sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] xl:grid-cols-[18rem_minmax(0,1fr)]",
      )}
    >
      <div className={cn("relative overflow-hidden bg-muted", variant === "home" ? "aspect-[1.42]" : "aspect-[4/3]")}>
        <img
          src={img}
          referrerPolicy="no-referrer"
          onError={(e) => {
            const fb = fallbackImage(l.kind);
            if (e.currentTarget.src !== new URL(fb, window.location.href).href) e.currentTarget.src = fb;
          }}
          alt={l.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent"
        />
        <Button
          variant="secondary"
          size="icon"
          onClick={() => fav.toggle(l.id)}
          aria-label={saved ? tr("Remove from saved", "ከተቀመጡ አስወግድ") : tr("Save", "አስቀምጥ")}
          aria-pressed={saved}
          title={saved ? tr("Remove from saved", "ከተቀመጡ አስወግድ") : tr("Save rental", "ኪራዩን አስቀምጥ")}
          className="absolute right-3 top-3 h-9.5 w-9.5 rounded-full border border-white/25 bg-slate-950/45 text-white backdrop-blur-md shadow-xs transition-all hover:bg-slate-950/65 hover:scale-105"
        >
          <Heart className={cn("h-4 w-4 transition-colors", saved ? "fill-accent text-accent" : "text-white")} strokeWidth={1.85} />
        </Button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-foreground/75 uppercase">{categoryLabelLoc(l.category, categoryLabel(l.category))}</span>
          <span aria-hidden="true">·</span>
          {l.owner_verified ? (
            <IdentityVerifiedBadge verified variant="subtle" size="sm" />
          ) : (
            <span>{tr("Unverified owner", "ያልተረጋገጠ ባለቤት")}</span>
          )}
        </div>

        <h3 className={cn("line-clamp-1 font-display font-semibold tracking-tight text-foreground transition-colors duration-150 group-hover:text-accent", variant === "home" ? "text-lg" : "text-base")}>
          <Link to="/rentals/$id" params={{ id: l.id }} className="focus-visible:outline-none focus-visible:underline">
            {l.title}
          </Link>
        </h3>

        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground/80" strokeWidth={1.75} />
          <span className="truncate">{l.neighborhood}, {l.city}</span>
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground tabular-price pt-0.5">
          {l.kind === "property" && (
            <>
              {l.bedrooms > 0 && (
                <span className="inline-flex items-center gap-1">
                  <BedDouble className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {l.bedrooms} {l.bedrooms === 1 ? tr("bed", "መኝታ") : tr("beds", "መኝታዎች")}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Bath className="h-3.5 w-3.5" strokeWidth={1.75} />
                {l.bathrooms} {l.bathrooms === 1 ? tr("bath", "መታጠቢያ") : tr("baths", "መታጠቢያዎች")}
              </span>
              {l.size_sqm && (
                <span className="inline-flex items-center gap-1">
                  <Ruler className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {l.size_sqm} m²
                </span>
              )}
            </>
          )}
          {l.kind === "vehicle" && (
            <>
              {l.year && (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {l.year}
                </span>
              )}
              {l.transmission && (
                <span className="inline-flex items-center gap-1 capitalize">
                  <Settings2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {l.transmission}
                </span>
              )}
              {l.seats && (
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {l.seats} {tr("seats", "መቀመጫዎች")}
                </span>
              )}
              {l.fuel && (
                <span className="inline-flex items-center gap-1 capitalize">
                  <Fuel className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {l.fuel}
                </span>
              )}
            </>
          )}
          {l.kind === "equipment" && (
            <>
              {l.make && <span>{l.make} {l.model}</span>}
              {l.condition && <span className="capitalize">{l.condition}</span>}
              {l.with_operator && (
                <span className="inline-flex items-center gap-1">
                  <UserCog className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {tr("Operator included", "ከኦፕሬተር ጋር")}
                </span>
              )}
            </>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3.5">
          <p className={cn("font-display font-bold text-foreground tabular-price", variant === "home" ? "text-lg" : "text-base")}>
            {formatETB(l.price)}
            <span className="text-xs font-normal text-muted-foreground">
              {" "}
              / {l.price_unit === "month" ? tr("month", "ወር") : tr("day", "ቀን")}
            </span>
          </p>
          <Button asChild variant="accent" size="sm" className="px-3.5">
            <Link to="/rentals/$id" params={{ id: l.id }} aria-label={`${tr("View details for", "ዝርዝሮችን ይመልከቱ")} ${l.title}`}>
              {tr("View details", "ዝርዝር ይመልከቱ")}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

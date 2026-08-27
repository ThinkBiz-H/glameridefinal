import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { inr, type UiTile } from "@/data/catalog";
import { useApp } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20", className)}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string | undefined;
  action?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-4 sm:mb-12",
        align === "center"
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between",
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold tracking-[0.18em] text-secondary-foreground uppercase">
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl leading-tight font-semibold text-balance sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 text-base text-muted-foreground text-pretty">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** A browsable subcategory tile (Home → Services level). Links to the package list for that subcategory — matches OLD's SubCategorySection.jsx navigation target exactly (subcat -> package list, not a category page). */
export function TileCard({ tile, index = 0 }: { tile: UiTile; index?: number }) {
  return (
    <Reveal delay={Math.min(index * 0.05, 0.3)}>
      <Link
        to="/packages/$subcatId"
        params={{ subcatId: tile.subcatId }}
        search={{ cid: tile.catId, title: tile.title }}
        className="hover-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"
      >
        {tile.image && (
          <img
            src={tile.image}
            alt={tile.title}
            loading="lazy"
            className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="flex flex-1 items-center p-5">
          <h3 className="text-base font-semibold">{tile.title}</h3>
        </div>
      </Link>
    </Reveal>
  );
}

/** A package/service card within a subcategory's listing. "Add" calls the real server cart (pcapi/add_to_cart.php) directly from the grid to cut a tap versus OLD's detail-page-only flow — same endpoint, just invoked from one screen earlier. */
export function PackageCard({
  pkg,
  index = 0,
}: {
  pkg: {
    id: string;
    name: string;
    image: string;
    price: number;
    strikePrice?: number;
    discountPercent: number;
    subcatId: string;
    catId: string;
  };
  index?: number;
}) {
  const { addToCart, cart, user } = useApp();
  const inCart = cart.some((c) => c.productId === pkg.id);

  return (
    <Reveal delay={Math.min(index * 0.05, 0.3)}>
      <article className="hover-lift group relative flex h-full flex-col rounded-3xl border border-border bg-card p-5 shadow-soft">
        {pkg.image && (
          <Link
            to="/package/$id"
            params={{ id: pkg.id }}
            search={{ subcatId: pkg.subcatId, cid: pkg.catId }}
            className="-mx-5 -mt-5 mb-4 block overflow-hidden rounded-t-3xl"
          >
            <img
              src={pkg.image}
              alt={pkg.name}
              loading="lazy"
              className="h-40 w-full object-cover"
            />
          </Link>
        )}
        <h3 className="text-lg font-semibold">
          <Link
            to="/package/$id"
            params={{ id: pkg.id }}
            search={{ subcatId: pkg.subcatId, cid: pkg.catId }}
            className="after:absolute after:inset-0"
          >
            {pkg.name}
          </Link>
        </h3>
        {pkg.discountPercent > 0 && (
          <span className="mt-2 w-fit rounded-full bg-secondary px-2.5 py-0.5 text-xs font-bold text-secondary-foreground">
            {pkg.discountPercent}% OFF
          </span>
        )}

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-border pt-4">
          <div>
            <p className="text-xl font-semibold">{inr(pkg.price)}</p>
            {pkg.strikePrice && (
              <p className="text-xs text-muted-foreground line-through">{inr(pkg.strikePrice)}</p>
            )}
          </div>
          <Button
            size="lg"
            variant={inCart ? "secondary" : "default"}
            className="relative z-10 rounded-full"
            onClick={async () => {
              if (!user) {
                toast.error("Please sign in to book a service");
                return;
              }
              await addToCart({
                productId: pkg.id,
                title: pkg.name,
                price: pkg.price,
                image: pkg.image,
              });
              toast.success(`${pkg.name} added to your booking`);
            }}
          >
            {inCart ? <Check className="size-4" /> : <Plus className="size-4" />}
            {inCart ? "Added" : "Add"}
          </Button>
        </div>
      </article>
    </Reveal>
  );
}

export function EmptyState({
  title,
  body,
  action,
  icon: Icon,
}: {
  title: string;
  body: string;
  action?: ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
      {Icon && (
        <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-secondary">
          <Icon className="size-6 text-primary" />
        </span>
      )}
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

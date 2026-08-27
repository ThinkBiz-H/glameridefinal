import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Clock, BadgeCheck, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Section, SectionHeading, Reveal, TileCard } from "@/components/site/primitives";
import { resolveImageUrl } from "@/api/client";
import { useHomeData } from "@/hooks/use-catalog";
import heroImg from "@/assets/hero-glam.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GlamRide — Salon & Spa Services At Home" },
      {
        name: "description",
        content:
          "Book facials, hair, makeup, spa and grooming services at home with vetted professionals.",
      },
      { property: "og:title", content: "GlamRide — Salon & Spa Services At Home" },
      {
        property: "og:description",
        content: "Salon-grade beauty services delivered to your door.",
      },
    ],
  }),
  component: Home,
});

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Verified experts",
    desc: "Every professional is vetted before booking.",
  },
  { icon: Clock, title: "Flexible slots", desc: "Choose the date and time that works for you." },
  {
    icon: BadgeCheck,
    title: "Transparent pricing",
    desc: "The price you see is the price you pay.",
  },
];

function Home() {
  const { banners, categories, subcatSections, isLoading } = useHomeData();
  const banner = banners[0];

  return (
    <div>
      {/* ---- Hero ---- */}
      <section className="relative overflow-hidden bg-hero">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h1 className="text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl">
              Salon-grade beauty, <span className="text-primary">at your door.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Book a vetted beauty professional for facials, hair, makeup, spa and grooming — pick a
              slot in minutes.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-13 rounded-full px-7 text-base">
                <Link to="/services">
                  Browse services <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-13 rounded-full px-7 text-base"
              >
                <Link to="/search">
                  <Search className="size-4" /> Search
                </Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[32px] shadow-lift">
              <img
                src={banner ? resolveImageUrl(banner.img) : heroImg}
                alt={banner?.cat_name || "GlamRide"}
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Categories ---- */}
      <Section>
        <SectionHeading
          eyebrow="Categories"
          title="What are you in the mood for?"
          action={
            <Button asChild variant="outline" className="rounded-full">
              <Link to="/services">View all</Link>
            </Button>
          }
        />
        {isLoading ? (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-24 shrink-0 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-2">
            {categories.map((c) => (
              <Link
                key={c.id}
                to="/services/$category"
                params={{ category: c.id }}
                className="flex shrink-0 flex-col items-center gap-2"
              >
                <span
                  className="grid size-20 place-items-center rounded-2xl border border-border text-2xl"
                  style={{ backgroundColor: c.accent }}
                >
                  ✨
                </span>
                <span className="max-w-[92px] text-center text-xs font-medium">{c.name}</span>
              </Link>
            ))}
          </div>
        )}
      </Section>

      {/* ---- Subcategory sections (curated rows from s_home_data.php) ---- */}
      {subcatSections.map((section, i) => (
        <Section key={`${section.cat_name}-${i}`} className="pt-0">
          <SectionHeading title={section.cat_name} subtitle={section.cat_subtitle} />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {section.subcat_data.slice(0, 8).map((item, idx) => (
              <TileCard
                key={item.subcat_id}
                tile={{
                  id: String(item.subcat_id),
                  catId: String(item.cat_id),
                  subcatId: String(item.subcat_id),
                  title: item.title,
                  image: resolveImageUrl(item.img),
                }}
                index={idx}
              />
            ))}
          </div>
        </Section>
      ))}

      {/* ---- Trust points (generic, policy-neutral) ---- */}
      <Section className="pt-0">
        <div className="grid gap-4 sm:grid-cols-3">
          {trustPoints.map((t) => (
            <div key={t.title} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <t.icon className="size-6 text-primary" />
              <h3 className="mt-3 font-semibold">{t.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroAgency from "@/assets/hero-agency.jpg";
import { SERVICES, STATS, TESTIMONIALS, TRUSTED_CLIENTS } from "@/data/agency";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NexaTech Solutions — Digital Agency by Azhar Ali" },
      {
        name: "description",
        content:
          "NexaTech Solutions designs and engineers high-converting websites, apps, e-commerce stores, and SEO growth engines.",
      },
      { property: "og:title", content: "NexaTech Solutions — Digital Agency by Azhar Ali" },
      {
        property: "og:description",
        content:
          "High-end web development, UI/UX design, e-commerce stores, and SEO marketing studio in Karachi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* Full-bleed Hero */}
      <section className="relative overflow-hidden bg-slate-deep text-slate-ink">
        <img
          src={heroAgency}
          alt="NexaTech Solutions digital engineering studio"
          width={1920}
          height={1088}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-deep via-slate-deep/85 to-slate-deep/35" />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-glow">
              NexaTech Solutions &middot; Created by Azhar Ali
            </p>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              Digital products built to win markets.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-ink/80 sm:text-lg">
              We partner with ambitious companies to design and engineer fast websites, conversion-first
              e-commerce stores, and scalable web applications.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="h-12 gap-2 rounded-lg px-6 text-base font-medium">
                <Link to="/portfolio">
                  View Our Work <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 gap-2 rounded-lg border-slate-ink/25 bg-slate-surface/60 px-6 text-base text-slate-ink hover:bg-slate-ink/10 hover:text-slate-ink"
              >
                <Link to="/contact">
                  Get a Free Quote <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Client Logos */}
      <section className="border-b border-border bg-secondary/50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Trusted by forward-thinking teams
          </p>
          <div className="mt-6 grid grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {TRUSTED_CLIENTS.map((client) => (
              <span
                key={client}
                className="font-display text-base font-semibold tracking-tight text-foreground/65 transition-colors hover:text-primary sm:text-lg"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Key Stats Counters */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="border-l-2 border-primary pl-6">
                <p className="font-display text-4xl font-bold text-foreground sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="border-t border-border bg-secondary/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                End-to-end digital capabilities
              </h2>
              <p className="mt-3 text-muted-foreground">
                Every engagement combines senior engineering, conversion-focused design, and measurable growth.
              </p>
            </div>
            <Button asChild variant="outline" className="self-start sm:self-auto">
              <Link to="/services">Explore All Services</Link>
            </Button>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to="/services/$id"
                params={{ id: service.id }}
                className="hover-lift group flex flex-col justify-between rounded-xl border border-border bg-card p-6"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.shortDesc}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            What our clients say
          </h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.author}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-7"
              >
                <div>
                  <Quote className="h-6 w-6 text-primary/60" />
                  <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">
                    "{item.quote}"
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-display text-sm font-semibold text-foreground">{item.author}</p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Band */}
      <section className="bg-slate-deep py-20 text-slate-ink">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Ready to build your next flagship product?
            </h2>
            <p className="mt-3 text-slate-ink/75">
              Tell us about your goals and receive a clear roadmap and fixed-scope proposal within 24 hours.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-ink/70">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-royal-glow" /> Transparent pricing</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-royal-glow" /> Senior engineering team</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-royal-glow" /> 100% code ownership</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="gap-2">
              <Link to="/contact">Get a Free Quote <ArrowUpRight className="h-4 w-4" /></Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-slate-ink/25 bg-transparent text-slate-ink hover:bg-slate-ink/10 hover:text-slate-ink"
            >
              <Link to="/pricing">View Pricing</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

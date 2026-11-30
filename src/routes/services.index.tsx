import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/data/agency";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — NexaTech Solutions" },
      {
        name: "description",
        content:
          "Explore Web Development, UI/UX Design, E-Commerce Stores, and SEO & Marketing services from NexaTech Solutions.",
      },
      { property: "og:title", content: "Services — NexaTech Solutions" },
      {
        property: "og:description",
        content: "Full-spectrum digital agency services tailored for growth.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="bg-slate-deep py-20 text-slate-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">Our Services</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-ink/75 sm:text-lg">
            Specialized engineering, design, and growth capabilities designed to take your product
            from concept to category leader.
          </p>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="hover-lift flex flex-col justify-between rounded-2xl border border-border bg-card p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-primary" /> {service.timeline}
                    </span>
                    <span className="font-semibold text-primary">Starting at {service.startingAt}</span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-foreground">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.fullDesc}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
                  <Button asChild className="gap-1.5">
                    <Link to="/services/$id" params={{ id: service.id }}>
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/contact" search={{ service: service.title }}>
                      Request Quote
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/data/agency";

export const Route = createFileRoute("/services/$id")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.id === params.id);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — NexaTech Solutions` : "Service Not Found — NexaTech Solutions" },
      {
        name: "description",
        content: loaderData?.shortDesc ?? "Requested service details.",
      },
      { property: "og:title", content: loaderData ? `${loaderData.title} — NexaTech Solutions` : "Service Not Found" },
      { property: "og:description", content: loaderData?.shortDesc ?? "Requested service details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold text-foreground">Service not found</h1>
      <p className="mt-3 text-muted-foreground">The service you requested doesn't exist.</p>
      <Button asChild className="mt-6">
        <Link to="/services">Back to Services</Link>
      </Button>
    </div>
  ),
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const service = Route.useLoaderData();

  return (
    <>
      <section className="bg-slate-deep py-20 text-slate-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm text-slate-ink/70 hover:text-slate-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> All Services
          </Link>
          <h1 className="mt-6 font-display text-4xl font-bold sm:text-5xl">{service.title}</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-ink/80 sm:text-lg">{service.fullDesc}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-ink/80">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-royal-glow" /> Typical Timeline: {service.timeline}
            </span>
            <span className="font-semibold text-royal-glow">Starting at {service.startingAt}</span>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-3">
            {service.outcomes.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-border bg-secondary/40 p-6">
                <p className="font-display text-3xl font-bold text-primary">{metric.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">What's Included</h2>
              <ul className="mt-6 space-y-3.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-foreground/90">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">Core Stack & Tools</h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-border bg-secondary px-3.5 py-2 text-sm font-medium text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-10 rounded-xl border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Start your {service.title} project
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Share your goals and we'll prepare a tailored technical proposal and timeline.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild className="gap-1.5">
                    <Link to="/contact" search={{ service: service.title }}>
                      Get a Free Quote <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/portfolio">See Related Work</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/data/agency";

export const Route = createFileRoute("/portfolio/$id")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.id === params.id);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — Case Study | NexaTech Solutions` : "Case Study Not Found" },
      { name: "description", content: loaderData?.summary ?? "Project case study." },
      { property: "og:title", content: loaderData ? `${loaderData.title} — NexaTech Solutions` : "Case Study" },
      { property: "og:description", content: loaderData?.summary ?? "Project case study." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold text-foreground">Case study not found</h1>
      <p className="mt-3 text-muted-foreground">The project you're looking for doesn't exist.</p>
      <Button asChild className="mt-6">
        <Link to="/portfolio">Back to Portfolio</Link>
      </Button>
    </div>
  ),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const project = Route.useLoaderData();

  return (
    <>
      <section className="bg-slate-deep py-20 text-slate-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm text-slate-ink/70 hover:text-slate-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Portfolio
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-royal-glow">
            {project.category} &middot; {project.client} &middot; {project.year}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-ink/80 sm:text-lg">{project.summary}</p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-border bg-slate-deep">
            <img
              src={project.image}
              alt={project.title}
              width={1024}
              height={768}
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">The Challenge</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.challenge}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">Our Solution</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.solution}</p>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-border bg-secondary/40 p-8">
            <h2 className="font-display text-2xl font-bold text-foreground">Measurable Impact</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {project.results.map((result) => (
                <li key={result} className="flex items-start gap-2.5 text-sm font-medium text-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
            <Button asChild className="gap-1.5">
              <Link to="/contact">
                Build Something Similar <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
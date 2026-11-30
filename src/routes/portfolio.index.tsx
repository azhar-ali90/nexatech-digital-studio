import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROJECTS, type ProjectItem } from "@/data/agency";

const CATEGORIES: ("All" | ProjectItem["category"])[] = ["All", "Websites", "Apps", "E-Commerce"];

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Portfolio — NexaTech Solutions" },
      {
        name: "description",
        content:
          "Explore case studies across websites, mobile apps, and e-commerce stores crafted by NexaTech Solutions.",
      },
      { property: "og:title", content: "Portfolio — NexaTech Solutions" },
      {
        property: "og:description",
        content: "Selected digital products, web platforms, and storefronts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectItem["category"]>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <>
      <section className="bg-slate-deep py-20 text-slate-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">Selected Work</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-ink/75 sm:text-lg">
            A showcase of websites, mobile apps, and e-commerce flagships engineered for measurable
            business impact.
          </p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-accent"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="hover-lift group flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-deep">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {project.category} &middot; {project.year}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold text-foreground">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border">
                    <Button asChild variant="outline" className="w-full justify-between">
                      <Link to="/portfolio/$id" params={{ id: project.id }}>
                        View Case Study <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
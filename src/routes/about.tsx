import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import teamOffice from "@/assets/team-office.jpg";
import { CORE_VALUES, TEAM_MEMBERS, WORKFLOW_STEPS } from "@/data/agency";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — NexaTech Solutions" },
      {
        name: "description",
        content:
          "Meet the leadership team behind NexaTech Solutions, our mission, core values, and 4-step delivery workflow.",
      },
      { property: "og:title", content: "About Us — NexaTech Solutions" },
      {
        property: "og:description",
        content: "Digital engineering studio founded by Azhar Ali in Karachi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      {/* Mission */}
      <section className="bg-slate-deep py-20 text-slate-ink">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-glow">
              Our Mission
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
              Engineering digital clarity from Karachi to the world.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-ink/80">
              Founded by Azhar Ali, NexaTech Solutions exists to bridge the gap between high-craft
              product design and reliable full-stack engineering. We work as a focused, senior
              partner for companies that refuse to settle for generic templates.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="gap-1.5">
                <Link to="/contact">
                  Work With Us <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-ink/15">
            <img
              src={teamOffice}
              alt="NexaTech Solutions leadership team collaborating in Karachi"
              width={1024}
              height={768}
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4-Step Workflow */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Our Delivery Process
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Four structured phases that keep every engagement predictable, fast, and transparent.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.step} className="rounded-xl border border-border bg-card p-6">
                <span className="font-display text-3xl font-bold text-primary">{item.step}</span>
                <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-border bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Core Values
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {CORE_VALUES.map((value) => (
              <div key={value.title} className="border-t-2 border-primary pt-5">
                <h3 className="font-display text-xl font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Leadership Team
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="hover-lift rounded-xl border border-border bg-card p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 font-display text-base font-bold text-primary">
                  {member.initials}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-primary">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
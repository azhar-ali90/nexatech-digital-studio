import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { PRICING_TIERS } from "@/data/agency";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — NexaTech Solutions" },
      {
        name: "description",
        content:
          "Transparent Starter, Business Pro, and Enterprise digital agency plans with monthly or yearly billing.",
      },
      { property: "og:title", content: "Pricing — NexaTech Solutions" },
      {
        property: "og:description",
        content: "Clear, predictable pricing for websites, apps, and digital growth.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <section className="bg-slate-deep py-20 text-slate-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">Transparent Pricing</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-ink/75 sm:text-lg">
            Straightforward packages designed for every stage of growth. Pick a tier to pre-fill
            your project brief.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-slate-ink/15 bg-slate-surface px-4 py-2.5">
            <span className={`text-sm font-medium ${!yearly ? "text-slate-ink" : "text-slate-ink/60"}`}>
              Monthly
            </span>
            <Switch
              checked={yearly}
              onCheckedChange={setYearly}
              aria-label="Toggle yearly billing"
            />
            <span className={`text-sm font-medium ${yearly ? "text-slate-ink" : "text-slate-ink/60"}`}>
              Yearly <span className="ml-1 text-xs text-royal-glow">(Save 20%)</span>
            </span>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => {
              const price = yearly ? tier.yearlyPrice : tier.monthlyPrice;
              return (
                <article
                  key={tier.id}
                  className={`hover-lift flex flex-col justify-between rounded-2xl border p-8 ${
                    tier.featured
                      ? "border-primary bg-slate-deep text-slate-ink shadow-xl"
                      : "border-border bg-card text-foreground"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-2xl font-bold">{tier.name}</h2>
                      {tier.featured && (
                        <span className="rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-2 text-sm ${
                        tier.featured ? "text-slate-ink/75" : "text-muted-foreground"
                      }`}
                    >
                      {tier.tagline}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1">
                      <span className="font-display text-4xl font-bold">
                        ${price.toLocaleString()}
                      </span>
                      <span
                        className={`text-sm ${
                          tier.featured ? "text-slate-ink/65" : "text-muted-foreground"
                        }`}
                      >
                        / {yearly ? "mo billed yearly" : "month"}
                      </span>
                    </div>

                    <ul className="mt-8 space-y-3">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              tier.featured ? "text-royal-glow" : "text-primary"
                            }`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-current/10">
                    <Button
                      asChild
                      size="lg"
                      variant={tier.featured ? "default" : "outline"}
                      className="w-full gap-1.5"
                    >
                      <Link
                        to="/contact"
                        search={{
                          plan: tier.name,
                          billing: yearly ? "Yearly" : "Monthly",
                        }}
                      >
                        Choose Plan <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "sonner";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS, PRICING_TIERS, SERVICES } from "@/data/agency";

const contactSearchSchema = z.object({
  plan: z.string().optional(),
  billing: z.string().optional(),
  service: z.string().optional(),
});

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  service: z.string().min(1, "Please select a service."),
  budget: z.string().min(1, "Please select a budget range."),
  message: z.string().trim().min(10, "Please share a few details about your project.").max(1500),
});

const BUDGET_OPTIONS = [
  "$1,500 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "Custom / Undecided",
];

export const Route = createFileRoute("/contact")({
  validateSearch: (search) => contactSearchSchema.parse(search),
  head: () => ({
    meta: [
      { title: "Contact & Free Quote — NexaTech Solutions" },
      {
        name: "description",
        content:
          "Request a free project quote from NexaTech Solutions in Karachi. Tell us about your website, app, or e-commerce goals.",
      },
      { property: "og:title", content: "Contact & Free Quote — NexaTech Solutions" },
      {
        property: "og:description",
        content: "Start your next digital project with NexaTech Solutions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { plan, billing, service: initialService } = Route.useSearch();

  const matchedTier = PRICING_TIERS.find((t) => t.name === plan);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(initialService ?? SERVICES[0]?.title ?? "Web Development");
  const [budget, setBudget] = useState(matchedTier?.budgetLabel ?? "$5,000 – $15,000");
  const [message, setMessage] = useState(
    plan ? `Interested in the ${plan} plan (${billing ?? "Monthly"} billing). ` : ""
  );
  const [errors, setErrors] = useState<Partial<Record<keyof z.infer<typeof inquirySchema>, string>>>({});

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (plan) {
      const tier = PRICING_TIERS.find((t) => t.name === plan);
      if (tier) setBudget(tier.budgetLabel);
      setMessage(`Interested in the ${plan} plan (${billing ?? "Monthly"} billing). `);
    }
  }, [plan, billing]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = inquirySchema.safeParse({ name, email, service, budget, message });
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof z.infer<typeof inquirySchema>, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof z.infer<typeof inquirySchema> | undefined;
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      toast.error("Please check the highlighted fields.");
      return;
    }

    setErrors({});
    toast.success("Quote request received!", {
      description: `Thanks ${parsed.data.name} — our Karachi team will respond to ${parsed.data.email} within 24 hours.`,
    });
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <>
      <section className="bg-slate-deep py-20 text-slate-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">Get a Free Quote</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-ink/75 sm:text-lg">
            Tell us about your project and we'll prepare a tailored proposal, timeline, and fixed
            estimate.
          </p>
          {plan && (
            <p className="mt-4 inline-block rounded-lg border border-royal-glow/40 bg-primary/20 px-3.5 py-1.5 text-sm font-medium text-slate-ink">
              Selected Plan: {plan} ({billing ?? "Monthly"})
            </p>
          )}
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 rounded-2xl border border-border bg-card p-8 lg:col-span-3"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Tariq Mahmood"
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="service">Service Needed</Label>
                <select
                  id="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">Estimated Budget</Label>
                <select
                  id="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Project Details</Label>
              <Textarea
                id="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your goals, target launch date, or links to existing sites..."
              />
              {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
            </div>

            <Button type="submit" size="lg" className="w-full gap-2 sm:w-auto">
              Send Inquiry <Send className="h-4 w-4" />
            </Button>
          </form>

          <aside className="space-y-8 lg:col-span-2">
            <div className="rounded-2xl border border-border bg-secondary/40 p-7">
              <h2 className="font-display text-xl font-bold text-foreground">Karachi Office</h2>
              <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Suite 804, Harbour Front Tower, Clifton Block 4, Karachi, Pakistan</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <span>+92 (21) 3582-4910</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span>hello@nexatechsolutions.pk</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-primary" />
                  <span>Mon – Fri, 9:00 AM – 6:30 PM PKT</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-foreground">
                Frequently Asked Questions
              </h2>
              <Accordion type="single" collapsible className="mt-4">
                {FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`faq-${idx}`}>
                    <AccordionTrigger className="text-left text-sm font-medium">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
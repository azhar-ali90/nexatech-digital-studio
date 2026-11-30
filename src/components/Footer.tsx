import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/agency";

export function Footer() {
  return (
    <footer className="bg-slate-deep text-slate-ink border-t border-slate-ink/10">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5 font-display text-lg font-bold">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                NX
              </span>
              <span>
                NexaTech <span className="text-royal-glow">Solutions</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-ink/70">
              High-craft digital engineering, UI/UX design, and growth studio helping ambitious
              brands ship standout web and mobile products.
            </p>
            <p className="text-xs font-medium text-royal-glow">Created by Azhar Ali</p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-ink">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-ink/70">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services/$id"
                    params={{ id: service.id }}
                    className="transition-colors hover:text-slate-ink"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-ink">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-ink/70">
              <li><Link to="/portfolio" className="hover:text-slate-ink transition-colors">Portfolio</Link></li>
              <li><Link to="/pricing" className="hover:text-slate-ink transition-colors">Pricing</Link></li>
              <li><Link to="/about" className="hover:text-slate-ink transition-colors">About Us</Link></li>
              <li>
                <Link to="/contact" className="inline-flex items-center gap-1 hover:text-slate-ink transition-colors">
                  Start a Project <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-ink">
              Karachi Studio
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-ink/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-glow" />
                <span>Suite 804, Harbour Front Tower, Clifton Block 4, Karachi</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-royal-glow" />
                <span>+92 (21) 3582-4910</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-royal-glow" />
                <span>hello@nexatechsolutions.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-ink/10 pt-8 text-xs text-slate-ink/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} NexaTech Solutions. All rights reserved.</p>
          <p>Engineered with precision in Karachi by Azhar Ali.</p>
        </div>
      </div>
    </footer>
  );
}
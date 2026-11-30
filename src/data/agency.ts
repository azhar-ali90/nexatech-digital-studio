import projectFintech from "@/assets/project-fintech.jpg";
import projectCommerce from "@/assets/project-commerce.jpg";
import projectMobile from "@/assets/project-mobile.jpg";

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  timeline: string;
  startingAt: string;
  deliverables: string[];
  techStack: string[];
  outcomes: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: "Websites" | "Apps" | "E-Commerce";
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  stack: string[];
  year: string;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  budgetLabel: string;
  featured?: boolean;
  features: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "web-development",
    title: "Web Development",
    shortDesc: "High-speed corporate websites, SaaS platforms, and custom web apps engineered for scale.",
    fullDesc:
      "We architect resilient, sub-second web applications using modern TypeScript frameworks, edge-ready APIs, and clean component systems built to convert visitors into long-term customers.",
    timeline: "4–8 Weeks",
    startingAt: "$2,500",
    deliverables: [
      "Custom responsive frontend architecture",
      "Scalable API & database integration",
      "Core Web Vitals & accessibility optimization",
      "Automated CI/CD deployment & monitoring",
    ],
    techStack: ["React", "TypeScript", "TanStack", "Node.js", "PostgreSQL", "Tailwind CSS"],
    outcomes: [
      { label: "Avg. Lighthouse Score", value: "98/100" },
      { label: "Uptime SLA", value: "99.9%" },
      { label: "Faster Load Times", value: "3.2x" },
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortDesc: "Research-backed product interfaces, interactive prototypes, and cohesive design systems.",
    fullDesc:
      "Our design studio turns complex workflows into intuitive digital experiences. From wireframes to tokenized Figma component libraries, every screen is crafted for clarity and brand distinction.",
    timeline: "2–5 Weeks",
    startingAt: "$1,800",
    deliverables: [
      "User journey mapping & information architecture",
      "Interactive high-fidelity Figma prototypes",
      "Reusable design system & brand UI kit",
      "Usability testing & developer handoff specs",
    ],
    techStack: ["Figma", "Design Tokens", "Prototyping", "WCAG 2.1 AA", "Motion Design"],
    outcomes: [
      { label: "Conversion Lift", value: "+42%" },
      { label: "Task Completion", value: "94%" },
      { label: "Dev Handoff Speed", value: "2x" },
    ],
  },
  {
    id: "ecommerce-stores",
    title: "E-Commerce Stores",
    shortDesc: "Conversion-focused online storefronts with seamless checkout, inventory, and analytics.",
    fullDesc:
      "Launch a flagship online store engineered for high average order value and effortless mobile checkout. We integrate local and international payment gateways, ERP sync, and personalized merchandising.",
    timeline: "5–9 Weeks",
    startingAt: "$3,500",
    deliverables: [
      "Custom storefront & mobile-first product pages",
      "Multi-currency & local payment gateway setup",
      "Inventory, shipping & order automation",
      "Abandoned cart recovery & analytics tracking",
    ],
    techStack: ["Shopify Plus", "Next-Gen Headless", "Stripe", "PayFast", "Klaviyo"],
    outcomes: [
      { label: "Checkout Conversion", value: "+38%" },
      { label: "Mobile Revenue Share", value: "74%" },
      { label: "Page Speed", value: "<1.1s" },
    ],
  },
  {
    id: "seo-marketing",
    title: "SEO & Marketing",
    shortDesc: "Technical SEO, content strategy, and performance campaigns that drive qualified pipeline.",
    fullDesc:
      "We pair technical search engineering with data-driven acquisition campaigns so your brand captures high-intent traffic and turns organic visibility into measurable revenue.",
    timeline: "Ongoing Monthly",
    startingAt: "$1,200/mo",
    deliverables: [
      "Full technical SEO audit & schema markup",
      "Keyword architecture & editorial content plan",
      "Conversion rate optimization & landing pages",
      "Monthly executive ROI & ranking dashboards",
    ],
    techStack: ["Google Search Console", "GA4", "Semrush", "Technical Schema", "Meta & Google Ads"],
    outcomes: [
      { label: "Organic Traffic Growth", value: "+185%" },
      { label: "Cost Per Lead Drop", value: "-34%" },
      { label: "First-Page Keywords", value: "450+" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "apex-wealth-portal",
    title: "Apex Wealth Analytics Portal",
    client: "Apex Capital Partners",
    category: "Websites",
    image: projectFintech,
    summary: "Real-time portfolio intelligence and client reporting platform for institutional investors.",
    challenge:
      "Apex relied on fragmented spreadsheets and a slow legacy portal that caused a 48% drop-off among mobile advisors.",
    solution:
      "We designed and engineered a unified dark-slate analytics web platform with real-time charting, role-based access, and instant PDF reporting.",
    results: ["3.4x faster portfolio load times", "61% increase in daily advisor engagement", "$120M+ in assets tracked daily"],
    stack: ["React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    year: "2026",
  },
  {
    id: "odyssey-luxury-store",
    title: "Odyssey Flagship E-Commerce",
    client: "Odyssey Retail Group",
    category: "E-Commerce",
    image: projectCommerce,
    summary: "Editorial headless storefront for a contemporary fashion and homeware house.",
    challenge:
      "High cart abandonment on mobile devices and sluggish image-heavy lookbooks were capping seasonal campaign sales.",
    solution:
      "Built a crisp, editorial storefront with instant collection filtering, one-tap checkout, and automated inventory sync across 4 warehouses.",
    results: ["+46% mobile checkout conversion", "2.1x higher average session duration", "99.98% uptime during peak sales"],
    stack: ["Headless Commerce", "TypeScript", "Stripe", "Edge CDN"],
    year: "2026",
  },
  {
    id: "voltpay-swiftlogix-suite",
    title: "VoltPay & SwiftLogix Mobile Suite",
    client: "VoltFin Logistics",
    category: "Apps",
    image: projectMobile,
    summary: "Dual mobile experience combining instant merchant payouts with live parcel tracking.",
    challenge:
      "Merchants needed a single ecosystem to track cross-city deliveries and settle cash-on-delivery balances in real time.",
    solution:
      "Delivered a sleek dark-mode mobile UI system with live route telemetry, instant wallet transfers, and biometric security.",
    results: ["140K+ active monthly users", "4.9-star average app store rating", "80% faster COD settlement"],
    stack: ["React Native", "TypeScript", "Node.js", "WebSockets"],
    year: "2025",
  },
  {
    id: "meridian-cloud-site",
    title: "Meridian Cloud Enterprise Site",
    client: "Meridian Infrastructure",
    category: "Websites",
    image: projectFintech,
    summary: "High-converting B2B marketing website and interactive architecture calculator.",
    challenge:
      "Meridian's technical product was difficult for enterprise buyers to evaluate quickly, slowing down sales cycles.",
    solution:
      "Crafted a clear editorial site with interactive ROI benchmarks, technical documentation search, and instant demo routing.",
    results: ["+72% qualified enterprise demos", "99 Lighthouse performance score", "40% shorter sales discovery"],
    stack: ["TanStack Start", "TypeScript", "Tailwind CSS", "SEO Schema"],
    year: "2025",
  },
  {
    id: "kora-artisan-market",
    title: "Kora Direct-to-Consumer Store",
    client: "Kora Living",
    category: "E-Commerce",
    image: projectCommerce,
    summary: "Multi-region e-commerce store with localized pricing and subscription refills.",
    challenge:
      "Expanding from Pakistan to the UAE and UK required localized currencies, duties calculation, and fast global delivery.",
    solution:
      "Engineered a multi-currency storefront with automated regional pricing, bundle builders, and retention email flows.",
    results: ["+118% international order volume", "32% repeat customer rate", "1.0s global median load time"],
    stack: ["Shopify Plus", "React", "Klaviyo", "Multi-Currency API"],
    year: "2025",
  },
  {
    id: "pulse-health-companion",
    title: "Pulse Telehealth & Booking App",
    client: "Pulse Care Network",
    category: "Apps",
    image: projectMobile,
    summary: "Patient-first appointment booking, digital prescriptions, and lab results app.",
    challenge:
      "Patients struggled with phone-based clinic bookings and missed follow-ups across 18 partner hospitals.",
    solution:
      "Designed a calm, accessible mobile app with 30-second doctor booking, automated reminders, and encrypted lab records.",
    results: ["55% reduction in missed appointments", "65K+ digital bookings in 6 months", "96% patient satisfaction"],
    stack: ["React Native", "TypeScript", "PostgreSQL", "FHIR API"],
    year: "2026",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Ideal for ambitious startups launching a crisp digital presence.",
    monthlyPrice: 1490,
    yearlyPrice: 1190,
    budgetLabel: "$1,500 – $5,000",
    features: [
      "Up to 5 custom-designed pages",
      "Mobile-first responsive layout",
      "On-page technical SEO setup",
      "Contact form & CRM integration",
      "30 days post-launch support",
    ],
  },
  {
    id: "business-pro",
    name: "Business Pro",
    tagline: "Our flagship package for scaling companies and high-growth brands.",
    monthlyPrice: 3290,
    yearlyPrice: 2690,
    budgetLabel: "$5,000 – $15,000",
    featured: true,
    features: [
      "Custom multi-page web app or store",
      "Bespoke UI/UX design system in Figma",
      "CMS, analytics & conversion tracking",
      "Performance & Core Web Vitals tuning",
      "Dedicated project lead & 90-day support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "End-to-end product engineering and dedicated squads for market leaders.",
    monthlyPrice: 6900,
    yearlyPrice: 5600,
    budgetLabel: "$15,000+",
    features: [
      "Full-stack custom software & APIs",
      "Dedicated design & engineering pod",
      "Enterprise security, SSO & SLA",
      "Ongoing CRO, SEO & growth sprints",
      "24/7 priority monitoring & support",
    ],
  },
];

export const TRUSTED_CLIENTS = [
  "Apex Capital",
  "Odyssey Retail",
  "VoltFin Logistics",
  "Meridian Cloud",
  "Kora Living",
  "Pulse Care",
];

export const STATS = [
  { value: "140+", label: "Digital Products Shipped" },
  { value: "98%", label: "Client Retention Rate" },
  { value: "$48M+", label: "Client Revenue Influenced" },
  { value: "12+", label: "Global Markets Served" },
];

export const TESTIMONIALS = [
  {
    quote:
      "NexaTech Solutions rebuilt our entire investor portal ahead of schedule. The speed and visual polish immediately elevated how enterprise clients perceive us.",
    author: "Tariq Mahmood",
    role: "Managing Director, Apex Capital",
  },
  {
    quote:
      "Azhar Ali and his team combine rare engineering rigor with genuine design taste. Our mobile conversion jumped 46% in the first quarter after launch.",
    author: "Sana Siddiqui",
    role: "Head of Digital, Odyssey Retail",
  },
  {
    quote:
      "From discovery workshops to launch day, communication was effortless. They feel like an embedded product team rather than an outside agency.",
    author: "Daniel Lindholm",
    role: "VP of Product, Meridian Cloud",
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Discovery",
    desc: "We audit your goals, audience, and technical landscape to map a clear product blueprint.",
  },
  {
    step: "02",
    title: "Design",
    desc: "Interactive prototypes and a crisp visual system validated before a single line of code is written.",
  },
  {
    step: "03",
    title: "Develop",
    desc: "Clean, modular TypeScript engineering with weekly live previews and automated quality checks.",
  },
  {
    step: "04",
    title: "Launch",
    desc: "Zero-downtime deployment, performance verification, and ongoing growth optimization.",
  },
];

export const CORE_VALUES = [
  {
    title: "Craft Over Shortcuts",
    desc: "Every interaction, typography scale, and API response is engineered to hold up under real-world scale.",
  },
  {
    title: "Radical Transparency",
    desc: "Clear timelines, fixed milestones, and direct access to the engineers and designers building your product.",
  },
  {
    title: "Measurable Outcomes",
    desc: "We measure success by conversion lift, load speed, and revenue growth—never vanity deliverables.",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Azhar Ali",
    role: "Founder & Principal Architect",
    bio: "Leads technical vision and client strategy at NexaTech Solutions, with a focus on high-craft web engineering.",
    initials: "AA",
  },
  {
    name: "Hina Farooq",
    role: "Head of UI/UX Design",
    bio: "Directs brand systems and product interfaces for fintech, SaaS, and luxury e-commerce clients.",
    initials: "HF",
  },
  {
    name: "Bilal Qureshi",
    role: "Lead Full-Stack Engineer",
    bio: "Specializes in distributed TypeScript architectures, headless commerce, and cloud performance.",
    initials: "BQ",
  },
  {
    name: "Zainab Raza",
    role: "Director of Growth & SEO",
    bio: "Drives technical SEO, analytics attribution, and acquisition strategies for B2B and D2C brands.",
    initials: "ZR",
  },
];

export const FAQS = [
  {
    q: "How quickly can NexaTech Solutions start my project?",
    a: "We typically kick off discovery within 5 business days of scope approval. You'll receive a dedicated project timeline and milestone plan on day one.",
  },
  {
    q: "Do you work with international clients outside Karachi?",
    a: "Yes. While our studio is headquartered in Karachi, over 70% of our clients are based across the UK, UAE, Europe, and North America.",
  },
  {
    q: "Can I upgrade or customize a pricing tier?",
    a: "Absolutely. Our Starter, Business Pro, and Enterprise tiers serve as transparent starting points—we tailor deliverables to match your exact roadmap.",
  },
  {
    q: "What happens after my website or app launches?",
    a: "Every build includes post-launch support, performance monitoring, and full source-code ownership. Optional monthly growth retainers are also available.",
  },
];
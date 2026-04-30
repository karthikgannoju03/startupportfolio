import { FormEvent, type ReactNode, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { IconCloudDemo } from "@/components/ui/icon-cloud-demo";
import { AnimatedSection } from "@/components/portfolio/AnimatedSection";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  CircleCheckBig,
  ShieldCheck,
  Sparkles,
  Timer,
  X,
} from "lucide-react";
import secureIcon from "@/assets/secure.png";

const trustUseCases = [
  "Product Launches",
  "Investor Due Diligence",
  "Compliance Audits",
  "Enterprise Sales Security Reviews",
];

const services = [
  {
    title: "Web Application VAPT",
    description:
      "OWASP Top 10, auth bypass, IDOR, XSS, SSRF, business logic flaws.",
  },
  {
    title: "API Security Testing",
    description:
      "JWT flaws, rate limits, auth abuse, data leakage, privilege escalation.",
  },
  {
    title: "Cloud Security Review",
    description:
      "Amazon Web Services / Microsoft Azure / Google Cloud misconfigurations, IAM, storage exposure.",
  },
  {
    title: "Mobile App Security Testing",
    description: "Android / iOS storage, token leaks, API abuse.",
  },
  {
    title: "Source Code Security Review",
    description: "Secrets, insecure logic, injection risks.",
  },
];

const reasons = [
  "Startup-friendly pricing",
  "Fast delivery (3–5 days)",
  "Clear remediation steps",
  "Re-test after fixes",
  "No scare tactics",
  "Founder-level communication",
  "Confidential & NDA-ready",
];

const process = [
  {
    step: "Step 1 — Scope Call",
    text: "Understand app, APIs, environment.",
  },
  {
    step: "Step 2 — Manual + Automated Testing",
    text: "Deep exploitation-focused testing.",
  },
  {
    step: "Step 3 — Risk Report",
    text: "Executive summary + technical findings.",
  },
  {
    step: "Step 4 — Fix Support",
    text: "Help dev team patch issues.",
  },
  {
    step: "Step 5 — Retesting",
    text: "Verify vulnerabilities are resolved.",
  },
];

const processPhases = process.map((item) => {
  const [stepLabel, ...rest] = item.step.split("—");
  return {
    indexLabel: stepLabel.trim(),
    title: rest.join("—").trim(),
    text: item.text,
  };
});

const findings = [
  {
    company: "SaaS Startup",
    issue: "Found broken access control allowing user data access.",
  },
  {
    company: "Fintech API",
    issue: "Weak token validation leading to account takeover risk.",
  },
  {
    company: "E-commerce",
    issue: "Payment workflow logic bypass.",
  },
  {
    company: "Mobile App",
    issue: "Hardcoded production keys.",
  },
];

const pricing = [
  { plan: "Starter Scan", fit: "MVP / Landing App", price: "₹10k+" },
  { plan: "Growth Pentest", fit: "SaaS / API", price: "₹25k+" },
  { plan: "Launch Audit", fit: "Pre-release", price: "₹40k+" },
  { plan: "Custom Retainer", fit: "Ongoing Security", price: "Contact" },
];

const faqs = [
  {
    q: "How long does testing take?",
    a: "Usually 3–7 business days.",
  },
  {
    q: "Will you sign NDA?",
    a: "Yes.",
  },
  {
    q: "Do you provide retesting?",
    a: "Yes.",
  },
  {
    q: "Do startups need VAPT early?",
    a: "Yes—cheaper to fix before scale.",
  },
  {
    q: "Do you test APIs?",
    a: "Yes.",
  },
];

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xnjlengy";

function SectionReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

const skillBars = [
  {
    label: "Web VAPT (OWASP Top 10)",
    description: "End-to-end testing of critical web attack paths with practical fix guidance.",
  },
  {
    label: "API Security & Auth Bypass",
    description: "Validation of auth, token handling, and privilege boundaries across API flows.",
  },
  {
    label: "Cloud IAM & Exposure Review",
    description: "Focused review of IAM policies, storage exposure, and cloud misconfiguration risk.",
  },
  {
    label: "Network Recon (Nmap / Wireshark)",
    description: "Structured reconnaissance to identify exposed services and suspicious traffic behavior.",
  },
  {
    label: "Password / Access Hardening",
    description: "Assessment of access controls and credential hygiene to reduce takeover risk.",
  },
] as const;

function AnimatedSkillBars() {
  return <AnimatedSection skills={skillBars} />;
}

export const CyberSecurityLanding = () => {
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const reducedMotion = useReducedMotion();

  const openContactForm = () => {
    setSubmitted(false);
    setShowForm(true);
  };

  const closeContactForm = () => {
    setShowForm(false);
    setIsSubmitting(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      setSubmitted(true);
      e.currentTarget.reset();
    }

    setIsSubmitting(false);
  };

  return (
    <main className="min-h-screen overflow-x-hidden">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/90">
        <nav className="container flex h-16 items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 font-display text-lg font-bold">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <span>
              Startup <span className="text-gradient-primary">Security</span>
            </span>
          </a>
          <Button size="sm" className="rounded-full" onClick={openContactForm}>
            Book Free Security Call
          </Button>
        </nav>
      </header>

      <section id="hero" className="relative overflow-hidden py-20 md:py-28">
        <div className="scan-grid absolute inset-0 opacity-40 -z-10" />

        <div className="container relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative z-10 lg:pl-8">
            <motion.div
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              <Badge className="mb-5 border-primary/30 bg-primary/15 text-primary">
                <Sparkles className="mr-1 h-3 w-3" />
                Offensive Security for Startups
              </Badge>
            </motion.div>

            <motion.h1
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.06 }}
              className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl"
            >
              Protect Your Startup Before Hackers Do
            </motion.h1>

            <motion.p
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.14 }}
              className="mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl"
            >
              VAPT Services for SaaS, Fintech, AI & Growing Startups.
            </motion.p>

            <motion.p
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.2 }}
              className="mt-3 max-w-2xl text-muted-foreground"
            >
              We identify vulnerabilities in your web app, APIs, cloud, and mobile apps before
              attackers exploit them.
            </motion.p>

            <motion.div
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.26 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Button className="group rounded-full glow-primary" onClick={openContactForm}>
                Book Free Security Call
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="secondary" className="rounded-full" onClick={openContactForm}>
                Get Quote in 30 Minutes
              </Button>
              <Button
                variant="outline"
                className="rounded-full border-primary/40 bg-background/40"
                onClick={openContactForm}
              >
                Download Sample Report
              </Button>
            </motion.div>

            <motion.div
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.32 }}
              className="mt-8 flex flex-wrap gap-3 text-sm"
            >
              {["Confidential NDA", "Detailed Report", "Fast Turnaround", "Retesting Included"].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-card/70 px-3 py-1.5 text-muted-foreground"
                  >
                    <CircleCheckBig className="h-3.5 w-3.5 text-primary" />
                    {item}
                  </span>
                ),
              )}
            </motion.div>
          </div>
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.08 }}
            className="relative z-10 hidden md:block lg:translate-x-12"
          >
            <div className="h-[500px] w-[620px] max-w-full">
              <IconCloudDemo />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/25 py-8">
        <SectionReveal className="container">
          <p className="mb-3 text-sm font-medium text-foreground/85">
            Used by startup founders preparing for:
          </p>
          <div className="flex flex-wrap gap-3">
            {trustUseCases.map((item) => (
              <Badge key={item} variant="secondary" className="rounded-full px-4 py-1.5 text-xs">
                {item}
              </Badge>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section className="container py-20" id="services">
        <SectionReveal className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="chip mb-3">Offensive Security Services</p>
            <h2 className="text-3xl font-bold md:text-4xl">Services Built for Fast-Moving Teams</h2>
          </div>
          <div className="hidden items-center gap-2 text-sm text-muted-foreground md:flex">
            <Timer className="h-4 w-4 text-primary" />
            Delivery in 3–5 days for most scopes
          </div>
        </SectionReveal>

        <SectionReveal className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <motion.div
              key={service.title}
              whileHover={{
                y: -4,
                scale: 1.01,
                boxShadow: "0 0 50px rgba(97,255,180,0.18)",
              }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full"
            >
              <Card
                key={service.title}
                className="group glass-card border-primary/20 bg-card/60 transition-colors duration-200 hover:border-primary/40"
              >
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </SectionReveal>
      </section>

      <section className="container py-20">
        <SectionReveal>
          <h2 className="text-3xl font-bold md:text-4xl">Why Startups Choose Us</h2>
        </SectionReveal>
        <SectionReveal className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <motion.div
              key={reason}
              whileHover={{ y: -3, scale: 1.01 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="glass-card flex items-center gap-2 p-4"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
              <span className="text-sm">{reason}</span>
            </motion.div>
          ))}
        </SectionReveal>
      </section>

      <section className="container py-20">
        <SectionReveal>
          <h2 className="text-3xl font-bold md:text-4xl">Security Testing Process</h2>
        </SectionReveal>
        <SectionReveal className="mt-10">
          <div className="rounded-3xl border border-primary/40 bg-[linear-gradient(145deg,hsl(156_44%_14%),hsl(165_53%_11%))] p-5 shadow-[0_20px_50px_rgba(6,35,28,0.52)] md:p-8">
            <div className="grid items-center gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-[250px_1fr]">
              <motion.div
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reducedMotion ? undefined : { y: -6, scale: 1.02 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="mx-auto flex w-full max-w-[250px] flex-col items-center p-2"
              >
                <img
                  src={secureIcon}
                  alt="Computer security icon"
                  className="h-24 w-24 object-contain drop-shadow-[0_8px_16px_rgba(34,211,130,0.45)]"
                />
              </motion.div>

              <div className="relative space-y-3 pl-10 md:pl-12">
                <div className="absolute left-2 top-10 h-[calc(100%-3.75rem)] w-[2px] bg-primary/60 md:left-3" />
                <div className="absolute left-2 top-10 h-[2px] w-6 bg-primary/60 md:left-3 md:w-8" />
                {processPhases.map((item, i) => (
                  <motion.div
                    key={`${item.indexLabel}-${item.title}`}
                    initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 22 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.45, ease: "easeOut", delay: i * 0.08 }}
                    className="relative"
                  >
                    <div className="absolute -left-6 top-1/2 h-px w-6 -translate-y-1/2 bg-primary/70 md:-left-8 md:w-8" />
                    <div className="absolute -left-9 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border border-primary-foreground/70 bg-primary shadow-[0_0_10px_rgba(34,211,130,0.65)] md:-left-[2.65rem]" />
                    <motion.div
                      whileHover={
                        reducedMotion
                          ? undefined
                          : {
                              scale: 1.02,
                              x: 4,
                              boxShadow: "0 14px 30px rgba(12,62,45,0.6)",
                            }
                      }
                      className="rounded-r-full rounded-l-2xl border border-primary/55 bg-[linear-gradient(90deg,hsl(154_64%_32%),hsl(155_73%_27%))] px-5 py-3.5 shadow-[0_10px_22px_rgba(12,62,45,0.46)]"
                    >
                      <div className="grid gap-1.5 md:grid-cols-[minmax(220px,0.95fr)_1fr] md:items-center md:gap-4">
                        <p className="text-sm font-semibold text-primary-foreground md:text-base">
                          <span className="mr-2 text-primary-foreground/85">{item.indexLabel}</span>
                          {item.title}
                        </p>
                        <p className="border-l border-primary-foreground/35 pl-3 text-xs text-primary-foreground/90 md:text-sm">
                          {item.text}
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      <section className="container py-20" id="skills">
        <SectionReveal>
          <AnimatedSkillBars />
        </SectionReveal>
      </section>

      <section className="container py-20">
        <SectionReveal className="mb-8">
          <h2 className="text-3xl font-bold md:text-4xl">Example Findings</h2>
        </SectionReveal>

        <SectionReveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {findings.map((finding, idx) => (
              <motion.div
                key={finding.company}
                whileHover={{
                  y: -3,
                  boxShadow: "0 0 45px rgba(97,255,180,0.18)",
                }}
                transition={{ duration: 0.2, ease: "easeOut", delay: idx * 0.01 }}
              >
                <Card className="border-primary/25 bg-card/50">
                  <CardContent className="p-6">
                    <p className="text-sm uppercase tracking-wide text-primary">
                      {finding.company}
                    </p>
                    <p className="mt-3 text-muted-foreground">{finding.issue}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section className="container py-20">
        <SectionReveal>
          <div className="mt-2 md:mt-6">
            <div className="mb-6 flex justify-center md:hidden">
              <div className="flex h-40 w-40 items-center justify-center rounded-full border border-primary/45 bg-[radial-gradient(circle,hsl(154_56%_22%)_0%,hsl(161_54%_14%)_70%)] p-5 text-center shadow-[0_0_35px_rgba(52,211,153,0.25)]">
                <h2 className="text-lg font-bold leading-tight text-primary-foreground">
                  Startup Security Scans
                </h2>
              </div>
            </div>

            <div className="relative">
              <div className="grid gap-4 md:gap-10 md:grid-cols-2">
                {pricing.map((item, idx) => (
                  <motion.div
                    key={item.plan}
                    whileHover={{
                      y: -4,
                      scale: 1.01,
                      boxShadow: "0 0 45px rgba(97,255,180,0.18)",
                    }}
                    transition={{ duration: 0.2, ease: "easeOut", delay: idx * 0.01 }}
                    className="md:min-h-[190px]"
                  >
                    <Card className="h-full border-border/80 bg-card/60">
                      <CardContent className="flex h-full flex-col justify-center p-6 text-center">
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">
                          {item.fit}
                        </p>
                        <h3 className="mt-2 text-xl font-semibold">{item.plan}</h3>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <div className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center md:flex">
                <motion.div
                  initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="flex h-40 w-40 items-center justify-center rounded-full border border-primary/50 bg-[radial-gradient(circle,hsl(154_56%_22%)_0%,hsl(161_54%_14%)_72%)] p-6 text-center shadow-[0_0_40px_rgba(52,211,153,0.28)]"
                >
                  <h2 className="text-lg font-bold leading-tight text-primary-foreground">
                    Startup Security Scans
                  </h2>
                </motion.div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      <section className="container py-20">
        <SectionReveal className="mb-8">
          <h2 className="text-3xl font-bold md:text-4xl">FAQ</h2>
        </SectionReveal>

        <SectionReveal>
          <Accordion type="single" collapsible className="mt-6 w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`faq-${i}`} className="border-border/70">
                <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SectionReveal>
      </section>

      <section id="final-cta" className="container pb-24 pt-8">
        <SectionReveal>
        <div className="relative overflow-hidden rounded-2xl border border-primary/35 bg-card/70 p-8 md:p-12">
          <div className="absolute inset-0 cta-shimmer opacity-40" />
          <div className="relative">
            <p className="chip mb-4">Launch Fast. Launch Secure.</p>
            <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">
              Get your startup tested before customers, investors, or attackers find issues first.
            </h2>
            <div className="mt-7">
              <Button size="lg" className="rounded-full px-8" onClick={openContactForm}>
                Book Free Security Call
              </Button>
            </div>
          </div>
        </div>
        </SectionReveal>
      </section>

      {showForm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-semibold">Quick Contact</h3>
              <button
                aria-label="Close contact form"
                className="rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground"
                onClick={closeContactForm}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <p className="rounded-xl border border-primary/30 bg-primary/10 p-4 text-sm text-primary">
                Thanks for choosing us, we will contact you within 24 hours.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Enter Name"
                  required
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email"
                  required
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter Phone"
                  required
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50"
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
};

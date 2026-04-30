import { Code, Smartphone, Palette, Puzzle, Gauge, ShieldCheck, Sparkles } from "lucide-react";

const services = [
  { icon: Code, title: " 1. Recon & Asset Discovery ", desc: "Building responsive and performant web applications using React, Next.js and modern JavaScript frameworks with pixel-perfect designs." },
  { icon: Smartphone, title: "2. Manual Testing (Burp Suite)", desc: "Creating mobile-first responsive interfaces that work seamlessly across all devices and screen sizes with exceptional user experience." },
  { icon: Palette, title: "3. Exploitation", desc: "Designing intuitive and visually appealing user interfaces with focus on usability, accessibility and brand consistency." },
  { icon: Puzzle, title: "4.Validation", desc: "Developing reusable, scalable component libraries and design systems that maintain consistency across projects." },
  { icon: Gauge, title: "5.Clear, Developer-Friendly Report", desc: "Optimizing web applications for speed, accessibility, and SEO using best practices and modern tooling." },
  { icon: ShieldCheck, title: "Code Review & Consulting", desc: "Providing expert code reviews, architectural consulting, and technical guidance to improve your team's productivity." },
];

export const Services = () => (
  <section id="services" className="container py-24">
    <div className="text-center">
      <div className="chip mx-auto mb-6"><Sparkles className="h-3 w-3" />What I Offer</div>
      <h2 className="font-urbanist text-4xl font-bold md:text-5xl">Built for innovation. Designed for results.</h2>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Comprehensive solutions to transform your ideas into exceptional digital experiences.</p>
    </div>

    <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <div key={s.title} className="glass-card group p-6 transition-all hover:border-primary/50 hover:-translate-y-1">
          <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
            <s.icon className="h-5 w-5" />
          </div>
          <h3 className="font-display text-lg font-semibold">{s.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

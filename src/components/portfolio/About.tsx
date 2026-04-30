import { Award, Code, Zap, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const expertise = [
  { icon: Award, title: "Expertise", desc: "Specializes in building scalable web applications with modern technologies and best practices." },
  { icon: Code, title: "Clean Code", desc: "Writing maintainable, well-documented code that scales." },
  { icon: Zap, title: "Performance", desc: "Optimizing for speed and efficiency across all devices." },
];

const metrics = [
  { v: "100%", l: "Client Satisfaction" },
  { v: "24/7", l: "Support Available" },
  { v: "Fast", l: "Delivery Time" },
];

export const About = () => (
  <section id="about" className="container py-24">
    <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
      <div>
        <div className="chip mb-6"><Code className="h-3 w-3" />CERTIFIED ETHICAL HACKER</div>
        <h2 className="font-urbanist text-4xl font-bold md:text-5xl">
          Crafting Digital<br />Experiences That Matter
        </h2>
        <p className="mt-6 text-muted-foreground">
          I’m an ethical hacker focused on securing startup web applications. I identify and help fix critical vulnerabilities—before they turn into real attacks. 
        </p>
        <p className="mt-4 text-muted-foreground">
          My work focuses on high-impact issues like authentication flaws, access control weaknesses, and API security risks, helping startups launch with confidence.
        </p>

        <div className="mt-8 grid grid-cols-3 gap-4">
          {[{v:"45+",l:"Happy Clients"},{v:"2.5K+",l:"Hours Coded"},{v:"500+",l:"Cups of Coffee"}].map((s) => (
            <div key={s.l} className="glass-card p-4">
              <div className="font-display text-2xl font-bold text-primary">{s.v}</div>
              <div className="text-xs text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>

        <Button variant="outline" className="mt-8 rounded-full border-primary/40 hover:bg-primary/10">
          <Download className="mr-2 h-4 w-4" />Download Resume
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {expertise.map((e) => (
          <div key={e.title} className="glass-card group p-6 transition-all hover:border-primary/50 hover:-translate-y-1">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground">
              <e.icon className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold">{e.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{e.desc}</p>
          </div>
        ))}
        <div className="glass-card sm:col-span-2 p-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            {metrics.map((m) => (
              <div key={m.l}>
                <div className="font-display text-2xl font-bold text-primary">{m.v}</div>
                <div className="mt-1 text-xs text-muted-foreground">{m.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

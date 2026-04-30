import { useState } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";

const filters = ["All", "Web Apps", "UI Components", "Full Stack"];
const projects = [
  { img: p1, title: "E-Commerce Platform", desc: "Full-stack online shopping application with real-time inventory management.", tags: ["React", "Node.js", "MongoDB", "Stripe"], badge: "Featured" },
  { img: p2, title: "Task Management Dashboard", desc: "Collaborative project management tool with drag-and-drop boards, real-time updates, and team analytics.", tags: ["Next.js", "TypeScript", "Tailwind"], badge: "Web App" },
  { img: p3, title: "Component Library", desc: "Comprehensive React component library with 50+ customizable components, built with accessibility in mind.", tags: ["React", "TypeScript", "Storybook"], badge: "UI Components" },
];

export const Projects = () => {
  const [active, setActive] = useState("All");
  return (
    <section id="projects" className="container py-24">
      <div className="text-center">
        <div className="chip mx-auto mb-6"><Folder className="h-3 w-3" />Featured Projects</div>
        <h2 className="font-urbanist text-4xl font-bold md:text-5xl">Featured Projects</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Showcasing my best work and achievements</p>

        <div className="mt-8 inline-flex flex-wrap justify-center gap-2 rounded-full border border-border bg-card/60 p-1.5 backdrop-blur-md">
          {filters.map((f) => (
            <button key={f} onClick={() => setActive(f)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${active === f ? "bg-primary text-primary-foreground glow-primary" : "text-muted-foreground hover:text-foreground"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="glass-card group overflow-hidden transition-all hover:-translate-y-2 hover:border-primary/50">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={p.img} alt={p.title} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              <span className="absolute top-3 left-3 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground">{p.badge}</span>
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                <a href="#" className="grid h-8 w-8 place-items-center rounded-full bg-card/80 text-foreground backdrop-blur hover:bg-primary hover:text-primary-foreground"><ExternalLink className="h-4 w-4" /></a>
                <a href="#" className="grid h-8 w-8 place-items-center rounded-full bg-card/80 text-foreground backdrop-blur hover:bg-primary hover:text-primary-foreground"><Github className="h-4 w-4" /></a>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-urbanist text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary">{t}</span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-primary">● 95% Reviews Loved</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

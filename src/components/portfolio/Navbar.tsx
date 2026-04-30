import { Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = ["About", "Skills", "Projects", "Services", "Contact"];

export const Navbar = () => (
  <header className="fixed top-4 left-1/2 z-50 w-[95%] max-w-6xl -translate-x-1/2">
    <nav className="glass-card flex items-center justify-between px-5 py-3">
      <a href="#" className="flex items-center gap-2 font-display font-bold">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/20 text-primary">
          <Code2 className="h-4 w-4" />
        </span>
        <span>Jalagam Shiva Ram<span className="text-primary">.</span></span>
      </a>
      <ul className="hidden items-center gap-8 md:flex">
        {links.map((l) => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} className="text-sm text-muted-foreground transition-colors hover:text-primary">{l}</a>
          </li>
        ))}
      </ul>
      <Button size="sm" className="rounded-full bg-foreground text-background hover:bg-foreground/90">Hire Me</Button>
    </nav>
  </header>
);

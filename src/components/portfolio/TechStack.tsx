import {
  ShieldCheck,
  Bug,
  Network,
  Terminal,
  Database,
  Lock,
  Eye,
  Radio,
  Video,
  Users,
  GitBranch,
  Server
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type StackItem = [name: string, icon: LucideIcon];
type StackGroup = {
  title: string;
  items: StackItem[];
};

const groups: StackGroup[] = [
  {
    title: "Ethical Hacking & Pentesting",
    items: [
      ["Web Application Pentesting", Bug],
      ["VAPT (Vulnerability Assessment)", ShieldCheck],
      ["API Security Testing", Server],
      ["Authentication & Access Control", Lock],
      ["OWASP Top 10", Eye],
    ],
  },
  {
    title: "Tools & Technologies",
    items: [
      ["Burp Suite", Bug],
      ["Nmap", Network],
      ["Wireshark", Radio],
      ["Metasploit", Terminal],
      ["SQLMap", Database],
      ["Kali Linux", Terminal],
    ],
  },
  {
    title: "Content & Influence",
    items: [
      ["Cybersecurity Content Creation", Video],
      ["YouTube & Instagram Growth", Users],
      ["Cyber Awareness Campaigns", ShieldCheck],
      ["Technical Blogging", Terminal],
      ["Community Building", Users],
      ["Git & GitHub", GitBranch],
    ],
  },
];

export const TechStack = () => (
  <section id="skills" className="container py-24">
    <div className="text-center">
      <div className="chip mx-auto mb-6">
        <ShieldCheck className="h-3 w-3" />
        Skills & Expertise
      </div>

      <h2 className="font-urbanist text-4xl font-bold md:text-5xl">
        Cybersecurity Arsenal
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
        A blend of offensive security, real-world pentesting experience, and
        content creation to educate and secure digital systems.
      </p>
    </div>

    <div className="mt-16 grid gap-6 md:grid-cols-3">
      {groups.map((g) => (
        <div
          key={g.title}
          className="glass-card p-6 transition-all hover:scale-[1.02]"
        >
          <h3 className="mb-6 font-urbanist text-lg font-semibold">
            {g.title}
          </h3>

          <div className="space-y-3">
            {g.items.map(([name, Icon]) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-xl border border-border/40 bg-secondary/40 p-3 transition-all hover:border-primary/40 hover:bg-primary/5"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium">{name}</span>
                </div>

                <span className="text-xs text-primary animate-pulse">
                  ●
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);
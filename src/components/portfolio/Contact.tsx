import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const info = [
  { icon: Mail, label: "Email", value: "shivajalagam@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 1234567890" },
  { icon: MapPin, label: "Location", value: "Hyderabad, Telangana" },
];

export const Contact = () => (
  <section id="contact" className="container py-24">
    <div className="text-center">
      <div className="chip mx-auto mb-6"><MessageCircle className="h-3 w-3" />Get in Touch</div>
      <h2 className="font-urbanist text-4xl font-bold md:text-5xl">Let's Work Together</h2>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Have a project in mind? Let's discuss how we can bring your ideas to life.</p>
    </div>

    <div className="mt-12 grid gap-6 lg:grid-cols-2">
      <form onSubmit={(e) => { e.preventDefault(); toast.success("Message sent! I'll be in touch soon."); }} className="glass-card space-y-4 p-6">
        <div>
          <label className="mb-2 block text-sm font-medium">Name</label>
          <Input placeholder="Your Name" required className="rounded-xl border-border bg-secondary/40" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Email</label>
          <Input type="email" placeholder="you@email.com" required className="rounded-xl border-border bg-secondary/40" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Message</label>
          <Textarea rows={5} placeholder="Tell me about your project..." required className="rounded-xl border-border bg-secondary/40" />
        </div>
        <Button type="submit" className="w-full rounded-xl bg-primary text-primary-foreground glow-primary hover:bg-primary-glow">
          <Send className="mr-2 h-4 w-4" />Send Message
        </Button>
      </form>

      <div className="space-y-4">
        <div className="glass-card p-6">
          <h3 className="font-display text-xl font-semibold">Let's Connect</h3>
          <p className="mt-2 text-sm text-muted-foreground">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!</p>
        </div>
        {info.map((c) => (
          <div key={c.label} className="glass-card flex items-center gap-4 p-5 transition-all hover:border-primary/50">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary">
              <c.icon className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs text-muted-foreground">{c.label}</div>
              <div className="font-medium">{c.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <footer className="mt-24 border-t border-border pt-8 text-center text-sm text-muted-foreground">
      © 2026 Alex. Crafted with <span className="text-primary">♥</span> using React & Tailwind.
    </footer>
  </section>
);

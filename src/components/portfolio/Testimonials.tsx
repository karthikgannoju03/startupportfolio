import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote, Users } from "lucide-react";
import t1 from "@/assets/testimonial-1.jpg";

const items = [
  { name: "Emily Rodriguez", role: "Founder, Shoplytic", img: t1, text: "Alex transformed our vision into reality with a stunning user-friendly interface. The project was delivered on time and the communication throughout was excellent. A true professional!" },
  { name: "Marcus Chen", role: "CTO, FinFlow", img: t1, text: "Outstanding React expertise. Our app's performance improved 3x after Alex's optimizations. Highly recommend." },
  { name: "Sarah Williams", role: "PM, Cloudbase", img: t1, text: "Pixel-perfect execution and great architectural insights. Alex delivered above and beyond expectations." },
];

export const Testimonials = () => {
  const [i, setI] = useState(0);
  const t = items[i];
  return (
    <section className="container py-24">
      <div className="text-center">
        <div className="chip mx-auto mb-6"><Users className="h-3 w-3" />Testimonials</div>
        <h2 className="font-urbanist text-4xl font-bold md:text-5xl">Trusted by forward-<br />thinking teams</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Empowering clients with design-driven, high-quality solutions built for success.</p>
      </div>

      <div className="mt-12 flex items-center justify-center gap-4">
        <button onClick={() => setI((i - 1 + items.length) % items.length)} className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card hover:border-primary hover:text-primary transition">
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="glass-card relative max-w-3xl flex-1 p-8 md:p-10">
          <Quote className="absolute right-6 top-6 h-10 w-10 text-primary/20" />
          <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
            <div className="relative">
              <div className="h-24 w-24 overflow-hidden rounded-2xl border-2 border-primary/40">
                <img src={t.img} alt={t.name} loading="lazy" width={512} height={512} className="h-full w-full object-cover" />
              </div>
              <span className="absolute -bottom-2 -right-2 rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">100%</span>
            </div>
            <div>
              <p className="text-base italic text-foreground/90">"{t.text}"</p>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="font-display font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
                <div className="flex gap-0.5 text-primary">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <button onClick={() => setI((i + 1) % items.length)} className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card hover:border-primary hover:text-primary transition">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {items.map((_, k) => (
          <button key={k} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-primary" : "w-2 bg-muted"}`} />
        ))}
      </div>
    </section>
  );
};

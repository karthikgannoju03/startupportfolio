
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const stats = [
  { value: "6+", label: "Years Experience" },
  { value: "50+", label: "Projects Completed" },
  { value: "15+", label: "Technologies" },
  { value: "98%", label: "Client Satisfaction" },
];

export const Hero = () => (
  <section className="relative overflow-hidden pt-32 pb-20">
    
    {/* Background Glow */}
    <div className="absolute -left-20 top-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-pulse" />
    <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-primary-glow/10 blur-3xl animate-pulse" />

    <div className="container relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
      
      {/* LEFT CONTENT */}
      <div className="animate-fade-in-left">
        
        <div className="chip mb-6 animate-fade-in">
          <Sparkles className="h-3 w-3" />
          Ethical Hacker • Hyderabad
        </div>

        <h1 className="font-urbanist text-5xl font-bold leading-[1.05] md:text-6xl lg:text-7xl animate-fade-in-up">
          CERTIFIED ETHICAL HACKER <br />
          <span className="text-gradient-primary">Portfolio</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-muted-foreground animate-fade-in-up delay-200">
          I secure startup applications by finding vulnerabilities before attackers do.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button className="group rounded-full bg-primary text-primary-foreground glow-primary hover:scale-105 transition-transform duration-300">
            Get Free Security Audit
            <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`animate-fade-in-up delay-${i * 200}`}
            >
              <div className="font-display text-3xl font-bold text-primary">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="relative flex justify-center items-center">
        
        {/* Floating Glow */}
        <div className="absolute inset-0 rounded-full bg-primary/30 blur-3xl animate-pulse" />

        {/* Rotating Image */}
        <div className="relative aspect-square overflow-hidden rounded-full border-2 border-primary/30 glow-primary animate-float">
          <img
            src={logo}
            alt="Developer"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Floating Icons */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-2 rounded-full border border-primary/30 bg-card/80 px-4 py-2 backdrop-blur-md">
          {["⚛️", "🟢", "💚", "⚡"].map((e, i) => (
            <span
              key={i}
              className="animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {e}
            </span>
          ))}
        </div>
      </div>
    </div>

    {/* Scroll Down */}
    <ChevronDown className="mx-auto mt-16 h-6 w-6 animate-bounce text-primary" />
  </section>
);

// import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import logo from "@/assets/logo.png";

// const stats = [
//   { value: "3+", label: "Years Experience" },
//   { value: "50+", label: "Projects Completed" },
//   { value: "15+", label: "Technologies" },
//   { value: "98%", label: "Client Satisfaction" },
// ];

// // Simple mouse-based 3D tilt (no libs)
// const handleMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
//   const el = e.currentTarget;
//   const rect = el.getBoundingClientRect();
//   const x = e.clientX - rect.left;
//   const y = e.clientY - rect.top;
//   const cx = rect.width / 2;
//   const cy = rect.height / 2;
//   const dx = (x - cx) / cx;
//   const dy = (y - cy) / cy;
//   const rotateX = (-dy * 10).toFixed(2);
//   const rotateY = (dx * 10).toFixed(2);
//   el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
// };

// const resetTilt = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
//   e.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg)";
// };

// export const Hero = () => (
//   <section className="relative overflow-hidden pt-32 pb-20">
//     {/* Background cyber grid */}
//     <div className="pointer-events-none absolute inset-0 opacity-20" style={{
//       backgroundImage:
//         "linear-gradient(to right, rgba(0,255,150,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,150,0.2) 1px, transparent 1px)",
//       backgroundSize: "40px 40px",
//     }} />

//     {/* Glow blobs */}
//     <div className="absolute -left-20 top-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-pulse" />
//     <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-pulse" />

//     <div className="container relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
//       {/* LEFT */}
//       <div className="animate-fade-in-left">
//         <div className="chip mb-6 animate-fade-in">
//           <Sparkles className="h-3 w-3" />
//           Ethical Hacker • Cybersecurity Specialist
//         </div>

//         <h1 className="font-urbanist text-5xl font-bold leading-[1.05] md:text-6xl lg:text-7xl animate-fade-in-up">
//           SECURING THE <br />
//           <span className="text-gradient-primary">DIGITAL WORLD</span>
//         </h1>

//         <p className="mt-6 max-w-xl text-lg text-muted-foreground animate-fade-in-up delay-200">
//           I identify vulnerabilities, simulate attacks, and secure applications before hackers exploit them.
//         </p>

//         <div className="mt-8 flex flex-wrap gap-4">
//           <Button className="group rounded-full bg-primary text-primary-foreground glow-primary hover:scale-105 transition-transform duration-300">
//             Get Free Security Audit
//             <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
//           </Button>
//         </div>

//         <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
//           {stats.map((s, i) => (
//             <div key={s.label} className="animate-fade-in-up" style={{ animationDelay: `${i * 0.2}s` }}>
//               <div className="font-display text-3xl font-bold text-primary">{s.value}</div>
//               <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* RIGHT - 3D CYBER CARD */}
//       <div className="relative flex justify-center items-center">
//         <div
//           onMouseMove={handleMove}
//           onMouseLeave={resetTilt}
//           className="relative w-[320px] h-[320px] rounded-2xl border border-primary/30 bg-black/40 backdrop-blur-xl shadow-2xl transition-transform duration-200 ease-out"
//           style={{ transformStyle: "preserve-3d" }}
//         >
//           {/* rotating ring */}
//           <div className="absolute inset-0 rounded-2xl border border-primary/20 animate-spin-slow" />

//           {/* logo center */}
//           <div className="absolute inset-0 flex items-center justify-center" style={{ transform: "translateZ(40px)" }}>
//             <img src={logo} alt="logo" className="w-32 h-32 rounded-full border border-primary/40" />
//           </div>

//           {/* cyber labels floating */}
//           {[
//             { text: "XSS", top: "10%", left: "15%" },
//             { text: "SQLi", top: "20%", right: "10%" },
//             { text: "JWT", bottom: "15%", left: "10%" },
//             { text: "API", bottom: "10%", right: "15%" },
//           ].map((item, i) => (
//             <span
//               key={i}
//               className="absolute text-xs px-2 py-1 rounded-full bg-primary/20 border border-primary/30 animate-float"
//               style={{ ...item, transform: "translateZ(60px)" }}
//             >
//               {item.text}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>

//     <ChevronDown className="mx-auto mt-16 h-6 w-6 animate-bounce text-primary" />
//   </section>
// );



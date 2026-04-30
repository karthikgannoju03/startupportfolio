import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { ConnectorLines } from "@/components/portfolio/ConnectorLines";
import {
  leftCardReveal,
  rightCardReveal,
  rightCardStagger,
  sectionEntrance,
} from "@/components/portfolio/motionVariants";

export type SkillItem = {
  label: string;
  description: string;
};

type AnimatedSectionProps = {
  skills: readonly SkillItem[];
};

export function AnimatedSection({ skills }: AnimatedSectionProps) {
  const reducedMotion = useReducedMotion();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const subtitleWords = useMemo(
    () =>
      "Premium, repeatable methodology for offensive security: discover, validate impact, and ship remediation."
        .split(" ")
        .map((word, idx) => ({ id: `${word}-${idx}`, word })),
    [],
  );

  return (
    <motion.div
      variants={sectionEntrance}
      initial={reducedMotion ? undefined : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      className="relative mt-8 overflow-hidden rounded-3xl border border-primary/20 bg-card/30 p-6 md:p-8"
    >
      <motion.div
        className="absolute -left-16 top-10 h-[540px] w-[760px] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.15)_0%,rgba(34,197,94,0.07)_34%,rgba(0,0,0,0)_72%)] blur-2xl"
        animate={
          reducedMotion ? undefined : { x: [0, 22, 0], y: [0, -10, 0], opacity: [0.35, 0.55, 0.35] }
        }
        transition={reducedMotion ? undefined : { duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(74, 222, 128, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(74, 222, 128, 0.18) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
        animate={reducedMotion ? undefined : { backgroundPosition: ["0px 0px", "42px 42px"] }}
        transition={reducedMotion ? undefined : { duration: 12, repeat: Infinity, ease: "linear" }}
      />

      {!reducedMotion && (
        <>
          <motion.div
            className="absolute left-[14%] top-[24%] h-2 w-2 rounded-full bg-primary/50 blur-[1px]"
            animate={{ y: [0, -10, 0], opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute left-[58%] top-[72%] h-2.5 w-2.5 rounded-full bg-primary/45 blur-[1px]"
            animate={{ y: [0, 12, 0], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <div className="relative z-10 grid gap-10 lg:grid-cols-[360px_1fr] lg:items-center">
        <motion.div
          variants={leftCardReveal}
          initial={reducedMotion ? undefined : "hidden"}
          whileInView={reducedMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.35 }}
          className="rounded-3xl border border-primary/35 bg-card/45 p-8 backdrop-blur-sm"
          animate={
            reducedMotion
              ? undefined
              : {
                  boxShadow: [
                    "0 0 0 rgba(52,211,153,0.00)",
                    "0 0 20px rgba(52,211,153,0.25)",
                    "0 0 0 rgba(52,211,153,0.00)",
                  ],
                  borderColor: [
                    "rgba(52,211,153,0.30)",
                    "rgba(52,211,153,0.50)",
                    "rgba(52,211,153,0.30)",
                  ],
                }
          }
          transition={
            reducedMotion
              ? undefined
              : {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <p className="chip mb-4 text-xs">Ethical Hacking Skills</p>
          <h2 className="mb-4 text-4xl font-bold leading-tight">Real testing. Clear fixes.</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {subtitleWords.map(({ id, word }, idx) => (
              <motion.span
                key={id}
                className="mr-1 inline-block"
                initial={reducedMotion ? undefined : { opacity: 0, y: 5 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={reducedMotion ? undefined : { duration: 0.3, delay: 0.25 + idx * 0.015 }}
              >
                {word}
              </motion.span>
            ))}
          </p>
        </motion.div>

        <motion.div
          variants={rightCardStagger}
          initial={reducedMotion ? undefined : "hidden"}
          whileInView={reducedMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.3 }}
          className="relative space-y-4 lg:pl-28 xl:pl-32"
        >
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.label}
              variants={rightCardReveal}
              onHoverStart={() => setHoveredIndex(idx)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative ml-auto w-full max-w-[660px] rounded-xl border border-primary/15 bg-background/70 px-5 py-3 backdrop-blur-sm"
            >
              <div className="flex items-start gap-4">
                <motion.div
                  animate={
                    hoveredIndex === idx
                      ? { scale: 1.12, borderColor: "rgba(52,211,153,0.95)" }
                      : { scale: 1, borderColor: "rgba(52,211,153,0.5)" }
                  }
                  transition={{ duration: 0.2 }}
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-primary/50 bg-background/35 text-[11px] font-semibold text-primary"
                >
                  {idx + 1}
                </motion.div>

                <div className="min-w-0 pt-0.5">
                  <motion.h3
                    animate={
                      hoveredIndex === idx
                        ? { color: "rgba(74,222,128,0.95)" }
                        : { color: "rgba(240,253,250,1)" }
                    }
                    transition={{ duration: 0.2 }}
                    className="text-base font-semibold leading-tight md:text-lg"
                  >
                    {skill.label}
                  </motion.h3>
                </div>
              </div>

              <motion.p
                animate={hoveredIndex === idx ? { opacity: 0.95 } : { opacity: 0.75 }}
                transition={{ duration: 0.2 }}
                className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm"
              >
                {skill.description}
              </motion.p>

              <motion.div
                className="mt-3 h-px w-full bg-primary/20"
                animate={hoveredIndex === idx ? { opacity: 0.65 } : { opacity: 0.28 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <ConnectorLines hoveredIndex={hoveredIndex} reducedMotion={!!reducedMotion} />
    </motion.div>
  );
}

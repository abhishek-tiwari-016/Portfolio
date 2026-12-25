import { motion } from "framer-motion";
import type { ReactNode } from "react";
import GradientHeading from "./GradientHeading";
import type { Tone } from "../data/tones";

type Props = {
  id: string;
  title: string;
  eyebrow?: string;
  tone: Tone;
  children: ReactNode;
  className?: string;
};

/** Consistent section shell: spacing, width, heading and scroll-in reveal. */
export default function Section({ id, title, eyebrow, tone, children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`px-6 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center">
          {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-muted">{eyebrow}</p>}
          <GradientHeading id={`${id}-title`} tone={tone} className="text-4xl md:text-5xl">
            {title}
          </GradientHeading>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

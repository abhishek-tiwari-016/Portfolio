import { motion } from "framer-motion";
import { FaArrowDown } from "react-icons/fa";
import GradientHeading from "./GradientHeading";
import { ResumeButton, SocialLinks } from "./Links";
import { Highlight } from "./Highlight";
import { profile } from "../data/portfolio";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section id="hero" className="hero-glow relative flex min-h-svh items-center justify-center px-4 pt-20 text-center">
      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.12 }}
        className="flex max-w-3xl flex-col items-center"
      >
        <motion.p
          variants={item}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-1.5 text-sm font-medium text-muted backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {profile.title} · {profile.location}
        </motion.p>

        <motion.div variants={item}>
          <GradientHeading as="h1" tone="sunset" animated className="pb-2 text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
            {profile.name}
          </GradientHeading>
        </motion.div>

        <motion.div variants={item}>
          <GradientHeading as="p" tone="ocean" className="mt-3 text-xl sm:text-2xl md:text-3xl">
            {profile.tagline}
          </GradientHeading>
        </motion.div>

        <motion.p
          variants={item}
          className="mt-7 max-w-xl rounded-2xl border border-border bg-surface/60 px-5 py-4 text-base leading-relaxed shadow-xl shadow-black/5 backdrop-blur md:text-lg"
        >
          <Highlight text={profile.summary} terms={profile.highlightTerms} />
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ResumeButton label="Download Resume" className="px-5 py-2.5" />
          <a
            href="#contact"
            className="rounded-xl border border-border bg-surface px-5 py-2.5 font-display font-bold text-heading transition hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
        </motion.div>

        <motion.div variants={item} className="mt-8">
          <SocialLinks only={["Email", "LinkedIn", "GitHub"]} />
        </motion.div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted transition hover:text-accent"
      >
        <FaArrowDown />
      </a>
    </section>
  );
}

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { funFacts } from "../data/portfolio";
import { tones } from "../data/tones";

const DURATION_MS = 5000;

export default function FunFacts() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const fact = funFacts[index];

  // Respect reduced-motion: no auto-advance, user navigates manually.
  const reduceMotion = useReducedMotion();
  const go = (delta: number) => setIndex((i) => (i + delta + funFacts.length) % funFacts.length);

  return (
    <div
      className="relative mx-auto w-full max-w-lg rounded-3xl border border-border bg-surface/80 p-6 shadow-xl shadow-black/5 backdrop-blur md:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Fun facts about me"
    >
      <h3 className="mb-6 bg-linear-to-r from-orange-400 to-pink-500 bg-clip-text text-center font-display text-xl font-black text-transparent md:text-2xl">
        🎯 Fun Fact About Me
      </h3>

      <div className="flex min-h-28 items-center justify-center text-center" aria-live={paused ? "polite" : "off"}>
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
            transition={{ duration: 0.4 }}
            className="px-2 text-base font-medium text-heading md:text-lg"
          >
            <span className="mr-2 text-2xl" aria-hidden>
              {fact.emoji}
            </span>
            {fact.text}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Progress bar is a CSS animation; its end advances the slide, so pause/resume stay in sync
          and React doesn't re-render every frame. */}
      <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-border">
        <div
          key={index}
          className={`h-full rounded-full ${tones[fact.tone].gradient} ${reduceMotion ? "w-full" : "animate-progress"}`}
          style={{ ["--fact-duration" as string]: `${DURATION_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
          onAnimationEnd={() => go(1)}
        />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous fact"
          className="grid h-8 w-8 place-items-center rounded-full text-muted transition hover:bg-bg hover:text-accent"
        >
          <FaChevronLeft />
        </button>
        <div className="flex gap-1.5">
          {funFacts.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show fact ${i + 1}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-accent" : "w-1.5 bg-border hover:bg-muted"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next fact"
          className="grid h-8 w-8 place-items-center rounded-full text-muted transition hover:bg-bg hover:text-accent"
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, type PanInfo } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaLinkedin, FaQuoteLeft } from "react-icons/fa";
import Section, { Reveal } from "./Section";
import { contact, recommendations, type Recommendation } from "../data/portfolio";
import { tones, type Tone } from "../data/tones";

const cardTones: Tone[] = ["ocean", "violet", "sunset", "forest", "citrus"];
const DURATION_MS = 7000;
const SWIPE_OFFSET = 80;
const SWIPE_VELOCITY = 500;

const toneAt = (i: number) => cardTones[i % cardTones.length];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

function RecommendationCard({
  rec,
  tone,
  expanded,
  onToggle,
}: {
  rec: Recommendation;
  tone: Tone;
  expanded: boolean;
  onToggle: () => void;
}) {
  const [clampable, setClampable] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  // Only offer "Read more" when the clamped text actually overflows.
  useLayoutEffect(() => {
    const el = textRef.current;
    if (el && !expanded) setClampable(el.scrollHeight > el.clientHeight + 1);
  }, [rec.text, expanded]);

  return (
    <figure className="relative flex min-h-[25rem] flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-xl shadow-black/5 md:p-8">
      <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${tones[tone].gradient}`} />
      {rec.sample && (
        <span className="absolute right-4 top-4 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
          Sample · dev only
        </span>
      )}
      <FaQuoteLeft aria-hidden className={`text-2xl opacity-60 ${tones[tone].text}`} />

      <blockquote className="mt-4 flex-1">
        <p
          ref={textRef}
          className={`whitespace-pre-line leading-relaxed text-text md:text-lg ${expanded ? "" : "line-clamp-6"}`}
        >
          {rec.text}
        </p>
        {(clampable || expanded) && (
          <button
            type="button"
            onClick={onToggle}
            onPointerDown={(e) => e.stopPropagation()}
            aria-expanded={expanded}
            className={`mt-2 text-sm font-semibold ${tones[tone].text} hover:underline`}
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <span
          aria-hidden
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full font-display font-bold text-white ${tones[tone].gradient}`}
        >
          {initials(rec.name)}
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-heading">
            {rec.profileUrl ? (
              <a href={rec.profileUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                {rec.name}
              </a>
            ) : (
              rec.name
            )}
          </p>
          <p className="text-sm text-muted">{rec.role}</p>
          <p className="text-xs text-muted">
            {rec.relationship} · {rec.date}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

const slide = {
  enter: (dir: number) => ({ x: dir * 120, opacity: 0, scale: 0.96 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({ x: dir * -120, opacity: 0, scale: 0.96 }),
};

function Carousel() {
  const count = recommendations.length;
  const [[index, dir], setSlide] = useState<[number, number]>([0, 1]);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const autoplay = count > 1 && !reduceMotion;
  const paused = hovered || focused || dragging || expanded || !inView;

  const goTo = (next: number, direction: number) => {
    setExpanded(false);
    setSlide([(next + count) % count, direction]);
  };
  const go = (delta: number) => goTo(index + delta, delta);

  const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    setDragging(false);
    if (offset.x < -SWIPE_OFFSET || velocity.x < -SWIPE_VELOCITY) go(1);
    else if (offset.x > SWIPE_OFFSET || velocity.x > SWIPE_VELOCITY) go(-1);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
  };

  const rec = recommendations[index];
  const tone = toneAt(index);

  return (
    <div
      ref={rootRef}
      className="mx-auto max-w-3xl"
      role="region"
      aria-roledescription="carousel"
      aria-label="Recommendations from colleagues"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={onKeyDown}
    >
      {/* Story-style segmented progress: the active segment's CSS animation end advances the slide. */}
      {count > 1 && (
        <div className="mb-5 flex gap-1.5 px-2" aria-hidden>
          {recommendations.map((_, i) => (
            <div key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-border">
              {i < index && <div className={`h-full w-full rounded-full ${tones[toneAt(i)].gradient}`} />}
              {i === index && (
                <div
                  key={index}
                  className={`h-full rounded-full ${tones[tone].gradient} ${autoplay ? "animate-progress" : "w-full"}`}
                  style={{
                    ["--fact-duration" as string]: `${DURATION_MS}ms`,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                  onAnimationEnd={() => autoplay && go(1)}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Deck: decorative cards peeking behind the active one. */}
      <div className="relative">
        {count > 1 &&
          [2, 1].map((depth) => (
            <div
              key={depth}
              aria-hidden
              className={`absolute inset-x-0 top-0 h-full rounded-3xl border border-border bg-surface shadow-md ${
                depth === 1 ? "opacity-80" : "opacity-50"
              }`}
              style={{ transform: `translateY(${depth * 12}px) scale(${1 - depth * 0.04})` }}
            >
              <span
                className={`absolute inset-x-0 top-0 h-1 rounded-t-3xl ${tones[toneAt(index + depth)].gradient}`}
              />
            </div>
          ))}

        <div className="grid" aria-live={paused ? "polite" : "off"}>
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={index}
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              drag={count > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              dragDirectionLock
              onDragStart={() => setDragging(true)}
              onDragEnd={onDragEnd}
              className="relative [grid-area:1/1] cursor-grab active:cursor-grabbing"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
            >
              <RecommendationCard
                rec={rec}
                tone={tone}
                expanded={expanded}
                onToggle={() => setExpanded((x) => !x)}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {count > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous recommendation"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-muted shadow-sm transition hover:text-accent"
          >
            <FaChevronLeft />
          </button>
          <div className="flex gap-2">
            {recommendations.map((r, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i, i > index ? 1 : -1)}
                aria-label={`Show recommendation from ${r.name}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${
                  i === index ? `w-6 ${tones[toneAt(i)].gradient}` : "w-2 bg-border hover:bg-muted"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next recommendation"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-muted shadow-sm transition hover:text-accent"
          >
            <FaChevronRight />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Recommendations() {
  if (recommendations.length === 0) return null;

  return (
    <Section id="recommendations" title="Recommendations" eyebrow="What colleagues say" tone="ocean" className="bg-surface/50">
      <Reveal>
        <Carousel />
      </Reveal>
      <p className="mt-10 text-center">
        <a
          href={`${contact.linkedin.replace(/\/$/, "")}/details/recommendations/`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-semibold text-sky-600 hover:underline dark:text-sky-400"
        >
          <FaLinkedin aria-hidden /> See all recommendations on LinkedIn
        </a>
      </p>
    </Section>
  );
}

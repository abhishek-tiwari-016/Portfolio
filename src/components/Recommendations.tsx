import { useLayoutEffect, useRef, useState } from "react";
import { FaLinkedin, FaQuoteLeft } from "react-icons/fa";
import Section, { Reveal } from "./Section";
import { contact, recommendations, type Recommendation } from "../data/portfolio";
import { tones, type Tone } from "../data/tones";

const cardTones: Tone[] = ["sunset", "ocean", "violet", "forest", "citrus"];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

function RecommendationCard({ rec, tone }: { rec: Recommendation; tone: Tone }) {
  const [expanded, setExpanded] = useState(false);
  const [clampable, setClampable] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  // Only offer "Read more" when the clamped text actually overflows.
  useLayoutEffect(() => {
    const el = textRef.current;
    if (el && !expanded) setClampable(el.scrollHeight > el.clientHeight + 1);
  }, [rec.text, expanded]);

  return (
    <figure className="relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${tones[tone].gradient}`} />
      {rec.sample && (
        <span className="absolute right-4 top-4 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
          Sample · dev only
        </span>
      )}
      <FaQuoteLeft aria-hidden className={`text-2xl opacity-60 ${tones[tone].text}`} />

      <blockquote className="mt-4 flex-1">
        <p ref={textRef} className={`whitespace-pre-line leading-relaxed text-text ${expanded ? "" : "line-clamp-6"}`}>
          {rec.text}
        </p>
        {(clampable || expanded) && (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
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

export default function Recommendations() {
  if (recommendations.length === 0) return null;

  return (
    <Section id="recommendations" title="Recommendations" eyebrow="What colleagues say" tone="ocean" className="bg-surface/50">
      <div className="mx-auto grid max-w-5xl items-start gap-6 md:grid-cols-2">
        {recommendations.map((rec, i) => (
          <Reveal key={`${rec.name}-${i}`} delay={i * 0.06}>
            <RecommendationCard rec={rec} tone={cardTones[i % cardTones.length]} />
          </Reveal>
        ))}
      </div>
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

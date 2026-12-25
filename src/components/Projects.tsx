import { FaArrowRight, FaTrophy } from "react-icons/fa";
import Section, { Reveal } from "./Section";
import { projects } from "../data/portfolio";
import { tones } from "../data/tones";

export default function Projects() {
  return (
    <Section id="projects" title="Projects" eyebrow="Things I've built" tone="violet">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              {/* Colored wash keeps the playful look in both themes */}
              <div
                aria-hidden
                className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-20 blur-2xl transition group-hover:opacity-40 ${tones[p.tone].gradient}`}
              />
              <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${tones[p.tone].gradient}`} />

              <h3 className="relative font-display text-xl font-bold text-heading">{p.title}</h3>
              {p.badge && (
                <p className={`relative mt-2 inline-flex items-center gap-1.5 text-xs font-semibold ${tones[p.tone].text}`}>
                  <FaTrophy aria-hidden /> {p.badge}
                </p>
              )}
              <p className="relative mt-3 leading-relaxed">{p.description}</p>

              <ul className="relative mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                {p.tech.map((t) => (
                  <li key={t} className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[p.tone].chip}`}>
                    {t}
                  </li>
                ))}
              </ul>

              {p.link && (
                <a
                  href={p.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold ${tones[p.tone].text}`}
                >
                  {p.link.label}
                  <FaArrowRight aria-hidden className="h-3 w-3 transition group-hover:translate-x-1" />
                  <span className="sr-only">: {p.title} (opens in new tab)</span>
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

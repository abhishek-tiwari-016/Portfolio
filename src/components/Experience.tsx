import { FaBriefcase, FaMapMarkerAlt } from "react-icons/fa";
import Section, { Reveal } from "./Section";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <Section id="experience" title="Experience" eyebrow="Where I've worked" tone="sunset">
      <ol className="relative mx-auto max-w-4xl border-l-2 border-border pl-8 md:pl-10">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.period}`} className="relative pb-10 last:pb-0">
            <span
              aria-hidden
              className="absolute -left-[3.2rem] top-1 grid h-9 w-9 place-items-center rounded-full bg-linear-to-br from-amber-400 via-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30 md:-left-[3.7rem]"
            >
              <FaBriefcase className="h-3.5 w-3.5" />
            </span>
            <Reveal delay={i * 0.1}>
              <article className="rounded-3xl border border-border bg-surface p-6 shadow-md transition hover:shadow-xl md:p-8">
                <header className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-heading">{job.role}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 font-semibold text-accent">
                      {job.company}
                      {job.current && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                          Current
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="text-sm text-muted md:text-right">
                    <p className="font-semibold">{job.period}</p>
                    <p className="inline-flex items-center gap-1">
                      <FaMapMarkerAlt aria-hidden /> {job.location}
                    </p>
                  </div>
                </header>

                <ul className="mt-5 space-y-2.5">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3 leading-relaxed">
                      <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-linear-to-r from-pink-500 to-orange-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                  {job.stack.map((t) => (
                    <li key={t} className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-semibold text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

import { FaGraduationCap } from "react-icons/fa";
import Section, { Reveal } from "./Section";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <Section id="education" title="Education" eyebrow="Where I studied" tone="violet">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.1}>
            <article className="flex h-full gap-4 rounded-3xl border border-border bg-surface p-6 shadow-sm transition hover:shadow-lg">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-violet-500 to-fuchsia-500 text-xl text-white shadow-md">
                <FaGraduationCap aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-heading">{e.degree}</h3>
                <p>{e.institution}</p>
                <p className="mt-2 text-sm text-muted">
                  {e.period} · <span className="font-semibold text-violet-600 dark:text-violet-400">{e.score}</span>
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

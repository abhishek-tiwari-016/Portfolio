import Section, { Reveal } from "./Section";
import { skills } from "../data/portfolio";
import { tones } from "../data/tones";

/** Stretch a lone last card across its row instead of leaving a gap. */
const spanClass = (i: number, n: number) =>
  i !== n - 1 ? "" : `${n % 2 === 1 ? "md:col-span-2" : ""} ${n % 3 === 1 ? "lg:col-span-3" : n % 3 === 2 ? "lg:col-span-1" : ""}`;

export default function Skills() {
  return (
    <Section id="skills" title="Technical Skills" eyebrow="What I work with" tone="forest" className="bg-surface/50">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.06} className={spanClass(i, skills.length)}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-bg p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${tones[group.tone].gradient}`} />
              <h3 className={`mb-4 font-display text-xl font-bold ${tones[group.tone].text}`}>{group.category}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill} className={`rounded-full px-3 py-1 text-sm font-semibold ${tones[group.tone].chip}`}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

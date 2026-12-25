import { FaAward, FaExternalLinkAlt, FaFileAlt } from "react-icons/fa";
import Section, { Reveal } from "./Section";
import { awards, publications } from "../data/portfolio";

export default function Publications() {
  return (
    <Section id="publications" title="Research & Recognition" eyebrow="Publications and awards" tone="citrus" className="bg-surface/50">
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          {publications.map((pub) => (
            <Reveal key={pub.title}>
              <article className="h-full rounded-3xl border border-border bg-bg p-6 shadow-sm md:p-8">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
                  <FaFileAlt aria-hidden /> {pub.venue}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-heading">{pub.title}</h3>
                <p className="mt-3 leading-relaxed">{pub.summary}</p>
                <a
                  href={pub.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-orange-500 to-amber-400 px-4 py-2 text-sm font-bold text-white shadow-md transition hover:scale-[1.03]"
                >
                  View paper <FaExternalLinkAlt aria-hidden className="h-3 w-3" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="lg:col-span-2">
          <div className="h-full rounded-3xl border border-border bg-bg p-6 shadow-sm md:p-8">
            <h3 className="mb-4 font-display text-xl font-bold text-heading">Awards</h3>
            <ul className="space-y-4">
              {awards.map((a) => (
                <li key={a.title} className="flex gap-3">
                  <FaAward aria-hidden className="mt-1 shrink-0 text-amber-500" />
                  <div>
                    <p className="font-semibold text-heading">{a.title}</p>
                    <p className="text-sm text-muted">{a.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

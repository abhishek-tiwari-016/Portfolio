import Section, { Reveal } from "./Section";
import FunFacts from "./FunFacts";
import { Highlight } from "./Highlight";
import { ResumeButton } from "./Links";
import { profile } from "../data/portfolio";
import { tones, type Tone } from "../data/tones";

const statTones: Tone[] = ["sunset", "ocean", "forest", "violet"];

export default function About() {
  return (
    <Section id="about" title="About Me" eyebrow="Who I am" tone="ocean">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <div className="space-y-4 text-base leading-relaxed md:text-lg">
            {profile.about.map((p, i) => (
              <p key={i}>
                <Highlight text={p} terms={profile.highlightTerms} />
              </p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4">
            {profile.stats.map((s, i) => (
              <div key={s.label} className="rounded-2xl border border-border bg-surface p-4">
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd
                  className={`font-display text-3xl font-black bg-clip-text text-transparent ${tones[statTones[i % statTones.length]].gradient}`}
                >
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <ResumeButton label="Download Resume" className="mt-8 px-5 py-2.5" />
        </Reveal>

        <Reveal delay={0.15}>
          <FunFacts />
        </Reveal>
      </div>
    </Section>
  );
}

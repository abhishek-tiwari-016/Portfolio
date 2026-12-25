import { useState } from "react";
import { FaCheck, FaCopy, FaEnvelope } from "react-icons/fa";
import Section, { Reveal } from "./Section";
import { SocialLinks } from "./Links";
import { contact } from "../data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <Section id="contact" title="Let's Connect" eyebrow="Say hello" tone="sunset">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-lg">
          Whether you have a project in mind, want to collaborate, or just want to say hi —{" "}
          <span className="bg-linear-to-r from-pink-500 to-emerald-400 bg-clip-text font-bold text-transparent">
            feel free to reach out!
          </span>
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-pink-500 to-orange-400 px-6 py-3 font-display font-bold text-white shadow-lg shadow-pink-500/25 transition hover:scale-[1.03]"
          >
            <FaEnvelope aria-hidden /> {contact.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-heading transition hover:border-accent hover:text-accent"
          >
            {copied ? <FaCheck aria-hidden className="text-emerald-500" /> : <FaCopy aria-hidden />}
            <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
          </button>
        </div>

        <div className="mt-10">
          <SocialLinks size="lg" />
        </div>
      </Reveal>
    </Section>
  );
}

import { FaDownload, FaEnvelope, FaGithub, FaLinkedin, FaPhone, FaWhatsapp } from "react-icons/fa";
import type { IconType } from "react-icons";
import { contact, profile } from "../data/portfolio";

const resumeHref = `${import.meta.env.BASE_URL}${profile.resume}`;

export function ResumeButton({ className = "", label = "Resume" }: { className?: string; label?: string }) {
  return (
    <a
      href={resumeHref}
      download
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-pink-500 to-orange-400 px-4 py-2 font-display font-bold text-white shadow-md shadow-pink-500/20 transition hover:scale-[1.03] hover:shadow-lg hover:shadow-pink-500/30 ${className}`}
    >
      <FaDownload aria-hidden className="h-3.5 w-3.5" />
      {label}
    </a>
  );
}

type Social = { label: string; href: string; Icon: IconType; color: string; external?: boolean };

export const socials: Social[] = [
  { label: "Email", href: `mailto:${contact.email}`, Icon: FaEnvelope, color: "text-pink-500" },
  { label: "LinkedIn", href: contact.linkedin, Icon: FaLinkedin, color: "text-sky-500", external: true },
  { label: "GitHub", href: contact.github, Icon: FaGithub, color: "text-heading", external: true },
  { label: "Phone", href: `tel:${contact.phone}`, Icon: FaPhone, color: "text-emerald-500" },
  { label: "WhatsApp", href: `https://wa.me/${contact.whatsapp}`, Icon: FaWhatsapp, color: "text-green-500", external: true },
];

export function SocialLinks({ size = "md", only }: { size?: "md" | "lg"; only?: string[] }) {
  const list = only ? socials.filter((s) => only.includes(s.label)) : socials;
  const box = size === "lg" ? "h-12 w-12 text-2xl" : "h-10 w-10 text-lg";
  return (
    <ul className="flex flex-wrap items-center justify-center gap-3">
      {list.map(({ label, href, Icon, color, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`grid ${box} place-items-center rounded-full border border-border bg-surface ${color} transition hover:-translate-y-0.5 hover:scale-110 hover:shadow-md`}
          >
            <Icon aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

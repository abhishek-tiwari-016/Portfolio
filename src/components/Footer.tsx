import { FaArrowUp } from "react-icons/fa";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript & Tailwind.
        </p>
        <a href="#hero" className="inline-flex items-center gap-1.5 transition hover:text-accent">
          Back to top <FaArrowUp aria-hidden />
        </a>
      </div>
    </footer>
  );
}

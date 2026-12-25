import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";
import { ResumeButton, SocialLinks } from "./Links";
import { navItems, profile } from "../data/portfolio";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    // A section is "active" when it crosses a band just below the navbar.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const sectionIds = navItems.map((n) => n.id);

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(sectionIds);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur-md transition-all ${
        scrolled ? "bg-bg/80 shadow-lg shadow-black/5 dark:shadow-black/30" : "bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a
          href="#hero"
          className="bg-linear-to-r from-pink-500 via-sky-400 to-amber-400 bg-[length:200%_200%] bg-clip-text font-display text-xl font-black tracking-tight text-transparent animate-gradient-x"
        >
          {profile.shortName}
        </a>

        {/* Desktop */}
        <div className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-5 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative py-1 transition-colors hover:text-accent ${isActive ? "text-accent" : "text-text"}`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-linear-to-r from-pink-500 to-orange-400"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <ResumeButton className="text-sm" />
          <ThemeToggle />
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center rounded-full border border-border bg-surface text-accent"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18 }}
            className="border-t border-border bg-bg/95 px-4 pb-6 pt-2 backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 font-medium transition hover:bg-surface hover:text-accent ${
                      active === item.id ? "text-accent" : "text-text"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <ResumeButton className="mt-4 w-full" label="Download Resume" />
            <div className="mt-5">
              <SocialLinks only={["Email", "Phone", "LinkedIn", "GitHub"]} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Colorful scroll progress */}
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className={`h-0.5 origin-left bg-linear-to-r from-amber-400 via-pink-500 to-violet-500 transition-opacity ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
    </header>
  );
}

import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className="grid h-9 w-9 place-items-center rounded-full border border-border bg-surface text-heading transition hover:scale-105 hover:text-accent"
    >
      {dark ? <FaSun className="text-amber-400" /> : <FaMoon className="text-violet-500" />}
    </button>
  );
}

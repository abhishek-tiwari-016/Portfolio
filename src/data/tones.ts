/**
 * A small, coherent set of gradient "tones". Keeping the colorful personality
 * but limiting it to five harmonious palettes keeps the site consistent.
 * Class strings are written out in full so Tailwind can detect them.
 */
export type Tone = "sunset" | "ocean" | "violet" | "forest" | "citrus";

type ToneClasses = {
  /** gradient background (use with bg-clip-text for text) */
  gradient: string;
  /** soft chip / tag styling for light + dark */
  chip: string;
  /** solid accent text */
  text: string;
};

export const tones: Record<Tone, ToneClasses> = {
  sunset: {
    gradient: "bg-linear-to-r from-amber-400 via-pink-500 to-rose-500",
    chip: "bg-pink-100 text-pink-800 dark:bg-pink-500/15 dark:text-pink-200",
    text: "text-pink-600 dark:text-pink-400",
  },
  ocean: {
    gradient: "bg-linear-to-r from-sky-500 via-cyan-400 to-teal-400",
    chip: "bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-200",
    text: "text-sky-600 dark:text-sky-400",
  },
  violet: {
    gradient: "bg-linear-to-r from-violet-500 via-fuchsia-500 to-pink-500",
    chip: "bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-200",
    text: "text-violet-600 dark:text-violet-400",
  },
  forest: {
    gradient: "bg-linear-to-r from-emerald-500 via-teal-400 to-cyan-400",
    chip: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  citrus: {
    gradient: "bg-linear-to-r from-orange-500 via-amber-400 to-yellow-400",
    chip: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200",
    text: "text-amber-600 dark:text-amber-400",
  },
};

/** Wraps known terms in an accent span. */
export function Highlight({ text, terms }: { text: string; terms: string[] }) {
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));
  return (
    <>
      {parts.map((p, i) =>
        terms.includes(p) ? (
          <span key={i} className="font-semibold text-accent">
            {p}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}

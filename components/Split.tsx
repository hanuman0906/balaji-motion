// Splits a headline into masked words (default) or masked letters (chars) for the GSAP reveal.
// The wrapper keeps the full text as aria-label; the visual pieces are aria-hidden.
export default function Split({ text, className = "", chars = false }: { text: string; className?: string; chars?: boolean }) {
  return (
    <span data-split className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          {chars ? (
            <span className="cw" aria-hidden="true">
              {Array.from(w).map((c, j) => (
                <span className="w ch" key={j}>
                  <span className="wi">{c}</span>
                </span>
              ))}
            </span>
          ) : (
            <span className="w" aria-hidden="true">
              <span className="wi">{w}</span>
            </span>
          )}
          {" "}
        </span>
      ))}
    </span>
  );
}

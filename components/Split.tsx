// Splits a headline into masked words for the GSAP reveal.
export default function Split({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span data-split className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
        <span className="w" aria-hidden="true">
          <span className="wi">{w}</span>
        </span>
        {" "}
        </span>
      ))}
    </span>
  );
}

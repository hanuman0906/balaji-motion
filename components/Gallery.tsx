"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gallery, galleryFilters } from "@/lib/content";
import Slot from "./Slot";

export default function Gallery() {
  const [active, setActive] = useState<string>("All");
  const grid = useRef<HTMLDivElement>(null);

  const pick = (f: string) => {
    if (f === active) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = grid.current ? Array.from(grid.current.children) : [];
    if (reduce) { setActive(f); return; }
    gsap.to(items, {
      opacity: 0, scale: 0.94, duration: 0.25, stagger: 0.02, ease: "power2.in",
      onComplete: () => {
        setActive(f);
        requestAnimationFrame(() => {
          const now = grid.current ? Array.from(grid.current.children) : [];
          gsap.fromTo(now, { opacity: 0, scale: 0.94, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.05, ease: "power3.out", clearProps: "transform,opacity", onComplete: () => ScrollTrigger.refresh() });
        });
      },
    });
  };

  return (
    <>
      <div className="chips" role="tablist" aria-label="Filter projects" data-reveal>
        {galleryFilters.map((f) => (
          <button key={f} role="tab" aria-selected={active === f} className={`chip ${active === f ? "on" : ""}`} onClick={() => pick(f)}>{f}</button>
        ))}
      </div>
      <div className="gallery" ref={grid}>
        {gallery.filter((g) => active === "All" || g.cat === active).map((g, i) => (
          <figure key={g.title} className={`g-item ${i % 5 === 0 ? "wide" : ""}`} tabIndex={0}>
            <Slot name={g.slot} alt={g.title} showLabel={false} />
            <figcaption>
              <small>{g.cat}</small>
              <span>{g.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

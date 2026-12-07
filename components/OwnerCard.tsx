"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Slot from "./Slot";
import Split from "./Split";
import { company, owners } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

/* "Meet the Owners": one 3D-tilting portrait card per owner.
   - mouse: tilt + glare follow the pointer, photo shifts opposite (parallax depth)
   - touch: gentle auto-float, plus tilt while dragging horizontally
   - scroll: mask reveal (handled by Motion's [data-mask]) + a one-off light sweep
   - decorative orbit rings echo the hero gears
   - reduced motion: static cards */
type Owner = (typeof owners)[number];

function Person({ o, delay }: { o: Owner; delay: number }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const card = el.querySelector<HTMLElement>(".owner-card")!;
    const tilt = el.querySelector<HTMLElement>(".owner-tilt")!;
    const photo = el.querySelector<HTMLElement>(".owner-photo .slot-media")!;
    const glare = el.querySelector<HTMLElement>(".owner-glare")!;
    const sweep = el.querySelector<HTMLElement>(".owner-sweep")!;
    const chip = el.querySelector<HTMLElement>(".owner-chip")!;

    const ctx = gsap.context(() => {
      gsap.set(tilt, { transformPerspective: 1000, transformOrigin: "50% 50%" });
      const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.7, ease: "power3" });
      const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.7, ease: "power3" });
      const px = gsap.quickTo(photo, "x", { duration: 0.9, ease: "power3" });
      const py = gsap.quickTo(photo, "y", { duration: 0.9, ease: "power3" });
      const cx = gsap.quickTo(chip, "x", { duration: 0.8, ease: "power3" });
      const cy = gsap.quickTo(chip, "y", { duration: 0.8, ease: "power3" });

      const aim = (clientX: number, clientY: number) => {
        const r = card.getBoundingClientRect();
        const nx = Math.min(0.5, Math.max(-0.5, (clientX - r.left) / r.width - 0.5));
        const ny = Math.min(0.5, Math.max(-0.5, (clientY - r.top) / r.height - 0.5));
        ry(nx * 16); rx(-ny * 16);
        px(-nx * 22); py(-ny * 22);
        cx(nx * 14); cy(ny * 14);
        glare.style.setProperty("--gx", `${(nx + 0.5) * 100}%`);
        glare.style.setProperty("--gy", `${(ny + 0.5) * 100}%`);
        glare.style.opacity = "1";
      };
      const rest = () => { rx(0); ry(0); px(0); py(0); cx(0); cy(0); glare.style.opacity = "0"; };

      if (fine) {
        card.addEventListener("pointermove", (e) => aim(e.clientX, e.clientY));
        card.addEventListener("pointerleave", rest);
      } else {
        // touch: drag to tilt, otherwise float gently (only while on screen)
        let down = false;
        card.addEventListener("pointerdown", (e) => { down = true; aim(e.clientX, e.clientY); });
        card.addEventListener("pointermove", (e) => down && aim(e.clientX, e.clientY));
        const up = () => { down = false; rest(); };
        card.addEventListener("pointerup", up);
        card.addEventListener("pointercancel", up);
        const float = gsap.to(tilt, { y: -8, rotation: 0.7, duration: 3.2 + delay, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true });
        ScrollTrigger.create({ trigger: card, start: "top bottom", end: "bottom top", onToggle: (s) => (s.isActive ? float.play() : float.pause()) });
      }

      // light sweep once the photo has revealed
      gsap.fromTo(sweep, { xPercent: -130 }, { xPercent: 130, duration: 1.6, ease: "power2.inOut", delay: 0.9 + delay, scrollTrigger: { trigger: card, start: "top 80%", once: true } });

      // orbit rings drift with scroll as well as on their own
      gsap.to(".owner-orbit .ring-a", { rotation: 140, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(".owner-orbit .ring-b", { rotation: -200, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, [delay]);

  return (
    <article className="owner-person" ref={root} aria-labelledby={`owner-${o.slot}`}>
      <div className="owner-stage">
        <div className="owner-orbit" aria-hidden="true">
          <svg viewBox="0 0 400 400" className="ring ring-a"><circle cx="200" cy="200" r="190" /><circle cx="200" cy="10" r="5" className="dot" /></svg>
          <svg viewBox="0 0 400 400" className="ring ring-b"><circle cx="200" cy="200" r="168" /><circle cx="368" cy="200" r="4" className="dot gold" /></svg>
        </div>
        <div className="owner-card" data-reveal data-delay={delay}>
          <div className="owner-tilt">
            <div className="owner-border" aria-hidden="true" />
            <div className="owner-photo" data-mask>
              <Slot name={o.slot} alt={o.title ? `${o.name}, ${o.title}` : `${o.name}, owner`} />
              <div className="owner-shade" aria-hidden="true" />
              <div className="owner-sweep" aria-hidden="true" />
            </div>
            <div className="owner-glare" aria-hidden="true" />
            <div className="owner-chip" aria-hidden="true"><i /> Owner</div>
          </div>
        </div>
      </div>
      <div className="owner-copy">
        <h3 className="owner-name" id={`owner-${o.slot}`}><Split text={o.name} /></h3>
        {o.title && <p className="owner-title" data-reveal data-delay={delay + 0.15}>{o.title}</p>}
      </div>
    </article>
  );
}

export default function Owners() {
  return (
    <section className="section owner" id="owner" aria-labelledby="owners-title">
      <div className="wrap">
        <div className="owners-head">
          <div>
            <p className="eyebrow" data-reveal>Owners</p>
            <h2 className="h2" id="owners-title"><Split text="Meet the Owners" /></h2>
          </div>
          <div className="owner-links" data-reveal data-delay="0.2">
            <a href={`mailto:${company.email}`} className="btn" data-magnetic><span className="btn-label">Email Us</span></a>
            <a href={company.phoneHref} className="btn btn-ghost" data-magnetic><span className="btn-label">{company.phone}</span></a>
          </div>
        </div>
        <div className="owner-grid">
          {owners.map((o, i) => (<Person key={o.slot} o={o} delay={i * 0.25} />))}
        </div>
      </div>
    </section>
  );
}

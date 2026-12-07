"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { smooth } from "@/lib/smooth";

gsap.registerPlugin(ScrollTrigger);

/* One controller for every scroll/motion effect on the page.
   Everything is driven by data-attributes so the markup stays plain.
   Under prefers-reduced-motion nothing animates and content is simply shown. */
export default function Motion() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;

    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95, syncTouch: false });
      smooth.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // smooth anchor navigation
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const target = id === "#" || id === "#home" ? document.body : document.querySelector<HTMLElement>(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(id === "#home" ? 0 : target, { offset: -64, duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
      else target.scrollIntoView({ behavior: "auto" });
      history.replaceState(null, "", id === "#home" ? location.pathname : id);
      document.dispatchEvent(new CustomEvent("nav:close"));
    };
    document.addEventListener("click", onClick);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      if (reduce) return;

      // ---- scroll progress + header state
      gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.2 } });
      ScrollTrigger.create({
        start: 40,
        end: "max",
        onToggle: (s) => document.querySelector(".header")?.classList.toggle("solid", s.isActive),
      });

      // ---- hero intro
      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.15 });
      tl.fromTo(".hero [data-split] .wi", { yPercent: 115, rotate: 4, opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.2, stagger: 0.08 })
        .fromTo(".hero [data-in]", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 }, "-=0.8")
        .fromTo(".hero-canvas", { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1.8, ease: "power3.out" }, 0);

      // rotating phrase (vertical roll)
      const phrases = gsap.utils.toArray<HTMLElement>(".swap span");
      if (phrases.length > 1) {
        gsap.set(phrases, { yPercent: 110, opacity: 0 });
        gsap.set(phrases[0], { yPercent: 0, opacity: 1 });
        let i = 0;
        const step = () => {
          const cur = phrases[i];
          i = (i + 1) % phrases.length;
          gsap.to(cur, { yPercent: -110, opacity: 0, duration: 0.7, ease: "power3.in" });
          gsap.fromTo(phrases[i], { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, delay: 0.45, ease: "power3.out" });
          gsap.delayedCall(2.8, step);
        };
        gsap.delayedCall(3.2, step);
      }

      // ---- hero content drifts away on scroll
      gsap.to(".hero-copy", { yPercent: -14, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

      // ---- generic reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const d = Number(el.dataset.delay || 0);
        gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, delay: d, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-split]:not(.hero [data-split])").forEach((el) => {
        gsap.fromTo(el.querySelectorAll(".wi"), { yPercent: 115, rotate: 3, opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, duration: 1, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });

      // ---- image reveal masks
      gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
        const img = el.querySelector(".slot-media");
        const t = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        t.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut" });
        if (img) t.fromTo(img, { scale: 1.35 }, { scale: 1, duration: 1.8, ease: "power3.out" }, 0);
      });

      // ---- parallax
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const s = Number(el.dataset.parallax || 12);
        gsap.fromTo(el, { yPercent: -s }, { yPercent: s, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // ---- counters + bars
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, { v: end, duration: 2, ease: "power2.out", onUpdate: () => (el.textContent = String(Math.round(o.v))), scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, { scaleX: Number(el.dataset.bar) / 100, duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });

      // ---- process timeline: line draws down, steps light up, icons draw on scroll
      const tline = document.querySelector<HTMLElement>(".tl");
      if (tline) {
        gsap.fromTo(".tl-line i", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: tline, start: "top 65%", end: "bottom 60%", scrub: 0.4 } });
        gsap.utils.toArray<HTMLElement>(".step").forEach((st) => {
          ScrollTrigger.create({ trigger: st, start: "top 62%", toggleClass: { targets: st, className: "on" } });
          gsap.fromTo(st.querySelectorAll(".draw"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", stagger: 0.12, scrollTrigger: { trigger: st, start: "top 85%", end: "top 40%", scrub: 0.6 } });
        });
      }
      // capability icons draw in when the strip enters
      gsap.utils.toArray<HTMLElement>(".caps li").forEach((li, i) => {
        gsap.fromTo(li.querySelectorAll(".draw"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, delay: i * 0.08, ease: "power2.out", scrollTrigger: { trigger: li, start: "top 92%", once: true } });
      });

      // ---- marquee speeds up with scroll velocity
      const marq = gsap.utils.toArray<HTMLElement>(".marquee-track");
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = Math.min(Math.abs(self.getVelocity()) / 1200, 4);
          marq.forEach((m) => m.getAnimations().forEach((a) => (a.playbackRate = 1 + v)));
        },
      });

      // ---- services: pinned horizontal showcase (desktop only)
      mm.add("(min-width: 900px)", () => {
        const sec = document.querySelector<HTMLElement>(".h-section");
        const track = document.querySelector<HTMLElement>(".h-track");
        const bar = document.querySelector<HTMLElement>(".h-progress i");
        if (!sec || !track) return;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
        const tween = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: sec, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: (s) => bar && (bar.style.transform = `scaleX(${s.progress})`),
          },
        });
        gsap.utils.toArray<HTMLElement>(".h-card .h-img .slot-media").forEach((img) => {
          gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: img.closest(".h-card"), containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });
      });

      // ---- magnetic micro-interaction (mouse devices only)
      if (fine) {
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
          el.addEventListener("pointermove", (e) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
          });
          el.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
        });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    // images lazy-load: re-measure once things settle
    const t = window.setTimeout(refresh, 1200);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
      document.removeEventListener("click", onClick);
      mm.revert();
      ctx.revert();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      smooth.lenis = null;
    };
  }, []);

  return null;
}

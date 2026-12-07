"use client";
import { useEffect, useState } from "react";
import { asset, company, nav } from "@/lib/content";
import { smooth } from "@/lib/smooth";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    document.addEventListener("nav:close", close);
    return () => document.removeEventListener("nav:close", close);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) smooth.lenis?.stop(); else smooth.lenis?.start();
  }, [open]);

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className="header">
        <div className="wrap header-in">
          <a href="#home" className="brand" aria-label="Balaji Defence Engineering Solutions — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/logo.webp")} alt="" width={44} height={44} />
            <span><b>Balaji Defence</b><small>Engineering Solutions</small></span>
          </a>
          <nav className="nav" aria-label="Primary">
            {nav.filter((n) => n.href !== "#testimonials").map((n) => (
              <a key={n.href} href={n.href} className="link">{n.label}</a>
            ))}
          </nav>
          <a href={company.phoneHref} className="btn btn-sm hide-sm" data-magnetic>{company.phone}</a>
          <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            <i /><i />
          </button>
        </div>
      </header>
      <div className={`sheet ${open ? "on" : ""}`} aria-hidden={!open}>
        {[{ href: "#home", label: "Home" }, ...nav].map((n, i) => (
          <a key={n.href} href={n.href} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}>
            <small>0{i + 1}</small>{n.label}
          </a>
        ))}
        <a href={company.phoneHref} className="sheet-call" tabIndex={open ? 0 : -1}>{company.phone}</a>
      </div>
    </>
  );
}

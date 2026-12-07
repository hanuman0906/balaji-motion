import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Balaji Defence Engineering Solutions | Defence Manufacturing & Fabrication",
  description:
    "Defence engineering and fabrication in Pune: laser cutting, CNC bending, welding, machining and defence components manufacturing. (Motion redesign concept.)",
};

export const viewport: Viewport = { themeColor: "#020306", width: "device-width", initialScale: 1 };

// Adds the .motion class before first paint so reveal start-states never flash,
// and never when the visitor prefers reduced motion.
const boot = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <noscript>
          <style>{`.motion [data-reveal],.motion [data-split] .wi,.motion [data-mask]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}

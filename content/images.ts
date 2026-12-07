/* ─────────────────────────────────────────────────────────────────────
   IMAGE SLOTS — the one file to edit when you have real photos.

   1. Drop a file into  public/images/  using the file name below
      (e.g. public/images/gallery-01.jpg).
   2. That's it. Until the file exists, a styled placeholder is shown.

   To use a different name or format (.webp/.png), just change `src`.
   Balaji's own photos from balajidefence.in (public/images/balaji-originals/)
   are already used for the About, Services and Gallery slots. To replace one,
   drop your file into public/images/ and change that slot's `src`.
   Slots with no file (hero, band, why-us) show a placeholder.
   ───────────────────────────────────────────────────────────────────── */

export type ImageSlot = {
  /** path under /public (no basePath — it is added automatically) */
  src: string;
  /** recommended size in px (w × h) — shown on the placeholder */
  size: [number, number];
  /** label on the placeholder */
  label: string;
  /** where it appears (used in the README table) */
  where: string;
  /** optional CSS object-position for the crop, e.g. "50% 20%" (keep the face in frame) */
  position?: string;
};

export const images = {
  "hero-bg": { src: "/images/hero-bg.jpg", size: [1920, 1080], label: "Hero image", where: "Hero background, behind the 3D gears (kept dark, low-contrast works best)" },

  "about-workshop": { src: "/images/balaji-originals/fabrication-2.jpg", size: [1200, 1380], label: "Workshop image", where: "About section, tall frame with reveal mask" },

  "owner-love-sangha": { src: "/images/owner-love-sangha.jpg", size: [1024, 644], label: "Owner portrait", where: "“Meet the Owners” card 1 (Love Sangha) — shown in a 4:4.5 portrait crop, so keep the face centred", position: "48% 30%" },
  "owner-sujata-ingle": { src: "/images/owner-sujata-ingle.jpg", size: [1024, 634], label: "Owner portrait", where: "“Meet the Owners” card 2 (Sujata Ingle) — shown in a 4:4.5 portrait crop, so keep the face centred", position: "50% 30%" },

  "service-laser": { src: "/images/balaji-originals/laser-cutting-1.jpg", size: [1200, 930], label: "Laser Cutting", where: "Services carousel card 1" },
  "service-bending": { src: "/images/balaji-originals/cnc-bending-1.jpg", size: [1200, 930], label: "CNC Bending", where: "Services carousel card 2" },
  "service-fabrication": { src: "/images/balaji-originals/fabrication-1.jpg", size: [1200, 930], label: "Fabrication", where: "Services carousel card 3" },
  "service-welding": { src: "/images/balaji-originals/welding-1.jpg", size: [1200, 930], label: "Welding", where: "Services carousel card 4" },
  "service-machining": { src: "/images/balaji-originals/machining-1.jpg", size: [1200, 930], label: "Machining", where: "Services carousel card 5" },
  "service-defence": { src: "/images/balaji-originals/defence-1.jpg", size: [1200, 930], label: "Defence Components", where: "Services carousel card 6" },

  "band-machining": { src: "/images/band-machining.jpg", size: [2000, 1200], label: "Machining image", where: "Full-width parallax band (“High-tolerance components…”)" },

  "gallery-01": { src: "/images/balaji-originals/laser-cutting-1.jpg", size: [1200, 1200], label: "Project image", where: "Gallery 1 — Precision Laser Cutting (large tile)" },
  "gallery-02": { src: "/images/balaji-originals/cnc-bending-1.jpg", size: [1200, 1200], label: "Project image", where: "Gallery 2 — CNC Bending Operations" },
  "gallery-03": { src: "/images/balaji-originals/fabrication-1.jpg", size: [1200, 1200], label: "Project image", where: "Gallery 3 — Heavy Steel Fabrication" },
  "gallery-04": { src: "/images/balaji-originals/welding-1.jpg", size: [1200, 1200], label: "Project image", where: "Gallery 4 — Expert Welding Work" },
  "gallery-05": { src: "/images/balaji-originals/machining-1.jpg", size: [1200, 1200], label: "Project image", where: "Gallery 5 — CNC Machining Process" },
  "gallery-06": { src: "/images/balaji-originals/defence-1.jpg", size: [1200, 1200], label: "Project image", where: "Gallery 6 — Defence Component Assembly (large tile)" },
  "gallery-07": { src: "/images/balaji-originals/laser-cutting-2.jpg", size: [1200, 1200], label: "Project image", where: "Gallery 7 — Metal Sheet Processing" },
  "gallery-08": { src: "/images/balaji-originals/fabrication-2.jpg", size: [1200, 1200], label: "Project image", where: "Gallery 8 — Industrial Fabrication" },

  "why-bg": { src: "/images/why-bg.jpg", size: [1920, 1080], label: "Background image", where: "“Why Choose Us” section background (dimmed behind the numbers)" },
} satisfies Record<string, ImageSlot>;

export type SlotName = keyof typeof images;

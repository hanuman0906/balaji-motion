// All copy below is taken from https://www.balajidefence.in/ (nothing invented).
// Images are NOT here — see content/images.ts (placeholder slots).

export const asset = (p: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;

export const company = {
  name: "Balaji Defence",
  full: "Balaji Defence Engineering Solutions",
  sub: "Engineering Solutions",
  kicker: "Defence Manufacturing & Fabrication",
  intro:
    "Your trusted partner for precision engineering, laser cutting, CNC bending, fabrication, and defence component manufacturing in Pune.",
  phone: "+91-8459683049",
  phoneHref: "tel:+918459683049",
  email: "lovesangha@balajidefence.in",
  address: ["Shed No 1, Tingre Industrial Estate", "Bhosari MIDC, Pune"],
  hours: "Mon - Sat: 9:00 AM - 6:00 PM",
  tagline: "Quality. Service. Delivery.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Tingre+Industrial+Estate+Bhosari+MIDC+Pune",
};

export const heroPhrases = [
  "Precision Laser Cutting",
  "Heavy Steel Fabrication",
  "Expert Welding Services",
  "CNC Bending Solutions",
];

export const about = {
  years: 25,
  paragraphs: [
    "We are proud to introduce ourselves, “Balaji Defence Engineering Solutions” for Design and Development, Laser cutting, CNC bending and welding assemblies. We are a team of qualified & experienced professionals with the objective of providing cost effective solutions.",
    "“Balaji Defence Engineering Solutions” works on Cost-Quality-Time to increase our performance with a balance of experience, commitment, innovation & personal service to deliver professional and subsequently remarkable results in the engineering field.",
  ],
};

import type { SlotName } from "@/content/images";
import type { ArtName } from "@/components/Art";

export type Service = { id: string; title: string; text: string; slot: SlotName; art: ArtName };
export const services: Service[] = [
  { id: "laser", title: "Laser Cutting", text: "CNC Laser Cutting is a highly precise and efficient method for cutting various materials using a focused laser beam.", slot: "service-laser", art: "laser" },
  { id: "bending", title: "CNC Bending", text: "Computer-controlled bending operations for precise angles and complex shapes with consistent quality.", slot: "service-bending", art: "bending" },
  { id: "fabrication", title: "Fabrication", text: "Metal Fabrication is the process of cutting, bending, and assembling metal materials into custom structures.", slot: "service-fabrication", art: "fabrication" },
  { id: "welding", title: "Welding", text: "Expert welding services including MIG, TIG, and arc welding for all types of metals with certified welders.", slot: "service-welding", art: "weld" },
  { id: "machining", title: "Machining", text: "CNC machining and turning services for high-tolerance components with accuracy to micron levels.", slot: "service-machining", art: "machining" },
  { id: "defence", title: "Defence Components", text: "Specialized manufacturing of defence-grade components and assemblies meeting military specifications.", slot: "service-defence", art: "defence" },
];

export const galleryFilters = ["All", "Laser Cutting", "CNC Bending", "Fabrication", "Welding", "Machining", "Defence"] as const;
export const gallery: { title: string; cat: string; slot: SlotName }[] = [
  { title: "Precision Laser Cutting", cat: "Laser Cutting", slot: "gallery-01" },
  { title: "CNC Bending Operations", cat: "CNC Bending", slot: "gallery-02" },
  { title: "Heavy Steel Fabrication", cat: "Fabrication", slot: "gallery-03" },
  { title: "Expert Welding Work", cat: "Welding", slot: "gallery-04" },
  { title: "CNC Machining Process", cat: "Machining", slot: "gallery-05" },
  { title: "Defence Component Assembly", cat: "Defence", slot: "gallery-06" },
  { title: "Metal Sheet Processing", cat: "Laser Cutting", slot: "gallery-07" },
  { title: "Industrial Fabrication", cat: "Fabrication", slot: "gallery-08" },
];

export const whyUs = {
  text: "At Balaji Defence Engineering Solutions, we don't just deliver services — we deliver solutions tailored to your needs. Here's why our clients choose us as their trusted engineering partner:",
  metrics: [
    { label: "Client Satisfaction", value: 95 },
    { label: "Expertise You Can Rely On", value: 90 },
    { label: "On-Time Delivery", value: 98 },
    { label: "Quality Assurance", value: 92 },
  ],
};

// These three appear on the live balajidefence.in. They look like template
// placeholders — confirm with the client before publishing, or delete this array.
export const testimonials = [
  { quote: "Excellent service and quality work. Balaji Defence Engineering Solutions delivered our laser cutting project on time with exceptional precision. Highly recommended for industrial fabrication needs.", name: "Rajesh Kumar", role: "Manufacturing Manager" },
  { quote: "Very professional team with great expertise in defence components manufacturing. Their CNC bending and welding work is top-notch. We are very satisfied with their services.", name: "Suresh Patil", role: "Defence Contractor" },
  { quote: "Good supplier for laser cutting and bending services. The rates are competitive and the quality is consistently excellent. Happy to work with Balaji Defence.", name: "Anil Sharma", role: "Plant Supervisor" },
];

export const contact = {
  lead: "Have a project in mind? Fill out the enquiry form and our team will get back to you within 24 hours with a detailed quote. We provide competitive pricing for all our industrial fabrication services.",
  perks: [
    { t: "Quick Response", d: "Get a quote within 24 hours of your enquiry" },
    { t: "Competitive Pricing", d: "Best rates for quality fabrication work" },
    { t: "Expert Consultation", d: "Free technical advice from our engineers" },
  ],
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#gallery", label: "Gallery" },
  { href: "#why-us", label: "Why Us" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

// Owners: names (and Love Sangha's title) are given by the client. No bio text exists on
// balajidefence.in, so none is written here. Sujata Ingle is shown by name only.
export const owners = [
  { slot: "owner-love-sangha", name: "Love Sangha", title: "Owner, Balaji Defence Engineering Solutions" },
  { slot: "owner-sujata-ingle", name: "Sujata Ingle", title: "" },
] as const;

// Intro / "what we do": every phrase comes from the original site (About text, hero, services, footer).
export const intro = {
  statement:
    "Design and Development, laser cutting, CNC bending and welding assemblies, plus defence component manufacturing, in Pune.",
  serving: ["Defence", "Industrial fabrication", "Engineering"],
  capabilities: [
    { t: "Design and Development", art: "design" },
    { t: "Laser Cutting", art: "laser" },
    { t: "CNC Bending", art: "bending" },
    { t: "Fabrication", art: "fabrication" },
    { t: "Welding (MIG, TIG, arc)", art: "weld" },
    { t: "CNC Machining & Turning", art: "machining" },
    { t: "Defence Components", art: "defence" },
  ] as { t: string; art: ArtName }[],
};

// How we work — steps follow the services and promises on the original site only.
export const steps: { t: string; d: string; art: ArtName }[] = [
  { t: "Enquiry", d: "Send your enquiry — the team replies within 24 hours with a detailed quote.", art: "enquiry" },
  { t: "Design / Drawing", d: "Design and Development by a team of qualified & experienced professionals, aiming at cost effective solutions.", art: "design" },
  { t: "Laser Cutting", d: "CNC laser cutting: a highly precise and efficient method using a focused laser beam.", art: "laser" },
  { t: "CNC Bending", d: "Computer-controlled bending for precise angles and complex shapes with consistent quality.", art: "bending" },
  { t: "Fabrication & Welding", d: "Cutting, bending and assembling metal into custom structures, with MIG, TIG and arc welding.", art: "weld" },
  { t: "Quality Check", d: "Cost-Quality-Time: experience, commitment, innovation and personal service behind every result.", art: "quality" },
  { t: "Delivery", d: "On-time delivery. Quality. Service. Delivery.", art: "delivery" },
];

"use client";
import dynamic from "next/dynamic";
// three.js is only fetched on the client, after first paint
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });
export default function HeroSceneLoader() {
  return (
    <div className="hero-canvas">
      <HeroScene />
    </div>
  );
}

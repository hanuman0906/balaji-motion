"use client";
import { useEffect, useRef, useState } from "react";
import { images, type SlotName } from "@/content/images";
import { asset } from "@/lib/content";

/* Image slot: shows a styled placeholder until the real file exists.
   The file is configured in content/images.ts. */
export default function Slot({ name, alt = "", eager, showLabel = true, fallback }: { name: SlotName; alt?: string; eager?: boolean; showLabel?: boolean; fallback?: React.ReactNode }) {
  const cfg = images[name];
  const ref = useRef<HTMLImageElement>(null);
  const exists = (process.env.NEXT_PUBLIC_IMAGE_FILES ?? "").split(",").includes(cfg.src);
  const [ok, setOk] = useState(exists);

  // the browser may have already failed the request before hydration
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setOk(false);
  }, []);

  return (
    <div className="slot" data-slot={name}>
      <div className="slot-media">
        <div className="ph" aria-hidden="true">
          {fallback ? <span className="ph-art">{fallback}</span> : (<>
          <svg className="ph-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="6" y="9" width="36" height="30" rx="3" />
            <circle cx="17" cy="20" r="3.2" />
            <path d="M6 33l10-9 8 7 7-6 11 9" />
          </svg>
          {showLabel && (
            <span className="ph-text">
              <b>{cfg.label}</b>
              <small>{cfg.size[0]} × {cfg.size[1]} · {name}</small>
            </span>
          )}
          </>)}
        </div>
        {ok && (
          // eslint-disable-next-line @next/next/no-img-element
          <img ref={ref} src={asset(cfg.src)} alt={alt} width={cfg.size[0]} height={cfg.size[1]} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setOk(false)} style={"position" in cfg ? { objectPosition: cfg.position } : undefined} />
        )}
      </div>
    </div>
  );
}

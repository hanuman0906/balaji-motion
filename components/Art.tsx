/* Code-drawn line-art icons (graphite lines + orange accent). Every stroke uses
   pathLength=1 so GSAP can "draw" them with stroke-dashoffset. No images. */
import type { ReactElement } from "react";

export type ArtName = "enquiry" | "design" | "laser" | "bending" | "weld" | "fabrication" | "machining" | "defence" | "quality" | "delivery";

const d = (cls: "g" | "o", extra = "") => `draw ${cls} ${extra}`.trim();


export default function Art({ name, className = "" }: { name: ArtName; className?: string }) {
  const draw = (el: ReactElement) => el;
  let body: ReactElement;
  switch (name) {
    case "enquiry":
      body = (<>
        <rect className={d("g")} pathLength={1} x="18" y="32" width="84" height="58" rx="7" />
        <path className={d("o")} pathLength={1} d="M20 37 60 66 100 37" />
        <path className={d("g")} pathLength={1} d="M30 100h60" />
      </>); break;
    case "design":
      body = (<>
        <rect className={d("g")} pathLength={1} x="20" y="16" width="80" height="86" rx="4" />
        <circle className={d("o")} pathLength={1} cx="54" cy="54" r="17" />
        <path className={d("g")} pathLength={1} d="M54 28v52M28 54h52" />
        <path className={d("o")} pathLength={1} d="M32 90h56M32 85v10M88 85v10" />
      </>); break;
    case "laser":
      body = (<>
        <path className={d("g")} pathLength={1} d="M48 12h24l-5 24H53z" />
        <path className="fx o beam" d="M60 36V78" />
        <path className={d("g")} pathLength={1} d="M12 82h96v10H12z" />
        <path className={d("o")} pathLength={1} d="M60 82v10" />
        <g className="fx o spark"><path d="M60 78 46 70M60 78 74 68M60 78 52 60M60 78 70 58" /></g>
      </>); break;
    case "bending":
      body = (<>
        <path className={d("g", "punch")} pathLength={1} d="M52 12h16v32l-8 24-8-24z" />
        <path className={d("g")} pathLength={1} d="M26 106V86h22l12 12 12-12h22v20z" />
        <path className={d("o")} pathLength={1} d="M12 74h36l12 14 12-14h36" />
      </>); break;
    case "weld":
      body = (<>
        <path className={d("g")} pathLength={1} d="M24 14 58 54" />
        <path className={d("g")} pathLength={1} d="M58 54l8 8" />
        <path className={d("g")} pathLength={1} d="M12 88h96M12 100h96" />
        <path className={d("o")} pathLength={1} d="M42 88h36" />
        <g className="fx o spark"><path d="M64 74 48 66M64 74 82 64M64 74 60 54M64 74 76 56M64 74 44 76" /></g>
      </>); break;
    case "fabrication":
      body = (<>
        <path className={d("g")} pathLength={1} d="M12 34h96M12 92h96M12 34v58M60 34v58M108 34v58" />
        <path className={d("o")} pathLength={1} d="M12 92 60 34l48 58" />
        <path className={d("g")} pathLength={1} d="M6 102h108" />
      </>); break;
    case "machining":
      body = (<>
        <rect className={d("g")} pathLength={1} x="50" y="10" width="20" height="32" rx="2" />
        <path className={d("o")} pathLength={1} d="M60 42v24M55 66h10l-5 12z" />
        <path className={d("g")} pathLength={1} d="M22 106V86h76v20z" />
        <g className="fx o spark"><path d="M46 82 38 74M74 82 82 74M60 80V70" /></g>
      </>); break;
    case "defence":
      body = (<>
        <path className={d("g")} pathLength={1} d="M60 12 98 26v32c0 24-18 40-38 48C40 98 22 82 22 58V26z" />
        <circle className={d("o")} pathLength={1} cx="60" cy="58" r="12" />
        <path className={d("o")} pathLength={1} d="M60 38v8M60 70v8M40 58h8M72 58h8" />
      </>); break;
    case "quality":
      body = (<>
        <circle className={d("g")} pathLength={1} cx="52" cy="52" r="28" />
        <path className={d("g")} pathLength={1} d="M72 72l28 28" />
        <path className={d("o")} pathLength={1} d="M38 52l10 11 18-22" />
      </>); break;
    case "delivery":
      body = (
        <g className="truck">
          <path className={d("g")} pathLength={1} d="M8 40h58v46H8z" />
          <path className={d("g")} pathLength={1} d="M66 54h24l16 16v16H66z" />
          <circle className={d("o")} pathLength={1} cx="30" cy="90" r="9" />
          <circle className={d("o")} pathLength={1} cx="90" cy="90" r="9" />
          <path className={d("g")} pathLength={1} d="M6 104h108" />
        </g>
      ); break;
  }
  return (
    <svg className={`art art-${name} ${className}`} viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false">
      {draw(<g>{body}</g>)}
    </svg>
  );
}

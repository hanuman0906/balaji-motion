import type { NextConfig } from "next";
import fs from "node:fs";
import path from "node:path";

// Which files exist in public/images at build time, so image slots only request
// real files (no 404s) and fall back to the placeholder otherwise.
const walk = (dir: string, base = ""): string[] =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(path.join(dir, e.name), `${base}/${e.name}`) : [`/images${base}/${e.name}`]
      )
    : [];
const IMAGE_FILES = walk(path.join(process.cwd(), "public", "images")).join(",");

// GitHub Pages serves this project at /<repo-name>/, so basePath is fixed.
const BASE = "/balaji-motion";

const nextConfig: NextConfig = {
  output: "export",
  basePath: BASE,
  assetPrefix: BASE,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: BASE, NEXT_PUBLIC_IMAGE_FILES: IMAGE_FILES },
  reactStrictMode: true,
};

export default nextConfig;

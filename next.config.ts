import type { NextConfig } from "next";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

// Only publish route availability to the client. A site may sell in its
// editor without exporting a /pricing/ page. Recompute on every build.
function pricingRoute() {
  if (existsSync("app/pricing") || existsSync("public/pricing/index.html")) return "present";
  try {
    const { routes } = JSON.parse(readFileSync("lib/site-config.json", "utf8"));
    if (Array.isArray(routes) && routes.length && routes.every(r => typeof r?.path === "string" && r.path.startsWith("/"))) {
      return routes.some(r => /^\/pricing\/?$/.test(r.path)) ? "present" : "absent";
    }
  } catch { /* Preserve the legacy fallback for sites with a custom route source. */ }
  return "unknown";
}

const nextConfig: NextConfig = {
  env: { SHIPSITE_PRICING_ROUTE: pricingRoute() },
  output: "export",
  distDir: "dist",
  // Route contracts and canonical URLs are normalized to a trailing slash by
  // the engine, so the exported file layout has to match them exactly.
  trailingSlash: true,
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    cpus: 2,
  },
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias ?? {}),
      "onnxruntime-node": false,
      // The package default is the Node build (fs, onnxruntime-node). The page
      // must load the browser bundle, which speaks through WASM.
      "kokoro-js": path.join(process.cwd(), "node_modules/kokoro-js/dist/kokoro.web.js"),
    };
    config.resolve.fallback = {
      ...(config.resolve.fallback ?? {}),
      fs: false,
      path: false,
      crypto: false,
    };
    return config;
  },
};

export default nextConfig;

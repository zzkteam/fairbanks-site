import type { NextConfig } from "next";

// Prévia em subpasta (ex.: netulino.com/fairbanks-site): BASE_PATH=/fairbanks-site.
// O build normal fica na raiz, sem nenhuma mudança.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  // next/image não prefixa o basePath sozinho; na prévia um loader faz isso.
  images: basePath ? { loader: "custom", loaderFile: "./src/lib/imageLoader.ts" } : { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

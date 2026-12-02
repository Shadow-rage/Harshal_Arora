import type { NextConfig } from "next";

const pagesExport = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  devIndicators: false,
  basePath,
  ...(pagesExport ? {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
  } : {}),
};
export default config;

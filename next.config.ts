import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Allow high-quality optimization for the product screenshots so fine UI
    // text stays crisp (Next's default is a single quality of 75).
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
  async redirects() {
    return [
      // Developer section index routes -> first page in each
      { source: "/developers", destination: "/developers/docs/foundation", permanent: true },
      { source: "/developers/docs", destination: "/developers/docs/foundation", permanent: true },
      { source: "/developers/api", destination: "/developers/api/introduction", permanent: true },
      { source: "/developers/whitepaper", destination: "/developers/whitepaper/abstract", permanent: true },
      // Legacy legal URLs -> merged legal page
      { source: "/legal", destination: "/company/legal", permanent: true },
      { source: "/legal/privacy", destination: "/company/legal?tab=privacy", permanent: true },
      { source: "/legal/terms", destination: "/company/legal?tab=terms", permanent: true },
      // Legacy showcase URLs -> solutions (brochures were printed with /showcase/...).
      // Keep these so distributed brochure links keep resolving.
      { source: "/showcase/:slug", destination: "/solutions/:slug", permanent: true },
      { source: "/showcase", destination: "/industries", permanent: true },
      // Solutions index sub-paths -> solutions landing
      { source: "/solutions", destination: "/industries", permanent: true },
      { source: "/solutions/industry/:slug", destination: "/industries/:slug", permanent: true },
      { source: "/solutions/industries", destination: "/industries", permanent: true },
      { source: "/solutions/use-cases", destination: "/industries", permanent: true },
      // Legacy short paths
      { source: "/about", destination: "/company/about", permanent: true },
      { source: "/contact", destination: "/company/contact", permanent: true },
      { source: "/docs", destination: "/developers/docs/foundation", permanent: true },
    ]
  },
}

export default nextConfig
// @ts-check

import sitemap from "@astrojs/sitemap"
import { defineConfig, fontProviders } from "astro/config"

// https://astro.build/config
export default defineConfig({
  site: "https://choytr.github.io",
  integrations: [sitemap()],
  fonts: [{
    provider: fontProviders.fontsource(),
    name: "Inter",
    cssVariable: "--font-inter",
    weights: [400, 700],
    styles: ["normal", "italic"],
    subsets: ["latin", "latin-ext"],
    fallbacks: ["sans-serif"],
  }]
})

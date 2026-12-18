// @ts-check

import sitemap from "@astrojs/sitemap"
import { defineConfig, fontProviders } from "astro/config"

// https://astro.build/config
export default defineConfig({
  site: "https://choytr.github.io",
  integrations: [sitemap()],
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Red Hat Text",
      cssVariable: "--font-body",
      weights: ["400 700"],
      styles: ["normal", "italic"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Red Hat Display",
      cssVariable: "--font-heading",
      weights: ["600"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["sans-serif"],
    },
    // {
    //   provider: fontProviders.fontsource(),
    //   name: "Red Hat Mono",
    //   cssVariable: "--font-mono",
    //   weights: [400],
    //   styles: ["normal"],
    //   subsets: ["latin"],
    //   fallbacks: ["monospace"],
    // }
  ],
})

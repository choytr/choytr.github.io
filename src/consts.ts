export const SITE_TITLE = "Truman Choy"
export const SITE_DESCRIPTION = "Full-stack software developer."

// Special pages used by site code.
// Their corresponding md files in content/pages will not show up as page routes.
export const DEDICATED_PAGES = ["home", "projects"] as const
export type DedicatedPage = (typeof DEDICATED_PAGES)[number]

// Manually sync this list with the projects in content/projects. Each project post there must have an order here.
export const PROJECTS_ORDER = [
  // "portfolio",
  "pisa-2025-viz",
  "ai-in-the-wod",
  "where-da-bus",
  "npm-developer-survey",
  "ai-catering",
  "rainfall-atlas",
] as const

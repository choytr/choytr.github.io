// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = "Truman Choy"
export const SITE_DESCRIPTION = "Full-stack software developer."

// Special pages used by site code.
// Their corresponding md files in content/pages will not show up as page routes.
export const DEDICATED_PAGES = ["home", "projects"] as const
export type DedicatedPage = (typeof DEDICATED_PAGES)[number]

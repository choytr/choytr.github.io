// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

import { type TimeFrame } from "@/types"

export const SITE_TITLE = "Truman Choy"
export const SITE_DESCRIPTION = "Full-stack software engineer."

type ListEntry = { name: string; description: string; timeframe: TimeFrame }

export const EXPERIENCES: ListEntry[] = [
  {
    name: "Malama Go",
    description: "Contractor",
    timeframe: { start: 2025, end: "present" },
  },
  { name: "Piʻikū Co. x Zippy’s", description: "Intern", timeframe: 2025 },
  { name: "Vanta.gg", description: "Intern", timeframe: 2025 },
  {
    name: "Hawaii Climate Data Portal",
    description: "REU Student",
    timeframe: { start: 2023, end: 2025 },
  },
]

export const PROJECTS: ListEntry[] = [
  { name: "This site", description: "My portfolio.", timeframe: 2026 },
  {
    name: "PISA 2025 Viz",
    description:
      "Visualization of the AI-related components of the PISA 2025 dataset.",
    timeframe: 2026,
  },
  {
    name: "AI in the WOD",
    description:
      "Research paper on cognitive offloading in AI use in software engineering education.",
    timeframe: 2026,
  },
  {
    name: "Where Da Bus",
    description:
      "Replacement for Da Bus, a deprecated bus-tracking app for Hawaiʻi.",
    timeframe: 2026,
  },
  {
    name: "npm developer survey",
    description:
      "Survey and paper on npm developers' security practices and perceptions.",
    timeframe: 2025,
  },
  {
    name: "AI catering app",
    description:
      "Undergraduate capstone project, continued under contract with the client.",
    timeframe: 2025,
  },
  {
    name: "Rainfall Atlas of Hawaiʻi",
    description: "Rebuilt a deprecated rainfall visualization app.",
    timeframe: 2023,
  },
]

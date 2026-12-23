import { getCollection, getEntry } from "astro:content"
import { DEDICATED_PAGES, type DedicatedPage, PROJECTS_ORDER } from "@/consts"

export async function getPages() {
  return (await getCollection("pages")).filter(
    page => !DEDICATED_PAGES.some(id => id === page.id),
  )
}

export async function getDedicatedPage(pageId: DedicatedPage) {
  const page = await getEntry("pages", pageId)
  if (!page) {
    throw new Error(
      `Failed to get page ${pageId}, file may be missing from content/pages.`,
    )
  }
  return page
}

export async function getOrderedExperiences() {
  return (await getCollection("experiences")).toSorted(
    (a, b) => a.data.order - b.data.order,
  )
}

export async function getOrderedProjects() {
  const collection = await getCollection("projects")

  const unaccounted = collection.filter(
    entry => !PROJECTS_ORDER.some(p => entry.id === p),
  )
  if (unaccounted.length) {
    throw new Error(
      `Project(s) in content/projects were not accounted for in PROJECTS_ORDER. Add them to the array or delete their files: ${unaccounted.map(u => u.id).join(", ")}.`,
    )
  }

  return PROJECTS_ORDER.map(
    project => collection.find(e => e.id === project) ?? [],
  ).flat()
}

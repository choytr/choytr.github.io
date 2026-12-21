import { getCollection, getEntry } from "astro:content"
import { DEDICATED_PAGES, type DedicatedPage } from "@/consts"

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
  return (await getCollection("experiences"))
    .map(entry => entry.data)
    .toSorted((a, b) => a.order - b.order)
}

export async function getOrderedProjects() {
  return (await getCollection("projects"))
    .map(entry => entry.data)
    .toSorted((a, b) => a.order - b.order)
}

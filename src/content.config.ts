import { defineCollection, reference } from "astro:content"
import { glob, file } from "astro/loaders"
import { z } from "astro/zod"
import { parse } from "yaml"

export const timeframeSchema = z
  .int()
  .or(z.object({ start: z.int(), end: z.int().or(z.literal("present")) }))

// Parser to impose an ordering on the parsed .yaml objects.
// Since we have no control over the ordering in the collections, we inject an order number for each entry.
const parseYamlWithOrder = (text: string) => {
  const parsed: unknown = parse(text)
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("Input yaml must be an object")
  }
  return Object.entries(parsed).map(([key, value], index) => ({
    id: key,
    ...value,
    order: index,
  }))
}

const experiences = defineCollection({
  loader: file("./src/data/experiences.yaml", { parser: parseYamlWithOrder }),
  schema: () =>
    z.object({
      name: z.string(),
      role: z.string(),
      timeframe: timeframeSchema,
      link: z.string().optional(),
      order: z.number(),
    }),
})

const projects = defineCollection({
  loader: file("./src/data/projects.yaml", { parser: parseYamlWithOrder }),
  schema: () =>
    z.object({
      name: z.string(),
      description: z.string(),
      timeframe: timeframeSchema,
      link: z.string().optional(),
      featured: z.boolean().optional(),
      order: z.number(),
    }),
})

const projectPosts = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: () =>
    z.object({
      id: reference("projects"),
      title: z.string(),
      description: z.string(),
      projectDate: timeframeSchema,
    }),
})

const pages = defineCollection({
  loader: glob({ base: "./src/content/pages", pattern: "**/*.{md,mdx}" }),
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      timeframe: timeframeSchema.optional(),
    }),
})

export const collections = { experiences, projects, projectPosts, pages }

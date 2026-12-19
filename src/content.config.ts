import { defineCollection, reference } from "astro:content"
import { glob, file } from "astro/loaders"
import { z } from "astro/zod"
import { parse } from "yaml"

const zTimeframe = z
  .int()
  .or(z.object({ start: z.int(), end: z.int().or(z.literal("present")) }))

const experiences = defineCollection({
  loader: file("./src/data/experiences.yaml", {
    parser: (text: string) =>
      parse(text).map((experience: object, index: number) => ({
        ...experience,
        order: index,
      })),
  }),
  schema: () =>
    z.object({
      name: z.string(),
      description: z.string().optional(),
      timeframe: zTimeframe,
      order: z.number(),
    }),
})

const projects = defineCollection({
  loader: file("./src/data/projects.yaml", {
    parser: text =>
      parse(text).map((project: object, index: number) => ({
        ...project,
        order: index,
      })),
  }),
  schema: () =>
    z.object({
      id: z.string(),
      name: z.string(),
      description: z.string().optional(),
      timeframe: zTimeframe,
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
      projectDate: zTimeframe,
    }),
})

export const collections = { experiences, projects, projectPosts }

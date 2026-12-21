import { z } from "astro/zod"
import { timeframeSchema } from "@/content.config"

export type Timeframe = z.infer<typeof timeframeSchema>

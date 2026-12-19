import { z } from "astro/zod"
import { zTimeframe } from "@/content.config"

export type TimeFrame = z.infer<typeof zTimeframe>

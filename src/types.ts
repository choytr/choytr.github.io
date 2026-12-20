import { z } from "astro/zod"
import { zTimeframe } from "@/content.config"

export type Timeframe = z.infer<typeof zTimeframe>

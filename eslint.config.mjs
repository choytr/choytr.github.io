// @ts-check

import { defineConfig, globalIgnores } from "eslint/config"
import js from "@eslint/js"
import tseslint from "typescript-eslint"
import eslintPluginAstro from "eslint-plugin-astro"

export default defineConfig(globalIgnores([".astro/", "dist/"]), {
  files: ["**/*.{js,mjs,ts,astro}"],
  extends: [
    js.configs.recommended,
    tseslint.configs.recommended,
    eslintPluginAstro.configs.recommended,
  ],
  rules: { "@typescript-eslint/no-import-type-side-effects": "error" },
})

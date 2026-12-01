import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { checkDiscordApp } from "./discord-apps"

const BASE_DIR = process.argv[2] || "."
const OUTPUT_FILE = process.argv[3] || ""

const selectedPresencePaths = (): string[] => {
  const parsed: unknown = JSON.parse(process.env.CHANGED_PRESENCES_JSON || "[]")
  if (!Array.isArray(parsed) || parsed.some(path => typeof path !== "string")) {
    throw new Error("CHANGED_PRESENCES_JSON must be a JSON array of presence paths")
  }

  return parsed
}

const readMetadata = (path: string): Record<string, unknown> => {
  try {
    return JSON.parse(readFileSync(path, "utf-8"))
  } catch {
    // invalid JSON is reported by the metadata validation
    return {}
  }
}

const main = async (): Promise<void> => {
  const results = []

  for (const path of selectedPresencePaths()) {
    const metadataPath = join(BASE_DIR, "src", path, "metadata.json")
    if (!existsSync(metadataPath)) continue

    const { errors, application } = await checkDiscordApp(readMetadata(metadataPath))
    results.push({
      path,
      status: errors.length > 0 ? "failure" : "success",
      summary: application ? `Application ${application}. Check that the Nowly team owns it.` : undefined,
      errors,
      warnings: [],
    })
  }

  const failed = results.filter(result => result.status === "failure").length
  const output = { results, overall: failed > 0 ? "failure" : "success" }
  const json = JSON.stringify(output, null, 2)
  if (OUTPUT_FILE) writeFileSync(OUTPUT_FILE, json, "utf-8")
  console.log(json)
}

main().catch((err: unknown) => {
  console.error(JSON.stringify({ overall: "failure" as const, fatal: err instanceof Error ? err.message : String(err) }))
  process.exit(1)
})

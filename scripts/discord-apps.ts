const DISCORD_APP_ID_PATTERN = /^\d{17,20}$/
const TIMEOUT_MS = 10_000

type Fetch = (url: string, init?: RequestInit) => Promise<Response>

export type DiscordAppCheck = {
  errors: string[]
  application: string | null
}

const failure = (error: string): DiscordAppCheck => ({ errors: [error], application: null })

const unchecked = (id: string, reason: string): DiscordAppCheck =>
  failure(`Discord application ${id} could not be checked (${reason}), run the check again`)

// The public RPC endpoint needs no token and returns the name Discord shows.
export const checkDiscordApp = async (metadata: { discordAppId?: unknown }, request: Fetch = fetch): Promise<DiscordAppCheck> => {
  const { discordAppId } = metadata
  if (discordAppId === undefined) return { errors: [], application: null }
  if (typeof discordAppId !== "string" || !DISCORD_APP_ID_PATTERN.test(discordAppId)) {
    return failure("metadata.discordAppId must be a Discord application ID (a string of 17 to 20 digits)")
  }

  try {
    const response = await request(`https://discord.com/api/v10/applications/${discordAppId}/rpc`, { signal: AbortSignal.timeout(TIMEOUT_MS) })
    if (response.status === 404) return failure(`Discord has no application ${discordAppId}`)
    if (!response.ok) return unchecked(discordAppId, `HTTP ${response.status}`)

    const body = await response.json() as { name?: unknown }
    return typeof body.name === "string" ? { errors: [], application: body.name } : unchecked(discordAppId, "no name in the answer")
  } catch (error) {
    return unchecked(discordAppId, error instanceof Error ? error.message : String(error))
  }
}
